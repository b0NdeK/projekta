
import { useState, useEffect, useRef } from 'react'
import type { PointerEvent } from 'react'
import { questions } from './questions'
import type { Item, Language } from './questions'
import './App.css'

function shuffle<T>(array: T[]): T[] {
  const result = [...array]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    const temp = result[i]
    result[i] = result[j]
    result[j] = temp
  }

  return result
}

function getBest() {
  return Number(localStorage.getItem('ranked-best')) || 0
}

function App() {
  const [language, setLanguage] = useState<Language>('hu')
  const [page, setPage] = useState('home')
  const [deck, setDeck] = useState(() => shuffle(questions))
  const [round, setRound] = useState(0)
  const [items, setItems] = useState<Item[]>([])
  const [time, setTime] = useState(30)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(getBest)
  const [correct, setCorrect] = useState(false)
  const [points, setPoints] = useState(0)
  const [accuracy, setAccuracy] = useState(0)
  const [dragged, setDragged] = useState<Item | null>(null)
  const [offset, setOffset] = useState(0)

  const list = useRef<HTMLDivElement>(null)
  const active = useRef<Item | null>(null)
  const startY = useRef(0)
  const startTop = useRef(0)
  const locked = useRef(false)
  const deadline = useRef(0)
  const currentItems = useRef<Item[]>([])

  const question = deck[round]

  function t(hu: string, en: string) {
    return language === 'hu' ? hu : en
  }

  function load(original: Item[]) {
    let mixed = shuffle(original)

    if (mixed.every((item, i) => item === original[i])) {
      mixed = [...mixed.slice(1), mixed[0]]
    }

    currentItems.current = mixed
    setItems(mixed)
    setTime(30)
    setDragged(null)
    setOffset(0)

    active.current = null
    locked.current = false
    deadline.current = Date.now() + 30000

    setPage('game')
  }

  function start() {
    const newDeck = shuffle(questions)

    setDeck(newDeck)
    setRound(0)
    setScore(0)
    setPoints(0)
    setAccuracy(0)
    setCorrect(false)

    load(newDeck[0].items)
  }

  function submit() {
    if (locked.current || page !== 'game') return

    locked.current = true
    active.current = null
    setDragged(null)
    setOffset(0)

    const order = currentItems.current
    const total = order.length * (order.length - 1) / 2

    let matches = 0

    for (let i = 0; i < order.length; i++) {
      for (let j = i + 1; j < order.length; j++) {
        const first = question.items.indexOf(order[i])
        const second = question.items.indexOf(order[j])

        if (first < second) {
          matches++
        }
      }
    }

    const perfect = matches === total
    const remaining = Math.max(
      0,
      Math.ceil((deadline.current - Date.now()) / 1000)
    )

    let earned = Math.round(matches / total * 100)

    if (perfect) {
      earned += remaining * 2
      earned += round * 10
    }

    const newScore = score + earned

    setCorrect(perfect)
    setPoints(earned)
    setScore(newScore)
    setAccuracy(old => old + matches / total)
    setTime(remaining)

    if (newScore > best) {
      setBest(newScore)
      localStorage.setItem('ranked-best', String(newScore))
    }

    setPage('answer')
  }

  useEffect(() => {
    if (page !== 'game') return

    const timer = window.setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil((deadline.current - Date.now()) / 1000)
      )

      setTime(remaining)

      if (remaining === 0) {
        submit()
      }
    }, 100)

    return () => window.clearInterval(timer)
  })

  function next() {
    if (!correct) {
      setPage('end')
      return
    }

    const nextRound = round + 1

    if (nextRound === deck.length) {
      const extension = shuffle(questions)

      if (extension[0] === question) {
        extension.push(extension.shift()!)
      }

      setDeck([...deck, ...extension])
      setRound(nextRound)
      load(extension[0].items)
    } else {
      setRound(nextRound)
      load(deck[nextRound].items)
    }
  }

  function grab(e: PointerEvent<HTMLDivElement>, item: Item) {
    if (page !== 'game' || active.current || e.button !== 0) return

    list.current?.setPointerCapture(e.pointerId)

    active.current = item
    startY.current = e.clientY
    startTop.current = e.currentTarget.getBoundingClientRect().top

    setDragged(item)
    setOffset(0)
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    if (!active.current || !list.current) return

    const item = active.current
    const order = currentItems.current
    const from = order.indexOf(item)
    const cards = Array.from(list.current.children) as HTMLElement[]

    if (from === -1 || !cards[from]) return

    const top = list.current.getBoundingClientRect().top
    const dragTop = startTop.current + e.clientY - startY.current
    const center = dragTop + cards[from].offsetHeight / 2

    let to = from

    for (let i = 0; i < cards.length; i++) {
      const middle = top + cards[i].offsetTop + cards[i].offsetHeight / 2

      if (i > from && center > middle) {
        to = i
      }

      if (i < from && center < middle) {
        to = i
        break
      }
    }

    const targetTop = top + cards[to].offsetTop

    if (from !== to) {
      const updated = [...order]

      updated.splice(from, 1)
      updated.splice(to, 0, item)

      currentItems.current = updated
      setItems(updated)
    }

    setOffset(dragTop - targetTop)
  }

  function release() {
    active.current = null
    setDragged(null)
    setOffset(0)
  }

  function keyboardMove(item: Item, direction: number) {
    if (page !== 'game') return

    const updated = [...currentItems.current]
    const from = updated.indexOf(item)
    const to = from + direction

    if (to < 0 || to >= updated.length) return

    const temp = updated[from]
    updated[from] = updated[to]
    updated[to] = temp

    currentItems.current = updated
    setItems(updated)
  }

  function home() {
    release()
    setPage('home')
  }

  return (
    <div className="site">
      <header>
        <button className="logo" onClick={home}>
          RANKED.
        </button>

        <div className="languages">
          <button
            className={language === 'hu' ? 'selected' : ''}
            onClick={() => setLanguage('hu')}
          >
            HU
          </button>

          <button
            className={language === 'en' ? 'selected' : ''}
            onClick={() => setLanguage('en')}
          >
            EN
          </button>
        </div>
      </header>

      <main>
        {page === 'home' && (
          <section className="home">
            <p className="eyebrow">
              {t('A SORREND SZÁMÍT', 'ORDER MATTERS')}
            </p>

            <h1>RANKED.</h1>

            <p className="intro">
              {t(
                'Rendezd sorba. Ne hibázz. Meddig jutsz?',
                'Put things in order. Make no mistakes. How far can you go?'
              )}
            </p>

            <div className="sample">
              <div>
                <span>01</span>
                {t('Használt Tesla', 'Used Tesla')}
                <i>⠿</i>
              </div>

              <div>
                <span>02</span>
                {t('100 mozijegy', '100 cinema tickets')}
                <i>⠿</i>
              </div>

              <div>
                <span>03</span>
                {t('Egy gramm arany', 'One gram of gold')}
                <i>⠿</i>
              </div>
            </div>

            <button className="primary" onClick={start}>
              {t('Játék indítása', 'Start game')}
              <span>↗</span>
            </button>

            <p className="small">
              {t(
                '30 másodperc. Egy hiba, és vége.',
                '30 seconds. One mistake and it’s over.'
              )}
            </p>

            <div className="record">
              {t('Saját rekord', 'Personal best')}
              <strong>{best}</strong>
            </div>
          </section>
        )}

        {(page === 'game' || page === 'answer') && (
          <section className="game">
            <div className="stats">
              <div>
                {t('KÖR', 'ROUND')}
                <b>{String(round + 1).padStart(2, '0')}</b>
              </div>

              <div>
                {t('PONT', 'SCORE')}
                <b>{score}</b>
              </div>

              <div>
                {t('SOROZAT', 'STREAK')}
                <b>{round + (page === 'answer' && correct ? 1 : 0)}</b>
              </div>
            </div>

            <div className="clock">
              <span>{String(time).padStart(2, '0')}s</span>

              <div className="track">
                <div style={{ width: `${time / 30 * 100}%` }} />
              </div>
            </div>

            <h2>{question[language]}</h2>

            <p className="direction">
              {question.direction === 'desc'
                ? t(
                    'Legnagyobbtól a legkisebbig',
                    'Largest to smallest'
                  )
                : t(
                    'A legrégebbitől a legújabbig',
                    'Oldest to newest'
                  )}
            </p>

            {page === 'game' && (
              <>
                <div
                  className="rank-list"
                  ref={list}
                  onPointerMove={move}
                  onPointerUp={release}
                  onPointerCancel={release}
                  onLostPointerCapture={release}
                >
                  {items.map((item, index) => (
                    <div
                      key={item.hu}
                      className={
                        'rank-card' +
                        (dragged === item ? ' dragging' : '')
                      }
                      style={
                        dragged === item
                          ? { transform: `translateY(${offset}px)` }
                          : undefined
                      }
                      onPointerDown={e => grab(e, item)}
                      tabIndex={0}
                      onKeyDown={e => {
                        if (e.key === 'ArrowUp') {
                          e.preventDefault()
                          keyboardMove(item, -1)
                        }

                        if (e.key === 'ArrowDown') {
                          e.preventDefault()
                          keyboardMove(item, 1)
                        }
                      }}
                    >
                      <span className="position">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {item.image && (
                        <img
                          src={item.image}
                          alt=""
                          draggable={false}
                        />
                      )}

                      <strong>{item[language]}</strong>
                      <span className="grip">⠿</span>
                    </div>
                  ))}
                </div>

                <button className="primary" onClick={submit}>
                  {t('Véglegesítés', 'Submit order')}
                  <span>↵</span>
                </button>

                <p className="small">
                  {t(
                    'Húzd a kártyákat a megfelelő sorrendbe.',
                    'Drag the cards into the correct order.'
                  )}
                </p>
              </>
            )}

            {page === 'answer' && (
              <>
                <div className={'feedback ' + (correct ? 'right' : 'wrong')}>
                  <strong>
                    {correct
                      ? t('Helyes sorrend!', 'Correct order!')
                      : t('Nem talált.', 'Not quite.')}
                  </strong>

                  <span>+{points}</span>
                </div>

                <p className="eyebrow">
                  {t('HELYES SORREND', 'CORRECT ORDER')}
                </p>

                <div className="rank-list">
                  {question.items.map((item, index) => (
                    <div className="rank-card solution" key={item.hu}>
                      <span className="position">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {item.image && (
                        <img src={item.image} alt="" draggable={false} />
                      )}

                      <strong>{item[language]}</strong>
                      <span className="value">{item.value}</span>
                    </div>
                  ))}
                </div>

                {!correct && (
                  <div className="your-order">
                    <p className="eyebrow">
                      {t('A TE SORRENDED', 'YOUR ORDER')}
                    </p>

                    {items.map((item, index) => (
                      <div key={item.hu}>
                        <span>{index + 1}. {item[language]}</span>

                        <span>
                          {item === question.items[index] ? '✓' : '×'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                {question.note && (
                  <p className="small">{question.note}</p>
                )}

                <button className="primary" onClick={next}>
                  {correct
                    ? t('Következő kör', 'Next round')
                    : t('Eredmény', 'Results')}
                  <span>↗</span>
                </button>
              </>
            )}
          </section>
        )}

        {page === 'end' && (
          <section className="end">
            <p className="eyebrow">
              {t('JÁTÉK VÉGE', 'GAME OVER')}
            </p>

            <h2>{t('Ennyi volt.', 'That’s it.')}</h2>

            <div className="big-score">
              {score}
              <small>{t('pont', 'points')}</small>
            </div>

            <div className="end-stats">
              <div>
                {t('Hibátlan kör', 'Perfect rounds')}
                <b>{round}</b>
              </div>

              <div>
                {t('Pontosság', 'Accuracy')}
                <b>{Math.round(accuracy / (round + 1) * 100)}%</b>
              </div>

              <div>
                {t('Rekord', 'Best')}
                <b>{best}</b>
              </div>
            </div>

            <button className="primary" onClick={start}>
              {t('Újra játszom', 'Play again')}
              <span>↗</span>
            </button>

            <button className="back" onClick={home}>
              {t('Vissza a főoldalra', 'Back to home')}
            </button>
          </section>
        )}
      </main>

      <footer>
        <span>RANKED / 01</span>
        <span>{t('Gondolkodj gyorsan.', 'Think fast.')}</span>
      </footer>
    </div>
  )
}

export default App
