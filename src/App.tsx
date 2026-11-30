
import { useState, useEffect, useRef } from 'react'
import type { PointerEvent } from 'react'
import { makeQuestion, shuffle } from './questions'
import type { Category, Question, Item, Language } from './questions'
import Rocket from './Rocket'
import './App.css'

const CONTACT_EMAIL = 'tothsebendek@gmail.com'

const categories: Category[] = ['general', 'math', 'pop']

const categoryNames = {
  general: { hu: 'Alapműveltség', en: 'General knowledge' },
  math: { hu: 'Matematika', en: 'Mathematics' },
  pop: { hu: 'Popkultúra', en: 'Pop culture' }
}

const categoryIcons = {
  general: '◎',
  math: '×',
  pop: '♫'
}

const categoryDescriptions = {
  general: {
    hu: 'A világ, történelem, tudomány.',
    en: 'The world, history and science.'
  },
  math: {
    hu: 'Számok, logika és gyors gondolkodás.',
    en: 'Numbers, logic and quick thinking.'
  },
  pop: {
    hu: 'Zene, filmek és videojátékok.',
    en: 'Music, movies and video games.'
  }
}

type Mode = Category | 'endless'
type Page = 'welcome' | 'home' | 'levels' | 'game' | 'answer' | 'result' | 'launch'

type Attempt = {
  score: number
  accuracy: number
  seconds: number
  passed: boolean
  tries: number
}

type Profile = {
  name: string
  language: Language
  progress: Record<Category, number>
  attempts: Record<string, Attempt>
  best: number
  games: number
  totalPoints: number
}

function readProfile(): Profile {
  const empty: Profile = {
    name: '',
    language: 'hu',
    progress: { general: 0, math: 0, pop: 0 },
    attempts: {},
    best: 0,
    games: 0,
    totalPoints: 0
  }

  try {
    const saved = localStorage.getItem('ranked-profile')

    if (!saved) return empty

    const data = JSON.parse(saved)

    return {
      ...empty,
      ...data,
      progress: { ...empty.progress, ...data.progress }
    }
  } catch {
    return empty
  }
}

function timeLimit(mode: Mode, level: number) {
  if (mode === 'endless') return 30
  if (level <= 3) return 35
  if (level <= 6) return 30
  if (level <= 9) return 25
  return 20
}

function App() {
  const [profile, setProfile] = useState(readProfile)
  const [page, setPage] = useState<Page>(
    profile.name ? 'home' : 'welcome'
  )

  const [name, setName] = useState(profile.name)
  const [mode, setMode] = useState<Mode>('endless')
  const [category, setCategory] = useState<Category>('general')
  const [level, setLevel] = useState(1)

  const [question, setQuestion] = useState<Question | null>(null)
  const [items, setItems] = useState<Item[]>([])
  const [round, setRound] = useState(1)
  const [time, setTime] = useState(30)
  const [limit, setLimit] = useState(30)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [perfect, setPerfect] = useState(0)
  const [accuracy, setAccuracy] = useState(0)
  const [totalSeconds, setTotalSeconds] = useState(0)
  const [roundAccuracy, setRoundAccuracy] = useState(0)
  const [points, setPoints] = useState(0)
  const [correct, setCorrect] = useState(false)
  const [speedBonus, setSpeedBonus] = useState(0)
  const [streakBonus, setStreakBonus] = useState(0)
  const [passed, setPassed] = useState(false)
  const [previous, setPrevious] = useState<Attempt | null>(null)
  const [rules, setRules] = useState(false)
  const [countdown, setCountdown] = useState(3)
  const [launching, setLaunching] = useState(false)

  const [dragged, setDragged] = useState<Item | null>(null)
  const [offset, setOffset] = useState(0)

  const list = useRef<HTMLDivElement>(null)
  const active = useRef<Item | null>(null)
  const startY = useRef(0)
  const startTop = useRef(0)
  const order = useRef<Item[]>([])
  const deadline = useRef(0)
  const locked = useRef(false)
  const usedQuestions = useRef<Question[]>([])
  const finished = useRef(false)

  const language = profile.language

  function t(hu: string, en: string) {
    return language === 'hu' ? hu : en
  }

  useEffect(() => {
    try {
      localStorage.setItem('ranked-profile', JSON.stringify(profile))
    } catch {
      return
    }
  }, [profile])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [page])

  useEffect(() => {
    document.documentElement.lang = language
  }, [language])

  function changeLanguage(value: Language) {
    setProfile(old => ({ ...old, language: value }))
  }

  function saveName() {
    const value = name.trim().slice(0, 24)

    if (!value) return

    setProfile(old => ({ ...old, name: value }))
    setPage('home')
  }

  function openCategory(value: Category) {
    setCategory(value)
    setPage('levels')
  }

  function loadQuestion(
    selectedMode: Mode,
    selectedLevel: number,
    nextRound: number
  ) {
    const difficulty = selectedMode === 'endless'
      ? Math.min(10, Math.ceil(nextRound / 2))
      : selectedLevel

    const q = makeQuestion(
      selectedMode,
      difficulty,
      usedQuestions.current
    )

    usedQuestions.current.push(q)

    const count = selectedMode === 'endless'
      ? Math.min(5, 3 + Math.floor((nextRound - 1) / 3))
      : selectedLevel <= 3 ? 3 : selectedLevel <= 6 ? 4 : 5

    const chosen = shuffle(q.items)
      .slice(0, count)
      .sort((a, b) => q.items.indexOf(a) - q.items.indexOf(b))

    const currentQuestion = { ...q, items: chosen }

    let mixed = shuffle(chosen)

    if (mixed.every((item, i) => item === chosen[i])) {
      mixed = [...mixed.slice(1), mixed[0]]
    }

    const seconds = timeLimit(selectedMode, selectedLevel)

    order.current = mixed
    active.current = null
    locked.current = false
    deadline.current = Date.now() + seconds * 1000

    setQuestion(currentQuestion)
    setItems(mixed)
    setRound(nextRound)
    setLimit(seconds)
    setTime(seconds)
    setDragged(null)
    setOffset(0)
    setRules(false)
    setPage('game')
  }

  function start(selectedMode: Mode, selectedLevel = 1) {
    setMode(selectedMode)
    setLevel(selectedLevel)
    setScore(0)
    setStreak(0)
    setPerfect(0)
    setAccuracy(0)
    setTotalSeconds(0)
    setPoints(0)
    setPassed(false)
    setCorrect(false)
    setPrevious(null)
    setLaunching(false)
    setCountdown(3)

    usedQuestions.current = []
    finished.current = false

    loadQuestion(selectedMode, selectedLevel, 1)
  }

  function submit() {
    if (page !== 'game' || locked.current || !question) return

    locked.current = true
    active.current = null
    setDragged(null)
    setOffset(0)
    setRules(false)

    const answer = order.current
    const total = answer.length * (answer.length - 1) / 2

    let matches = 0

    for (let i = 0; i < answer.length; i++) {
      for (let j = i + 1; j < answer.length; j++) {
        if (
          question.items.indexOf(answer[i]) <
          question.items.indexOf(answer[j])
        ) {
          matches++
        }
      }
    }

    const ratio = matches / total
    const isCorrect = matches === total

    const remaining = Math.max(
      0,
      Math.min(limit, Math.ceil((deadline.current - Date.now()) / 1000))
    )

    const elapsed = limit - remaining

    let earned = 0
    let speed = 0
    let bonus = 0

    if (isCorrect) {
      earned = 3

      if (elapsed < 10 || deadline.current - Date.now() >= (limit - 10) * 1000) {
        speed = 1
      }

      if ((streak + 1) % 3 === 0) {
        bonus = 1
      }

      setStreak(old => old + 1)
      setPerfect(old => old + 1)
    } else {
      earned = ratio >= 0.75 ? 2 : ratio >= 0.5 ? 1 : 0
      setStreak(0)
    }

    earned += speed + bonus

    setSpeedBonus(speed)
    setStreakBonus(bonus)
    setPoints(earned)
    setScore(old => old + earned)
    setAccuracy(old => old + ratio)
    setTotalSeconds(old => old + elapsed)
    setRoundAccuracy(Math.round(ratio * 100))
    setCorrect(isCorrect)
    setTime(remaining)

    if (mode === 'endless') {
      setProfile(old => ({
        ...old,
        best: Math.max(old.best, score + earned)
      }))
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

      if (remaining === 0) submit()
    }, 100)

    return () => window.clearInterval(timer)
  })

  useEffect(() => {
    if (page !== 'launch') return

    if (countdown > 0) {
      const timer = window.setTimeout(
        () => setCountdown(old => old - 1),
        1000
      )

      return () => window.clearTimeout(timer)
    }

    setLaunching(true)
  }, [page, countdown])

  useEffect(() => {
    if (!rules) return

    function close(e: KeyboardEvent) {
      if (e.key === 'Escape') setRules(false)
    }

    window.addEventListener('keydown', close)

    return () => window.removeEventListener('keydown', close)
  }, [rules])

  const target = level

  const ends = mode === 'endless'
    ? round >= 6 && !correct
    : !correct || round >= target

  function finish(success: boolean) {
    if (finished.current) return

    finished.current = true
    setPassed(success)

    const key = `${mode}-${level}`
    const oldAttempt = profile.attempts[key]

    setPrevious(oldAttempt || null)

    const result: Attempt = {
      score,
      accuracy: Math.round(accuracy / round * 100),
      seconds: totalSeconds / round,
      passed: success,
      tries: (oldAttempt?.tries || 0) + 1
    }

    setProfile(old => {
      const progress = { ...old.progress }

      if (mode !== 'endless' && success) {
        progress[mode] = Math.max(progress[mode], level)
      }

      return {
        ...old,
        progress,
        games: old.games + 1,
        totalPoints: old.totalPoints + score,
        attempts: { ...old.attempts, [key]: result },
        best: mode === 'endless' ? Math.max(old.best, score) : old.best
      }
    })

    setPage('result')
  }

  function next() {
    if (ends) {
      finish(mode !== 'endless' && correct && round >= target)
    } else {
      loadQuestion(mode, level, round + 1)
    }
  }

  function grab(e: PointerEvent<HTMLDivElement>, item: Item) {
    if (
      page !== 'game' ||
      locked.current ||
      active.current ||
      e.button !== 0 ||
      !e.isPrimary
    ) return

    e.preventDefault()

    active.current = item
    startY.current = e.clientY
    startTop.current = e.currentTarget.getBoundingClientRect().top

    list.current?.setPointerCapture(e.pointerId)

    setDragged(item)
    setOffset(0)
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    if (!active.current || !list.current || !e.isPrimary) return

    const item = active.current
    const current = order.current
    const from = current.indexOf(item)
    const cards = Array.from(list.current.children) as HTMLElement[]

    if (!cards[from]) return

    const top = list.current.getBoundingClientRect().top
    const dragTop = startTop.current + e.clientY - startY.current
    const center = dragTop + cards[from].offsetHeight / 2

    let to = from

    for (let i = 0; i < cards.length; i++) {
      const middle = top + cards[i].offsetTop + cards[i].offsetHeight / 2

      if (i < from && center < middle) {
        to = i
        break
      }

      if (i > from && center > middle) {
        to = i
      }
    }

    const targetTop = top + cards[to].offsetTop

    if (from !== to) {
      const updated = [...current]
      updated.splice(from, 1)
      updated.splice(to, 0, item)

      order.current = updated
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
    if (page !== 'game' || locked.current || active.current) return

    const updated = [...order.current]
    const from = updated.indexOf(item)
    const to = from + direction

    if (to < 0 || to >= updated.length) return

    ;[updated[from], updated[to]] = [updated[to], updated[from]]

    order.current = updated
    setItems(updated)
  }

  function goHome() {
    release()
    setRules(false)
    setPage('home')
  }

  function quit() {
    if (page === 'game' || page === 'answer') {
      const accepted = window.confirm(
        t('Biztosan kilépsz ebből a menetből?', 'Leave this game?')
      )

      if (!accepted) return
    }

    goHome()
  }

  const completed = categories.reduce(
    (sum, current) => sum + profile.progress[current],
    0
  )

  return (
    <div className="site">
      <header className="header">
        <button className="logo" onClick={quit} disabled={page === 'welcome'}>
          RANKED<span>.</span>
        </button>

        <nav>
          <button className="text-button" onClick={() => setRules(true)}>
            {t('Játékszabályok', 'How to play')}
          </button>

          <div className="languages">
            <button
              className={language === 'hu' ? 'selected' : ''}
              onClick={() => changeLanguage('hu')}
            >
              HU
            </button>

            <button
              className={language === 'en' ? 'selected' : ''}
              onClick={() => changeLanguage('en')}
            >
              EN
            </button>
          </div>
        </nav>
      </header>

      {rules && (
        <div className="overlay" onClick={() => setRules(false)}>
          <section
            className="rules-panel"
            role="dialog"
            aria-modal="true"
            aria-label={t('Játékszabályok', 'How to play')}
            onClick={e => e.stopPropagation()}
          >
            <div className="panel-heading">
              <h2>{t('Játékszabályok', 'How to play')}</h2>
              <button onClick={() => setRules(false)}>×</button>
            </div>

            <p>
              {t(
                'Húzd egymás fölé a kártyákat a megfelelő sorrendben. Az idő lejártakor a válaszod automatikusan véglegesítésre kerül.',
                'Drag the cards into the correct order. Your answer is automatically submitted when time runs out.'
              )}
            </p>

            <h3>{t('Kampány', 'Campaign')}</h3>

            <p>
              {t(
                'Mindhárom kategóriában 10 szint vár. Egy szinten annyi hibátlan kérdés kell, amennyi a szint száma. Minden sikeres új szinttel épül a rakéta.',
                'Each category has 10 levels. Complete as many perfect answers as the level number. Every newly completed level builds the rocket.'
              )}
            </p>

            <h3>{t('Végtelen mód', 'Endless mode')}</h3>

            <p>
              {t(
                'Az első öt kérdés garantált. A hatodik kérdéstől az első hiba lezárja a menetet.',
                'The first five questions are guaranteed. From question six, the first mistake ends the run.'
              )}
            </p>

            <h3>{t('Pontozás', 'Scoring')}</h3>

            {[
              [t('Hibátlan sorrend', 'Perfect order'), '+3'],
              [t('Legalább 75% pontosság', 'At least 75% accuracy'), '+2'],
              [t('Legalább 50% pontosság', 'At least 50% accuracy'), '+1'],
              [t('50% alatt', 'Below 50%'), '0'],
              [t('Hibátlan válasz 10 mp-en belül', 'Perfect answer within 10 seconds'), '+1'],
              [t('Minden harmadik hibátlan kör egymás után', 'Every third consecutive perfect round'), '+1']
            ].map(([label, value]) => (
              <div className="detail-row" key={label}>
                <span>{label}</span>
                <b>{value}</b>
              </div>
            ))}

            <p className="muted">
              {t(
                'A pontosság a helyes sorrendű elempárok aránya. A szabályok megnyitása nem állítja meg az időt.',
                'Accuracy is based on correctly ordered pairs. Opening these rules does not pause the timer.'
              )}
            </p>

            <button className="primary" onClick={() => setRules(false)}>
              {t('Értem', 'Got it')}
            </button>
          </section>
        </div>
      )}

      <main>
        {page === 'welcome' && (
          <section className="welcome enter">
            <div className="welcome-art">
              <Rocket progress={10} launching={false} />
            </div>

            <div className="welcome-content">
              <span className="eyebrow">
                {t('KEZDŐDIK A KÜLDETÉS', 'THE MISSION BEGINS')}
              </span>

              <h1>
                {t('Készen állsz?', 'Ready for lift-off?')}
              </h1>

              <p>
                {t(
                  'Rangsorolj, teljesítsd a pályákat, és építsd meg a saját rakétádat.',
                  'Rank, complete levels and build your own rocket.'
                )}
              </p>

              <form onSubmit={e => {
                e.preventDefault()
                saveName()
              }}>
                <label htmlFor="player-name">
                  {t('Hogy hívnak?', 'What is your name?')}
                </label>

                <input
                  id="player-name"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  placeholder={t('A neved', 'Your name')}
                  maxLength={24}
                  autoFocus
                  required
                />

                <button className="primary" disabled={!name.trim()}>
                  {t('Kezdjük!', 'Let’s go!')}
                  <span>→</span>
                </button>
              </form>
            </div>
          </section>
        )}

        {page === 'home' && (
          <section className="home enter">
            <div className="home-heading">
              <div>
                <span className="eyebrow">
                  {t('KÜLDETÉSIRÁNYÍTÁS', 'MISSION CONTROL')}
                </span>

                <h1>{t('Szia', 'Hello')}, {profile.name}.</h1>

                <p>
                  {t('Ma meddig jutsz?', 'How far will you go today?')}
                </p>
              </div>

              <button
                className="text-button"
                onClick={() => {
                  setName(profile.name)
                  setPage('welcome')
                }}
              >
                {t('Név módosítása', 'Edit name')}
              </button>
            </div>

            <div className="home-stats">
              <div>
                <strong>{completed}<small>/30</small></strong>
                <span>{t('Teljesített pálya', 'Completed levels')}</span>
              </div>

              <div>
                <strong>{profile.best}</strong>
                <span>{t('Végtelen rekord', 'Endless record')}</span>
              </div>

              <div>
                <strong>{profile.games}</strong>
                <span>{t('Befejezett menet', 'Finished games')}</span>
              </div>
            </div>

            <div className="endless-card">
              <div>
                <span className="eyebrow">
                  {t('SZABAD JÁTÉK', 'FREE PLAY')}
                </span>

                <h2>{t('Végtelen', 'Endless')}</h2>

                <p>
                  {t(
                    'Vegyes kérdések. Öt garantált kör. Döntsd meg a rekordodat!',
                    'Mixed questions. Five guaranteed rounds. Beat your record!'
                  )}
                </p>

                <button className="primary" onClick={() => start('endless')}>
                  {t('Játék indítása', 'Start game')}
                  <span>→</span>
                </button>
              </div>

              <div className="infinity">∞</div>
            </div>

            <div className="section-heading">
              <h2>{t('Válassz küldetést', 'Choose your mission')}</h2>
              <span>01 — 03</span>
            </div>

            <div className="category-grid">
              {categories.map((current, index) => (
                <button
                  className={`category-card category-${current}`}
                  key={current}
                  onClick={() => openCategory(current)}
                >
                  <div className="category-top">
                    <span>0{index + 1}</span>

                    <span className="category-symbol">
                      {categoryIcons[current]}
                    </span>
                  </div>

                  <h3>{categoryNames[current][language]}</h3>
                  <p>{categoryDescriptions[current][language]}</p>

                  <div className="mini-progress">
                    {Array.from({ length: 10 }, (_, i) => (
                      <span
                        key={i}
                        className={i < profile.progress[current] ? 'filled' : ''}
                      />
                    ))}
                  </div>

                  <div className="category-bottom">
                    <span>{profile.progress[current]}/10</span>
                    <span>→</span>
                  </div>
                </button>
              ))}
            </div>

            <div className="online">
              <div>
                <h3>
                  {t('Játszanál a barátaiddal?', 'Want to play with friends?')}
                </h3>

                <p>
                  {t(
                    'Ha érdekelne egy online játékmód, írj nekem!',
                    'Interested in online multiplayer? Send me an email!'
                  )}
                </p>
              </div>

              <a href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL} ↗
              </a>
            </div>
          </section>
        )}

        {page === 'levels' && (
          <section className="levels enter">
            <button className="back" onClick={goHome}>
              ← {t('Főoldal', 'Home')}
            </button>

            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  {t('KÜLDETÉS', 'MISSION')} 0{categories.indexOf(category) + 1}
                </span>

                <h1>{categoryNames[category][language]}</h1>
              </div>
            </div>

            <div className="mission-layout">
              <div className="level-panel">
                <h2>{t('Pályák', 'Levels')}</h2>

                <p className="muted">
                  {t(
                    'Teljesítsd a pályákat, hogy felépüljön a rakéta.',
                    'Complete the levels to build your rocket.'
                  )}
                </p>

                <div className="level-grid">
                  {Array.from({ length: 10 }, (_, i) => {
                    const number = i + 1
                    const done = number <= profile.progress[category]
                    const available = number <= profile.progress[category] + 1
                    const attempt = profile.attempts[`${category}-${number}`]

                    return (
                      <button
                        key={number}
                        disabled={!available}
                        className={
                          'level-button' +
                          (done ? ' done' : '') +
                          (!done && available ? ' current' : '')
                        }
                        onClick={() => start(category, number)}
                        aria-label={`${t('Szint', 'Level')} ${number}`}
                      >
                        <strong>{String(number).padStart(2, '0')}</strong>

                        <span>
                          {done ? '✓' : available ? '→' : '·'}
                        </span>

                        <small>
                          {number} {t('kérdés', 'questions')}
                        </small>

                        {attempt && (
                          <small>{attempt.score} {t('pont', 'pts')}</small>
                        )}
                      </button>
                    )
                  })}
                </div>

                <button
                  className="primary"
                  onClick={() => {
                    if (profile.progress[category] === 10) {
                      setCountdown(3)
                      setLaunching(false)
                      setPage('launch')
                    } else {
                      start(category, profile.progress[category] + 1)
                    }
                  }}
                >
                  {profile.progress[category] === 10
                    ? t('Rakéta indítása', 'Launch rocket')
                    : t('Következő pálya', 'Next level')}
                  <span>→</span>
                </button>
              </div>

              <aside className="rocket-panel">
                <div className="rocket-heading">
                  <span>{t('RAKÉTAÉPÍTÉS', 'ROCKET BUILD')}</span>
                  <strong>{profile.progress[category] * 10}%</strong>
                </div>

                <Rocket
                  progress={profile.progress[category]}
                  launching={false}
                />

                <p>
                  {profile.progress[category] === 10
                    ? t('Felszállásra készen!', 'Ready for launch!')
                    : t(
                        `${10 - profile.progress[category]} szint van hátra a kilövésig.`,
                        `${10 - profile.progress[category]} levels left until launch.`
                      )}
                </p>
              </aside>
            </div>
          </section>
        )}

        {(page === 'game' || page === 'answer') && question && (
          <section className="game enter">
            <div className="game-top">
              <button className="back" onClick={quit}>
                ← {t('Kilépés', 'Exit')}
              </button>

              <span>
                {mode === 'endless'
                  ? t('VÉGTELEN', 'ENDLESS')
                  : `${categoryNames[mode][language]} / ${t('Szint', 'Level')} ${level}`}
              </span>
            </div>

            <div className="game-stats">
              <div>
                <span>{t('KÖR', 'ROUND')}</span>

                <strong>
                  {round}
                  {mode !== 'endless' && <small>/{target}</small>}
                </strong>
              </div>

              <div>
                <span>{t('PONT', 'SCORE')}</span>
                <strong>{score}</strong>
              </div>

              <div>
                <span>{t('SOROZAT', 'STREAK')}</span>
                <strong>{streak}</strong>
              </div>
            </div>

            {mode === 'endless' && (
              <p className="phase">
                {round <= 5
                  ? t(`Garantált kör ${round}/5`, `Guaranteed round ${round}/5`)
                  : t('Kieséses szakasz', 'Sudden death')}
              </p>
            )}

            {page === 'game' && (
              <div className={'timer' + (time <= 5 ? ' urgent' : '')}>
                <strong>{time}s</strong>

                <div className="timer-track">
                  <div style={{ width: `${time / limit * 100}%` }} />
                </div>
              </div>
            )}

            <h1 className="question-title">{question[language]}</h1>

            <p className="direction">
              {question.direction === 'desc'
                ? t('Legnagyobbtól a legkisebbig', 'Largest to smallest')
                : t('A legrégebbitől a legújabbig', 'Oldest to newest')}
            </p>

            {page === 'game' && (
              <>
                <div
                  ref={list}
                  className="rank-list"
                  onPointerMove={move}
                  onPointerUp={release}
                  onPointerCancel={release}
                  onLostPointerCapture={release}
                >
                  {items.map((item, index) => (
                    <div
                      key={item.hu}
                      className={'rank-card' + (dragged === item ? ' dragging' : '')}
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
                      style={dragged === item
                        ? { transform: `translateY(${offset}px)` }
                        : undefined}
                    >
                      <span className="position">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {item.image && (
                        <img src={item.image} alt="" draggable={false} />
                      )}

                      <strong>{item[language]}</strong>
                      <span className="grip">⠿</span>
                    </div>
                  ))}
                </div>

                <button className="primary submit" onClick={submit}>
                  {t('Véglegesítés', 'Submit order')}
                  <span>→</span>
                </button>

                <p className="hint">
                  {t('Húzd a kártyákat a helyükre.', 'Drag the cards into place.')}
                </p>
              </>
            )}

            {page === 'answer' && (
              <div className="answer enter">
                <div className={'feedback ' + (correct ? 'right' : 'wrong')}>
                  <div>
                    <h2>
                      {correct
                        ? t('Telitalálat!', 'Perfect!')
                        : t('Majdnem!', 'Not quite!')}
                    </h2>

                    <span>
                      {t('Pontosság', 'Accuracy')}: {roundAccuracy}%
                    </span>
                  </div>

                  <strong>+{points}</strong>
                </div>

                <h3>{t('Helyes sorrend', 'Correct order')}</h3>

                <div className="rank-list">
                  {question.items.map((item, index) => (
                    <div className="rank-card solution" key={item.hu}>
                      <span className="position">
                        {String(index + 1).padStart(2, '0')}
                      </span>

                      {item.image && <img src={item.image} alt="" />}

                      <div className="solution-content">
                        <span>{item[language]}</span>
                        <strong>{item.value}</strong>
                      </div>
                    </div>
                  ))}
                </div>

                {!correct && (
                  <div className="your-order">
                    <h3>{t('A te sorrended', 'Your order')}</h3>

                    {items.map((item, index) => (
                      <div className="detail-row" key={item.hu}>
                        <span>{index + 1}. {item[language]}</span>

                        <b className={item === question.items[index] ? 'right' : 'wrong'}>
                          {item === question.items[index] ? '✓' : '×'}
                        </b>
                      </div>
                    ))}
                  </div>
                )}

                <div className="point-details">
                  <div className="detail-row">
                    <span>{t('Válaszpont', 'Answer points')}</span>
                    <b>+{points - speedBonus - streakBonus}</b>
                  </div>

                  {speedBonus > 0 && (
                    <div className="detail-row">
                      <span>{t('Gyorsasági bónusz', 'Speed bonus')}</span>
                      <b>+{speedBonus}</b>
                    </div>
                  )}

                  {streakBonus > 0 && (
                    <div className="detail-row">
                      <span>{t('Sorozatbónusz', 'Streak bonus')}</span>
                      <b>+{streakBonus}</b>
                    </div>
                  )}
                </div>

                <button className="primary" onClick={next}>
                  {ends
                    ? t('Eredmény', 'View results')
                    : t('Következő kérdés', 'Next question')}
                  <span>→</span>
                </button>
              </div>
            )}
          </section>
        )}

        {page === 'result' && (
          <section className="result enter">
            <span className="eyebrow">
              {mode === 'endless'
                ? t('MENET VÉGE', 'RUN COMPLETE')
                : `${t('SZINT', 'LEVEL')} ${level}`}
            </span>

            <h1>
              {mode === 'endless'
                ? t('Szép menet!', 'Nice run!')
                : passed
                  ? t('Küldetés teljesítve!', 'Mission complete!')
                  : t('Próbáld újra!', 'Try again!')}
            </h1>

            <p>
              {profile.name}, {t('itt az eredményed.', 'here is your result.')}
            </p>

            {mode !== 'endless' && passed && (
              <div className="result-rocket">
                <Rocket progress={profile.progress[mode]} launching={false} />
              </div>
            )}

            <div className="result-score">
              <strong>{score}</strong>
              <span>{t('pont', 'points')}</span>
            </div>

            <div className="result-details">
              {[
                [t('Kérdések', 'Questions'), round],
                [t('Hibátlan válaszok', 'Perfect answers'), perfect],
                [t('Pontosság', 'Accuracy'), `${Math.round(accuracy / round * 100)}%`],
                [t('Átlagos válaszidő', 'Average answer time'), `${(totalSeconds / round).toFixed(1)} s`],
                ...(mode === 'endless'
                  ? [[t('Saját rekord', 'Personal best'), profile.best]]
                  : [])
              ].map(([label, value]) => (
                <div className="detail-row" key={label}>
                  <span>{label}</span>
                  <b>{value}</b>
                </div>
              ))}
            </div>

            {previous && (
              <div className="comparison">
                <h3>
                  {t(
                    'Az előző próbálkozáshoz képest',
                    'Compared to your previous attempt'
                  )}
                </h3>

                <div className="detail-row">
                  <span>{t('Pontszám változása', 'Score change')}</span>

                  <b>
                    {score >= previous.score ? '+' : ''}
                    {score - previous.score}
                  </b>
                </div>

                <div className="detail-row">
                  <span>{t('Pontosság változása', 'Accuracy change')}</span>

                  <b>
                    {Math.round(accuracy / round * 100) - previous.accuracy >= 0 ? '+' : ''}
                    {Math.round(accuracy / round * 100) - previous.accuracy}
                    {' '}{t('százalékpont', 'pp')}
                  </b>
                </div>

                <div className="detail-row">
                  <span>{t('Próbálkozások', 'Attempts')}</span>
                  <b>{previous.tries + 1}</b>
                </div>
              </div>
            )}

            <button
              className="primary"
              onClick={() => {
                if (mode !== 'endless' && passed) {
                  if (level === 10) {
                    setCountdown(3)
                    setLaunching(false)
                    setPage('launch')
                  } else {
                    start(mode, level + 1)
                  }
                } else {
                  start(mode, level)
                }
              }}
            >
              {mode === 'endless' || !passed
                ? t('Újra játszom', 'Play again')
                : level === 10
                  ? t('Rakéta kilövése', 'Launch rocket')
                  : t('Következő szint', 'Next level')}

              <span>→</span>
            </button>

            <button
              className="back centered"
              onClick={() => {
                if (mode === 'endless') {
                  goHome()
                } else {
                  openCategory(mode)
                }
              }}
            >
              {t('Vissza', 'Go back')}
            </button>
          </section>
        )}

        {page === 'launch' && (
          <section className="launch-page enter">
            <span className="eyebrow">
              {t('KÜLDETÉS TELJESÍTVE', 'MISSION COMPLETE')}
            </span>

            <h1>
              {countdown > 0
                ? countdown
                : t('Felszállás!', 'Lift-off!')}
            </h1>

            <Rocket progress={10} launching={launching} />

            <h2>
              {t('Gratulálok', 'Congratulations')}, {profile.name}!
            </h2>

            <p>
              {t(
                'Mind a tíz szintet teljesítetted.',
                'You completed all ten levels.'
              )}
            </p>

            <button className="primary" onClick={goHome}>
              {t('Vissza a küldetésirányításhoz', 'Return to mission control')}
              <span>→</span>
            </button>
          </section>
        )}
      </main>

      <footer>
        <strong>RANKED.</strong>
        <span>{t('A sorrend számít.', 'Order matters.')}</span>
      </footer>
    </div>
  )
}

export default App
