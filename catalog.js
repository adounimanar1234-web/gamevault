// Real PC game titles and official promotional cover links sourced from Steam listings. All TND prices are illustrative for this academic demo.
const GAMES = [
  {
    "id": "steam-1091500",
    "appId": 1091500,
    "name": "Cyberpunk 2077",
    "genre": "RPG",
    "price": 89.9,
    "year": 2020,
    "tags": [
      "Open world",
      "Sci-fi",
      "Story rich"
    ],
    "desc": "Build your own mercenary and explore the futuristic streets of Night City.",
    "features": [
      "Character customization",
      "Open-world quests",
      "First-person action"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1091500/e9047d8ec47ae3d94bb8b464fb0fc9e9972b4ac7/header.jpg?t=1794474878",
    "source": "https://store.steampowered.com/app/1091500/",
    "label": null
  },
  {
    "id": "steam-1245620",
    "appId": 1245620,
    "name": "Elden Ring",
    "genre": "RPG",
    "price": 129.9,
    "year": 2022,
    "tags": [
      "Dark fantasy",
      "Soulslike",
      "Open world"
    ],
    "desc": "Explore the Lands Between, uncover mysteries and battle formidable enemies.",
    "features": [
      "Open-world exploration",
      "Character builds",
      "Boss battles"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg?t=1790290043",
    "source": "https://store.steampowered.com/app/1245620/",
    "label": null
  },
  {
    "id": "steam-1174180",
    "appId": 1174180,
    "name": "Red Dead Redemption 2",
    "genre": "Adventure",
    "price": 99.9,
    "year": 2019,
    "tags": [
      "Open world",
      "Western",
      "Story rich"
    ],
    "desc": "Follow Arthur Morgan and the Van der Linde gang across the American frontier.",
    "features": [
      "Story campaign",
      "Open-world exploration",
      "Western action"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg?t=1759502961",
    "source": "https://store.steampowered.com/app/1174180/",
    "label": null
  },
  {
    "id": "steam-1086940",
    "appId": 1086940,
    "name": "Baldur's Gate 3",
    "genre": "RPG",
    "price": 139.9,
    "year": 2023,
    "tags": [
      "Fantasy",
      "Turn-based",
      "D&D"
    ],
    "desc": "Gather a party and shape a fantasy adventure through choices and tactical combat.",
    "features": [
      "Party customization",
      "Turn-based combat",
      "Branching story"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1086940/48a2fcbda8565bb45025e98fd8ebde8a7203f6a0/header.jpg?t=1797422384",
    "source": "https://store.steampowered.com/app/1086940/",
    "label": null
  },
  {
    "id": "steam-1551360",
    "appId": 1551360,
    "name": "Forza Horizon 5",
    "genre": "Racing",
    "price": 119.9,
    "year": 2021,
    "tags": [
      "Open world",
      "Driving",
      "Arcade"
    ],
    "desc": "Drive across a colorful open-world Mexico in a huge collection of cars.",
    "features": [
      "Open-world driving",
      "Car customization",
      "Racing events"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg?t=1788546569",
    "source": "https://store.steampowered.com/app/1551360/",
    "label": null
  },
  {
    "id": "steam-990080",
    "appId": 990080,
    "name": "Hogwarts Legacy",
    "genre": "RPG",
    "price": 99.9,
    "year": 2023,
    "tags": [
      "Magic",
      "Fantasy",
      "Open world"
    ],
    "desc": "Attend Hogwarts in the 1800s and discover magical locations and secrets.",
    "features": [
      "Spellcasting",
      "Character customization",
      "Exploration"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/990080/be2971b1023bccb04f993887d70ef4d2060262cf/header.jpg?t=1790708992",
    "source": "https://store.steampowered.com/app/990080/",
    "label": null
  },
  {
    "id": "steam-1593500",
    "appId": 1593500,
    "name": "God of War",
    "genre": "Action",
    "price": 79.9,
    "year": 2022,
    "tags": [
      "Mythology",
      "Story rich",
      "Adventure"
    ],
    "desc": "Join Kratos and Atreus on a journey through the world of Norse mythology.",
    "features": [
      "Story campaign",
      "Third-person combat",
      "Exploration"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg?t=1763059412",
    "source": "https://store.steampowered.com/app/1593500/",
    "label": null
  },
  {
    "id": "steam-2322010",
    "appId": 2322010,
    "name": "God of War Ragnarök",
    "genre": "Action",
    "price": 149.9,
    "year": 2024,
    "tags": [
      "Mythology",
      "Adventure",
      "Story rich"
    ],
    "desc": "Return to the Nine Realms as Kratos and Atreus face an approaching conflict.",
    "features": [
      "Story-driven adventure",
      "Action combat",
      "Realm exploration"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2322010/header.jpg?t=1776465233",
    "source": "https://store.steampowered.com/app/2322010/",
    "label": null
  },
  {
    "id": "steam-2215430",
    "appId": 2215430,
    "name": "Ghost of Tsushima Director's Cut",
    "genre": "Action",
    "price": 139.9,
    "year": 2024,
    "tags": [
      "Samurai",
      "Open world",
      "Story rich"
    ],
    "desc": "Explore Tsushima as a samurai fighting to defend his home.",
    "features": [
      "Sword combat",
      "Open-world exploration",
      "Story campaign"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2215430/header.jpg?t=1763409398",
    "source": "https://store.steampowered.com/app/2215430/",
    "label": null
  },
  {
    "id": "steam-2420110",
    "appId": 2420110,
    "name": "Horizon Forbidden West",
    "genre": "Adventure",
    "price": 139.9,
    "year": 2024,
    "tags": [
      "Sci-fi",
      "Open world",
      "Action"
    ],
    "desc": "Follow Aloy into a new frontier filled with remarkable machines and ancient secrets.",
    "features": [
      "Exploration",
      "Machine combat",
      "Story quests"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/2420110/header.jpg?t=1789585745",
    "source": "https://store.steampowered.com/app/2420110/",
    "label": null
  },
  {
    "id": "steam-292030",
    "appId": 292030,
    "name": "The Witcher 3: Wild Hunt",
    "genre": "RPG",
    "price": 59.9,
    "year": 2015,
    "tags": [
      "Fantasy",
      "Open world",
      "Story rich"
    ],
    "desc": "Travel the Continent as Geralt, hunting monsters and making consequential choices.",
    "features": [
      "Monster contracts",
      "Branching quests",
      "Open-world exploration"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/292030/4b5b1ba5061b8a992cc69ac58b4245434edb4296/header.jpg?t=1797005586",
    "source": "https://store.steampowered.com/app/292030/",
    "label": null
  },
  {
    "id": "steam-3240220",
    "appId": 3240220,
    "name": "Grand Theft Auto V Enhanced",
    "genre": "Action",
    "price": 69.9,
    "year": 2025,
    "tags": [
      "Open world",
      "Driving",
      "Story rich"
    ],
    "desc": "Explore Los Santos through the intersecting stories of three playable protagonists.",
    "features": [
      "Open-world driving",
      "Story campaign",
      "Online modes"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/3240220/header.jpg?t=1781187782",
    "source": "https://store.steampowered.com/app/3240220/",
    "label": null
  },
  {
    "id": "steam-1817070",
    "appId": 1817070,
    "name": "Marvel's Spider-Man Remastered",
    "genre": "Action",
    "price": 109.9,
    "year": 2022,
    "tags": [
      "Superhero",
      "Open world",
      "Adventure"
    ],
    "desc": "Swing through New York City and take on challenges as Spider-Man.",
    "features": [
      "Web-swinging",
      "Story campaign",
      "Action combat"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1817070/header.jpg?t=1787838689",
    "source": "https://store.steampowered.com/app/1817070/",
    "label": null
  },
  {
    "id": "steam-1145360",
    "appId": 1145360,
    "name": "Hades",
    "genre": "Action",
    "price": 39.9,
    "year": 2020,
    "tags": [
      "Roguelike",
      "Mythology",
      "Indie"
    ],
    "desc": "Try to escape the Underworld as Zagreus, using powers from the Greek gods.",
    "features": [
      "Fast-paced combat",
      "Randomized runs",
      "Story progression"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg?t=1758127023",
    "source": "https://store.steampowered.com/app/1145360/",
    "label": null
  },
  {
    "id": "steam-1145350",
    "appId": 1145350,
    "name": "Hades II",
    "genre": "Action",
    "price": 64.9,
    "year": 2025,
    "tags": [
      "Roguelike",
      "Mythology",
      "Indie"
    ],
    "desc": "Fight through mythological realms as Melinoë using magic and weapons.",
    "features": [
      "Roguelike runs",
      "Magic combat",
      "Character progression"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145350/91ac334a2c137d08968ccc0bc474a02579602100/header.jpg?t=1779901265",
    "source": "https://store.steampowered.com/app/1145350/",
    "label": null
  },
  {
    "id": "steam-367520",
    "appId": 367520,
    "name": "Hollow Knight",
    "genre": "Platformer",
    "price": 24.9,
    "year": 2017,
    "tags": [
      "Metroidvania",
      "Indie",
      "Adventure"
    ],
    "desc": "Discover the underground kingdom of Hallownest and its interconnected mysteries.",
    "features": [
      "Precision combat",
      "Exploration",
      "Platforming"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/367520/3c3489495136b26b34f8a9543c7f5645b99d388c/header.jpg?t=1776125684",
    "source": "https://store.steampowered.com/app/367520/",
    "label": null
  },
  {
    "id": "steam-413150",
    "appId": 413150,
    "name": "Stardew Valley",
    "genre": "Simulation",
    "price": 29.9,
    "year": 2016,
    "tags": [
      "Farming",
      "Cozy",
      "Indie"
    ],
    "desc": "Restore an old farm, meet townspeople and build a life in the valley.",
    "features": [
      "Farming and crafting",
      "Relationships",
      "Seasonal activities"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg?t=1786554168",
    "source": "https://store.steampowered.com/app/413150/",
    "label": null
  },
  {
    "id": "steam-105600",
    "appId": 105600,
    "name": "Terraria",
    "genre": "Adventure",
    "price": 19.9,
    "year": 2011,
    "tags": [
      "Sandbox",
      "Survival",
      "Crafting"
    ],
    "desc": "Dig, build and explore a pixel-art world filled with resources and discoveries.",
    "features": [
      "World exploration",
      "Crafting",
      "Boss encounters"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg?t=1792530636",
    "source": "https://store.steampowered.com/app/105600/",
    "label": null
  },
  {
    "id": "steam-264710",
    "appId": 264710,
    "name": "Subnautica",
    "genre": "Adventure",
    "price": 49.9,
    "year": 2018,
    "tags": [
      "Survival",
      "Ocean",
      "Exploration"
    ],
    "desc": "Survive on an alien ocean planet by diving, gathering resources and building equipment.",
    "features": [
      "Underwater exploration",
      "Base building",
      "Survival crafting"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/264710/header.jpg?t=1797241335",
    "source": "https://store.steampowered.com/app/264710/",
    "label": null
  },
  {
    "id": "steam-1426210",
    "appId": 1426210,
    "name": "It Takes Two",
    "genre": "Adventure",
    "price": 59.9,
    "year": 2021,
    "tags": [
      "Co-op",
      "Puzzle",
      "Platformer"
    ],
    "desc": "Work together as Cody and May in a creative two-player adventure.",
    "features": [
      "Two-player co-op",
      "Platforming",
      "Puzzle solving"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1426210/header.jpg?t=1796999535",
    "source": "https://store.steampowered.com/app/1426210/",
    "label": null
  },
  {
    "id": "steam-620",
    "appId": 620,
    "name": "Portal 2",
    "genre": "Puzzle",
    "price": 14.9,
    "year": 2011,
    "tags": [
      "Puzzle",
      "Sci-fi",
      "Co-op"
    ],
    "desc": "Solve physics challenges with portals in a witty science-fiction setting.",
    "features": [
      "Physics puzzles",
      "Single-player campaign",
      "Co-op puzzles"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/620/faffc0f560786e2f05104a8d2fac837c6969bf13/header.jpg?t=1790187113",
    "source": "https://store.steampowered.com/app/620/",
    "label": null
  },
  {
    "id": "steam-227300",
    "appId": 227300,
    "name": "Euro Truck Simulator 2",
    "genre": "Simulation",
    "price": 34.9,
    "year": 2012,
    "tags": [
      "Driving",
      "Relaxing",
      "Management"
    ],
    "desc": "Deliver cargo across European roads and develop a trucking business.",
    "features": [
      "Truck driving",
      "Cargo deliveries",
      "Company management"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/227300/9a81dc3126c56637297b654f9dcac057cfd79b77/header.jpg?t=1797325380",
    "source": "https://store.steampowered.com/app/227300/",
    "label": null
  },
  {
    "id": "steam-244210",
    "appId": 244210,
    "name": "Assetto Corsa",
    "genre": "Racing",
    "price": 29.9,
    "year": 2014,
    "tags": [
      "Driving",
      "Simulation",
      "Motorsport"
    ],
    "desc": "Drive a selection of cars on detailed tracks with a focus on racing simulation.",
    "features": [
      "Track racing",
      "Car handling",
      "Driving simulation"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/244210/header.jpg?t=1793288663",
    "source": "https://store.steampowered.com/app/244210/",
    "label": null
  },
  {
    "id": "steam-1222680",
    "appId": 1222680,
    "name": "Need for Speed Heat",
    "genre": "Racing",
    "price": 49.9,
    "year": 2019,
    "tags": [
      "Street racing",
      "Open world",
      "Customization"
    ],
    "desc": "Compete in daytime races and nighttime challenges in Palm City.",
    "features": [
      "Street racing",
      "Car customization",
      "Open-world driving"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1222680/header.jpg?t=1777414224",
    "source": "https://store.steampowered.com/app/1222680/",
    "label": null
  },
  {
    "id": "steam-1846380",
    "appId": 1846380,
    "name": "Need for Speed Unbound",
    "genre": "Racing",
    "price": 79.9,
    "year": 2022,
    "tags": [
      "Street racing",
      "Arcade",
      "Customization"
    ],
    "desc": "Race in Lakeshore and personalize cars with a distinctive visual style.",
    "features": [
      "Street racing",
      "Vehicle customization",
      "Open-world challenges"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1846380/eacea0635efb7af9054f6b299060fee32404ace7/header.jpg?t=1777394467",
    "source": "https://store.steampowered.com/app/1846380/",
    "label": null
  },
  {
    "id": "steam-2050650",
    "appId": 2050650,
    "name": "Resident Evil 4",
    "genre": "Horror",
    "price": 89.9,
    "year": 2023,
    "tags": [
      "Survival horror",
      "Action",
      "Story rich"
    ],
    "desc": "Follow Leon on a rescue mission in a remote village filled with danger.",
    "features": [
      "Survival horror",
      "Resource management",
      "Story campaign"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg?t=1772502922",
    "source": "https://store.steampowered.com/app/2050650/",
    "label": null
  },
  {
    "id": "steam-1196590",
    "appId": 1196590,
    "name": "Resident Evil Village",
    "genre": "Horror",
    "price": 69.9,
    "year": 2021,
    "tags": [
      "Survival horror",
      "First-person",
      "Story rich"
    ],
    "desc": "Explore a mysterious village and confront its terrifying inhabitants.",
    "features": [
      "First-person exploration",
      "Resource management",
      "Story campaign"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1196590/header.jpg?t=1776927117",
    "source": "https://store.steampowered.com/app/1196590/",
    "label": null
  },
  {
    "id": "steam-883710",
    "appId": 883710,
    "name": "Resident Evil 2",
    "genre": "Horror",
    "price": 54.9,
    "year": 2019,
    "tags": [
      "Survival horror",
      "Puzzle",
      "Action"
    ],
    "desc": "Survive the crisis in Raccoon City through the stories of Leon and Claire.",
    "features": [
      "Survival horror",
      "Puzzle solving",
      "Story campaigns"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/883710/header.jpg?t=1779433152",
    "source": "https://store.steampowered.com/app/883710/",
    "label": null
  },
  {
    "id": "steam-782330",
    "appId": 782330,
    "name": "DOOM Eternal",
    "genre": "Shooter",
    "price": 64.9,
    "year": 2020,
    "tags": [
      "FPS",
      "Action",
      "Single-player"
    ],
    "desc": "Master fast-paced combat against demonic enemies across varied arenas.",
    "features": [
      "First-person action",
      "Movement combat",
      "Campaign"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/782330/feaf8293bcd2d078422faa547bc0d707c08f606e/header.jpg?t=1783432602",
    "source": "https://store.steampowered.com/app/782330/",
    "label": null
  },
  {
    "id": "steam-814380",
    "appId": 814380,
    "name": "Sekiro: Shadows Die Twice",
    "genre": "Action",
    "price": 99.9,
    "year": 2019,
    "tags": [
      "Soulslike",
      "Japan",
      "Adventure"
    ],
    "desc": "Explore a fictionalized Sengoku-era Japan as a shinobi on a dangerous quest.",
    "features": [
      "Sword-based combat",
      "Stealth",
      "Exploration"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg?t=1762888662",
    "source": "https://store.steampowered.com/app/814380/",
    "label": null
  },
  {
    "id": "steam-1627720",
    "appId": 1627720,
    "name": "Lies of P",
    "genre": "RPG",
    "price": 99.9,
    "year": 2023,
    "tags": [
      "Soulslike",
      "Dark fantasy",
      "Action"
    ],
    "desc": "Investigate the fallen city of Krat in a dark reimagining inspired by Pinocchio.",
    "features": [
      "Weapon customization",
      "Action combat",
      "Story choices"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1627720/header.jpg?t=1794963244",
    "source": "https://store.steampowered.com/app/1627720/",
    "label": null
  },
  {
    "id": "steam-1850570",
    "appId": 1850570,
    "name": "Death Stranding Director's Cut",
    "genre": "Adventure",
    "price": 69.9,
    "year": 2022,
    "tags": [
      "Exploration",
      "Sci-fi",
      "Story rich"
    ],
    "desc": "Cross a transformed landscape as a courier reconnecting isolated communities.",
    "features": [
      "Traversal",
      "Delivery planning",
      "Story campaign"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1850570/header.jpg?t=1793287496",
    "source": "https://store.steampowered.com/app/1850570/",
    "label": null
  },
  {
    "id": "steam-1259420",
    "appId": 1259420,
    "name": "Days Gone",
    "genre": "Action",
    "price": 59.9,
    "year": 2021,
    "tags": [
      "Open world",
      "Survival",
      "Story rich"
    ],
    "desc": "Travel through a post-apocalyptic Pacific Northwest as biker Deacon St. John.",
    "features": [
      "Motorcycle travel",
      "Survival crafting",
      "Open-world missions"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1259420/header.jpg?t=1750947718",
    "source": "https://store.steampowered.com/app/1259420/",
    "label": null
  },
  {
    "id": "steam-208650",
    "appId": 208650,
    "name": "Batman: Arkham Knight",
    "genre": "Action",
    "price": 39.9,
    "year": 2015,
    "tags": [
      "Superhero",
      "Open world",
      "Stealth"
    ],
    "desc": "Patrol Gotham City and face major threats as Batman.",
    "features": [
      "Open-world missions",
      "Stealth and combat",
      "Batmobile gameplay"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/208650/header.jpg?t=1794605442",
    "source": "https://store.steampowered.com/app/208650/",
    "label": null
  },
  {
    "id": "steam-289070",
    "appId": 289070,
    "name": "Sid Meier's Civilization VI",
    "genre": "Strategy",
    "price": 44.9,
    "year": 2016,
    "tags": [
      "Turn-based",
      "History",
      "4X"
    ],
    "desc": "Develop a civilization across eras through diplomacy, discovery and expansion.",
    "features": [
      "Turn-based strategy",
      "City planning",
      "Diplomacy"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/289070/45313f1ddb68c91c639ae4c9c6938e7dcf214b82/header.jpg?t=1797456354",
    "source": "https://store.steampowered.com/app/289070/",
    "label": null
  },
  {
    "id": "steam-1466860",
    "appId": 1466860,
    "name": "Age of Empires IV",
    "genre": "Strategy",
    "price": 79.9,
    "year": 2021,
    "tags": [
      "RTS",
      "History",
      "Multiplayer"
    ],
    "desc": "Lead historical civilizations, develop settlements and command armies.",
    "features": [
      "Real-time strategy",
      "Resource management",
      "Historical campaigns"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1466860/header.jpg?t=1794937680",
    "source": "https://store.steampowered.com/app/1466860/",
    "label": null
  },
  {
    "id": "steam-255710",
    "appId": 255710,
    "name": "Cities: Skylines",
    "genre": "Simulation",
    "price": 49.9,
    "year": 2015,
    "tags": [
      "City builder",
      "Management",
      "Sandbox"
    ],
    "desc": "Design cities, plan transport and manage public services.",
    "features": [
      "City building",
      "Transport planning",
      "Management"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/255710/header.jpg?t=1797529722",
    "source": "https://store.steampowered.com/app/255710/",
    "label": null
  },
  {
    "id": "steam-703080",
    "appId": 703080,
    "name": "Planet Zoo",
    "genre": "Simulation",
    "price": 64.9,
    "year": 2019,
    "tags": [
      "Management",
      "Animals",
      "Building"
    ],
    "desc": "Design a zoo, care for animals and manage habitats.",
    "features": [
      "Habitat construction",
      "Animal care",
      "Management"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/703080/header.jpg?t=1765896213",
    "source": "https://store.steampowered.com/app/703080/",
    "label": null
  },
  {
    "id": "steam-427520",
    "appId": 427520,
    "name": "Factorio",
    "genre": "Strategy",
    "price": 69.9,
    "year": 2020,
    "tags": [
      "Automation",
      "Building",
      "Sandbox"
    ],
    "desc": "Build and optimize increasingly complex automated factory systems.",
    "features": [
      "Automation",
      "Resource logistics",
      "Factory design"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/427520/ab9a2df0a77caebde20dc45adc021de8cdcf7cc5/header.jpg?t=1792752343",
    "source": "https://store.steampowered.com/app/427520/",
    "label": null
  },
  {
    "id": "steam-526870",
    "appId": 526870,
    "name": "Satisfactory",
    "genre": "Simulation",
    "price": 79.9,
    "year": 2024,
    "tags": [
      "Automation",
      "Open world",
      "Building"
    ],
    "desc": "Build sprawling factories and transport networks on an alien planet.",
    "features": [
      "Factory construction",
      "Exploration",
      "Automation"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/526870/header.jpg?t=1791192059",
    "source": "https://store.steampowered.com/app/526870/",
    "label": null
  },
  {
    "id": "steam-294100",
    "appId": 294100,
    "name": "RimWorld",
    "genre": "Strategy",
    "price": 64.9,
    "year": 2018,
    "tags": [
      "Colony management",
      "Survival",
      "Sandbox"
    ],
    "desc": "Manage a colony and its inhabitants through unexpected events.",
    "features": [
      "Colony management",
      "Survival",
      "Dynamic stories"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/294100/76e0613b8197327299d5dbabb0a7fd7828a689a2/header.jpg?t=1782756789",
    "source": "https://store.steampowered.com/app/294100/",
    "label": null
  },
  {
    "id": "steam-268910",
    "appId": 268910,
    "name": "Cuphead",
    "genre": "Platformer",
    "price": 39.9,
    "year": 2017,
    "tags": [
      "Indie",
      "Co-op",
      "Boss fights"
    ],
    "desc": "Take on challenging encounters in a hand-drawn cartoon-inspired world.",
    "features": [
      "Boss battles",
      "Platforming",
      "Local co-op"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/268910/header.jpg?t=1709068852",
    "source": "https://store.steampowered.com/app/268910/",
    "label": null
  },
  {
    "id": "steam-504230",
    "appId": 504230,
    "name": "Celeste",
    "genre": "Platformer",
    "price": 29.9,
    "year": 2018,
    "tags": [
      "Indie",
      "Precision",
      "Story rich"
    ],
    "desc": "Guide Madeline up a mountain through precise platforming challenges.",
    "features": [
      "Precision platforming",
      "Story campaign",
      "Optional challenges"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/504230/header.jpg?t=1714089525",
    "source": "https://store.steampowered.com/app/504230/",
    "label": null
  },
  {
    "id": "steam-588650",
    "appId": 588650,
    "name": "Dead Cells",
    "genre": "Action",
    "price": 39.9,
    "year": 2018,
    "tags": [
      "Roguelike",
      "Indie",
      "Platformer"
    ],
    "desc": "Explore shifting levels and master weapons in a fast-paced action platformer.",
    "features": [
      "Roguelike progression",
      "Combat",
      "Exploration"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/588650/header.jpg?t=1796953849",
    "source": "https://store.steampowered.com/app/588650/",
    "label": null
  },
  {
    "id": "steam-632360",
    "appId": 632360,
    "name": "Risk of Rain 2",
    "genre": "Action",
    "price": 49.9,
    "year": 2020,
    "tags": [
      "Roguelike",
      "Co-op",
      "Survival"
    ],
    "desc": "Fight through alien environments while collecting items and growing stronger.",
    "features": [
      "Roguelike runs",
      "Item combinations",
      "Co-op action"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/632360/header.jpg?t=1791475448",
    "source": "https://store.steampowered.com/app/632360/",
    "label": null
  },
  {
    "id": "steam-730",
    "appId": 730,
    "name": "Counter-Strike 2",
    "genre": "Shooter",
    "price": 0,
    "year": 2023,
    "tags": [
      "FPS",
      "Competitive",
      "Multiplayer"
    ],
    "desc": "Compete in team-based tactical matches that reward coordination and precision.",
    "features": [
      "Competitive matches",
      "Team-based play",
      "Free-to-play base game"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/162664aa5da85f418105350c5d67ca565f6c3713/header.jpg?t=1793054556",
    "source": "https://store.steampowered.com/app/730/",
    "label": "Free to play"
  },
  {
    "id": "steam-1172470",
    "appId": 1172470,
    "name": "Apex Legends",
    "genre": "Shooter",
    "price": 0,
    "year": 2020,
    "tags": [
      "Battle royale",
      "Multiplayer",
      "Hero shooter"
    ],
    "desc": "Select a Legend and squad up in fast-moving competitive matches.",
    "features": [
      "Hero abilities",
      "Squad play",
      "Free-to-play base game"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1172470/4219c147f1e094297c726d537518babba7f3ae2d/header.jpg?t=1794958367",
    "source": "https://store.steampowered.com/app/1172470/",
    "label": "Free to play"
  },
  {
    "id": "steam-570",
    "appId": 570,
    "name": "Dota 2",
    "genre": "Strategy",
    "price": 0,
    "year": 2013,
    "tags": [
      "MOBA",
      "Competitive",
      "Multiplayer"
    ],
    "desc": "Choose a hero and coordinate with teammates in strategic multiplayer matches.",
    "features": [
      "Hero roster",
      "Team strategy",
      "Free-to-play base game"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/570/header.jpg?t=1796860592",
    "source": "https://store.steampowered.com/app/570/",
    "label": "Free to play"
  },
  {
    "id": "steam-230410",
    "appId": 230410,
    "name": "Warframe",
    "genre": "Action",
    "price": 0,
    "year": 2013,
    "tags": [
      "Sci-fi",
      "Co-op",
      "Looter shooter"
    ],
    "desc": "Customize powerful Warframes and explore a science-fiction universe.",
    "features": [
      "Co-op missions",
      "Customization",
      "Free-to-play base game"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/230410/5d14c0d5b8f09af3b7ee5f84aea51c1e0a357076/header.jpg?t=1796961151",
    "source": "https://store.steampowered.com/app/230410/",
    "label": "Free to play"
  },
  {
    "id": "steam-578080",
    "appId": 578080,
    "name": "PUBG: Battlegrounds",
    "genre": "Shooter",
    "price": 0,
    "year": 2017,
    "tags": [
      "Battle royale",
      "Multiplayer",
      "Survival"
    ],
    "desc": "Scavenge equipment and try to outlast other players in battle royale matches.",
    "features": [
      "Battle royale",
      "Squad play",
      "Free-to-play base game"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/578080/841ea38bc58cabb70aef65365cf50bc2d79329d9/header.jpg?t=1796284799",
    "source": "https://store.steampowered.com/app/578080/",
    "label": "Free to play"
  },
  {
    "id": "steam-2073850",
    "appId": 2073850,
    "name": "The Finals",
    "genre": "Shooter",
    "price": 0,
    "year": 2023,
    "tags": [
      "FPS",
      "Competitive",
      "Team-based"
    ],
    "desc": "Compete in team-based matches featuring destructible arenas and fast movement.",
    "features": [
      "Team objectives",
      "Destructible environments",
      "Free-to-play base game"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2073850/4b0efa1275c8cedc030209eb174af726a5ca1776/header.jpg?t=1796896659",
    "source": "https://store.steampowered.com/app/2073850/",
    "label": "Free to play"
  },
  {
    "id": "steam-440",
    "appId": 440,
    "name": "Team Fortress 2",
    "genre": "Shooter",
    "price": 0,
    "year": 2007,
    "tags": [
      "FPS",
      "Multiplayer",
      "Class-based"
    ],
    "desc": "Choose a distinctive class in this team-oriented multiplayer shooter.",
    "features": [
      "Class-based play",
      "Team objectives",
      "Free-to-play base game"
    ],
    "cover": "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/440/header.jpg?t=1757348372",
    "source": "https://store.steampowered.com/app/440/",
    "label": "Free to play"
  },
  {
    "id": "steam-1085660",
    "appId": 1085660,
    "name": "Destiny 2",
    "genre": "Shooter",
    "price": 0,
    "year": 2019,
    "tags": [
      "Sci-fi",
      "Co-op",
      "Looter shooter"
    ],
    "desc": "Create a Guardian and explore worlds in a shared science-fiction universe.",
    "features": [
      "Co-op activities",
      "Character builds",
      "Free-to-play base access"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1085660/0ccf0dc0a8c4ec078db7ab99ddc820b2fa884441/header.jpg?t=1781815889",
    "source": "https://store.steampowered.com/app/1085660/",
    "label": "Free to play"
  },
  {
    "id": "steam-1030300",
    "appId": 1030300,
    "name": "Hollow Knight: Silksong",
    "genre": "Platformer",
    "price": 49.9,
    "year": 2025,
    "tags": [
      "Metroidvania",
      "Indie",
      "Adventure"
    ],
    "desc": "Follow Hornet into a new kingdom through acrobatic combat and exploration.",
    "features": [
      "Platforming",
      "Exploration",
      "Action combat"
    ],
    "cover": "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030300/825cc71ed73a41c2c172be2ed8c4d970838a4720/header.jpg?t=1797001238",
    "source": "https://store.steampowered.com/app/1030300/",
    "label": null
  }
];

// Keeps previous demo-game collections readable; these titles are no longer sold in the catalog.
const LEGACY_GAMES = [
 {id:"void",name:"Void Horizon",genre:"Action",tags:["Sci-fi","Adventure"],price:89.9,old:119.9,rating:4.9,year:2026,art:0,accent:"#6253d2",label:"Featured",desc:"Beyond the edge of known space, an ancient signal calls. Explore a vast alien frontier, upgrade your exosuit and uncover the mystery of a shattered orbital ring.",features:["Single-player campaign","Exploration and crafting","Controller support"]},
 {id:"rush",name:"Midnight Rush",genre:"Racing",tags:["Arcade","Driving"],price:59.9,old:79.9,rating:4.8,year:2026,art:1,accent:"#e34a53",label:"-25%",desc:"Own the night in a rain-soaked neon metropolis. Tune your dream car, master every corner and race against the clock.",features:["Time trials","Customizable cars","Solo and split-screen"]},
 {id:"crown",name:"Ashen Crown",genre:"RPG",tags:["Fantasy","Adventure"],price:74.9,old:null,rating:4.9,year:2025,art:2,accent:"#ba854b",label:"Top rated",desc:"A kingdom has fallen and the crown lies in ruins. Forge alliances, master your blade and rewrite the fate of a forgotten realm.",features:["Story-driven quests","Character progression","Open-world exploration"]},
 {id:"bloom",name:"Cloudbloom",genre:"Simulation",tags:["Cozy","Building"],price:34.9,old:null,rating:4.7,year:2026,art:3,accent:"#55b6a6",label:"New",desc:"Build a home among the clouds. Grow gardens, befriend curious creatures and restore life to a peaceful archipelago.",features:["Relaxing gameplay","Creative building","No time pressure"]},
 {id:"frost",name:"Frost Protocol",genre:"Action",tags:["Survival","Sci-fi"],price:69.9,old:99.9,rating:4.8,year:2025,art:4,accent:"#4b92c7",label:"-30%",desc:"A polar research outpost has gone silent. Venture into the storm and unravel what happened before your resources run out.",features:["Survival adventure","Dynamic weather","Stealth and exploration"]},
 {id:"veil",name:"The Violet Veil",genre:"RPG",tags:["Magic","Fantasy"],price:49.9,old:null,rating:4.6,year:2026,art:5,accent:"#9860de",label:"New",desc:"Step into an enchanted forest where every spell shapes the world. Discover hidden paths and restore balance to the veil.",features:["Spell mastery","Puzzle solving","Branching story"]},
 {id:"dust",name:"Dustline Rally",genre:"Racing",tags:["Off-road","Arcade"],price:44.9,old:64.9,rating:4.5,year:2025,art:6,accent:"#d89655",label:"-31%",desc:"From sun-baked dunes to rocky plateaus, race across unforgiving terrain in a high-speed desert rally.",features:["Off-road championships","Vehicle upgrades","Time attack"]},
 {id:"ghost",name:"Neon Ghost",genre:"Action",tags:["Cyberpunk","Stealth"],price:64.9,old:null,rating:4.8,year:2026,art:7,accent:"#d35bc0",label:"Trending",desc:"Disappear into the electric streets of a city ruled by corporations. Decode secrets, evade surveillance and decide who deserves the truth.",features:["Stealth gameplay","Explorable city","Story choices"]},
 {id:"wild",name:"Wildward",genre:"Simulation",tags:["Exploration","Cozy"],price:29.9,old:null,rating:4.7,year:2025,art:8,accent:"#7b9c63",label:"Indie",desc:"Leave the noise behind and journey through untouched wilderness. Camp under the stars, photograph wildlife and map the world.",features:["Nature photography","Camping","Peaceful exploration"]}
];

