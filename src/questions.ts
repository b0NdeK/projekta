
export type Language = 'hu' | 'en'
export type Category = 'general' | 'math' | 'pop'

export type Item = {
  hu: string
  en: string
  value: string
  image?: string
}

export type Question = {
  category: Category
  hu: string
  en: string
  direction: 'asc' | 'desc'
  difficulty: number
  items: Item[]
}

type Entry = [string, string, number, string?]

export function shuffle<T>(array: T[]): T[] {
  const result = [...array]

  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[result[i], result[j]] = [result[j], result[i]]
  }

  return result
}

function create(
  category: Category,
  hu: string,
  en: string,
  direction: 'asc' | 'desc',
  difficulty: number,
  unit: string,
  entries: Entry[]
): Question {
  const sorted = [...entries].sort((a, b) =>
    direction === 'asc' ? a[2] - b[2] : b[2] - a[2]
  )

  return {
    category,
    hu,
    en,
    direction,
    difficulty,
    items: sorted.map(([hu, en, value, image]) => ({
      hu,
      en,
      value: `${value.toLocaleString('en-US')}${unit ? ' ' + unit : ''}`,
      image
    }))
  }
}

function flag(code: string) {
  return `https://flagcdn.com/w160/${code}.png`
}

export const questions: Question[] = [
  create('general', 'Melyik ország nagyobb?', 'Which country is larger?', 'desc', 1, 'km²', [
    ['Oroszország', 'Russia', 17098246, flag('ru')],
    ['Kanada', 'Canada', 9984670, flag('ca')],
    ['Brazília', 'Brazil', 8515767, flag('br')],
    ['Ausztrália', 'Australia', 7692024, flag('au')],
    ['Magyarország', 'Hungary', 93030, flag('hu')]
  ]),

  create('general', 'Ki született régebben?', 'Who was born earlier?', 'asc', 3, '', [
    ['Leonardo da Vinci', 'Leonardo da Vinci', 1452],
    ['Galileo Galilei', 'Galileo Galilei', 1564],
    ['Isaac Newton', 'Isaac Newton', 1643],
    ['Nikola Tesla', 'Nikola Tesla', 1856],
    ['Albert Einstein', 'Albert Einstein', 1879]
  ]),

  create('general', 'Melyik bolygó nagyobb?', 'Which planet is larger?', 'desc', 2, 'km', [
    ['Jupiter', 'Jupiter', 139820],
    ['Szaturnusz', 'Saturn', 116460],
    ['Föld', 'Earth', 12742],
    ['Mars', 'Mars', 6779],
    ['Merkúr', 'Mercury', 4879]
  ]),

  create('general', 'Melyik anyag sűrűbb?', 'Which material is denser?', 'desc', 4, 'g/cm³', [
    ['Arany', 'Gold', 19.32],
    ['Ólom', 'Lead', 11.34],
    ['Vas', 'Iron', 7.87],
    ['Alumínium', 'Aluminium', 2.7],
    ['Víz', 'Water', 1]
  ]),

  create('general', 'Melyik építmény magasabb?', 'Which structure is taller?', 'desc', 2, 'm', [
    ['Burj Khalifa', 'Burj Khalifa', 828],
    ['Taipei 101', 'Taipei 101', 508],
    ['Eiffel-torony', 'Eiffel Tower', 330],
    ['Gízai nagy piramis (eredeti)', 'Great Pyramid (original)', 146.6],
    ['Big Ben tornya', 'Elizabeth Tower', 96]
  ]),

  create('general', 'Melyik esemény történt előbb?', 'Which event happened earlier?', 'asc', 3, '', [
    ['Kolumbusz eléri Amerikát', 'Columbus reaches America', 1492],
    ['Francia forradalom', 'French Revolution', 1789],
    ['Első világháború kezdete', 'World War I begins', 1914],
    ['Második világháború vége', 'World War II ends', 1945],
    ['Holdra szállás', 'Moon landing', 1969]
  ]),

  create('general', 'Melyik elem olvadáspontja magasabb?', 'Which element has a higher melting point?', 'desc', 5, '°C', [
    ['Volfrám', 'Tungsten', 3422],
    ['Vas', 'Iron', 1538],
    ['Réz', 'Copper', 1084.6],
    ['Arany', 'Gold', 1064.2],
    ['Alumínium', 'Aluminium', 660.3]
  ]),

  create('general', 'Melyik bolygó kering tovább a Nap körül?', 'Which planet has a longer orbital period?', 'desc', 4, 'Earth days', [
    ['Neptunusz', 'Neptune', 60190],
    ['Uránusz', 'Uranus', 30688],
    ['Szaturnusz', 'Saturn', 10759],
    ['Jupiter', 'Jupiter', 4333],
    ['Mars', 'Mars', 687]
  ]),

  create('general', 'Melyik sziget nagyobb?', 'Which island is larger?', 'desc', 4, 'km²', [
    ['Grönland', 'Greenland', 2166086],
    ['Új-Guinea', 'New Guinea', 785753],
    ['Borneó', 'Borneo', 748168],
    ['Madagaszkár', 'Madagascar', 587041],
    ['Nagy-Britannia', 'Great Britain', 209331]
  ]),

  create('general', 'Melyik ország csatlakozott előbb az EU-hoz vagy jogelődjéhez?', 'Which country joined the EU or its predecessor earlier?', 'asc', 4, '', [
    ['Görögország', 'Greece', 1981, flag('gr')],
    ['Spanyolország', 'Spain', 1986, flag('es')],
    ['Ausztria', 'Austria', 1995, flag('at')],
    ['Magyarország', 'Hungary', 2004, flag('hu')],
    ['Horvátország', 'Croatia', 2013, flag('hr')]
  ]),

  create('general', 'Melyik elem rendszáma nagyobb?', 'Which element has a higher atomic number?', 'desc', 5, '', [
    ['Urán', 'Uranium', 92],
    ['Arany', 'Gold', 79],
    ['Ezüst', 'Silver', 47],
    ['Réz', 'Copper', 29],
    ['Vas', 'Iron', 26]
  ]),

  create('general', 'Melyik hegy magasabb?', 'Which mountain is taller?', 'desc', 5, 'm', [
    ['Mount Everest', 'Mount Everest', 8848.86],
    ['K2', 'K2', 8611],
    ['Kangcsendzönga', 'Kangchenjunga', 8586],
    ['Lhoce', 'Lhotse', 8516],
    ['Makalu', 'Makalu', 8485]
  ]),

  create('general', 'Melyik ország területe nagyobb?', 'Which country has a larger area?', 'desc', 5, 'km²', [
    ['Németország', 'Germany', 357600, flag('de')],
    ['Olaszország', 'Italy', 301340, flag('it')],
    ['Románia', 'Romania', 238397, flag('ro')],
    ['Görögország', 'Greece', 131957, flag('gr')],
    ['Bulgária', 'Bulgaria', 110994, flag('bg')]
  ]),

  create('general', 'Melyikben van több fehérje 100 grammonként?', 'Which contains more protein per 100 grams?', 'desc', 2, 'g', [
    ['Sült csirkemell', 'Cooked chicken breast', 31],
    ['Főtt tojás', 'Boiled egg', 13],
    ['Főtt lencse', 'Cooked lentils', 9],
    ['Teljes tej', 'Whole milk', 3.3],
    ['Alma', 'Apple', 0.3]
  ]),

  create('general', 'Melyik találmány született előbb?', 'Which invention came earlier?', 'asc', 3, '', [
    ['Gutenberg nyomdagépe', 'Gutenberg printing press', 1450],
    ['Bell telefonszabadalma', 'Bell telephone patent', 1876],
    ['Wright fivérek repülése', 'Wright brothers flight', 1903],
    ['Első működő tranzisztor', 'First working transistor', 1947],
    ['Első iPhone', 'First iPhone', 2007]
  ]),

  create('general', 'Melyik kerül többe a megadott becslések szerint?', 'Which costs more in this estimate?', 'desc', 1, 'HUF', [
    ['Használt Tesla Model 3', 'Used Tesla Model 3', 8000000],
    ['PlayStation 5', 'PlayStation 5', 220000],
    ['100 mozijegy', '100 cinema tickets', 200000],
    ['0,25 gramm arany', '0.25 grams of gold', 10000]
  ]),

  create('pop', 'Melyik videojáték jelent meg előbb?', 'Which video game was released earlier?', 'asc', 1, '', [
    ['Minecraft', 'Minecraft', 2011],
    ['GTA V', 'GTA V', 2013],
    ['Fortnite', 'Fortnite', 2017],
    ['Valorant', 'Valorant', 2020],
    ['Elden Ring', 'Elden Ring', 2022]
  ]),

  create('pop', 'Melyik film jelent meg előbb?', 'Which film was released earlier?', 'asc', 2, '', [
    ['A keresztapa', 'The Godfather', 1972],
    ['Titanic', 'Titanic', 1997],
    ['Avatar', 'Avatar', 2009],
    ['Interstellar', 'Interstellar', 2014],
    ['Oppenheimer', 'Oppenheimer', 2023]
  ]),

  create('pop', 'Ki született régebben?', 'Who was born earlier?', 'asc', 3, '', [
    ['Elvis Presley', 'Elvis Presley', 1935],
    ['Michael Jackson', 'Michael Jackson', 1958],
    ['Eminem', 'Eminem', 1972],
    ['Kanye West', 'Kanye West', 1977],
    ['Taylor Swift', 'Taylor Swift', 1989]
  ]),

  create('pop', 'Melyik album jelent meg előbb?', 'Which album was released earlier?', 'asc', 5, '', [
    ['Thriller – Michael Jackson', 'Thriller – Michael Jackson', 1982],
    ['Nevermind – Nirvana', 'Nevermind – Nirvana', 1991],
    ['The Eminem Show – Eminem', 'The Eminem Show – Eminem', 2002],
    ['Graduation – Kanye West', 'Graduation – Kanye West', 2007],
    ['1989 – Taylor Swift', '1989 – Taylor Swift', 2014]
  ]),

  create('pop', 'Melyik sorozat indult előbb?', 'Which TV show premiered earlier?', 'asc', 2, '', [
    ['Jóbarátok', 'Friends', 1994],
    ['Lost', 'Lost', 2004],
    ['Breaking Bad', 'Breaking Bad', 2008],
    ['Trónok harca', 'Game of Thrones', 2011],
    ['Stranger Things', 'Stranger Things', 2016]
  ]),

  create('pop', 'Melyik animációs film régebbi?', 'Which animated film is older?', 'asc', 2, '', [
    ['Hófehérke', 'Snow White', 1937],
    ['Az oroszlánkirály', 'The Lion King', 1994],
    ['Shrek', 'Shrek', 2001],
    ['Némó nyomában', 'Finding Nemo', 2003],
    ['Jégvarázs', 'Frozen', 2013]
  ]),

  create('pop', 'Melyik konzol jelent meg előbb?', 'Which console launched earlier?', 'asc', 4, '', [
    ['PlayStation', 'PlayStation', 1994],
    ['Dreamcast', 'Dreamcast', 1998],
    ['Xbox', 'Xbox', 2001],
    ['Nintendo Wii', 'Nintendo Wii', 2006],
    ['Nintendo Switch', 'Nintendo Switch', 2017]
  ]),

  create('pop', 'Melyik közösségi platform indult előbb?', 'Which social platform launched earlier?', 'asc', 3, '', [
    ['Facebook', 'Facebook', 2004],
    ['YouTube', 'YouTube', 2005],
    ['Twitter', 'Twitter', 2006],
    ['Instagram', 'Instagram', 2010],
    ['Snapchat', 'Snapchat', 2011]
  ]),

  create('pop', 'Melyik GTA-játék régebbi?', 'Which GTA game is older?', 'asc', 4, '', [
    ['GTA III', 'GTA III', 2001],
    ['Vice City', 'Vice City', 2002],
    ['San Andreas', 'San Andreas', 2004],
    ['GTA IV', 'GTA IV', 2008],
    ['GTA V', 'GTA V', 2013]
  ]),

  create('pop', 'Melyik film hosszabb moziváltozatban?', 'Which theatrical film is longer?', 'desc', 5, 'min', [
    ['Titanic', 'Titanic', 194],
    ['Oppenheimer', 'Oppenheimer', 180],
    ['Interstellar', 'Interstellar', 169],
    ['Avatar', 'Avatar', 162],
    ['Eredet', 'Inception', 148]
  ]),

  create('pop', 'Melyik könyv jelent meg előbb?', 'Which book was published earlier?', 'asc', 5, '', [
    ['Frankenstein', 'Frankenstein', 1818],
    ['Drakula', 'Dracula', 1897],
    ['A hobbit', 'The Hobbit', 1937],
    ['Dűne', 'Dune', 1965],
    ['Harry Potter és a bölcsek köve', 'Harry Potter and the Philosopher’s Stone', 1997]
  ]),

  create('pop', 'Melyik hangszernek van több húrja?', 'Which instrument has more strings?', 'desc', 1, '', [
    ['Koncerthárfa', 'Concert harp', 47],
    ['Tizenkét húros gitár', 'Twelve-string guitar', 12],
    ['Klasszikus gitár', 'Classical guitar', 6],
    ['Hegedű', 'Violin', 4],
    ['Hagyományos balalajka', 'Traditional balalaika', 3]
  ]),

  create('pop', 'Melyik dal jelent meg előbb?', 'Which song was released earlier?', 'asc', 5, '', [
    ['Bohemian Rhapsody – Queen', 'Bohemian Rhapsody – Queen', 1975],
    ['Billie Jean – Michael Jackson', 'Billie Jean – Michael Jackson', 1983],
    ['Smells Like Teen Spirit – Nirvana', 'Smells Like Teen Spirit – Nirvana', 1991],
    ['Lose Yourself – Eminem', 'Lose Yourself – Eminem', 2002],
    ['Rolling in the Deep – Adele', 'Rolling in the Deep – Adele', 2010]
  ]),

  create('pop', 'Melyik Nolan-film jelent meg előbb?', 'Which Nolan film came earlier?', 'asc', 5, '', [
    ['Memento', 'Memento', 2000],
    ['Batman: Kezdődik!', 'Batman Begins', 2005],
    ['A tökéletes trükk', 'The Prestige', 2006],
    ['A sötét lovag', 'The Dark Knight', 2008],
    ['Eredet', 'Inception', 2010]
  ])
]

function random(min: number, max: number) {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

export function mathQuestion(level: number): Question {
  const entries: Entry[] = []
  const used = new Set<number>()
  const count = level < 3 ? 3 : level < 7 ? 4 : 5
  const type = random(0, level < 4 ? 1 : 4)

  while (entries.length < count) {
    const a = random(2, level < 4 ? 12 : 25)
    const b = random(2, level < 4 ? 10 : 20)
    const c = random(2, 8)

    let label = ''
    let value = 0

    if (type === 0) {
      label = `${a} × ${b}`
      value = a * b
    } else if (type === 1) {
      label = `${a * 3} + ${b * 2}`
      value = a * 3 + b * 2
    } else if (type === 2) {
      label = `${a}² − ${b}`
      value = a * a - b
    } else if (type === 3) {
      label = `(${a} + ${b}) × ${c}`
      value = (a + b) * c
    } else {
      label = `${a * 5}% × ${b * 20}`
      value = a * b
    }

    if (!used.has(value)) {
      used.add(value)
      entries.push([label, label, value])
    }
  }

  return create(
    'math',
    'Melyik kifejezés értéke nagyobb?',
    'Which expression has a greater value?',
    'desc',
    Math.ceil(level / 2),
    '',
    entries
  )
}

export function makeQuestion(
  category: Category | 'endless',
  level: number,
  used: Question[]
): Question {
  const selected = category === 'endless'
    ? shuffle<Category>(['general', 'math', 'pop'])[0]
    : category

  if (selected === 'math') {
    return mathQuestion(level)
  }

  const pool = questions.filter(q => q.category === selected)
  const difficulty = Math.ceil(level / 2)

  let available = pool.filter(
    q => q.difficulty === difficulty && !used.includes(q)
  )

  if (!available.length) {
    available = pool
      .filter(q => !used.includes(q))
      .sort((a, b) =>
        Math.abs(a.difficulty - difficulty) -
        Math.abs(b.difficulty - difficulty)
      )
      .slice(0, 5)
  }

  return shuffle(available.length ? available : pool)[0]
}
