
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

function App() {
  const [language, setLanguage] = useState<Language>('hu')
  const [page, setPage] = useState('home')
  const [showRules, setShowRules] = useState(false)
  const [deck, setDeck] = useState(() => shuffle(questions))
  const [round, setRound] = useState(0)
  const [items, setItems] = useState<Item[]>([])
  const [time, setTime] = useState(30)
  const [score, setScore] = useState(0)
  const [best, setBest] = useState(
    () => Number(localStorage.getItem('ranked-v11-best')) || 0
  )
  const [streak, setStreak] = useState(0)
  const [perfectRounds, setPerfectRounds] = useState(0)
  const [correct, setCorrect] = useState(false)
  const [points, setPoints] = useState(0)
  const [accuracy, setAccuracy] = useState(0)
  const [roundAccuracy, setRoundAccuracy] = useState(0)
  const [speedBonus, setSpeedBonus] = useState(0)
  const [streakBonus, setStreakBonus] = useState(0)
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
  const gameOver = !correct && round >= 5

  function t(hu: string, en: string) {
    return language === 'hu' ? hu : en
  }

  function load(original: Item[]) {
    let mixed = shuffle(original)

    if (mixed.every((item, i) => item === original[i])) {
      mixed = [...mixed.slice(1), mixed[0]]
    }

    currentItems.current = mixed
    active.current = null
    locked.current = false
    deadline.current = Date.now() + 30000

    setItems(mixed)
    setTime(30)
    setDragged(null)
    setOffset(0)
    setShowRules(false)
    setPage('game')
  }

  function start() {
    const newDeck = shuffle(questions)

    setDeck(newDeck)
    setRound(0)
    setScore(0)
    setStreak(0)
    setPerfectRounds(0)
    setPoints(0)
    setAccuracy(0)
    setRoundAccuracy(0)
    setSpeedBonus(0)
    setStreakBonus(0)
    setCorrect(false)

    load(newDeck[0].items)
  }

  function submit() {
    if (locked.current || page !== 'game') return

    locked.current = true
    active.current = null

    setDragged(null)
    setOffset(0)
    setShowRules(false)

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

    const ratio = matches / total
    const perfect = matches === total

    const remaining = Math.max(
      0,
      Math.ceil((deadline.current - Date.now()) / 1000)
    )

    let earned = 0
    let speed = 0
    let bonus = 0

    if (perfect) {
      earned = 3

      if (deadline.current - Date.now() >= 20000) {
        speed = 1
      }

      if ((streak + 1) % 3 === 0) {
        bonus = 1
      }

      setStreak(streak + 1)
      setPerfectRounds(old => old + 1)
    } else {
      if (ratio >= 0.75) {
        earned = 2
      } else if (ratio >= 0.5) {
        earned = 1
      }

      setStreak(0)
    }

    earned += speed + bonus

    const newScore = score + earned

    setSpeedBonus(speed)
    setStreakBonus(bonus)
    setCorrect(perfect)
    setPoints(earned)
    setScore(newScore)
    setAccuracy(old => old + ratio)
    setRoundAccuracy(Math.round(ratio * 100))
    setTime(remaining)

    if (newScore > best) {
      setBest(newScore)
      localStorage.setItem('ranked-v11-best', String(newScore))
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

  useEffect(() => {
    function closeRules(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setShowRules(false)
      }
    }

    window.addEventListener('keydown', closeRules)

    return () => {
      window.removeEventListener('keydown', closeRules)
    }
  }, [])

  function next() {
    if (gameOver) {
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
    if (
      page !== 'game' ||
      active.current ||
      e.button !== 0 ||
      !e.isPrimary
    ) return

    e.preventDefault()

    list.current?.setPointerCapture(e.pointerId)

    active.current = item
    startY.current = e.clientY
    startTop.current = e.currentTarget.getBoundingClientRect().top

    setDragged(item)
    setOffset(0)
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    if (!active.current || !list.current || !e.isPrimary) return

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
      const middle =
        top + cards[i].offsetTop + cards[i].offsetHeight / 2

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
    setShowRules(false)
    setPage('home')
  }

  function rating() {
    if (score >= 50) return t('Legenda', 'Legend')
    if (score >= 35) return t('Mester', 'Master')
    if (score >= 20) return t('Profi', 'Expert')
    if (score >= 10) return t('Haladó', 'Advanced')
    if (score >= 5) return t('Átlagos', 'Average')
    return t('Kezdő', 'Beginner')
  }

  function itemValue(item: Item) {
    if (language === 'en') return item.value

    return item.value
      .replace('billion', 'milliárd')
      .replace('years', 'év')
      .replace('year', 'év')
      .replace('days', 'nap')
      .replace('BC', 'Kr. e.')
      .replace('AD', 'Kr. u.')
  }

  return (
    <div className="site">
      <header>
        <button className="logo" onClick={home}>
          RANKED.
        </button>

        <nav>
          <button
            className="rules-link"
            onClick={() => setShowRules(true)}
          >
            {t('Játékszabályok', 'How to play')}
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
        </nav>
      </header>

      {showRules && (
        <div
          className="rules-background"
          onClick={() => setShowRules(false)}
        >
          <section
            className="rules-panel"
            role="dialog"
            aria-modal="true"
            aria-label={t('Játékszabályok', 'How to play')}
            onClick={e => e.stopPropagation()}
          >
            <div className="rules-heading">
              <h2>{t('Játékszabályok', 'How to play')}</h2>

              <button
                aria-label={t('Bezárás', 'Close')}
                onClick={() => setShowRules(false)}
              >
                ×
              </button>
            </div>

            <ol>
              <li>
                {t(
                  'Húzd a kártyákat a megfelelő sorrendbe.',
                  'Drag the cards into the correct order.'
                )}
              </li>

              <li>
                {t(
                  'Kérdésenként 30 másodperced van.',
                  'You have 30 seconds per question.'
                )}
              </li>

              <li>
                {t(
                  'Az első öt kérdésnél akkor is továbbjutsz, ha hibázol.',
                  'You advance through the first five questions even if you make mistakes.'
                )}
              </li>

              <li>
                {t(
                  'A hatodik kérdéstől az első hibás sorrend lezárja a játékot.',
                  'From question six, your first incorrect answer ends the game.'
                )}
              </li>

              <li>
                {t(
                  'Az idő lejártakor a válaszod automatikusan véglegesítésre kerül. A szabályok megnyitása nem állítja meg az időt.',
                  'Your answer is submitted when time runs out. Opening the rules does not pause the timer.'
                )}
              </li>
            </ol>

            <h3>{t('Pontozás', 'Scoring')}</h3>

            <div className="rules-score">
              <div>
                <span>
                  {t('Hibátlan sorrend', 'Perfect order')}
                </span>
                <b>+3</b>
              </div>

              <div>
                <span>
                  {t('Legalább 75% pontosság', 'At least 75% accuracy')}
                </span>
                <b>+2</b>
              </div>

              <div>
                <span>
                  {t('Legalább 50% pontosság', 'At least 50% accuracy')}
                </span>
                <b>+1</b>
              </div>

              <div>
                <span>{t('50% alatt', 'Below 50%')}</span>
                <b>0</b>
              </div>

              <div>
                <span>
                  {t(
                    'Hibátlan válasz 10 mp alatt',
                    'Perfect answer within 10 seconds'
                  )}
                </span>
                <b>+1</b>
              </div>

              <div>
                <span>
                  {t(
                    'Minden harmadik hibátlan kör egymás után',
                    'Every third consecutive perfect round'
                  )}
                </span>
                <b>+1</b>
              </div>
            </div>

            <p className="small">
              {t(
                'A pontosságot az egymáshoz képest helyesen elhelyezett elempárok alapján számoljuk.',
                'Accuracy is calculated from correctly ordered pairs of items.'
              )}
            </p>

            <button
              className="primary"
              onClick={() => setShowRules(false)}
            >
              {t('Értem', 'Got it')}
            </button>
          </section>
        </div>
      )}

      <main>
        {page === 'home' && (
          <section className="home">
            <p className="eyebrow">
              {t('A SORREND SZÁMÍT', 'ORDER MATTERS')}
            </p>

            <h1>RANKED.</h1>

            <p className="intro">
              {t(
                'Rendezd sorba. Gondolkodj gyorsan. Meddig jutsz?',
                'Put things in order. Think fast. How far can you go?'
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
                {t('0,25 gramm arany', '0.25 grams of gold')}
                <i>⠿</i>
              </div>
            </div>

            <button className="primary" onClick={start}>
              {t('Játék indítása', 'Start game')}
              <span>↗</span>
            </button>

            <p className="small">
              {t(
                '30 másodperc kérdésenként. Öt garantált kör.',
                '30 seconds per question. Five guaranteed rounds.'
              )}
            </p>

            <div className="record">
              {t('Saját rekord', 'Personal best')}
              <strong>{best}</strong>
            </div>

            <div className="online">
              <p className="eyebrow">
                {t('ONLINE JÁTÉKMÓD', 'MULTIPLAYER')}
              </p>

              <h3>
                {t(
                  'Játszanál mások ellen is?',
                  'Want to play against others?'
                )}
              </h3>

              <p>
                {t(
                  'Ha érdekelne egy online, többjátékos verzió, írj erre az e-mail-címre:',
                  'Interested in an online multiplayer version? Send me an email:'
                )}
              </p>

              <a href="mailto:tothsbenedek@gmail.com?subject=RANKED%20Online">
                tothsbenedek@gmail.com
              </a>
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
                <b>{streak}</b>
              </div>
            </div>

            <div className="round-type">
              {round < 5
                ? t(
                    `Garantált kör ${round + 1}/5`,
                    `Guaranteed round ${round + 1}/5`
                  )
                : t('Kieséses szakasz', 'Sudden death')}
            </div>

            {page === 'game' && (
              <div className={'clock' + (time <= 5 ? ' urgent' : '')}>
                <span>{String(time).padStart(2, '0')}s</span>

                <div className="track">
                  <div style={{ width: `${time / 30 * 100}%` }} />
                </div>
              </div>
            )}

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
                    'Fogd meg a kártyákat, és húzd őket a helyükre.',
                    'Grab the cards and drag them into place.'
                  )}
                </p>
              </>
            )}

            {page === 'answer' && (
              <>
                <div className={'feedback ' + (correct ? 'right' : 'wrong')}>
                  <div>
                    <h3>
                      {correct
                        ? t('Helyes sorrend.', 'Correct order.')
                        : t('Nem talált.', 'Not quite.')}
                    </h3>

                    <p>
                      {t('Pontosság', 'Accuracy')}: {roundAccuracy}%
                    </p>
                  </div>

                  <strong>+{points}</strong>
                </div>

                {!correct && round < 5 && (
                  <p className="continue-note">
                    {t(
                      'Ez még nem kiesés. Folytathatod a játékot.',
                      'You are still in the game. Keep going.'
                    )}
                  </p>
                )}

                <h3 className="solution-title">
                  {t('A helyes sorrend', 'The correct order')}
                </h3>

                <div className="rank-list">
                  {question.items.map((item, index) => (
                    <div className="rank-card solution" key={item.hu}>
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

                      <div className="solution-content">
                        <strong>{item[language]}</strong>

                        <span className="value">
                          {itemValue(item)}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {question.note && (
                  <p className="small">{question.note}</p>
                )}

                <div className="points-summary">
                  <div>
                    <span>
                      {t('Válaszért kapott pont', 'Answer points')}
                    </span>
                    <b>+{points - speedBonus - streakBonus}</b>
                  </div>

                  {speedBonus > 0 && (
                    <div>
                      <span>
                        {t('Gyorsasági bónusz', 'Speed bonus')}
                      </span>
                      <b>+{speedBonus}</b>
                    </div>
                  )}

                  {streakBonus > 0 && (
                    <div>
                      <span>
                        {t('Sorozatbónusz', 'Streak bonus')}
                      </span>
                      <b>+{streakBonus}</b>
                    </div>
                  )}
                </div>

                {!correct && (
                  <div className="your-order">
                    <h3>{t('A te sorrended', 'Your order')}</h3>

                    {items.map((item, index) => (
                      <div key={item.hu}>
                        <span>
                          {index + 1}. {item[language]}
                        </span>

                        <span
                          className={
                            item === question.items[index]
                              ? 'right'
                              : 'wrong'
                          }
                        >
                          {item === question.items[index] ? '✓' : '×'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <button className="primary" onClick={next}>
                  {gameOver
                    ? t('Eredmény megtekintése', 'View results')
                    : t('Következő kérdés', 'Next question')}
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

            <h2>{rating()}</h2>

            <div className="big-score">
              {score}
              <small>{t('pont', 'points')}</small>
            </div>

            <div className="end-stats">
              <div>
                {t('Megválaszolt kérdések', 'Questions answered')}
                <b>{round + 1}</b>
              </div>

              <div>
                {t('Hibátlan körök', 'Perfect rounds')}
                <b>{perfectRounds}</b>
              </div>

              <div>
                {t('Átlagos pontosság', 'Average accuracy')}
                <b>
                  {Math.round(accuracy / (round + 1) * 100)}%
                </b>
              </div>

              <div>
                {t('Saját rekord', 'Personal best')}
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
        <span>RANKED </span>
        <span>{t('Gondolkodj gyorsan.', 'Think fast.')}</span>
      </footer>
    </div>
  )
}

export default App
