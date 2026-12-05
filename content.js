/* ============================================================
   ROLL CALL — The Kolkata Food Atlas
   Every visible word lives in this file. Edit freely and reload.
   Spot pin positions: x/y are percentages on the illustrated map.
   Photography lives in assets/: ten original spot photos, five
   category photos (sweets, bakery, thali, chinese, jhalmuri),
   hero and about.
   ============================================================ */

window.ROLL_CALL = {
  meta: {
    title: "Roll Call — A Kolkata Street-Food Atlas",
    description:
      "Fifty legendary Kolkata street-food stops, mapped and photographed: what to order, where to find it, when to go, and where to eat it.",
    themeColorLight: "#F5EBDD",
    themeColorDark: "#171916"
  },

  brand: {
    name: "Roll Call",
    sub: "Kolkata Food Atlas"
  },

  nav: [
    { label: "Explore", href: "#guide" },
    { label: "Food Map", href: "#map" },
    { label: "The Fifty Stops", href: "#stops" },
    { label: "About", href: "#about" }
  ],

  ui: {
    skip: "Skip to the food map",
    north: "N",
    order: "What to order",
    directions: "Get directions",
    maps: "Open in maps",
    showOnMap: "View on map",
    prev: "Previous stop",
    next: "Next stop",
    pin: "Stop",
    themeToDark: "Night mode",
    themeToLight: "Daylight",
    themeAriaToDark: "Switch to night mode",
    themeAriaToLight: "Switch to daylight mode",
    menu: "Menu",
    menuClose: "Close",
    backToMap: "Back to the map",
    browseHint: "Use the arrows to browse",
    scrollHint: "Scroll to explore",
    selected: "Selected stop"
  },

  hero: {
    kicker: "A hungry person's field guide to Kolkata",
    issue: "Field guide · Issue 01",
    titleLines: ["Kolkata is best", "served on the", "streets."],
    intro:
      "Fifty legendary stops. A thousand unforgettable flavours. One city worth exploring.",
    primaryCta: "Explore the map",
    secondaryCta: "Discover the fifty",
    stats: [
      { value: "50", label: "stops worth the queue" },
      { value: "29", label: "neighbourhoods to wander" },
      { value: "1690", label: "a city built for eating" }
    ],
    image: "assets/hero-kolkata.jpg",
    imageAlt:
      "A Kolkata street-food vendor wrapping a kathi roll at a glowing dusk cart, with a yellow taxi and tram in the background.",
    place: "Kolkata, West Bengal",
    coordinates: "22.5726° N · 88.3639° E",
    badgeRing: "FIFTY STOPS · KOLKATA FOOD ATLAS · EAT THE STREETS · ",
    badgeCenter: "50",
    badgeAria: "Fifty-stop Kolkata food atlas seal"
  },

  ticker: [
    "Kathi roll",
    "Phuchka",
    "Mughlai paratha",
    "Rosogolla",
    "Chicken stew",
    "Biryani",
    "Telebhaja",
    "Kesar sharbat",
    "Changezi",
    "Mishti doi",
    "Jhalmuri",
    "Kosha mangsho",
    "Momos",
    "Ledikeni",
    "Chelo kebab",
    "Singara",
    "Chai"
  ],

  map: {
    kicker: "The food map",
    title: "Fifty pins. One hungry city.",
    lede:
      "Every stop in this atlas, pinned across the city. Choose a number to see what to order, when to go, and where to eat it.",
    hint: "Select a numbered pin to open the stop",
    plate: "Plate 01 · The food map",
    ariaLabel: "Stylised illustrated street map of Kolkata with fifty numbered food pins",
    stamp: "KOLKATA\n22.5726° N · 88.3639° E",
    note:
      "A stylised map drawn for appetite, not navigation. Every stop links to real directions.",
    legend: [
      { label: "Food stop", kind: "stop" },
      { label: "Water", kind: "water" },
      { label: "Park", kind: "park" }
    ],
    labels: [
      { text: "HOOGHLY RIVER", x: 62, y: 540, rotate: -90, size: 14 },
      { text: "BURRABAZAR", x: 330, y: 66, size: 15 },
      { text: "SHYAMBAZAR", x: 330, y: 128, size: 12 },
      { text: "TIRETTA", x: 420, y: 300, size: 13 },
      { text: "COLLEGE STREET", x: 455, y: 315, size: 11 },
      { text: "ESPLANADE", x: 626, y: 372, size: 15 },
      { text: "SEALDAH", x: 690, y: 385, size: 11 },
      { text: "NEW MARKET", x: 322, y: 490, size: 13 },
      { text: "SALT LAKE", x: 748, y: 490, size: 11 },
      { text: "MAIDAN", x: 468, y: 720, size: 17 },
      { text: "PARK CIRCUS", x: 706, y: 542, size: 13 },
      { text: "KALIGHAT", x: 395, y: 772, size: 11 },
      { text: "BALLYGUNGE", x: 690, y: 782, size: 13 },
      { text: "GARIAHAT", x: 590, y: 812, size: 11 },
      { text: "TANGRA", x: 758, y: 632, size: 11 },
      { text: "BEHALA", x: 300, y: 905, size: 11 },
      { text: "SOUTHERN AVENUE", x: 560, y: 936, size: 12 }
    ]
  },

  spotlight: {
    eyebrow: "Selected stop",
    labels: {
      price: "Price",
      time: "Best time",
      eat: "Eat it here"
    }
  },

  guide: {
    kicker: "The field guide",
    title: "The whole atlas, on one page.",
    lede:
      "What to order, what it costs, when to turn up, and the exact corner worth eating it on. Fifty stops, no guesswork.",
    note:
      "Prices are editorial estimates in rupees; street counters move with the season. When in doubt, ask what came out of the kadai last.",
    columns: {
      number: "No.",
      stop: "Stop",
      order: "Order",
      price: "Price",
      time: "Best time",
      eat: "Eat it here",
      open: "Map"
    }
  },

  list: {
    kicker: "The fifty stops",
    title: "A crawl through the city's appetite.",
    lede:
      "From a 1932 roll counter to a Tangra chilli chicken, a Jorasanko sondesh to a midnight chaap. Fifty places that explain Kolkata better than any guidebook.",
    priceNote:
      "Street prices wobble — treat these as friendly ballparks, not menu promises."
  },

  about: {
    kicker: "About this atlas",
    title: "A city best understood bite by bite.",
    body: [
      "Kolkata eats on its feet. The city's best meals are handed over counters, through car windows, and across the rims of steel plates — no reservation, no ceremony, just a queue that knows exactly what it is waiting for.",
      "Roll Call began as a list passed between friends: the roll you detour for, the sharbat that ends an afternoon, the biryani worth crossing the city for. We photographed the plates, mapped the corners, and wrote down the details that matter — what to order, when to go, and where to stand.",
      "Fifty stops later, this is not a ranking. It is an invitation. Take the long way home, keep small change in your pocket, and eat standing up."
    ],
    quote: "Kolkata doesn't do small portions — of food, opinions, or feeling.",
    quoteAttribution: "The Roll Call editors",
    facts: [
      { label: "Founded", value: "1690" },
      { label: "Stops", value: "50" },
      { label: "Neighbourhoods", value: "29" }
    ],
    image: "assets/about-kolkata.jpg",
    imageAlt:
      "A golden-hour Kolkata street with a yellow taxi, a tram, colonial facades, and a crowd gathered at a roadside food stall.",
    imageCaption:
      "Tramlines, yellow taxis, and a city that eats on its feet."
  },

  footer: {
    marquee: "Eat well · Walk it off · ",
    big: "See you on the street.",
    blurb:
      "An independent field guide to the food corners that make Kolkata worth wandering.",
    madeWith: "Researched on foot. Written between snacks.",
    smallPrint:
      "A stylised map. Prices are ballpark. Appetite is non-negotiable.",
    copyright: "© 2026 Roll Call",
    coordinates: "22.5726° N · 88.3639° E"
  },

  spots: [
    {
      name: "Nizam's",
      area: "New Market",
      since: "since 1932",
      order: "Chicken kathi roll",
      orderNote: "extra onions, a hard squeeze of lime, zero cutlery",
      blurb:
        "Kolkata's roll royalty. The legend goes that a hurried diner wanted his kebab wrapped for the road — and the kathi roll was born. Still flaky, still fiery, still the benchmark.",
      tags: ["Non-veg", "Legend"],
      price: "₹80–160",
      bestTime: "Evenings, 5–9 pm",
      eatAt: "At the counter, roll in hand",
      image: "assets/spot-01.jpg",
      imageAlt:
        "A chicken kathi roll wrapped in paper with lime and onions on a worn steel counter.",
      x: 43,
      y: 41,
      accent: "clay",
      mapsQuery: "Nizam's Restaurant New Market Kolkata"
    },
    {
      name: "Dacres Lane",
      area: "Esplanade",
      since: "Raj-era lunch alley",
      order: "Fish fry + chicken stew",
      orderNote: "with buttered bread, eaten standing",
      blurb:
        "A skinny office alley where every doorway hides a steaming pot. Chitto Babu's is the loudest argument for a long lunch: crisp fish fry, peppery stew, and bread to mop it all up.",
      tags: ["Lunch", "Old-school"],
      price: "₹70–150",
      bestTime: "Lunch, noon–4 pm",
      eatAt: "On a stool in the lane",
      image: "assets/spot-02.jpg",
      imageAlt:
        "Fish fry, chicken stew, and buttered bread on an enamel plate in a narrow Kolkata alley.",
      x: 50,
      y: 56,
      accent: "ochre",
      mapsQuery: "Dacres Lane Chitto Babu Kolkata"
    },
    {
      name: "Anadi Cabin",
      area: "Esplanade",
      since: "since 1926",
      order: "Mughlai paratha",
      orderNote: "add aloor dom; bring a friend, it's enormous",
      blurb:
        "A creaky old cabin of a room near Esplanade, all wood, waiters and clatter. The Mughlai paratha arrives crisp-edged, egg-stuffed and bigger than your face. Do not attempt alone.",
      tags: ["Iconic", "Non-veg"],
      price: "₹90–140",
      bestTime: "Breakfast, 8–11 am",
      eatAt: "At a table in the old cabin",
      image: "assets/spot-03.jpg",
      imageAlt:
        "Mughlai paratha cut open to reveal egg and spiced mince, served with aloo dom curry.",
      x: 59,
      y: 35,
      accent: "olive",
      mapsQuery: "Anadi Cabin Esplanade Kolkata"
    },
    {
      name: "Paramount",
      area: "Esplanade",
      since: "since 1918",
      order: "Kesar sharbat",
      orderNote: "green mango in season; sip slowly, no straw needed",
      blurb:
        "A tiny sharbat counter that has cooled down Kolkata for over a century. Ask for kesar, watch the glass turn gold, and join the long line of students, office folks and romantics.",
      tags: ["Drink", "Veg"],
      price: "₹40–80",
      bestTime: "Afternoons, noon–6 pm",
      eatAt: "At the marble counter",
      image: "assets/spot-04.jpg",
      imageAlt:
        "A tall glass of golden kesar sharbat with crushed ice on a marble counter.",
      x: 70,
      y: 24,
      accent: "ochre",
      mapsQuery: "Paramount Sherbet Esplanade Kolkata"
    },
    {
      name: "K.C. Das",
      area: "Esplanade",
      since: "since 1868",
      order: "Rosogolla",
      orderNote: "then a mishti doi you didn't plan on",
      blurb:
        "The shop that insists it invented the rosogolla — and honestly, one bite and you'll stop arguing. Order the classic, then a nolen-gur version if winter is being generous.",
      tags: ["Sweet", "Veg"],
      price: "₹30–80",
      bestTime: "All day, 9 am–9 pm",
      eatAt: "Standing by the sweet counter",
      image: "assets/spot-05.jpg",
      imageAlt:
        "Rosogolla in syrup in a clay bowl on the counter of a heritage Kolkata sweet shop.",
      x: 64,
      y: 47,
      accent: "clay",
      mapsQuery: "KC Das Sweets Esplanade Kolkata"
    },
    {
      name: "Zakaria Street",
      area: "Burrabazar",
      since: "a nightly ritual",
      order: "Chicken changezi",
      orderNote: "haleem in Ramadan; arrive with a serious appetite",
      blurb:
        "When the shutters come down, this lane near Nakhoda Masjid turns into a full-blown feast. Kebabs smoke, biryani bubbles, and changezi comes out rich and tangy. Ramadan here is another level entirely.",
      tags: ["Dinner", "Non-veg"],
      price: "₹100–250",
      bestTime: "After dark; Ramadan is peak",
      eatAt: "Walking the lane",
      image: "assets/spot-06.jpg",
      imageAlt:
        "Chicken changezi in a blackened karahi, lit by the firelight of a night street stall.",
      x: 38,
      y: 11,
      accent: "olive",
      mapsQuery: "Zakaria Street Nakhoda Masjid Kolkata"
    },
    {
      name: "Tiretta Bazaar",
      area: "Tiretta",
      since: "mornings only",
      order: "Chinese breakfast",
      orderNote: "fish-ball soup, steamed buns, strong sweet tea",
      blurb:
        "Kolkata's Chinese community has been serving breakfast in these lanes for generations. Come early, follow the steam, and order by pointing at whatever the next table is having.",
      tags: ["Breakfast", "Rare find"],
      price: "₹50–120",
      bestTime: "Early morning, 6–9 am",
      eatAt: "At a shared lane table",
      image: "assets/spot-07.jpg",
      imageAlt:
        "Steamed buns in a bamboo basket beside fish-ball soup at a Kolkata Chinese breakfast stall.",
      x: 50,
      y: 20,
      accent: "clay",
      mapsQuery: "Tiretta Bazaar Chinese breakfast Kolkata"
    },
    {
      name: "Radhu Babu'r Telebhaja",
      area: "Maidan",
      since: "the evening shift",
      order: "Mochar chop + beguni",
      orderNote: "eat in rounds, straight from the kadai",
      blurb:
        "As the Maidan cools, the oil starts singing. Banana-flower chops, batter-fried brinjal and a queue that knows exactly what it's doing. This is the snack stop that makes the walk home longer.",
      tags: ["Snack", "Veg"],
      price: "₹20–50",
      bestTime: "Evening, 4–8 pm",
      eatAt: "Roadside, by the kadai",
      image: "assets/spot-08.jpg",
      imageAlt:
        "Telebhaja fritters on newspaper beside a bowl of green chutney at an evening Maidan stall.",
      x: 40,
      y: 67,
      accent: "ochre",
      mapsQuery: "Radhu Babu telebhaja Maidan Kolkata"
    },
    {
      name: "Arsalan",
      area: "Park Circus",
      since: "a biryani institution",
      order: "Mutton biryani",
      orderNote: "add a chaap; yes, the potato absolutely counts",
      blurb:
        "Kolkata biryani is gentler and sweeter than its cousins, and it comes with a whole potato — a hill some will die on. Arsalan's plate is the easiest way to understand the fuss.",
      tags: ["Dinner", "Biryani"],
      price: "₹150–320",
      bestTime: "Dinner, 7–11 pm",
      eatAt: "Upstairs in the dining room",
      image: "assets/spot-09.jpg",
      imageAlt:
        "Kolkata mutton biryani with a whole potato and boiled egg on a brass thali.",
      x: 76,
      y: 60,
      accent: "olive",
      mapsQuery: "Arsalan Restaurant Park Circus Kolkata"
    },
    {
      name: "Vivekananda Park Phuchka",
      area: "Southern Avenue",
      since: "after sundown",
      order: "Phuchka",
      orderNote: "less tetul jol if you're sensible; more if you're brave",
      blurb:
        "A ring of carts, a mob of regulars, and the city's sourest, spiciest phuchka. The trick is to eat standing up, keep count with the vendor, and never admit defeat.",
      tags: ["Snack", "Veg"],
      price: "₹30–60",
      bestTime: "After sundown, 4–8 pm",
      eatAt: "By the park railings",
      image: "assets/spot-10.jpg",
      imageAlt:
        "A phuchka being filled with spiced potato and tamarind water at a park-side Kolkata cart.",
      x: 54,
      y: 81,
      accent: "clay",
      mapsQuery: "Vivekananda Park phuchka Southern Avenue Kolkata"
    },
    {
      name: "Golbari",
      area: "Shyambazar",
      since: "since 1924",
      order: "Kosha mangsho",
      orderNote: "with paratha, and no apologies for the oil",
      blurb:
        "A Shyambazar counter with a single-minded devotion to kosha mangsho: dark, slow-cooked mutton in a gravy that stains the paratha and your memory. Order at the counter, find a sliver of table, and get to work.",
      tags: ["Bengali", "Legend"],
      price: "₹160–300",
      bestTime: "Lunch, noon–4 pm",
      eatAt: "At the counter, elbow to elbow",
      image: "assets/spot-06.jpg",
      imageAlt:
        "Dark, slow-cooked mutton curry in a blackened karahi at a Kolkata eatery.",
      x: 29,
      y: 8,
      accent: "olive",
      mapsQuery: "Golbari Shyambazar Kolkata"
    },
    {
      name: "Royal Indian Hotel",
      area: "Chitpur",
      since: "since 1905",
      order: "Mutton biryani",
      orderNote: "ask for the chaap; share the potato",
      blurb:
        "A Chitpur institution from 1905, all high ceilings and older manners. The mutton biryani arrives with a potato, an egg and a gravy that has had a century to think about itself.",
      tags: ["Biryani", "Heritage"],
      price: "₹150–320",
      bestTime: "Lunch & dinner, 12–10 pm",
      eatAt: "In the old dining hall",
      image: "assets/spot-09.jpg",
      imageAlt:
        "Mutton biryani with a whole potato and boiled egg on a brass thali.",
      x: 35,
      y: 4,
      accent: "clay",
      mapsQuery: "Royal Indian Hotel Chitpur Kolkata"
    },
    {
      name: "Mitra Cafe",
      area: "Shyambazar",
      since: "since 1920",
      order: "Fish fry + kobiraji",
      orderNote: "the kobiraji is a crumbed monster; split it",
      blurb:
        "The fish fry is crisp, the kobiraji is a golden crumbed monster, and the queue is part of the ritual. A Shyambazar snack stop that has been doing one thing well since 1920.",
      tags: ["Snack", "Old-school"],
      price: "₹70–180",
      bestTime: "Afternoons, 12–4 pm",
      eatAt: "At a marble table",
      image: "assets/spot-02.jpg",
      imageAlt:
        "Fish fry and buttered bread on an enamel plate at an old Kolkata cafe.",
      x: 45,
      y: 8,
      accent: "ochre",
      mapsQuery: "Mitra Cafe Shyambazar Kolkata"
    },
    {
      name: "Sen Mahasay",
      area: "Shyambazar",
      since: "since 1930",
      order: "Kachagolla",
      orderNote: "then a nolen-gur sandesh if winter allows",
      blurb:
        "A Shyambazar sweet counter where the kachagolla is soft enough to argue with. Add a nolen-gur sandesh when winter is in town; leave with a box you promised to share.",
      tags: ["Sweet", "Veg"],
      price: "₹25–60",
      bestTime: "All day, 9 am–9 pm",
      eatAt: "At the sweet counter",
      image: "assets/spot-sweets.jpg",
      imageAlt:
        "Assorted Bengali sweets, including sandesh, rajbhog and ledikeni, on brass trays in an old Kolkata sweet shop.",
      x: 53,
      y: 6,
      accent: "clay",
      mapsQuery: "Sen Mahasay Shyambazar Kolkata"
    },
    {
      name: "Girish Chandra Dey & Nakur Chandra Nandy",
      area: "Jorasanko",
      since: "since 1844",
      order: "Nakur sondesh",
      orderNote: "buy a box; eat one before you leave",
      blurb:
        "Sondesh in Jorasanko since 1844, still made with the kind of patience that shows. Buy a mixed box, eat one on the pavement, and understand why the queue doesn't mind.",
      tags: ["Sweet", "Heritage"],
      price: "₹30–90",
      bestTime: "Mornings, 8 am–1 pm",
      eatAt: "On the pavement outside",
      image: "assets/spot-05.jpg",
      imageAlt:
        "Rosogolla in syrup in a clay bowl at a heritage Kolkata sweet shop.",
      x: 31,
      y: 20,
      accent: "ochre",
      mapsQuery: "Girish Chandra Dey Nakur Chandra Nandy Jorasanko Kolkata"
    },
    {
      name: "Bhim Chandra Nag",
      area: "Hatibagan",
      since: "since 1826",
      order: "Ledikeni",
      orderNote: "named for Lady Canning; gone in three bites",
      blurb:
        "The Hatibagan shop credited with naming ledikeni after Lady Canning — a syrupy, saffron-gold sweet that disappears in three bites. A history lesson with a paper plate.",
      tags: ["Sweet", "Veg"],
      price: "₹25–70",
      bestTime: "All day, 8 am–9 pm",
      eatAt: "At the counter",
      image: "assets/spot-sweets.jpg",
      imageAlt:
        "Bengali sweets including ledikeni and sandesh on brass trays at an old sweet shop.",
      x: 42,
      y: 18,
      accent: "clay",
      mapsQuery: "Bhim Chandra Nag Hatibagan Kolkata"
    },
    {
      name: "Sharma Tea Shop",
      area: "Chandni Chowk",
      since: "since the 1930s",
      order: "Kulhad chai + butter toast",
      orderNote: "stand at the cart; the toast is the point",
      blurb:
        "A Chandni Chowk chai counter where the kulhad is hot, the toast is buttered with conviction, and the pavement is the dining room. Come early; the office crowd knows.",
      tags: ["Tea", "Morning"],
      price: "₹20–60",
      bestTime: "Mornings, 7–11 am",
      eatAt: "On the pavement, cup in hand",
      image: "assets/spot-04.jpg",
      imageAlt:
        "A tall glass of golden drink with crushed ice at a Kolkata street counter.",
      x: 57,
      y: 22,
      accent: "ochre",
      mapsQuery: "Sharma Tea Shop Chandni Chowk Kolkata"
    },
    {
      name: "Indian Coffee House",
      area: "College Street",
      since: "since 1942",
      order: "Cold coffee + mutton cutlet",
      orderNote: "take the corner table; argue about books",
      blurb:
        "College Street's debating chamber, complete with ceiling fans and cutlets. Order a cold coffee and a mutton cutlet, then stay long enough to lose an argument.",
      tags: ["Cafe", "Heritage"],
      price: "₹60–180",
      bestTime: "Afternoons, 11 am–6 pm",
      eatAt: "Under the ceiling fans",
      image: "assets/spot-02.jpg",
      imageAlt:
        "A cutlet and buttered bread on an enamel plate at a Kolkata coffee house.",
      x: 47,
      y: 28,
      accent: "olive",
      mapsQuery: "Indian Coffee House College Street Kolkata"
    },
    {
      name: "Surya Kumar Modak",
      area: "Chandni Chowk",
      since: "a Chandni Chowk veteran",
      order: "Rajbhog",
      orderNote: "bigger, saffron-stained, quietly imperial",
      blurb:
        "A Chandni Chowk sweet shop with an imperial streak: rajbhog big enough to need two hands, saffron-stained and quietly extravagant. The counter does the rest.",
      tags: ["Sweet", "Veg"],
      price: "₹35–80",
      bestTime: "All day, 9 am–8 pm",
      eatAt: "By the sweet counter",
      image: "assets/spot-05.jpg",
      imageAlt:
        "Rosogolla in syrup in a clay bowl at a heritage Kolkata sweet shop.",
      x: 66,
      y: 29,
      accent: "clay",
      mapsQuery: "Surya Kumar Modak Chandni Chowk Kolkata"
    },
    {
      name: "Ganguram & Sons",
      area: "Hatibagan",
      since: "since 1885",
      order: "Sandesh",
      orderNote: "the plain one first; then the chocolate",
      blurb:
        "A sweet-shop dynasty with a Hatibagan flagship and a sandesh for every mood. Start plain, then work your way toward the chocolate one.",
      tags: ["Sweet", "Veg"],
      price: "₹25–70",
      bestTime: "All day, 9 am–9 pm",
      eatAt: "Standing at the counter",
      image: "assets/spot-sweets.jpg",
      imageAlt:
        "Assorted Bengali sweets on brass trays at a heritage Kolkata sweet shop.",
      x: 27,
      y: 14,
      accent: "ochre",
      mapsQuery: "Ganguram and Sons Hatibagan Kolkata"
    },
    {
      name: "Aminia",
      area: "New Market",
      since: "since 1929",
      order: "Mutton biryani",
      orderNote: "a whole potato, an egg, and a spoonful of the gravy",
      blurb:
        "New Market biryani with the full Kolkata kit: fragrant rice, tender mutton, a whole potato, an egg and a gravy you'll want to drink. Old-school, busy, and unbothered.",
      tags: ["Biryani", "Old-school"],
      price: "₹140–320",
      bestTime: "Lunch & dinner, 12–10 pm",
      eatAt: "Upstairs in the dining room",
      image: "assets/spot-09.jpg",
      imageAlt:
        "Kolkata mutton biryani with a whole potato and boiled egg on a brass thali.",
      x: 47,
      y: 49,
      accent: "clay",
      mapsQuery: "Aminia New Market Kolkata"
    },
    {
      name: "Badshah Rolls",
      area: "New Market",
      since: "a New Market institution",
      order: "Egg roll",
      orderNote: "double egg, extra onion, lime on the side",
      blurb:
        "A New Market pavement institution where the egg roll is assembled at speed: paratha, egg, onion, lime, paper. Eat it walking; that's the correct method.",
      tags: ["Roll", "Street"],
      price: "₹50–120",
      bestTime: "Afternoons & evenings",
      eatAt: "On the pavement, roll in hand",
      image: "assets/spot-01.jpg",
      imageAlt:
        "A kathi roll wrapped in paper with lime and onions on a worn steel counter.",
      x: 52,
      y: 44,
      accent: "ochre",
      mapsQuery: "Badshah Rolls New Market Kolkata"
    },
    {
      name: "Nahoum & Sons",
      area: "New Market",
      since: "since 1902",
      order: "Fruit cake",
      orderNote: "and a cheese pastry you'll come back for",
      blurb:
        "A New Market bakery from 1902 that still smells of butter and old Calcutta. The fruit cake is the icon; the cheese pastry is the quiet winner.",
      tags: ["Bakery", "Heritage"],
      price: "₹80–400",
      bestTime: "Mornings, 9 am–1 pm",
      eatAt: "At the glass counter",
      image: "assets/spot-bakery.jpg",
      imageAlt:
        "Fruit cake, cheese pastries and rum balls on a glass counter in a heritage Kolkata bakery.",
      x: 57,
      y: 40,
      accent: "clay",
      mapsQuery: "Nahoum and Sons New Market Kolkata"
    },
    {
      name: "Dolly's Tea House",
      area: "Elgin",
      since: "a heritage tearoom",
      order: "Chai + chicken pantheras",
      orderNote: "the ceiling fans do half the work",
      blurb:
        "A heritage tearoom in Elgin where the ceiling fans turn slowly and the chicken pantheras arrive hot. Order tea, settle in, and let the afternoon go.",
      tags: ["Tea", "Old-school"],
      price: "₹80–200",
      bestTime: "Evenings, 5–9 pm",
      eatAt: "In a corner booth",
      image: "assets/spot-04.jpg",
      imageAlt:
        "A tall glass of golden drink with crushed ice on a marble counter.",
      x: 56,
      y: 53,
      accent: "olive",
      mapsQuery: "Dollys Tea House Elgin Kolkata"
    },
    {
      name: "Flurys",
      area: "Park Street",
      since: "since 1927",
      order: "English breakfast",
      orderNote: "or just a rum ball and strong coffee",
      blurb:
        "Park Street's 1927 bakery, all croissants and old-world manners. Come for breakfast on the pavement, or just a rum ball and a strong coffee.",
      tags: ["Bakery", "Heritage"],
      price: "₹300–650",
      bestTime: "Mornings, 7:30–11 am",
      eatAt: "At the pavement tables",
      image: "assets/spot-bakery.jpg",
      imageAlt:
        "Pastries, fruit cake and rum balls on a glass counter in a heritage Kolkata bakery.",
      x: 62,
      y: 57,
      accent: "ochre",
      mapsQuery: "Flurys Park Street Kolkata"
    },
    {
      name: "Kusum Rolls",
      area: "Park Street",
      since: "a Park Street roll cart",
      order: "Chicken roll",
      orderNote: "extra chilli, no lettuce, walk while you eat",
      blurb:
        "A Park Street roll cart with a following that stretches down the block. Chicken roll, extra chilli, no lettuce, eaten on the move.",
      tags: ["Roll", "Street"],
      price: "₹60–140",
      bestTime: "Evenings, 5–10 pm",
      eatAt: "At the cart, on Park Street",
      image: "assets/spot-01.jpg",
      imageAlt:
        "A chicken kathi roll wrapped in paper with lime and onions.",
      x: 66,
      y: 52,
      accent: "clay",
      mapsQuery: "Kusum Rolls Park Street Kolkata"
    },
    {
      name: "Hot Kati Roll",
      area: "Park Street",
      since: "a late-night ritual",
      order: "Egg chicken roll",
      orderNote: "the line moves fast; your appetite should too",
      blurb:
        "The late-night Park Street roll stop, when the restaurants have closed and the kerb is the table. Egg chicken roll, paper napkin, no regrets.",
      tags: ["Roll", "Late-night"],
      price: "₹60–150",
      bestTime: "After dark, 7 pm–1 am",
      eatAt: "Standing on the kerb",
      image: "assets/hero-kolkata.jpg",
      imageAlt:
        "A Kolkata street-food vendor wrapping a kathi roll at a glowing dusk cart.",
      x: 69,
      y: 57,
      accent: "olive",
      mapsQuery: "Hot Kati Roll Park Street Kolkata"
    },
    {
      name: "Peter Cat",
      area: "Park Street",
      since: "since 1975",
      order: "Chelo kebab",
      orderNote: "rice, butter, kebab, and a cherry on top",
      blurb:
        "The chelo kebab is a Park Street rite of passage: buttered rice, a kebab, a grilled tomato and a cherry on top. Low light, older waiters, zero irony.",
      tags: ["Kebab", "Heritage"],
      price: "₹350–650",
      bestTime: "Dinner, 7–11 pm",
      eatAt: "In the low-lit dining room",
      image: "assets/spot-06.jpg",
      imageAlt:
        "A rich kebab curry in a blackened karahi, lit warmly in a Kolkata dining room.",
      x: 73,
      y: 48,
      accent: "ochre",
      mapsQuery: "Peter Cat Park Street Kolkata"
    },
    {
      name: "Shiraz Golden Restaurant",
      area: "Park Street",
      since: "a Park Street fixture",
      order: "Biryani + chaap",
      orderNote: "the chaap is the real order; biryani is the excuse",
      blurb:
        "A Park Street fixture where the chaap is the real order and the biryani is the excuse. Go hungry, leave slow.",
      tags: ["Biryani", "Non-veg"],
      price: "₹160–340",
      bestTime: "Dinner, 7–11 pm",
      eatAt: "In the busy dining room",
      image: "assets/spot-09.jpg",
      imageAlt:
        "Kolkata mutton biryani with a whole potato and boiled egg.",
      x: 69,
      y: 64,
      accent: "clay",
      mapsQuery: "Shiraz Golden Restaurant Park Street Kolkata"
    },
    {
      name: "Zam Zam",
      area: "Park Circus",
      since: "a Park Circus fixture",
      order: "Mutton chaap",
      orderNote: "with paratha and a wedge of lime",
      blurb:
        "A Park Circus fixture for mutton chaap and paratha after dark. Shared tables, fast service, and a clientele that knows exactly what it came for.",
      tags: ["Kebab", "Late-night"],
      price: "₹120–300",
      bestTime: "After dark, 7 pm–midnight",
      eatAt: "At a shared table",
      image: "assets/spot-06.jpg",
      imageAlt:
        "Rich mutton curry in a blackened karahi at a Kolkata eatery.",
      x: 80,
      y: 66,
      accent: "olive",
      mapsQuery: "Zam Zam Park Circus Kolkata"
    },
    {
      name: "Sikkim House",
      area: "Middleton Row",
      since: "a canteen secret",
      order: "Steamed pork momos",
      orderNote: "the chilli oil is not optional",
      blurb:
        "A Middleton Row canteen with a cult momo following. Steamed pork momos, chilli oil, a shared table, and no pretence whatsoever.",
      tags: ["Momo", "Hidden"],
      price: "₹80–200",
      bestTime: "Lunch, 12–3 pm",
      eatAt: "In the canteen, elbow to elbow",
      image: "assets/spot-07.jpg",
      imageAlt:
        "Steamed buns in a bamboo basket beside a bowl of soup at a Kolkata canteen.",
      x: 69,
      y: 42,
      accent: "ochre",
      mapsQuery: "Sikkim House Middleton Row Kolkata"
    },
    {
      name: "Suruchi",
      area: "Esplanade",
      since: "since 1965",
      order: "Rajasthani thali",
      orderNote: "unlimited, unhurried, unbelievably filling",
      blurb:
        "An Esplanade thali room since 1965, serving Rajasthan by the unlimited plate. Come hungry, pace yourself, and leave the rice for the end.",
      tags: ["Thali", "Veg"],
      price: "₹250–450",
      bestTime: "Lunch & dinner",
      eatAt: "In the cool dining room",
      image: "assets/spot-thali.jpg",
      imageAlt:
        "A generous Indian thali with curries, rice and bread on a brass plate.",
      x: 74,
      y: 32,
      accent: "clay",
      mapsQuery: "Suruchi Restaurant Esplanade Kolkata"
    },
    {
      name: "Balaram Mullick & Radharaman Mullick",
      area: "Bhowanipore",
      since: "since 1885",
      order: "Baked mishti doi",
      orderNote: "caramelised on top, cold beneath",
      blurb:
        "Bhowanipore's sweet landmark since 1885, famous for baked mishti doi with a caramelised top. Cold, creamy, and impossible to stop at one.",
      tags: ["Sweet", "Veg"],
      price: "₹40–100",
      bestTime: "All day, 8 am–10 pm",
      eatAt: "At the sweet counter",
      image: "assets/spot-05.jpg",
      imageAlt:
        "Mishti doi in a clay bowl beside rosogolla at a heritage Kolkata sweet shop.",
      x: 53,
      y: 62,
      accent: "ochre",
      mapsQuery: "Balaram Mullick Radharaman Mullick Bhowanipore Kolkata"
    },
    {
      name: "Kalika Mukhorochok",
      area: "Kalighat",
      since: "the evening shift",
      order: "Telebhaja",
      orderNote: "whatever came out last; point and pay",
      blurb:
        "A Kalighat telebhaja counter that reads the evening like a menu. Point at what came out of the kadai last, pay, and eat by the road.",
      tags: ["Snack", "Veg"],
      price: "₹20–60",
      bestTime: "Evening, 4–8 pm",
      eatAt: "Roadside, by the kadai",
      image: "assets/spot-08.jpg",
      imageAlt:
        "Fresh telebhaja fritters on newspaper with green chutney at a Kolkata stall.",
      x: 43,
      y: 74,
      accent: "clay",
      mapsQuery: "Kalika Mukhorochok Kalighat Kolkata"
    },
    {
      name: "Bhojohori Manna",
      area: "Ballygunge",
      since: "since 2003",
      order: "Kosha mangsho thali",
      orderNote: "mutton, luchi, and a nap you'll need",
      blurb:
        "A Ballygunge dining room that treats Bengali home cooking like a public service. The kosha mangsho thali is the shortcut to understanding the city.",
      tags: ["Bengali", "Thali"],
      price: "₹250–500",
      bestTime: "Lunch, 12–3:30 pm",
      eatAt: "In the cheerful dining room",
      image: "assets/spot-thali.jpg",
      imageAlt:
        "A Bengali thali with mutton curry, luchi, rice, dal and mishti doi on a brass plate.",
      x: 66,
      y: 75,
      accent: "olive",
      mapsQuery: "Bhojohori Manna Ballygunge Kolkata"
    },
    {
      name: "6 Ballygunge Place",
      area: "Ballygunge",
      since: "since 2003",
      order: "Bengali thali",
      orderNote: "the daab chingri is worth the splurge",
      blurb:
        "A Bengali thali in an old Ballygunge house, with daab chingri and kosha mangsho doing the heavy lifting. Book ahead, arrive hungry, skip lunch the next day.",
      tags: ["Bengali", "Heritage"],
      price: "₹400–800",
      bestTime: "Lunch & dinner",
      eatAt: "Upstairs, in the old house",
      image: "assets/spot-02.jpg",
      imageAlt:
        "A Bengali meal of fish fry, curry and bread on an enamel plate.",
      x: 76,
      y: 77,
      accent: "clay",
      mapsQuery: "6 Ballygunge Place Kolkata"
    },
    {
      name: "Kewpie's Kitchen",
      area: "Ballygunge",
      since: "since 1986",
      order: "Kosha mangsho",
      orderNote: "order the mutton and the aloo posto",
      blurb:
        "A leafy Ballygunge courtyard where the mutton kosha and aloo posto taste like someone's grandmother is in the kitchen. Order slowly; the kitchen does too.",
      tags: ["Bengali", "Old-school"],
      price: "₹300–600",
      bestTime: "Lunch, 12–3:30 pm",
      eatAt: "In the leafy courtyard",
      image: "assets/spot-thali.jpg",
      imageAlt:
        "A Bengali thali with mutton curry, luchi, rice and mishti doi.",
      x: 60,
      y: 78,
      accent: "ochre",
      mapsQuery: "Kewpies Kitchen Ballygunge Kolkata"
    },
    {
      name: "Mouchak",
      area: "Ballygunge",
      since: "a Ballygunge institution",
      order: "Mishti + singara",
      orderNote: "the winter nolen gur is the real prize",
      blurb:
        "A Ballygunge sweet-and-snack institution where the singara is hot and the nolen gur is seasonal. The counter is the whole experience.",
      tags: ["Sweet", "Snack"],
      price: "₹30–90",
      bestTime: "All day, 9 am–9 pm",
      eatAt: "At the counter",
      image: "assets/spot-sweets.jpg",
      imageAlt:
        "Assorted Bengali sweets on brass trays at a Kolkata sweet shop.",
      x: 73,
      y: 71,
      accent: "clay",
      mapsQuery: "Mouchak Sweets Ballygunge Kolkata"
    },
    {
      name: "Koshe Kosha",
      area: "Ballygunge",
      since: "since 2004",
      order: "Kosha mangsho",
      orderNote: "with paratha; the gravy is the inheritance",
      blurb:
        "A Ballygunge address for kosha mangsho with paratha, the gravy dark enough to be a personality. Come for lunch and clear the afternoon.",
      tags: ["Bengali", "Non-veg"],
      price: "₹280–550",
      bestTime: "Lunch & dinner",
      eatAt: "At a table in the air-conditioning",
      image: "assets/spot-06.jpg",
      imageAlt:
        "Dark kosha mangsho mutton curry in a blackened karahi.",
      x: 82,
      y: 72,
      accent: "olive",
      mapsQuery: "Koshe Kosha Ballygunge Kolkata"
    },
    {
      name: "Jai Hind Dhaba",
      area: "Ballygunge Phari",
      since: "a late-night dhaba",
      order: "Butter chicken + tandoori roti",
      orderNote: "the post-midnight crowd is the atmosphere",
      blurb:
        "A Ballygunge Phari dhaba that peaks after midnight: butter chicken, tandoori roti, plastic chairs, and a crowd that has nowhere better to be.",
      tags: ["Punjabi", "Late-night"],
      price: "₹200–450",
      bestTime: "Late, 7 pm–2 am",
      eatAt: "At a plastic table",
      image: "assets/spot-03.jpg",
      imageAlt:
        "A stuffed paratha cut open to reveal egg and spiced mince, served with curry.",
      x: 62,
      y: 69,
      accent: "ochre",
      mapsQuery: "Jai Hind Dhaba Ballygunge Phari Kolkata"
    },
    {
      name: "Triangular Park Phuchka",
      area: "Rashbehari",
      since: "after sundown",
      order: "Phuchka",
      orderNote: "six is a starter; twelve is a personality",
      blurb:
        "A Rashbehari evening ritual: a ring of carts, a crowd of regulars, and phuchka with enough tamarind to make you stand up straight. Keep count with the vendor.",
      tags: ["Snack", "Veg"],
      price: "₹30–60",
      bestTime: "Evening, 4–9 pm",
      eatAt: "By the park railings",
      image: "assets/spot-10.jpg",
      imageAlt:
        "A phuchka filled with spiced potato and tamarind water at a park-side cart.",
      x: 60,
      y: 86,
      accent: "clay",
      mapsQuery: "Triangular Park phuchka Rashbehari Kolkata"
    },
    {
      name: "Maharani",
      area: "Dhakuria",
      since: "a Dhakuria institution",
      order: "Singara + mishti",
      orderNote: "the singara queue is the review",
      blurb:
        "A Dhakuria institution where the singara queue is the review. Add a box of mishti; you're already there.",
      tags: ["Snack", "Sweet"],
      price: "₹20–70",
      bestTime: "Evenings, 4–9 pm",
      eatAt: "At the sweet counter",
      image: "assets/spot-08.jpg",
      imageAlt:
        "Fried Bengali snacks on newspaper beside a bowl of chutney.",
      x: 57,
      y: 91,
      accent: "ochre",
      mapsQuery: "Maharani Sweets Dhakuria Kolkata"
    },
    {
      name: "Jhalmuri at Rabindra Sarobar",
      area: "Lake Gardens",
      since: "after sundown",
      order: "Jhalmuri",
      orderNote: "extra mustard oil, extra crunch, extra everything",
      blurb:
        "A lake-side jhalmuri stop that arrives with the evening walkers. Mustard oil, crunchy muri, chopped onion, and a walk that suddenly gets longer.",
      tags: ["Snack", "Veg"],
      price: "₹20–40",
      bestTime: "Evening, 4–8 pm",
      eatAt: "On the lake-side path",
      image: "assets/spot-jhalmuri.jpg",
      imageAlt:
        "A paper cone of jhalmuri held above a Kolkata lakeside path at dusk.",
      x: 49,
      y: 89,
      accent: "clay",
      mapsQuery: "Jhalmuri Rabindra Sarobar Kolkata"
    },
    {
      name: "Lake Market Phuchka",
      area: "Lake Market",
      since: "market mornings",
      order: "Phuchka",
      orderNote: "sharp, sour, and worth the queue",
      blurb:
        "A market-morning phuchka stop with sharp tamarind water and a queue that moves fast. Eat early; the good carts sell out.",
      tags: ["Snack", "Veg"],
      price: "₹30–60",
      bestTime: "Mornings, 9 am–1 pm",
      eatAt: "By the market stalls",
      image: "assets/spot-10.jpg",
      imageAlt:
        "Phuchka being filled with spiced potato and tamarind water at a market-side cart.",
      x: 44,
      y: 83,
      accent: "olive",
      mapsQuery: "Lake Market phuchka Kolkata"
    },
    {
      name: "Sabir's",
      area: "Bediadanga",
      since: "a biryani legend",
      order: "Mutton biryani",
      orderNote: "the potato is non-negotiable",
      blurb:
        "A Bediadanga biryani legend with a patient queue and a potato worth arguing about. The mutton falls apart; the reputation doesn't.",
      tags: ["Biryani", "Cult"],
      price: "₹160–320",
      bestTime: "Lunch & dinner",
      eatAt: "At a packed table",
      image: "assets/spot-09.jpg",
      imageAlt:
        "Kolkata mutton biryani with a whole potato and boiled egg.",
      x: 80,
      y: 86,
      accent: "clay",
      mapsQuery: "Sabirs Restaurant Bediadanga Kolkata"
    },
    {
      name: "Beijing Restaurant",
      area: "Tangra",
      since: "a Tangra original",
      order: "Chilli chicken",
      orderNote: "with fried rice and a cold drink",
      blurb:
        "A Tangra original where chilli chicken and fried rice are served in a dining room that remembers the 1970s. Order too much; share it anyway.",
      tags: ["Chinese", "Non-veg"],
      price: "₹180–400",
      bestTime: "Lunch & dinner",
      eatAt: "In the old dining room",
      image: "assets/spot-chinese.jpg",
      imageAlt:
        "Chilli chicken and egg fried rice at an old Tangra Chinese restaurant.",
      x: 85,
      y: 61,
      accent: "olive",
      mapsQuery: "Beijing Restaurant Tangra Kolkata"
    },
    {
      name: "Kim Ling",
      area: "Tangra",
      since: "a Tangra institution",
      order: "Chilli garlic noodles",
      orderNote: "ask for the house special; share everything",
      blurb:
        "A Tangra institution for chilli garlic noodles and loud round tables. The menu is long; the house special is the shortcut.",
      tags: ["Chinese", "Non-veg"],
      price: "₹180–400",
      bestTime: "Dinner, 6–10 pm",
      eatAt: "At a round table",
      image: "assets/spot-07.jpg",
      imageAlt:
        "Steamed buns in a bamboo basket at a Kolkata Chinese restaurant.",
      x: 88,
      y: 68,
      accent: "ochre",
      mapsQuery: "Kim Ling Tangra Kolkata"
    },
    {
      name: "Gariahat Market Telebhaja",
      area: "Gariahat",
      since: "market-day",
      order: "Telebhaja",
      orderNote: "beguni first, then whatever is singing",
      blurb:
        "The market-edge kadai starts singing in the late afternoon. Beguni, aloo chop, and whatever else is golden — eat standing, chutney in hand.",
      tags: ["Snack", "Veg"],
      price: "₹20–50",
      bestTime: "Evening, 4–8 pm",
      eatAt: "At the market edge",
      image: "assets/spot-08.jpg",
      imageAlt:
        "Golden telebhaja fritters on newspaper with green chutney.",
      x: 66,
      y: 83,
      accent: "clay",
      mapsQuery: "Gariahat market telebhaja Kolkata"
    },
    {
      name: "Behala Phuchka",
      area: "Behala",
      since: "after sundown",
      order: "Phuchka",
      orderNote: "the tamarind water has a kick; pace yourself",
      blurb:
        "A corner cart in Behala with tamarind water that means business. Six is a warm-up; the vendor will keep score.",
      tags: ["Snack", "Veg"],
      price: "₹30–60",
      bestTime: "Evening, 4–9 pm",
      eatAt: "At the corner cart",
      image: "assets/spot-10.jpg",
      imageAlt:
        "Phuchka with spiced potato and tamarind water at a corner cart.",
      x: 30,
      y: 89,
      accent: "ochre",
      mapsQuery: "Behala phuchka Kolkata"
    },
    {
      name: "Salt Lake Momos",
      area: "Salt Lake",
      since: "evening stalls",
      order: "Steamed momos",
      orderNote: "chilli oil, chopped onion, no cutlery",
      blurb:
        "Evening momo stalls in Salt Lake, steam rising into the streetlights. Chilli oil, chopped onion, no cutlery, no ceremony.",
      tags: ["Momo", "Street"],
      price: "₹50–120",
      bestTime: "Evening, 5–9 pm",
      eatAt: "At a Sector 5 stall",
      image: "assets/spot-07.jpg",
      imageAlt:
        "Steamed momos in a bamboo basket at an evening Kolkata stall.",
      x: 88,
      y: 43,
      accent: "clay",
      mapsQuery: "Salt Lake momos Kolkata"
    }
  ]
};
