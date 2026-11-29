
export type Language = 'hu' | 'en'

export type Item = {
  hu: string
  en: string
  value: string
  image?: string
}

export type Question = {
  hu: string
  en: string
  direction: 'desc' | 'asc'
  items: Item[]
  note?: string
}

function item(
  hu: string,
  en: string,
  value: string,
  image?: string
): Item {
  return { hu, en, value, image }
}

function question(
  hu: string,
  en: string,
  direction: 'desc' | 'asc',
  items: Item[],
  note?: string
): Question {
  return { hu, en, direction, items, note }
}

function flag(code: string) {
  return `https://flagcdn.com/w160/${code}.png`
}

export const questions: Question[] = [
  question(
    'Melyik kerül többe?',
    'Which costs more?',
    'desc',
    [
      item('Használt Tesla Model 3', 'Used Tesla Model 3', '8 000 000 Ft'),
      item('PlayStation 5', 'PlayStation 5', '220 000 Ft'),
      item('100 mozijegy', '100 cinema tickets', '200 000 Ft'),
      item('0,25 gramm arany', '0.25 grams of gold', '10 000 Ft')
    ],
    'Becsült példaárak / Illustrative prices'
  ),

  question(
    'Ki született régebben?',
    'Who was born earlier?',
    'asc',
    [
      item('Arisztotelész', 'Aristotle', '384 BC'),
      item('Leonardo da Vinci', 'Leonardo da Vinci', '1452'),
      item('Isaac Newton', 'Isaac Newton', '1643'),
      item('Albert Einstein', 'Albert Einstein', '1879')
    ]
  ),

  question(
    'Melyik ország nagyobb?',
    'Which country is larger?',
    'desc',
    [
      item('Oroszország', 'Russia', '17.1 M km²', flag('ru')),
      item('Kanada', 'Canada', '9.98 M km²', flag('ca')),
      item('Brazília', 'Brazil', '8.51 M km²', flag('br')),
      item('Ausztrália', 'Australia', '7.69 M km²', flag('au')),
      item('Magyarország', 'Hungary', '93 030 km²', flag('hu'))
    ]
  ),

  question(
    'Kinek volt nagyobb vagyona 2025-ben?',
    'Who was wealthier in 2025?',
    'desc',
    [
      item('Elon Musk', 'Elon Musk', '$342 billion'),
      item('Mark Zuckerberg', 'Mark Zuckerberg', '$216 billion'),
      item('Jeff Bezos', 'Jeff Bezos', '$215 billion'),
      item('Warren Buffett', 'Warren Buffett', '$154 billion')
    ],
    'Forbes 2025'
  ),

  question(
    'Melyik bolygó nagyobb?',
    'Which planet is larger?',
    'desc',
    [
      item('Jupiter', 'Jupiter', '139 820 km'),
      item('Szaturnusz', 'Saturn', '116 460 km'),
      item('Föld', 'Earth', '12 742 km'),
      item('Mars', 'Mars', '6 779 km'),
      item('Merkúr', 'Mercury', '4 879 km')
    ]
  ),

  question(
    'Melyik játék jelent meg előbb?',
    'Which game was released first?',
    'asc',
    [
      item('Minecraft', 'Minecraft', '2011'),
      item('GTA V', 'GTA V', '2013'),
      item('Fortnite', 'Fortnite', '2017'),
      item('Valorant', 'Valorant', '2020')
    ]
  ),

  question(
    'Melyik állat gyorsabb?',
    'Which animal is faster?',
    'desc',
    [
      item('Gepárd', 'Cheetah', '~110 km/h'),
      item('Oroszlán', 'Lion', '~80 km/h'),
      item('Elefánt', 'Elephant', '~40 km/h'),
      item('Lajhár', 'Sloth', '~0.3 km/h')
    ],
    'Közelítő csúcssebességek / Approximate top speeds'
  ),

  question(
    'Melyik épület magasabb?',
    'Which building is taller?',
    'desc',
    [
      item('Burj Khalifa', 'Burj Khalifa', '828 m'),
      item('Taipei 101', 'Taipei 101', '508 m'),
      item('Eiffel-torony', 'Eiffel Tower', '330 m'),
      item('Big Ben tornya', 'Elizabeth Tower', '96 m')
    ]
  ),

  question(
    'Melyik film jelent meg előbb?',
    'Which film was released first?',
    'asc',
    [
      item('A keresztapa', 'The Godfather', '1972'),
      item('Titanic', 'Titanic', '1997'),
      item('Avatar', 'Avatar', '2009'),
      item('Interstellar', 'Interstellar', '2014'),
      item('Oppenheimer', 'Oppenheimer', '2023')
    ]
  ),

  question(
    'Melyikben van több fehérje?',
    'Which contains more protein?',
    'desc',
    [
      item('Sült csirkemell', 'Cooked chicken breast', '~31 g'),
      item('Főtt tojás', 'Boiled egg', '~13 g'),
      item('Teljes tej', 'Whole milk', '~3.3 g'),
      item('Alma', 'Apple', '~0.3 g')
    ],
    '100 grammra vonatkoztatva / Per 100 grams'
  ),

  question(
    'Melyik esemény történt előbb?',
    'Which event happened first?',
    'asc',
    [
      item('Amerika felfedezése Kolumbusz által', 'Columbus reaches America', '1492'),
      item('Francia forradalom', 'French Revolution', '1789'),
      item('Első világháború kezdete', 'World War I begins', '1914'),
      item('Holdra szállás', 'Moon landing', '1969')
    ]
  ),

  question(
    'Melyik ország nyert több foci-vb-t?',
    'Which country won more World Cups?',
    'desc',
    [
      item('Brazília', 'Brazil', '5', flag('br')),
      item('Németország', 'Germany', '4', flag('de')),
      item('Argentína', 'Argentina', '3', flag('ar')),
      item('Franciaország', 'France', '2', flag('fr')),
      item('Spanyolország', 'Spain', '1', flag('es'))
    ],
    '2022-es világbajnokság után / After the 2022 World Cup'
  ),

  question(
    'Melyik szám nagyobb?',
    'Which number is larger?',
    'desc',
    [
      item('2¹⁰', '2¹⁰', '1024'),
      item('3⁶', '3⁶', '729'),
      item('5⁴', '5⁴', '625'),
      item('10²', '10²', '100')
    ]
  ),

  question(
    'Melyik találmány született előbb?',
    'Which invention came first?',
    'asc',
    [
      item('Nyomdagép', 'Printing press', '~1450'),
      item('Telefon', 'Telephone', '1876'),
      item('Motoros repülőgép', 'Powered airplane', '1903'),
      item('Első iPhone', 'First iPhone', '2007')
    ]
  ),

  question(
    'Melyik anyag sűrűbb?',
    'Which material is denser?',
    'desc',
    [
      item('Arany', 'Gold', '19.3 g/cm³'),
      item('Vas', 'Iron', '7.87 g/cm³'),
      item('Alumínium', 'Aluminium', '2.7 g/cm³'),
      item('Víz', 'Water', '1 g/cm³')
    ]
  ),

  question(
    'Melyik kontinens nagyobb?',
    'Which continent is larger?',
    'desc',
    [
      item('Ázsia', 'Asia', '44.6 M km²'),
      item('Afrika', 'Africa', '30.4 M km²'),
      item('Észak-Amerika', 'North America', '24.7 M km²'),
      item('Dél-Amerika', 'South America', '17.8 M km²'),
      item('Európa', 'Europe', '10.2 M km²')
    ]
  ),

  question(
    'Melyik befektetés ér majd többet?',
    'Which investment ends up worth more?',
    'desc',
    [
      item('1M Ft, évi 10%, 3 év', '1M HUF, 10%, 3 years', '1 331 000 Ft'),
      item('1M Ft, évi 15%, 2 év', '1M HUF, 15%, 2 years', '1 322 500 Ft'),
      item('1M Ft, évi 25%, 1 év', '1M HUF, 25%, 1 year', '1 250 000 Ft')
    ],
    'Kamatos kamat, adó nélkül / Compound interest, excluding tax'
  ),

  question(
    'Melyik programnyelv régebbi?',
    'Which programming language is older?',
    'asc',
    [
      item('C', 'C', '1972'),
      item('Python', 'Python', '1991'),
      item('Java', 'Java', '1995'),
      item('TypeScript', 'TypeScript', '2012')
    ]
  ),

  question(
    'Melyik időtartam hosszabb?',
    'Which duration is longer?',
    'desc',
    [
      item('Egy szökőév', 'A leap year', '366 days'),
      item('50 hét', '50 weeks', '350 days'),
      item('8000 óra', '8000 hours', '333.3 days'),
      item('20 millió másodperc', '20 million seconds', '231.5 days')
    ]
  ),

  question(
    'Melyik ország csatlakozott előbb az EU-hoz?',
    'Which country joined the EU earlier?',
    'asc',
    [
      item('Görögország', 'Greece', '1981', flag('gr')),
      item('Spanyolország', 'Spain', '1986', flag('es')),
      item('Ausztria', 'Austria', '1995', flag('at')),
      item('Magyarország', 'Hungary', '2004', flag('hu')),
      item('Horvátország', 'Croatia', '2013', flag('hr'))
    ]
  ),

  question(
    'Melyik távolság nagyobb?',
    'Which distance is greater?',
    'desc',
    [
      item('Föld–Nap', 'Earth–Sun', '~149 600 000 km'),
      item('Föld–Hold', 'Earth–Moon', '~384 400 km'),
      item('Föld kerülete', 'Earth circumference', '~40 075 km'),
      item('Budapest–London', 'Budapest–London', '~1450 km')
    ]
  ),

  question(
    'Melyik sportágban nagyobb egy csapat?',
    'Which sport has more players on the field?',
    'desc',
    [
      item('Rögbi (union)', 'Rugby union', '15'),
      item('Labdarúgás', 'Football', '11'),
      item('Kézilabda', 'Handball', '7'),
      item('Kosárlabda', 'Basketball', '5')
    ]
  ),

  question(
    'Melyik sorozat indult előbb?',
    'Which TV show premiered earlier?',
    'asc',
    [
      item('Jóbarátok', 'Friends', '1994'),
      item('Breaking Bad', 'Breaking Bad', '2008'),
      item('Trónok harca', 'Game of Thrones', '2011'),
      item('Stranger Things', 'Stranger Things', '2016')
    ]
  ),

  question(
    'Melyik anyagnak magasabb az olvadáspontja?',
    'Which material has a higher melting point?',
    'desc',
    [
      item('Volfrám', 'Tungsten', '3422 °C'),
      item('Vas', 'Iron', '1538 °C'),
      item('Arany', 'Gold', '1064 °C'),
      item('Alumínium', 'Aluminium', '660 °C')
    ]
  ),

  question(
    'Melyik hangszernek van több húrja?',
    'Which instrument has more strings?',
    'desc',
    [
      item('Koncerthárfa', 'Concert harp', '47'),
      item('Klasszikus gitár', 'Classical guitar', '6'),
      item('Hegedű', 'Violin', '4'),
      item('Balalajka', 'Balalaika', '3')
    ]
  ),

  question(
    'Ki született régebben?',
    'Who was born earlier?',
    'asc',
    [
      item('Mátyás király', 'Matthias Corvinus', '1443'),
      item('Petőfi Sándor', 'Sándor Petőfi', '1823'),
      item('Bartók Béla', 'Béla Bartók', '1881'),
      item('Puskás Ferenc', 'Ferenc Puskás', '1927')
    ]
  ),

  question(
    'Melyik nehezebb?',
    'Which weighs more?',
    'desc',
    [
      item('1 liter higany', '1 litre of mercury', '13.5 kg'),
      item('1 liter víz', '1 litre of water', '~1 kg'),
      item('1 liter étolaj', '1 litre of cooking oil', '~0.92 kg'),
      item('1 liter levegő', '1 litre of air', '~1.2 g')
    ]
  ),

  question(
    'Melyik bolygón hosszabb egy év?',
    'Which planet has a longer year?',
    'desc',
    [
      item('Neptunusz', 'Neptune', '165 years'),
      item('Szaturnusz', 'Saturn', '29.5 years'),
      item('Jupiter', 'Jupiter', '11.9 years'),
      item('Föld', 'Earth', '1 year')
    ]
  ),

  question(
    'Melyik geometriai testnek több lapja van?',
    'Which solid has more faces?',
    'desc',
    [
      item('Ikozaéder', 'Icosahedron', '20'),
      item('Dodekaéder', 'Dodecahedron', '12'),
      item('Oktaéder', 'Octahedron', '8'),
      item('Kocka', 'Cube', '6'),
      item('Tetraéder', 'Tetrahedron', '4')
    ]
  ),

  question(
    'Melyik sportverseny hosszabb?',
    'Which race is longer?',
    'desc',
    [
      item('Ironman triatlon', 'Ironman triathlon', '226 km'),
      item('Maraton', 'Marathon', '42.195 km'),
      item('Olimpiai nyíltvízi úszás', 'Olympic open water swim', '10 km'),
      item('1500 méteres síkfutás', '1500 metre run', '1.5 km')
    ]
  ),

  question(
    'Melyik ország területe nagyobb?',
    'Which country has a larger area?',
    'desc',
    [
      item('Németország', 'Germany', '357 600 km²', flag('de')),
      item('Olaszország', 'Italy', '301 300 km²', flag('it')),
      item('Görögország', 'Greece', '131 957 km²', flag('gr')),
      item('Ausztria', 'Austria', '83 879 km²', flag('at'))
    ]
  ),

  question(
    'Melyik könyv jelent meg előbb?',
    'Which book was published first?',
    'asc',
    [
      item('Frankenstein', 'Frankenstein', '1818'),
      item('Drakula', 'Dracula', '1897'),
      item('A hobbit', 'The Hobbit', '1937'),
      item('Harry Potter és a bölcsek köve', 'Harry Potter and the Philosopher’s Stone', '1997')
    ]
  ),

  question(
    'Melyik tartalmaz több vizet?',
    'Which contains more water?',
    'desc',
    [
      item('Olimpiai medence, 2 m mély', 'Olympic pool, 2 m deep', '2 500 000 L'),
      item('10 m³-es tartály', '10 m³ tank', '10 000 L'),
      item('Fürdőkád', 'Bathtub', '~150 L'),
      item('Vödör', 'Bucket', '~10 L')
    ]
  ),

  question(
    'Melyik animációs film régebbi?',
    'Which animated film is older?',
    'asc',
    [
      item('Hófehérke', 'Snow White', '1937'),
      item('Az oroszlánkirály', 'The Lion King', '1994'),
      item('Némó nyomában', 'Finding Nemo', '2003'),
      item('Jégvarázs', 'Frozen', '2013')
    ]
  ),

  question(
    'Melyik sziget nagyobb?',
    'Which island is larger?',
    'desc',
    [
      item('Grönland', 'Greenland', '2 166 086 km²'),
      item('Madagaszkár', 'Madagascar', '587 000 km²'),
      item('Nagy-Britannia', 'Great Britain', '209 000 km²'),
      item('Izland', 'Iceland', '103 000 km²')
    ]
  ),

  question(
    'Melyik építmény készült el előbb?',
    'Which structure was completed first?',
    'asc',
    [
      item('Gízai nagy piramis', 'Great Pyramid of Giza', '~2560 BC'),
      item('Colosseum', 'Colosseum', '80 AD'),
      item('Eiffel-torony', 'Eiffel Tower', '1889'),
      item('Burj Khalifa', 'Burj Khalifa', '2010')
    ]
  )
]
