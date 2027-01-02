// GTA 6 secret places. Coordinates from the Open GTA 6 Map dataset (CC BY 4.0,
// https://github.com/fbritoferreira/gta6), checked against the written guides listed in SRC.
// The twelve places marked isNew were verified on 2026-12-28 against two or more written guides
// (see each place's notes). Coordinates come from the same Open GTA 6 Map dataset.
// cat: weapon | vehicle | money | secret.  ch: earliest chapter (1-5) or null when no source states it.
// conf: multi = two or more guides agree, single = one guide only, disputed = guides disagree.
// prec: exact = the dataset has this exact place, area = the pin marks the area only.
// pos: [x, y] in the map's 1024-unit space (x = (gx + 16384) / 32, y = (16384 - gy) / 32).
window.CHAPTERS = {
  "1": "Just Like Paradise",
  "2": "Paradise Lost",
  "3": "Tits, Ass, Drug Money",
  "4": "Vice City, Baby",
  "5": "Top of the World, Ma"
};

window.SRC = {
  "house": [
    "gta6.house",
    "https://gta6.house/library/locations/vespucci-mansion"
  ],
  "heists": [
    "gta6heists",
    "https://www.gta6heists.com/robberies/vespucci-island-mansion"
  ],
  "horizon": [
    "GamesHorizon",
    "https://gameshorizon.com/guides/gta-6-vespucci-mansion-all-loot/"
  ],
  "gmap": [
    "gta-6-map.org",
    "https://gta-6-map.org/vespucci-island/"
  ],
  "sweat": [
    "SweatSchool (unique weapons)",
    "https://sweatschool.app/gta-6/collectibles/unique-weapon-variants/"
  ],
  "loot": [
    "MissionPassed (loot map)",
    "https://gta6missionpassed.com/pages/loot"
  ],
  "bay": [
    "GTA Bay",
    "https://gtabay.com/en/guides/gta-6-secret-locations"
  ],
  "cmap": [
    "GTA6 Collectibles Map",
    "https://gta6collectiblesmap.com/articles/gta-6-secret-locations"
  ],
  "hideouts": [
    "GTA Culture (gang hideouts)",
    "https://gtaculture.com/guides/gta-6-gang-hideouts"
  ],
  "palmer": [
    "gta6.house (Palmer warehouse)",
    "https://gta6.house/library/locations/palmer-fishing-warehouse"
  ],
  "beebom": [
    "Beebom (golden AK)",
    "https://beebom.com/gta-6-secret-golden-ak-47-location-safe-code/"
  ],
  "gg": [
    "games.gg (Palmer code)",
    "https://games.gg/grand-theft-auto-vi/guides/palmer-fishing-warehouse-safe-code-in-gta-6/"
  ],
  "polygon": [
    "Polygon (crab codes)",
    "https://www.polygon.com/gta-6-giant-crab-safe-code-crabshack-vf5-smg-how-to-get-pelican-valley-outpost/"
  ],
  "arena": [
    "AreaJugones (rainbow watch)",
    "https://areajugones.sport.es/videojuegos/el-rolex-que-en-la-vida-real-cuesta-medic-millon-esta-gratis-en-gta-vi-donde-encontrarlo/"
  ],
  "vpulse": [
    "VicePulse (Kaleidoscope)",
    "https://vicepulse.org/t/gta-6-free-crowex-octane-kaleidoscope-rainbow-daytona-watch"
  ],
  "gmapcity": [
    "gta6map.city (Casanova house)",
    "https://gta6map.city/secrets/rainbow-daytona-rolex-casanova-island-house/"
  ],
  "igg": [
    "Insider Gaming (Thrax)",
    "https://insider-gaming.com/how-to-get-the-fastest-car-in-gta-6/"
  ],
  "vicevaulted": [
    "ViceVaulted (Thrax glitch)",
    "https://www.vicevaulted.com/d/gta6-andrew-node-thrax-garage-breach-glitch"
  ],
  "leonida": [
    "Grand Leonida (Thrax)",
    "https://grandleonida.com/guides/gta-6-truffade-thrax-free-starfish-island-no-tracker/"
  ],
  "gfinity": [
    "Gfinity (Burned Man)",
    "https://www.gfinityesports.com/article/gta-6-where-to-find-and-how-to-complete-the-burned-man-encounter"
  ],
  "bugs": [
    "GTA6BUGS (Burned Man)",
    "https://gta6bugs.com/easter-eggs/burned-man-sahara-crash-insurance-fraud"
  ],
  "xmas1": [
    "gtascoop (Christmas House)",
    "https://gtascoop.com/guides/gta-6-christmas-house/"
  ],
  "xmas2": [
    "GameRant (Christmas House)",
    "https://gamerant.com/gta-6-christmas-house-location-rudolph-boat-poodle/"
  ],
  "xmas3": [
    "gtavillage (Rudolph Tao)",
    "https://gtavillage.com/gta-6/guides/9792-christmas-house-rudolph-tao-key-lento"
  ],
  "cops1": [
    "Game8 (Capri Cops)",
    "https://game8.co/games/GTA-6/archives/640531"
  ],
  "cops2": [
    "The Games Wiki (Capri Cops)",
    "https://thegameswiki.com/gta6/wiki/capri-cops"
  ],
  "cops3": [
    "gtavibes (CPD Moreland 850)",
    "https://www.gtavibes.com/guides/gta-6-capri-cops-secret-mission-cpd-shotgun"
  ],
  "bc1": [
    "GTA 6 Community Wiki (Bonnie & Clyde)",
    "https://gta6communitywiki.com/secrets/bonnie-and-clyde-easter-egg"
  ],
  "bc2": [
    "gtascoop (Martha & Lyle)",
    "https://gtascoop.com/guides/gta-6-bonnie-and-clyde-easter-egg/"
  ],
  "bc3": [
    "Hold To Reset (Bonnie & Clyde)",
    "https://holdtoreset.com/where-to-find-the-real-bonnie-and-clyde-in-gta-6/"
  ],
  "wr1": [
    "VGC (Backyard wrestler)",
    "https://www.videogameschronicle.com/guide/gta-6-wrestling-how-to-become-a-backyard-wrestler-in-gta-6/"
  ],
  "wr2": [
    "GTA6Gang (The Gentrifier)",
    "https://gta6gang.com/guides/gta6-backyard-wrestling.html"
  ],
  "jm1": [
    "Leonida Hub (Drunk Jimmy)",
    "https://leonidahub.org/en/news/jimmy-the-drunk-sailor-in-gta-6-where-he-is-what-happens-with-the-5-and-how-to-keep-his-speargun"
  ],
  "jm2": [
    "GTA6Smash (Jimmy + captain hat)",
    "https://gta6smash.com/guides/gta-6-jimmy-drunk-sailor-speargun-captains-hat/"
  ],
  "jm3": [
    "GTA Registry (Jimmy)",
    "https://gtaregistry.com/event/drunken-sailor-jimmy"
  ],
  "polybe": [
 "Polygon (Black Eagle warehouse)",
 "https://www.polygon.com/gta-6-black-eagle-warehouse-safe-code-location/"
],
  "psq": [
 "Push Square (Marbelle Hotel)",
 "https://www.pushsquare.com/guides/gta-6-haunted-hotel-walkthrough"
],
  "htr": [
 "Hold To Reset (Hyde Island)",
 "https://holdtoreset.com/how-to-survive-hyde-island-in-gta-6-and-get-the-island-poacher-ff-50/"
],
  "rthb": [
 "Rare Thief (Russo bunkers)",
 "https://rarethief.com/gta-vi-president-russos-bunker-guide/"
],
  "rthy": [
 "Rare Thief (Belpoint yacht)",
 "https://rarethief.com/gta-vi-belpoint-yacht-safe-code-and-bg-ark-royal-ashore-watch/"
],
  "grq": [
 "Game Rant (Spiderweb Coquette)",
 "https://gamerant.com/gta-6-key-lento-party-house-safe-code-spiderman-car-spiderweb-coquette/"
],
  "boom": [
 "GTA BOOM (Spiderweb Coquette)",
 "https://www.gtaboom.com/gta-6-spiderweb-coquette-location-9c11"
],
  "wikeu": [
 "gta6wiki.eu (secret locations)",
 "https://gta6wiki.eu/guides/gta-6-secret-locations/"
],
  "wikidb": [
 "GTA6 WikiDB (secret locations)",
 "https://gta6wikidb.com/guides/gta-6-secret-locations/"
],
  "vcmw": [
 "vicecitymapguide (secret weapons)",
 "https://vicecitymapguide.com/guides/gta-6-secret-weapons-locations/"
],
  "vgc": [
 "VGC (Freddie's compound)",
 "https://www.videogameschronicle.com/guide/gta-6-find-break-in-freddie-doomsday-compound-grand-theft-auto/"
],
  "htrgw": [
 "Hold To Reset (gold G-Wagon + hurricanes)",
 "https://holdtoreset.com/how-to-get-the-gold-g-wagon-and-unlock-hurricanes-in-gta-6/"
],
  "gtalab": [
 "GTALAB (Freddie's bunker, second visit)",
 "https://www.gtalab.gg/en/guides/freddie-bunker-retest-dubsta-hurricanes"
],
  "psqb": [
 "Push Square (Retest Freddie's Defenses)",
 "https://www.pushsquare.com/guides/gta-6-retest-freddies-defenses-walkthrough"
],
  "gmaporg": [
 "gta-6-map.org (hurricane + gold G Wagon)",
 "https://gta-6-map.org/hurricane/"
],
  "leonida": [
 "The Leonida (Hog Stars Garage, נבדק במשחק)",
 "https://theleonida.com/guides/gta-6-hog-stars-garage"
],
  "brief6": [
 "GTA6 Briefing (Hog Stars Garage)",
 "https://gta6briefing.com/map/hog-stars-garage"
],
  "vicecar": [
 "Vice (הרכב הממוגן)",
 "https://www.vice.com/en/article/gta-6-bulletproof-car-location/"
],
  "g6life": [
 "GTA6 Life (Devil's Rope Gauntlet)",
 "https://gta6-life.com/en/guides/gta-6-devils-rope-gauntlet/"
],
  "gdojo": [
 "GTA Dojo (Devil's Rope Gauntlet)",
 "https://gtadojo.com/guides/how-to-get-devils-rope-gauntlet"
],
  "hubblue": [
 "GTA HUB (Bluegrass warehouse)",
 "https://gta-hub.eu/en/gta6/news/gta-6-secret-weapons-warehouse-bluegrass"
],
  "hid6": [
 "Hidden Six (Bluegrass warehouse)",
 "https://www.hiddensix.net/en/gta-6-bluegrass-weapons-warehouse/"
],
  "gtatown": [
 "GTA Town (Circles of Hell)",
 "https://gtatown.com/track/side-missions/circles-of-hell"
],
  "g6zoom": [
 "GTA6Zoom (Mill Station)",
 "https://www.gta6zoom.com/en/guides/gta-6-mill-station-radar-base-experimental-drug-max-health/"
],
  "vulkk": [
 "VULKK (Mill Station robbery)",
 "https://vulkk.com/2026/12/19/how-to-rob-mill-station-radar-base-and-get-a-maximum-health-upgrade-in-gta-6/"
],
  "htrmill": [
 "Hold To Reset (Mill Station)",
 "https://holdtoreset.com/how-to-find-the-mill-station-radar-base-and-get-the-experimental-drug-in-gta-6/"
],
  "gtalabmill": [
 "GTALAB (Hostile Super400)",
 "https://www.gtalab.gg/en/guides/hostile-super400-mill-station-radar-base"
],
  "dexgrass": [
 "Dexerto (Voice in the Tall Grass)",
 "https://www.dexerto.com/wikis/gta-6/npc-encounters/supernatural-and-cryptids/the-voice-in-the-tall-grass/"
],
  "noobgrass": [
 "NoobFeed (cornfield ghost)",
 "https://www.noobfeed.com/articles/gta-6-cornfield-ghost-easter-egg"
],
  "keengrass": [
 "KeenGamer (cornfield ghost child)",
 "https://www.keengamer.com/articles/guides/gta-6-cornfield-ghost-child-location-and-walkthrough/"
],
  "scopegrass": [
 "GTA Scoop (In the Tall Grass)",
 "https://gtascoop.com/guides/gta-6-in-the-tall-grass-easter-egg/"
],
  "viceit": [
 "Vice (Pennywise IT)",
 "https://www.vice.com/en/article/gta-6-pennywise-it-easter-egg/"
],
  "comicbook": [
 "ComicBook (Pennywise)",
 "https://comicbook.com/gaming/feature/gta-6-has-a-terrifying-pennywise-easter-egg-heres-how-to-find-it/"
],
  "leondaily": [
 "Leonida Daily (34 easter eggs)",
 "https://leonidadaily.com/guides/gta-6-easter-eggs/"
],
  "gtacultll": [
 "GTA Culture (Ghost Lady / La Llorona)",
 "https://gtaculture.com/guides/gta-6-ghost-lady-la-llorona"
],
  "playbookll": [
 "GTA Playbook (La Llorona)",
 "https://gtaplaybook.com/gta6/answers/la-llorona"
],
  "dexcar": [
 "Dexerto (haunted car)",
 "https://www.dexerto.com/wikis/gta-6/easter-eggs/haunted-car/"
],
  "vgcpenta": [
 "VGC (Capri pentagram)",
 "https://www.videogameschronicle.com/guide/gta-6-satanic-ritual-guide-where-to-find-the-capri-pentagram-and-how-to-defeat-the-demon/"
],
  "game8penta": [
 "Game8 (Sacrificial Ritual)",
 "https://game8.co/games/GTA-6/archives/639189"
],
  "vicekeys": [
 "Vice Keys (Interdimensional Youga)",
 "https://getvicekeys.com/guides/gta-6-interdimensional-youga-floating-van"
],
  "tricknfix": [
 "TricknFix (floating van)",
 "https://tricknfix.com/articles/gta-6-floating-van-where-to-see-the-interdimensional-youga-and-what-the-phone-video-reveals/"
],
  "atlasstats": [
 "Atlas of Vice (stats and permanent boosts)",
 "https://atlasofvice.com/guides/fitness-strength-cardio-focus"
],
  "sixshore": [
 "SixShore (permanent stat boosts)",
 "https://sixshore.com/gta-6/guides/stat-boosts/"
],
  "vcufo": ["vicecitymapguide (UFO & alien dreams)", "https://vicecitymapguide.com/guides/gta-6-ufo-alien-dreams-walkthrough-dream-code-bunker/"],
  "gamingbible": [
 "GamingBible (FLX PWRD Blista)",
 "https://www.gamingbible.com/news/gta-6-delorean-back-to-the-future-easter-egg-location-248267-20261215"
],
  "gcnancy": [
 "GTA Culture (Nancy cell tower)",
 "https://gtaculture.com/guides/gta-6-nancy-cell-tower-mystery"
],
  "bunkernancy": [
 "GTA 6 Bunker (Nancy cell tower)",
 "https://gta6bunker.com/easter-eggs/nancy-chinese-spy-cell-tower/"
],
  "smashnancy": [
 "GTA6Smash (code 7522 / Crawler)",
 "https://gta6smash.com/news/gta-6-nancy-code-7522-crawler-garage-6156/"
],
  "boomimmortal": [
 "GTA BOOM (Immortal Man)",
 "https://www.gtaboom.com/gta-6-has-an-unkillable-npc-who-hunts-you-through-a-sniper-scope-here-is-how-to-find-him-c4de"
],
  "pbimmortal": [
 "GTA Playbook (Immortal Man)",
 "https://gtaplaybook.com/gta6/answers/immortal-man/"
],
  "vgceg": [
 "VGC (Evergreen Cabin)",
 "https://www.videogameschronicle.com/guide/how-to-open-the-evergreen-cabin-and-get-the-tallaloko-knife-in-gta-6/"
],
  "ggseg": [
 "games.gg (Evergreen Cabin)",
 "https://games.gg/grand-theft-auto-vi/guides/grand-theft-auto-6-lake-tallaloko-locked-cabin-location-how-to-get-inside/"
],
  "houseeg": [
 "gta6.house (Evergreen Cabin)",
 "https://gta6.house/library/locations/evergreen-cabin"
],
  "lifeeg": [
 "GTA6 Life (Four Horsemen)",
 "https://gta6-life.com/en/guides/gta-6-four-horsemen-tallaloko/"
],
  "gceg": [
 "GTA Culture (Evergreen Cabin)",
 "https://gtaculture.com/wiki/evergreen-cabin"
],
  "pbeggtower": [
 "GTA Playbook (Easter egg tower)",
 "https://gtaplaybook.com/gta6/answers/easter-egg-tower/"
],
  "gceggtower": [
 "GTA Culture (Bluegrass Antenna Mast)",
 "https://gtaculture.com/wiki/bluegrass-antenna-mast"
],
  "twseggtower": [
 "The Games Wiki (Bluegrass Radio Mast)",
 "https://thegameswiki.com/gta6/wiki/bluegrass-radio-mast"
],
  "grmermaid": [
 "Game Rant (Mermaid & Humanatee)",
 "https://gamerant.com/gta-6-mermaid-location-humanatee-tattoo/"
],
  "ggsmermaid": [
 "games.gg (Secret Mermaid)",
 "https://games.gg/grand-theft-auto-vi/guides/where-to-find-the-secret-mermaid-in-gta-6/"
],
  "gtscarface": [
 "GTA Scoop (Scarface easter egg)",
 "https://gtascoop.com/guides/gta-6-scarface-easter-egg/"
],
  "kgscarface": [
 "KeenGamer (Scarface easter egg)",
 "https://www.keengamer.com/articles/guides/gta-6-scarface-easter-egg-little-friend-smg/"
],
  "ldsos": [
 "Leonida Decoded (SOS island)",
 "https://leonidadecoded.org/secrets/sos-island-sendbeer-phone"
],
  "gtaculturesos": [
 "GTA Culture (SOS Island)",
 "https://gtaculture.com/guides/gta-6-sos-island"
],
  "vcdbsos": [
 "ViceCityDB (SOS / Send Beer island)",
 "https://vicecitydb.org/secrets/sos-send-beer-island"
],
  "ptoolsbelp": [
 "GTA 6 Player Tools (Belpoint Island)",
 "https://gta6playertools.com/locations/belpoint-island"
],
  "gtascoopbelp": [
 "GTA Scoop (Max Manhours, Belpoint)",
 "https://gtascoop.com/guides/gta-6-max-manhours-belpoint-island/"
],
  "gtapb": [
 "GTA Playbook (Belpoint Island)",
 "https://gtaplaybook.com/gta6/answers/belpoint/"
],
  "heistatlas": [
 "HeistAtlas (Belpoint)",
 "https://heistatlas.com/en/database/places/belpoint/"
],
  "gta6smashbttf": [
 "GTA6Smash (FLX PWRD Blista)",
 "https://gta6smash.com/news/gta-6-back-to-the-future-delorean-flx-pwrd-blista-location/"
],
  "dodocult": [
   "GTA Culture (Dodos Rising)",
   "https://gtaculture.com/guides/gta-6-dodos-rising-questline"
  ],
  "dodohub": [
   "GTA 6 Hub (Dodo, Rise!)",
   "https://gtasixhub.com/wiki/gameplay/dodo-rise"
  ],
  "dodolex": [
   "LeonidaPedia (Dodo, Rise! script)",
   "https://leonidapedia.wiki/missions/dodo-rise"
  ],
  "dodogitm": [
   "GITM.GG (Dodo, Rise!)",
   "https://gitm.gg/guides/gta-6-dodo-rise/"
  ],
  "dodopower": [
   "PowerPyx (Dodo, Rise!)",
   "https://www.powerpyx.com/gta-6-dodo-rise-meet-with-the-dodos-contact-walkthrough/"
  ]
};

window.AREAS = [{"n":"Vice City","x":483.5,"y":507.5,"c":1124},{"n":"Vice Beach","x":565.8,"y":476.2,"c":409},{"n":"Port Gellhorn","x":312.2,"y":393.9,"c":314},{"n":"Key Lento","x":435.1,"y":693.2,"c":235},{"n":"Hamlet","x":430.4,"y":613.8,"c":166},{"n":"Ambrosia","x":425.6,"y":384.9,"c":132},{"n":"Capri","x":303.9,"y":506.5,"c":100},{"n":"Watson Bay","x":361.2,"y":605.8,"c":87},{"n":"Waning Sands","x":506.6,"y":387.1,"c":77},{"n":"Ocean Beach, Vice Beach","x":567.8,"y":484.5,"c":61},{"n":"Gellhorn International Raceway","x":310.8,"y":449.1,"c":61},{"n":"Mariana County","x":383.7,"y":652.5,"c":43},{"n":"Lummox County","x":419.5,"y":294.4,"c":42},{"n":"Kelly County","x":354,"y":401,"c":41},{"n":"Downtown, Vice City","x":492.5,"y":514.6,"c":38},{"n":"Crosstown, Vice City","x":492.4,"y":472.5,"c":31},{"n":"Rockridge, Vice City","x":470.6,"y":487.3,"c":26},{"n":"Gloriana Key","x":530.4,"y":569.7,"c":25},{"n":"Vice-Dale County","x":517.6,"y":465.6,"c":25},{"n":"Leonida","x":418,"y":403,"c":22},{"n":"Southside, Vice City","x":452.7,"y":583.3,"c":19},{"n":"Stockyard, Vice City","x":500,"y":456.5,"c":18},{"n":"Salton, Vice City","x":463.3,"y":516.8,"c":17},{"n":"Allied Crystal, Ambrosia","x":424.5,"y":395.5,"c":17},{"n":"Leonard County","x":489.1,"y":389,"c":16},{"n":"Catalan Key","x":512.3,"y":567.4,"c":15},{"n":"Vice City International Airport","x":436.2,"y":528.8,"c":15},{"n":"Shore Dr, Ocean Beach, Vice Beach","x":572.5,"y":495.3,"c":14},{"n":"Tequesta, Vice City","x":484.9,"y":549.5,"c":14},{"n":"Vice Decor District, Vice City","x":505.5,"y":443.1,"c":12},{"n":"Port Vice City","x":547.7,"y":530.8,"c":11},{"n":"Little Cuba, Vice City","x":474.5,"y":511.9,"c":10},{"n":"SW 4th St, Vice Beach","x":557.9,"y":456.8,"c":10},{"n":"Peregrine Bay","x":463,"y":627.5,"c":9},{"n":"La Perle, Vice City","x":481.9,"y":465.2,"c":9},{"n":"Washington Beach, Vice Beach","x":567.1,"y":442.5,"c":8},{"n":"Belville","x":480,"y":423.4,"c":8},{"n":"Bayside, Vice City","x":499.2,"y":479.7,"c":8},{"n":"Prison, Hamlet","x":427.1,"y":600.5,"c":8},{"n":"Rialto Islands","x":516.1,"y":474.2,"c":7},{"n":"Catalan Blvd, Downtown, Vice City","x":497.2,"y":517,"c":7},{"n":"Calderone Ave, Southside, Vice City","x":454.7,"y":570.1,"c":7},{"n":"El Joven Blvd, Southside, Vice City","x":460,"y":577.4,"c":7},{"n":"Tequesta Retreat, Vice City","x":504.1,"y":546,"c":6},{"n":"Route 1, Key Lento","x":416.4,"y":716.8,"c":6},{"n":"Millport","x":479.2,"y":309.2,"c":6},{"n":"Shoreline, Vice City","x":508.4,"y":510,"c":4},{"n":"Balsero, Vice City","x":447.5,"y":489.6,"c":4},{"n":"Decor District, Vice City","x":502.8,"y":442.1,"c":4}];

window.PLACES = [
 {
  "id": "vespucci",
  "name": "Vespucci Mansion",
  "he": "אחוזת וספוצ'י",
  "region": "Vespucci Island, Vice City",
  "cats": [
   "weapon",
   "vehicle",
   "money"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   527.5,
   474.1
  ],
  "reward": [
   "נשק אגדי: Kingpin Heathen (רובה סער, ירי בצרורות של 3, 5.56) + ציוד מגן",
   "2 כספות, בערך $9,000 עד $11,000 מזומן (המקורות לא מסכימים על הסכום המדויק)",
   "רכב חינם: Progen Royal Ruby Emerus (על-רכב אדום, אין מפתח)"
  ],
  "steps": [
   "הגיעו לאי: מ-Vice City נוסעים מזרחה על גשר Rialto Causeway. Vespucci הוא האי האמצעי (סגלגל) מבין שלושת איי Rialto. האחוזה בפינה הדרום-מערבית, יש סמן צהוב של שוד כשמתקרבים. רמת אבטחה גבוהה. מונית או Ryde Me קלים יותר מרכב משלכם.",
   "קפצו מעל חומת האבן בחזית (או מעל הגדר החיה משמאל לשער). מול העיניים יש מדרגות ספירליות. שני שומרים על הגג: אפשר להתגנב, להפיל אחד בשקט, או לירות בשקט עם משתיק.",
   "דרך הדלת השחורה למעלה, נשארים באותה קומה, הולכים עד סוף המסדרון ופונים ימינה לדלת החומה. זה חדר הנשקייה. שומר עלול להסתובב שם.",
   "בחדר: קחו את ה-Kingpin Heathen מהקיר ואת שריון הגוף. פתחו את שתי הכספות (Break Open). הכל בחדר אחד.",
   "טיפ מקור אחד (gta6heists): כסף כיס מוגבל ל-$20,000. הפקידו בכספומט לפני הכניסה. באותו מקור יש גם קוקאין על שולחן האוכל ושולחן המרפסת ליד הבריכה, כ-$9,600, שמוכרים לגדר.",
   "יציאה: חוצים את המסדרון חזרה, יורדים במדרגות. ה-Emerus חונה בחזית ליד הכניסה (המקורות מתארים קצת אחרת: בתוך הגדר, ליד השער, או מתחת לבית). פותחים את השער (יריה על כפתור השער מהירה) ונוסעים. שומרים חיים ליד הרכבים יירו עליכם.",
   "הרכב: אין מפתח, ולפי רוב המקורות אין גשש (בסריקת WAiNK אחד נקרא 'גשש רגיל'). רישום עולה בערך $29,900, מכירה בערך $29,310, או להשאיר במגרש של דירה. כל הפעולה אפשרית בפחות משתי דקות."
  ],
  "needs": "אין. פתוח מפרק 1 לפי שני מדריכים (gta-6-map.org, GamesHorizon).",
  "notes": "ההבדלים בין המקורות: סכום הכספות ($9,000 / $11,000), מיקום ה-Emerus, ובאיזה אופן הוא מאובטח.",
  "src": [
   "house",
   "heists",
   "horizon",
   "gmap"
  ],
  "prec": "exact"
 },
 {
  "id": "casa",
  "name": "Casa Guardia",
  "he": "קאסה גווארדיה",
  "region": "Little Cuba, Vice City",
  "cats": [
   "weapon",
   "money"
  ],
  "ch": 1,
  "conf": "disputed",
  "pos": [
   476.7,
   499.9
  ],
  "reward": [
   "נשק ייחודי: Guardia Brothers FRA (רובה)",
   "כספת עם מזומן וסמים למכירה, לפעמים שעון יוקרה"
  ],
  "steps": [
   "המיקום: צפון-מזרח Little Cuba. MissionPassed כותב 'האזור לא מאושר', SweatSchool מציב אותו בצפון-מזרח Little Cuba, לכן הסמן כאן משוער.",
   "זה 'מבצע לא חוקי' (Illegal Operation): מרחפים על האייקון במפה ורואים כמה פריטי מפתח יש בפנים.",
   "נכנסים בשקט אם אפשר, מנקים או עוקפים שומרים, ולוקחים את כל פריטי המפתח.",
   "המקום מתאפס אחרי זמן, אפשר לשדוד שוב."
  ],
  "needs": "אין פרק מחייב (רוב המבצעים אינם קשורים לפרק).",
  "notes": "אומת מול המדריכים שכבר בדקנו קודם היום (סרטון ראשון).",
  "src": [
   "loot",
   "sweat",
   "hideouts"
  ],
  "prec": "exact"
 },
 {
  "id": "starfish",
  "name": "Starfish Island mansion garage",
  "he": "מוסך האחוזה ב-Starfish Island",
  "region": "Starfish Island, Vice City",
  "cats": [
   "vehicle"
  ],
  "ch": 3,
  "conf": "single",
  "pos": [
   536.2,
   499.6
  ],
  "reward": [
   "Benefactor Dubsta (רכב שטח בסגנון G-Wagon), הכי קל להחזיק, יש לו רק גשש רגיל"
  ],
  "steps": [
   "מ-Waxman Island נכנסים לכביש של Starfish Island עד הסיבוב בקצה הצפון-מזרחי, ונכנסים בחניה עם הלולאה הקטנה ליד הבית הגדול על המים.",
   "כל הרכבים שם עם אזעקה. סורקים עם WAiNK, משכפלים מפתח (Key Cloner: מטים את הסטיק הימני עד שהמד נהיה ורוד, מחזיקים), ונוסעים.",
   "אחרי שפרק 3 נותן ל-Pay 'n' Spray הסרת גששים רגילים, אפשר להסיר את הגשש."
  ],
  "needs": "Key Cloner מ-Randy (פרק 3, 'Clonin' Keys, Makin' Gs').",
  "src": [
   "loot"
  ],
  "prec": "area"
 },
 {
  "id": "cheetah",
  "name": "1010 Cheetah (Southside Storage)",
  "he": "1010 Cheetah",
  "region": "Vice-Dale County",
  "cats": [
   "vehicle"
  ],
  "ch": null,
  "conf": "single",
  "pos": [
   467.9,
   551.9
  ],
  "reward": [
   "Grotti 1010 Cheetah ייחודי + המוסך Southside Storage בחינם"
  ],
  "steps": [
   "מוצאים את כל 5 הציורים (1010 Murals).",
   "פותחים את Southside Storage. הרכב כבר בפנים והמוסך שלכם."
  ],
  "needs": "למצוא את כל 5 ה-1010 Murals. המקור לא מציין פרק.",
  "src": [
   "loot"
  ],
  "prec": "area"
 },
 {
  "id": "gauntlet",
  "name": "Driveshaft Gauntlet ('Dom's Charger')",
  "he": "Driveshaft Gauntlet",
  "region": "Grayson, Lummox County",
  "cats": [
   "vehicle"
  ],
  "ch": 1,
  "conf": "single",
  "pos": [
   340,
   300
  ],
  "reward": [
   "Bravado Driveshaft Gauntlet: מאסל קאר מוגדש מקופרץ, כחול בהיר חלוד, כבוד ל-Dom Toretto"
  ],
  "steps": [
   "נוסעים ל-Grayson בצפון Lummox County ומחפשים מאחורי הבתים ליד Pay 'n' Spray, תחנת הדלק והמסילה.",
   "לא היה גשש ולא נדרש Key Cloner, פשוט נוסעים.",
   "צובעים שחור ב-Pay 'n' Spray של Grayson, ורושמים אצל Moses ב-Watkins Auto Parts ב-Port Gellhorn (בחינם בהצעה חד-פעמית) כדי לשמור אותו."
  ],
  "needs": "לרישום: המוסך של Moses (פרק 2) ומקום פנוי בגראז'. את הרכב עצמו אפשר לקחת מוקדם.",
  "src": [
   "loot"
  ],
  "prec": "area"
 },
 {
  "id": "lapwing",
  "name": "Lapwing Stolen Valor 300-H (hangar)",
  "he": "מטוס Lapwing ב-Bobcat Key",
  "region": "Bobcat Key, Mariana County",
  "cats": [
   "vehicle"
  ],
  "ch": null,
  "conf": "single",
  "pos": [
   325.8,
   586
  ],
  "reward": [
   "מטוס Lapwing Stolen Valor 300-H בהאנגר, לא נעול וללא אזעקה"
  ],
  "steps": [
   "מצאו את ההאנגר ב-Bobcat Key (המדריך אינו נותן דרך מדויקת).",
   "הרכב פתוח, ללא אזעקה, ואינו נספר בשום 100%."
  ],
  "needs": "המקור לא מציין פרק. מקור יחיד (Leonida Hub, דרך GTA6 Collectibles Map).",
  "src": [
   "cmap"
  ],
  "prec": "exact"
 },
 {
  "id": "parkland",
  "name": "Declasse Ghosts Exposed Parkland (Halloween house)",
  "he": "Parkland בבית ה-Halloween",
  "region": "South of Capri, Lake Tortoise",
  "cats": [
   "vehicle"
  ],
  "ch": null,
  "conf": "single",
  "pos": [
   304,
   510.7
  ],
  "reward": [
   "Declasse Ghosts Exposed Parkland ליד בית מקושט לליל כל הקדושים"
  ],
  "steps": [
   "בית ה-Halloween דרומית ל-Capri, ליד Lake Tortoise.",
   "ללא אזעקה, ללא פתיחה נדרשת."
  ],
  "needs": "המקור לא מציין פרק. מקור יחיד.",
  "src": [
   "cmap"
  ],
  "prec": "exact"
 },
 {
  "id": "assassin",
  "name": "Assassin Nipper .38 (wreck)",
  "he": "Assassin Nipper .38",
  "region": "Permit Keys",
  "cats": [
   "weapon"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   338.5,
   722.3
  ],
  "reward": [
   "אקדח מושתק ייחודי Assassin Nipper .38"
  ],
  "steps": [
   "לוקחים סירה מ-Key Lento דרום-מערב לכיוון Maroon Key, ואז מערבה.",
   "מטפסים על ההריסה (ספינה/סירת עץ על החול בקצה הדרומי של אי צר ב-Permit Keys).",
   "פותחים את תא הסיפון ולוקחים את האקדח."
  ],
  "needs": "סירה. חופשי מפרק 1.",
  "notes": "המדריכים מתארים את מיקום האי קצת אחרת: מערבית ל-Maroon Key או מזרחית ל-Mile Zero Air Station.",
  "src": [
   "loot",
   "bay",
   "sweat"
  ],
  "prec": "area"
 },
 {
  "id": "smuggler",
  "name": "Smuggler Gorse 425",
  "he": "Smuggler Gorse 425",
  "region": "Northernmost Permit Keys island",
  "cats": [
   "weapon"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   331.6,
   710.7
  ],
  "reward": [
   "שוטגן Gorse 425 'Smuggler' על החול ליד סירה"
  ],
  "steps": [
   "בטיול הסירה לאותו אזור, האי הצפוני ביותר ב-Permit Keys.",
   "סירה מוטה על החוף, השוטגן בחול לידה. בלילה כדאי פנס."
  ],
  "needs": "סירה.",
  "src": [
   "bay",
   "sweat"
  ],
  "prec": "area"
 },
 {
  "id": "crab",
  "name": "Crab research outpost",
  "he": "מעבדת הסרטנים (Crabshack VF5)",
  "region": "SW Pelican Valley, Mariana County",
  "cats": [
   "weapon",
   "money"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   388,
   640.1
  ],
  "reward": [
   "SMG ייחודי Crabshack VF5",
   "שק שטרות מסומנים של $10,000 בבית הסירות, וכספת עם כ-$1,070"
  ],
  "steps": [
   "מוצאים את התחנה הנטושה בדרום-מערב Pelican Valley, צפונית למפתחות. הגעה בסירה.",
   "מדליקים קודם את החשמל.",
   "מחשב: סיסמה CLEAVES. כספת: 0072. דלת נעולה: 0212 (שני מדריכים מסכימים על שלושת הקודים).",
   "סרטן ענק הוא חלק מהחידה, צפו לחברה.",
   "את שק ה-$10,000 מפקידים במחסן של בריאן (Brian's lockup)."
  ],
  "needs": "לפי מדריך אחד זמין כבר בפרק 1.",
  "notes": "שטרות מסומנים אי אפשר למכור לכל גדר עד Credit Check (פרק 3), אבל מדריך אחד מכר אותם מוקדם. לא מוכרע. אומת שוב 26.11 מול ריל אינסטגרם שזיו שלח ומול Polygon.",
  "src": [
   "bay",
   "cmap",
   "sweat",
   "polygon"
  ],
  "prec": "exact"
 },
 {
  "id": "griffin",
  "name": "Griffin RV bunker",
  "he": "בונקר ה-RV ליד Griffin",
  "region": "Balsero, near Griffin Shooting Range",
  "cats": [
   "weapon"
  ],
  "ch": 1,
  "conf": "disputed",
  "pos": [
   446,
   474
  ],
  "reward": [
   "מקלע-אקדח Conspiracist Type 9",
   "משגר רקטות Hauners H-AT עם 4 רקטות, רימונים ותחמושת"
  ],
  "steps": [
   "מוצאים את מגרש הקרוואנים ליד שדה הירי Griffin.",
   "מטפסים על השער, הולכים אחרי הצינורות האדומים, פותחים את הצוהר ברצפת המטבח ויורדים.",
   "האקדח-מקלע על שולחן העבודה, המשגר ליד הכספות."
  ],
  "needs": "פרק 1 לפי כמה מדריכים.",
  "notes": "מקורות חלוקים: קרוואן כחול-אפור מכוסה אנטנות בעיירת Balsero (דרום-מערב לשדה הירי), מול קרוואן כחול בחניון נגד השדה, או מגרש בתוך Mariana County. המיקום כאן משוער.",
  "src": [
   "bay",
   "cmap",
   "sweat"
  ],
  "prec": "area"
 },
 {
  "id": "swamp",
  "name": "Pelican Valley swamp shack",
  "he": "צריף הביצה (Pelican Valley)",
  "region": "Pelican Valley, Mariana County",
  "cats": [
   "weapon"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   408.7,
   669.7
  ],
  "reward": [
   "Akulus 'Swamp Bait' (אקדח כבד)",
   "רובה צלפים SM-69 'Cruel Huntsman's' על הסיפון האחורי"
  ],
  "steps": [
   "הגעה הכי קלה בסירה, דרום Hamlet.",
   "בתוך הצריף על הרצפה: האקדח. על המרפסת האחורית ליד פגרים: הצלפים."
  ],
  "needs": "מומלץ סירה.",
  "notes": "אחד המקורות אומר ששניהם באותו צריף, אחרים רושמים שני מקומות נפרדים.",
  "src": [
   "bay",
   "loot",
   "sweat"
  ],
  "prec": "area"
 },
 {
  "id": "manatee",
  "name": "Manatee Motel",
  "he": "מוטל Manatee (הנמר)",
  "region": "Gullet Marsh, south of Hamlet",
  "cats": [
   "weapon",
   "money"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   417.9,
   640.7
  ],
  "reward": [
   "צלף Laird 350 'Kingfishers' במארז",
   "כספת עם כסף וקוקאין"
  ],
  "steps": [
   "דרום-מערב Hamlet, צפונית ל-Shoeless Keys. הולכים אחרי היריות והצרחות, נמר משתולל בפנים.",
   "לוקחים את הרובה מהחדר השני לפני שיוצאים: מדריך אחד מזהיר שהחדר עלול להינעל לתמיד."
  ],
  "needs": "אין.",
  "src": [
   "bay",
   "sweat",
   "cmap"
  ],
  "prec": "exact"
 },
 {
  "id": "kingfishers",
  "name": "Kingfishers fishing shacks",
  "he": "צריפי הדייג של Kingfishers",
  "region": "Wetman Bay, Mariana County",
  "cats": [
   "weapon",
   "money"
  ],
  "ch": 1,
  "conf": "disputed",
  "pos": [
   371.3,
   650.6
  ],
  "reward": [
   "רובה W-22 'Kingfishers' עם כוונת ומשתיק",
   "כסף וסמים"
  ],
  "steps": [
   "הגעה בסירה, מוגן, אפשר להתגנב או להילחם.",
   "הרובה במארז בצריף המואר."
  ],
  "needs": "מדריך אחד אומר שהמקום נפתח רק אחרי ש-Donnie מספר על המשימה.",
  "notes": "שני מדריכים: Wetman Bay. מדריך שלישי מציב אותו ב-Grassrivers. המיקום משוער.",
  "src": [
   "bay",
   "cmap",
   "sweat"
  ],
  "prec": "exact"
 },
 {
  "id": "shed",
  "name": "The screaming shed (Hamlet)",
  "he": "המחסן הצורח",
  "region": "Southern Hamlet",
  "cats": [
   "weapon",
   "money"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   428,
   620
  ],
  "reward": [
   "שוטגן Hobo 'Marabunta Grande'",
   "כסף פזור על שולחן וקופסת כלים צהובה"
  ],
  "steps": [
   "ליד הכביש המהיר בדרום Hamlet, הולכים אחרי הצרחות למחסן באזור תעשייה.",
   "מארז עם השוטגן, כסף על השולחן ועוד בקופסה הצהובה."
  ],
  "needs": "אין. שלושה מדריכים מדווחים.",
  "src": [
   "bay"
  ],
  "prec": "area"
 },
 {
  "id": "apollo",
  "name": "Apollo Aggregates warehouse",
  "he": "מחסן Apollo Aggregates",
  "region": "East of Hamlet",
  "cats": [
   "money"
  ],
  "ch": 1,
  "conf": "disputed",
  "pos": [
   454.6,
   601.9
  ],
  "reward": [
   "בערך $12,700 עד $14,400 בסמים ושטרות מסומנים (תלוי מדריך)",
   "כרטיס אספנות Leroy Rook, כ-$6,000 בחנות משכון"
  ],
  "steps": [
   "מחסן אדום ממזרח ל-Hamlet ליד הכביש המהיר. פורצים את הדלת האפורה הצדדית.",
   "בפנים: שק שטרות מסומנים, קוקאין, וכספת משרד עם הכרטיס. אפשר גם בלי להילחם, לפי מדריך.",
   "מוכרים לקונים (Donnie או Brian). ההצעות נבדלות: $14,400 מול $12,720."
  ],
  "needs": "מדריך אחד אומר שאפשר בלי לסיים אף משימה.",
  "notes": "מיקום לא עקבי בין מדריכים (דרום Vice-Dale, ממזרח או מצפון-מזרח ל-Hamlet). זה נראה אותו מחסן, אבל זו הנחה של GTA Bay.",
  "src": [
   "bay",
   "cmap",
   "loot"
  ],
  "prec": "exact"
 },
 {
  "id": "parrot",
  "name": "Three Sheets Liquor parrot stash",
  "he": "מחסן התוכי (Three Sheets Liquor)",
  "region": "Key Lento",
  "cats": [
   "money"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   434.6,
   698.7
  ],
  "reward": [
   "כ-$2,000 מזומן: $1,000 עד $1,400 בפתח אוורור, כספת קטנה כ-$900 עד $1,000"
  ],
  "steps": [
   "בסמטה מימין לחנות עוברים דרך פרצה בגדר רשת לחצר החיות.",
   "מנקים את הבריונים, מדברים עם התוכי האדום בסוף, והוא מכוון למחולל החשמל.",
   "מכסה האוורור ליד המחולל וכספת קטנה."
  ],
  "needs": "מדריך אחד: נפתח אחרי שמביאים ל-Shirley את הרום ('Get Shirley's Rum'). אחר: פתוח מההתחלה. עשו את המשימה קודם לביטחון.",
  "src": [
   "bay",
   "loot",
   "cmap"
  ],
  "prec": "exact"
 },
 {
  "id": "lento",
  "name": "Key Lento stilt house",
  "he": "בית על כלונסאות (Key Lento)",
  "region": "NW Key Lento",
  "cats": [
   "weapon"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   420,
   672
  ],
  "reward": [
   "שוטגן Comshot 12 'Unpacked'"
  ],
  "steps": [
   "צפון-מערב Key Lento ליד ה-Mini Mart. מדרגות חיצוניות לקומה העליונה, חדר אחורי / שירותי הקומה העליונה."
  ],
  "needs": "אין.",
  "src": [
   "bay",
   "sweat"
  ],
  "prec": "area"
 },
 {
  "id": "paraglider",
  "name": "Crashed paraglider (Bobcat Bight)",
  "he": "מצנח ממונע תקוע בעץ",
  "region": "Bobcat Bight, Mariana County",
  "cats": [
   "weapon"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   285.8,
   553.3
  ],
  "reward": [
   "אקדח Turnt Nipper .38"
  ],
  "steps": [
   "מצנח תקוע בעץ בחוף המערבי של Mariana County.",
   "יורים בחבלים והאקדח נופל, מחפשים על הקרקע."
  ],
  "needs": "אין.",
  "src": [
   "bay",
   "cmap",
   "sweat"
  ],
  "prec": "area"
 },
 {
  "id": "sunrise",
  "name": "Sunrise Motel garage / Tequesta storage",
  "he": "מוסך מוטל Sunrise (Tequesta)",
  "region": "Tequesta, Vice-Dale County",
  "cats": [
   "weapon"
  ],
  "ch": 1,
  "conf": "disputed",
  "pos": [
   486,
   552
  ],
  "reward": [
   "משגר רימונים GLR40",
   "קרבין Xtreme 556 'Cockroach'",
   "לפי GTA Bay גם Kalinga .50, שריון גוף וכספת"
  ],
  "steps": [
   "במוסך של מוטל Sunrise ב-Tequesta (או יחידת אחסון מול חדר הכושר של Vice Seven Condominiums, לפי מדריך אחר).",
   "הנשקים מאחורי ערימת נייר טואלט."
  ],
  "needs": "אין. נמצא פתוח.",
  "notes": "SweatSchool ו-GTA Bay מתארים מקום קצת שונה, אולי אותו מקום. מקור יחיד לחלק מהפרטים.",
  "src": [
   "bay",
   "sweat"
  ],
  "prec": "area"
 },
 {
  "id": "brooks",
  "name": "Brooks Boatworks (Kolt & Associates)",
  "he": "Brooks Boatworks",
  "region": "Port Gellhorn",
  "cats": [
   "weapon",
   "money"
  ],
  "ch": 2,
  "conf": "multi",
  "pos": [
   307.1,
   376.4
  ],
  "reward": [
   "קרבין ייחודי Clunker 556",
   "כסף וגלולות"
  ],
  "steps": [
   "נפתח אחרי המשימה Slam Dunk. מקפלים את המפה על הקיר במשרד: חושפת גם Kingpin Bowling ו-La Cascara Motel.",
   "מתגנבים מהצד, מנקים שומרים, לוקחים את המארז ליד השולחן במשרד שמול המחסן הגדול.",
   "קוד הכספת של המחסן כתוב על מפת הקיר (המקור חתך את הקוד, לא אימתתי)."
  ],
  "needs": "פרק 2, אחרי Slam Dunk.",
  "src": [
   "loot",
   "sweat",
   "hideouts"
  ],
  "prec": "exact"
 },
 {
  "id": "lmg",
  "name": "Mercenary LMG 6 (Scoop container)",
  "he": "מקלע Mercenary LMG 6",
  "region": "Port Vice City",
  "cats": [
   "weapon"
  ],
  "ch": 3,
  "conf": "disputed",
  "pos": [
   539.5,
   518.9
  ],
  "reward": [
   "מקלע ייחודי Mercenary LMG 6 במכולת Scoop"
  ],
  "steps": [
   "במכולת Scoop צהובה/כתומה באזור המטענים של Port Vice City, ליד המים. GamerHour: מכולה בלויה מסומנת PCNU 623405, מתחת למכולות Bilgeco, סולם בקיר המזח.",
   "דרוש כלי חיתוך מנעולים, מגיע בפרק 3."
  ],
  "needs": "כלי חיתוך מנעולים מפרק 3.",
  "notes": "Detonated: צפון אזור המטענים, גישה מהמים.",
  "src": [
   "sweat"
  ],
  "prec": "exact"
 },
 {
  "id": "cooties",
  "name": "Bae-Luxe's Cooties bat",
  "he": "Cooties (המחבט של Bae-Luxe)",
  "region": "Crosstown, Vice City",
  "cats": [
   "weapon"
  ],
  "ch": 3,
  "conf": "single",
  "pos": [
   490.5,
   480
  ],
  "reward": [
   "מחבט ייחודי Cooties"
  ],
  "steps": [
   "פרס על סיום המשימה Cooties ב-Crosstown (פרק 3)."
  ],
  "needs": "לסיים את המשימה Cooties (פרק 3). מקור יחיד (Game Checklists דרך SweatSchool).",
  "src": [
   "sweat"
  ],
  "prec": "exact"
 },
 {
  "id": "pete",
  "name": "Pete's KZ-59 (Sundown Airfield)",
  "he": "Pete's KZ-59",
  "region": "Sundown Private Airfield, Leonard County",
  "cats": [
   "weapon"
  ],
  "ch": 4,
  "conf": "single",
  "pos": [
   486.5,
   375.8
  ],
  "reward": [
   "רובה Pete's KZ-59, רק ל-Jason"
  ],
  "steps": [
   "במשימה Pilot Pete בשדה התעופה Sundown, נכנסים בדלת האדומה ולוקחים מהשולחן בחדר."
  ],
  "needs": "פרק 4, רק Jason. מקור יחיד.",
  "src": [
   "sweat"
  ],
  "prec": "exact"
 },
 {
  "id": "photoshoot",
  "name": "Photo/Shoot (Tequesta)",
  "he": "אקדחי W-10 ורודים (Photo/Shoot)",
  "region": "Tequesta high-rise",
  "cats": [
   "weapon",
   "money"
  ],
  "ch": 4,
  "conf": "single",
  "pos": [
   474.9,
   549.4
  ],
  "reward": [
   "Bae-Luxe's W-10 + Roxy's W-10 (מקלעי-אקדח ייחודיים) + $6,000"
  ],
  "steps": [
   "משימה ראשית בפרק 4, Photo/Shoot, נפתחת אחרי Party Hard (Dre'Quan נותן).",
   "סיום המשימה מעניק את שני ה-W-10 ו-$6,000."
  ],
  "needs": "פרק 4, אחרי Party Hard. מקור יחיד.",
  "src": [
   "sweat"
  ],
  "prec": "area"
 },
 {
  "id": "biker",
  "name": "Biker Hideout (Final Chapter gang)",
  "he": "מועדון האופנוענים (Final Chapter)",
  "region": "Behind The Thirsty Wolf, Ambrosia",
  "cats": [
   "weapon",
   "money",
   "vehicle"
  ],
  "ch": null,
  "conf": "multi",
  "pos": [
   449,
   390
  ],
  "reward": [
   "אקדח ייחודי Ride Free H&L .38",
   "כספת עם קוד 1982 (הקוד על תלייה של Final Chapter)",
   "אופנוע סגול שאפשר לצאת עליו"
  ],
  "steps": [
   "המועדון מאחורי הבר The Thirsty Wolf, צפון-מערב Belleville. נכנסים בשער הפתוח מימין ומנקים את החצר.",
   "דלת צד ירוקה פנימה. הרוולבר במארז מתחת לתלייה. הקוד 1982 לכספת הגבוהה ליד הספה.",
   "יוצאים על האופנוע הסגול במוסך הפתוח."
  ],
  "needs": "נפתח בהודעה מ-Vicki אחרי Afternoon Delight. המקור לא מציין פרק.",
  "notes": "Final Chapter הוא שם הכנופיה, לא הפרק.",
  "src": [
   "loot",
   "sweat"
  ],
  "prec": "exact"
 },
 {
 "id": "alien",
 "done": true,
 "name": "Alien lab, South Point Airfield",
 "he": "מעבדת החייזרים (החלום והבונקר)",
 "region": "South Point Airfield, Hamlet",
 "cats": [
  "secret"
 ],
 "ch": 2,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  429.2,
  641.7
 ],
 "reward": [
  "שלושה שדרוגים קבועים בבת אחת: מקסימום בריאות, סטמינה ופוקוס",
  "טרופי The Truth Is Out There, שנפתח כבר בשלב החטיפה"
 ],
 "steps": [
  "קודם צריך להיחטף: מפרק 2, לבד, אחרי 2:00 בלילה, בכבישי העפר ליד Starlet Motel במחוז קלי. מחפשים מכונית נטושה עם אורות מהבהבים ודלתות פתוחות. היא לא מופיעה כל לילה.",
  "עוקבים אחרי האור עד לאישה מרחפת בקרן, מציעים להביא את האוטו שלה, ונחטפים. שם נפתח הטרופי The Truth Is Out There.",
  "ישנים עם אותה דמות כדי לקבל את החלום. הוא לא תמיד מגיע בלילה הראשון, אז ממשיכים לשחק וישנים שוב.",
  "בחלום, מעל הקודן יש קבוצות של פסים. סופרים את הפסים בכל קבוצה משמאל לימין וזה הקוד בן ארבע הספרות: שני פסים זה 2, ארבעה זה 4. הקוד משתנה בין משחקים, ודווחו 2431, 3142 ו-2341, ובכל הקודים עד כה כל ספרה מ-1 עד 4 מופיעה פעם אחת. רושמים אותו.",
  "בחלום פותרים גם את לוח האורות ומעבירים את החלב מהדלת השמאלית למכונה שמאחורי הדלת הימנית.",
  "במציאות נוסעים לבונקר מדרום להמלט: מטפסים על הגדר משמאל, סולם וצוהר בגג בניין מגדל הרדיו, ומקישים בקודן את הקוד מהחלום שלכם.",
  "יורדים במעלית וחוזרים על אותו פאזל של לוח וחלב כמו בחלום.",
  "בסוף מוציאים את החייזר החוצה. ה-UFO חוטף אותו בחזרה ומחסל את הכוחות שמגיעים, ואתם נשארים עם שלושת השדרוגים."
 ],
 "needs": "פרק 2 ומעלה, לבד, אחרי 2:00 בלילה (יש שממקדים 2:00-6:00). בלי הקוד מהחלום שלכם אי אפשר לפתוח את הקודן בבונקר.",
 "notes": "הקוד אינו קבוע: הוא נקבע לפי הפסים שמעל הקודן בכל משחק, ודווחו 2431, 3142 ו-2341. הגרסה הקודמת של הכרטיס כתבה 2134, וזה לא נכון. שלושה מדריכים לפחות מתארים את אותו מהלך: VGC, Game8 ו-vicecitymapguide (שמוסיף את Beebom ו-GAMES.GG).",
 "src": [
  "vcufo",
  "loot",
  "cmap"
 ]
},
 {
  "id": "ufo",
  "name": "UFO road",
  "he": "כביש ה-UFO",
  "region": "East of Port Gellhorn, near Starlet Motel",
  "cats": [
   "secret"
  ],
  "ch": 2,
  "conf": "single",
  "pos": [
   344.7,
   403.8
  ],
  "reward": [
   "חטיפה וגביע 'The Truth Is Out There'"
  ],
  "steps": [
   "כביש עפר ממזרח ל-Port Gellhorn ליד Starlet Motel, בלילה."
  ],
  "needs": "אחרי פרק 1 (מקור יחיד, VGTimes דרך GTA6 Collectibles Map).",
  "src": [
   "cmap"
  ],
  "prec": "area"
 },
 {
  "id": "tank",
  "name": "Rhino tank, Mile Zero Air Station",
  "he": "טנק Rhino",
  "region": "Mile Zero Air Station, Leonida Keys",
  "cats": [
   "vehicle",
   "secret"
  ],
  "ch": null,
  "conf": "single",
  "pos": [
   282.7,
   705.8
  ],
  "reward": [
   "טנק Rhino מההאנגרים הדרומיים, פותח גביע 'Challenging Tank'"
  ],
  "steps": [
   "גונבים את הטנק מההאנגרים בדרום התחנה.",
   "שלושה כוכבי מבוקש ברגע שנכנסים אליו."
  ],
  "needs": "המקור לא מציין פרק (Games.gg דרך GTA6 Collectibles Map).",
  "src": [
   "cmap"
  ],
  "prec": "exact"
 },
 {
  "id": "bigfoot",
  "name": "Bigfoot, Gullet Marsh",
  "he": "ביגפוט",
  "region": "Gullet Marsh, south of Hamlet",
  "cats": [
   "secret"
  ],
  "ch": 1,
  "conf": "multi",
  "pos": [
   406.7,
   611.6
  ],
  "reward": [
   "מפגש עם ביגפוט, חלק משרשרת המשימות של Kirk"
  ],
  "steps": [
   "נוסעים בכביש דרום Hamlet ומחפשים אותו ליד פגר איל.",
   "רודפים אחריו לביצה עד עץ עטוף ערפל ירוק. נושמים את הערפל: מתעלפים, הוא בא להסתכל, מתעוררים ליד.",
   "המשימה של Kirk נגמרת בבחירה לירות בו או לשחרר."
  ],
  "needs": "אין.",
  "src": [
   "loot"
  ],
  "prec": "exact"
 },
 {
  "id": "palmer",
  "name": "Palmer Fishing Warehouse",
  "he": "מחסן הדייגים פאלמר (AK הזהב)",
  "region": "Bobcat Key, west of Watson Bay",
  "cats": [
   "weapon",
   "money"
  ],
  "ch": null,
  "conf": "multi",
  "pos": [
   344.6,
   610
  ],
  "reward": [
   "רובה ייחודי מוזהב: La Polilla Negra KZ-59 (AK-47 זהב, לא נמכר ב-Ammu-Nation)",
   "כספת בקוד 1886: $3,000 עד $3,700 מזומן",
   "שעון יוקרה Crowex Octane Elite (של לוסיה)",
   "משגר רימונים GLR 40 וחבילות סמים למכירה"
  ],
  "steps": [
   "המתחם בקצה הדרום-מזרחי של Bobcat Key, האי מערבית ל-Watson Bay (גשר מהעיירה). מבצע לא חוקי של La Polilla Negra עם אבטחה כבדה.",
   "לא דרך השער: נוסעים על החוף לצד המערבי ונכנסים בפרצה בגדר. ליד המכולות מונח רובה צלפים עם משתיק.",
   "במבנה האחסון הצפוני: שומר במזח האחורי ועוד אחד בקומת הקרקע. על המחשב בקומת הקרקע מכתב בספרדית שמסתיים בקוד הכספת 1886. מול המחשבים, על השולחן: משגר GLR 40.",
   "בקומה העליונה שלושה שומרים (Focus עוזר). בחדר: הכספת בפינה (1886), ה-KZ-59 המוזהב במארז ליד החלון מתחת למנורה, והשעון על השולחן המרכזי.",
   "במחסן הדרומי חבילות קוקאין. אם התראתם, מגיעים תגבורת ומשטרה; אפשר לברוח בסירה מהמזח האחורי.",
   "הנשק נשאר שלכם לצמיתות אחרי שמאחסנים אותו בתא המטען של רכב."
  ],
  "needs": "אין פרק מחייב במקורות. מדריך אחד ממליץ לדלג בפרק 1 בגלל רמת האבטחה.",
  "notes": "נוסף מריל אינסטגרם (26.11) ואומת מול gta6.house, Beebom ו-games.gg. בריל נאמר $3,000 בכספת ו-$2,000 בסמים; המדריכים נותנים $3,000 עד $3,700 בכספת.",
  "src": [
   "palmer",
   "beebom",
   "gg"
  ],
  "prec": "exact"
 },
 {
  "id": "kaleidoscope",
  "name": "Crowex Octane Kaleidoscope (Rainbow Daytona)",
  "he": "הרולקס הקשתי (אי קזנובה)",
  "region": "Casanova Island, Rialto Islands",
  "cats": [
   "secret"
  ],
  "ch": null,
  "conf": "multi",
  "pos": [
   537,
   467.9
  ],
  "reward": [
   "שעון יוקרה נדיר: Crowex Octane Kaleidoscope (הדייטונה הקשתי, אחד מ-34 שעוני היוקרה)",
   "כרטיס אספנות זהב נדיר, כ-$3,000+, באותה קומה",
   "שלוש מכוניות יוקרה בחצר הקדמית"
  ],
  "steps": [
   "Casanova הוא האי המזרחי מבין שלושת איי Rialto בין Vice City ל-Vice Beach. האחוזה על קו המים בצד הצפוני, עם בריכה בגינה האחורית ושלוש מכוניות יוקרה בחזית.",
   "קופצים על השער הקדמי, עוברים ליד המכוניות ומעל החומה הצדדית, ונכנסים דרך דלת הזכוכית האחורית (Snap Gun עובד). עלולות להיות אזעקה ומשטרה.",
   "בקומה העליונה: הכרטיס בחדר הראשון מימין. השעון על שידה ליד החלון בחדר השינה שממול, ליד הכיסא האדום.",
   "אחרי האיסוף: ארון הבית (או חדר הלבשה בחנות בגדים), Accessories ואז Watches, ומרכיבים."
  ],
  "needs": "Snap Gun או דרך אחרת דרך הדלת. אין פרק מחייב במקורות.",
  "notes": "נוסף מריל אינסטגרם (26.11) ואומת מול AreaJugones, VicePulse ו-gta6map.city. בריל נאמר 'רולקס בשווי חצי מיליון דולר': זה המחיר של הדייטונה הקשתי האמיתי. במשחק שעוני היוקרה הם פריטי אספנות ואי אפשר למכור אותם.",
  "src": [
   "arena",
   "vpulse",
   "gmapcity"
  ],
  "prec": "exact"
 },
 {
  "id": "thrax",
  "name": "Andrew Node's Thrax (garage breach)",
  "he": "ה-Thrax של אנדرو נוד (בוגאטי)",
  "region": "Starfish Island, Vice City",
  "cats": [
   "vehicle"
  ],
  "ch": null,
  "conf": "multi",
  "pos": [
   537.8,
   498.6
  ],
  "reward": [
   "Truffade Andrew Node's Thrax: היפר-קאר בסגנון Bugatti Divo, בלי גשש, כמעט בכל פרק",
   "מכירה כ-$20,000 עד $23,375; רישום עולה כ-$70,000 (או חנייה בדירה בחינם)"
  ],
  "steps": [
   "אחוזת Andrew Node ב-Starfish Island, הבית הארוך ליד Sabal Circle. המוסך נפתח חוקית רק במשימת צד (סריקת 10 סימוני WAiNK ב-Vice Beach ו-Ocean Beach), אבל אפשר לפרוץ בגליץ'.",
   "ברחוב מוצאים את טנדר ה-Gardener הלבן וגונבים אותו. ליד שער העץ: מכוונים לשומר ומשתמשים באופציית השריקה, הוא פותח. מכים אותו ואת השומר השני ליד הבית.",
   "חונים את המשאית צמוד לדלת המוסך, מטפסים לתא המטען ונדחפים לפינה שבין המשאית לדלת, ושולפים את הטלפון: המשחק דוחף אתכם דרך הדלת. אם לא עובד, מזיזים את המשאית ומנסים שוב.",
   "בפנים: נכנסים ל-Thrax, דלת המוסך נפתחת, ונוסעים. אין גשש.",
   "שומרים ידנית לפני הגליץ': קליפ דרך קירות עלול לתקוע. לפי שחקן אחד שמירה וטעינה מחזירים את ה-Thrax למוסך, אפשר למכור שוב ושוב (Pay 'n' Spray קונה עד 3 ביום)."
  ],
  "needs": "עובד בכל פרק לפי היוצרים. עדיין עובד אחרי עדכון 1.002 (נבדק 24 עד 25.11).",
  "notes": "נוסף מריל אינסטגרם (26.11) ואומת מול Insider Gaming, ViceVaulted ו-Grand Leonida. יש וריאציה בלי טלפון (לחיצה על כפתור הכניסה לרכב), רוב המקורות דווקא עם טלפון.",
  "src": [
   "igg",
   "vicevaulted",
   "leonida"
  ],
  "prec": "exact"
 },
 {
  "id": "burnedman",
  "name": "Burned Man (Sahara crash scam)",
  "he": "האיש השרוף (תאונת Sahara)",
  "region": "North of downtown Vice City (random)",
  "cats": [
   "money"
  ],
  "ch": null,
  "conf": "disputed",
  "pos": [
   499.8,
   464.8
  ],
  "reward": [
   "סחיטה: $37,500 בסך הכל, שני תשלומים של $18,750 דרך BuckMe",
   "לקחת שוחד בלי סחיטה: כ-$10,000"
  ],
  "steps": [
   "אירוע אקראי בכבישים: משאית Sahara (פרודיה על אמזון) מתנגשת במכונית, המכונית עולה באש והנהג לכוד. דווח ב-Balsero, Belville, Vice Beach, Gloriana Key ו-Waning Sands; בריל המקורי נצפתה צפונית לדאונטאון Vice City.",
   "עוצרים ומושכים את הנהג החוצה (פעולה על המסך). הוא מבין שפגעה בו משאית של Sahara וחוזר לרכב הבוער כדי להחמיר את הכוויות לצורך התביעה.",
   "מסכימים לשמש עד (Accept Bribe). נשארים בקרבה ומאזינים לשיחת הטלפון שלו: נפתחת אופציית Blackmail. בוחרים בה.",
   "כיום-יומיים במשחק מגיע תשלום ראשון של $18,750 ל-BuckMe. אחריו הודעה עצבנית: עונים Probably ומגיע תשלום שני זהה.",
   "שימו לב לתקרת ה-Checking של BuckMe (כ-$15,000 בהתחלה): אם אתם קרובים אליה ההעברה עלולה לא להיכנס. שדרגו חבילה או פנו כסף מראש."
  ],
  "needs": "אירוע אקראי, אין נקודה מובטחת. מקור אחד ממליץ על פרק 2 ומעלה לתשלום הגדול.",
  "notes": "נוסף מריל אינסטגרם (26.11) ואומת מול Gfinity, GTA6BUGS ו-GameRant. הריל מכריז '$140,000' אבל מתאר כ-$38,000; המקורות הכתובים מסכימים על $37,500 מקסימום. הסמן מסמן את נקודת הריל, אבל האירוע אקראי.",
  "src": [
   "gfinity",
   "bugs"
  ],
  "prec": "area"
 },
 {
  "id": "xmas",
  "name": "Christmas House & Rudolph Tao",
  "he": "בית חג המולד והסירה רודולף טאו",
  "region": "Sunset Dr, Key Lento",
  "cats": [
   "vehicle",
   "secret"
  ],
  "ch": 1,
  "conf": "multi",
  "prec": "exact",
  "pos": [
   425.3,
   704.1
  ],
  "star": true,
  "isNew": true,
  "reward": [
   "סירת Nagasaki Rudolph Tao, ספידבואוט מקושט עם אף אדום, על נגרר בחניה. אפשר לגרור אותה עם טנדר ואפשר לסרוק אותה לאוסף ה-Standout Vehicles.",
   "פודל Festive Poodle בגינה האחורית. סורקים אותו והוא נכנס לאוסף החיות.",
   "הבית עצמו הוא אחד מ-35 ה-WAiNK curiosities: סורקים אותו מהטלפון במשחק וזה נרשם באוסף."
  ],
  "steps": [
   "נוסעים לקיי לנטו, לסניף Fleeca. מהבנק ממשיכים מערבה לכיוון המים ופונים ל-Sunset Dr, הרחוב שלאורך הבתים על קו המים. הבית נמצא כמה דקות נסיעה מביתו של ג'ייסון.",
   "מחפשים בית על כלונסאות עם חיפוי אדום-לבן ועמודי מקלות סוכריה, עטוף בסנטות, אנשי שלג ומנורות. אי אפשר לפספס אותו.",
   "הקישוטים שם כל השנה, אבל המנורות דולקות בלילה וכבויות ביום (GameRant ממליץ 20:00-04:00). ביום רואים את הבית, בלילה הוא בולט.",
   "עומדים בחניה, פותחים WAiNK בטלפון במשחק וממסגרים את חזית הבית. אם הנייד קולט את הסירה במקום את הבית, מזיזים את המסגור חזרה לבית.",
   "אחר כך ממסגרים את גוף הסירה עם האף האדום וסורקים גם אותה, ואת הפודל בגינה. את הסירה משאירים על הנגרר עד שרוצים לגרור."
  ],
  "needs": "זמין מפרק 1, בלי מיסיון. לא אירוע עונתי, הקישוטים שם כל השנה.",
  "notes": "אומת מול gtascoop, GameRant (25.12), gtavillage, Beebom ו-The Tab (14.12). תיקון לריל: זה לא \"בלילה בלבד\" והסירה והפודל הם סריקות לאוספים.",
  "src": [
   "xmas1",
   "xmas2",
   "xmas3"
  ]
 },
 {
  "id": "capricops",
  "name": "Capri Cops (By Invitation Only)",
  "he": "מלכודת השוטרים בקאפרי",
  "region": "Beacon Circle pavilion, central Capri",
  "cats": [
   "weapon"
  ],
  "ch": 2,
  "conf": "multi",
  "prec": "exact",
  "pos": [
   295.1,
   505.7
  ],
  "star": true,
  "isNew": true,
  "reward": [
   "CPD Moreland 850, אקדח ציד ייחודי מוחמץ (missable): הוא בתא המטען של ניידת המשטרה. לוקחים אותו לפני שעוזבים.",
   "שחרור שאר החטופים מעלה את ה-Criminal Profile."
  ],
  "steps": [
   "המיסיון נפתח רק אחרי משימת Coffee Break. Game8 ו-The Games Wiki כותבים שמפרק 2 והלאה, GTABase כותב פרק 3. אם הוא לא מתחיל, נסו שוב בפרק 3.",
   "מגיעים לקאפרי המרכזית, לביתן ב-Beacon Circle מול ה-Bean Machine. כל מקום בקאפרי שבו פוגשים שוטרים מקומיים עובד.",
   "צריך להיכנס לרשימה השחורה של המשטרה המקומית: מחכים לשוטרים שמתנכלים למתופף ומתגרים בהם שוב ושוב, או נתקלים בסיור רגיל ונשארים במקום אחרי האזהרה.",
   "מסתובבים בקאפרי עם 1-2 כוכבי חיפוש עד שסיור מזהה אתכם ומנסה לעצור אתכם. נכנעים (Surrender). לא מופיע מסך Busted, אלא קטע שבו חוטפים אתכם ונועלים בכלוב במוסך.",
   "משתחררים מהכלוב, פוגשים את המתופף ועוד שני חטופים, ומחסלים את השוטרים המושחתים.",
   "יוצאים מהדלת ופונים ימינה, לניידת עם תא מטען פתוח. שם כל הציוד שלכם ושם גם ה-CPD Moreland 850."
  ],
  "needs": "אחרי Coffee Break. ג'ייסון או לוסיה, לא רק לוסיה. מקור אחד ממליץ לבוא בלבוש זול.",
  "notes": "אומת מול Game8 (26.11), The Games Wiki (10.12), gtavibes, GameRant ו-The Tab (14.12). הפרק שנוי במחלוקת בין המקורות.",
  "src": [
   "cops1",
   "cops2",
   "cops3"
  ]
 },
 {
  "id": "bonnie",
  "name": "Martha & Lyle (the real Bonnie & Clyde)",
  "he": "בוני וקלייד של ליאונידה: מרתה וליל",
  "region": "Outlaw's Cabin north of Moreau, and the Abandoned Shed in Bonanza (Lummox County)",
  "cats": [
   "weapon",
   "vehicle"
  ],
  "ch": null,
  "conf": "multi",
  "prec": "exact",
  "pos": [
   401,
   257.2
  ],
  "star": true,
  "isNew": true,
  "reward": [
   "Martha's 1922, אקדח כבד ייחודי וחלוד עם M&L חרוט על הקת. 8 כדורים, בלי שדרוגים.",
   "Lyle's H&L .38, אקדח תופי ייחודי.",
   "Martha's Vamos, דג'לסי ואמוס חלוד וירוק עם תא מטען שאפשר לנהוג בו.",
   "מציאת הוואמוס פותחת את הצ'יט Cataclysm. צ'יטים עובדים רק אחרי סוף הסיפור.",
   "ספר הזיכרונות שלהם (scrapbook) ליד הנשק השני."
  ],
  "steps": [
   "אין מיסיון ואין קוד. שתי נקודות שונות בלומקס קאונטי.",
   "תחנה ראשונה, הבקתה: נוסעים ל-Moreau, העיירה על הנהר בצפון לומקס, וממשיכים צפונה לכיוון בונזה. הבקתה היא צריף עץ שקרס ביער. סורקים עם WAiNK וזה מופיע כ-Outlaw's Cabin.",
   "החזית קרסה. מקיפים לצד דרום-מזרח, יורדים למרתף (קחו פנס) ומטפסים בסולם לחדר הראשי.",
   "מחפשים באח. Martha's 1922 שם. אם לא רואים, מדליקים Focus והנשק מודגש.",
   "בדרך החוצה קוראים את השלט: 4 בספטמבר 1964, שני שוטרים מתו שם אחרי מרתה וליל, והשניים ברחו מהארץ.",
   "תחנה שנייה, בונזה: נוסעים לסככה הנטושה (Abandoned Shed) צפונית למכרה MacAlister Gold Mine, ליד Rockledge Road.",
   "בפנים ואמוס חלוד וירוק. פותחים את תא המטען: Lyle's H&L .38. את האוטו אפשר לקחת ולנהוג."
  ],
  "needs": "בלי מיסיון, ג'ייסון או לוסיה, חינם.",
  "notes": "אומת מול gta6communitywiki, gtascoop, holdtoreset ו-GameSpot. תיקון לריל: שני האקדחים לא באותה בקתה. הרובה של ליל בבונזה, בתא המטען של הוואמוס.",
  "src": [
   "bc1",
   "bc2",
   "bc3"
  ]
 },
 {
  "id": "wrestler",
  "name": "Backyard Wrestling (The Gentrifier)",
  "he": "היאבקות בחצר (The Gentrifier)",
  "region": "Hamlet, behind the houses east of Boone Speedway",
  "cats": [
   "secret"
  ],
  "ch": 2,
  "conf": "multi",
  "prec": "exact",
  "pos": [
   423.6,
   616.7
  ],
  "star": true,
  "isNew": true,
  "reward": [
   "מסכת Luchador מהקרוואן שלו. לובשים אותה והיא שומרת על האנונימיות בשוד חנויות. לג'ייסון בלבד.",
   "משקפי השמש שלו, וקלף Backyard Wrestling (Chico Bonez) על המושבים מעץ ליד הזירה."
  ],
  "steps": [
   "נוסעים להמלט. הזירה בחצר מאחורי הבתים, מזרחית ל-Boone Speedway. מגיעים ביום ומקשיבים: אם יש מוזיקה, הוא בפנים.",
   "דופקים על דלת הקרוואן. אין מענה? דופקים שוב. עדיין לא? זורקים חפץ על הדלת. אסור לירות, זה מזעיק משטרה והורג את המפגש.",
   "לפני הקרב אוכלים חטיפי חלבון בתחנת הדלק הסמוכה. בלעדיהם ג'ייסון מאבד אוויר אחרי שתי אחיזות.",
   "בקרב הוא מתחיל בפול נלסון, אחר כך פייסלוק ואז סופלקס. בכל פעם לוחצים על מה שהמסך מבקש כדי להיחלץ.",
   "הוא עולה לחבלים וקופץ (Swanton Bomb). זה הרגע: לוחצים בזמן. אם מפספסים, ג'ייסון מת.",
   "עולים לחבלים בעצמכם ומסיימים אותו. אחר כך נכנסים לקרוואן שלו ולוקחים את המסכה."
  ],
  "needs": "עובד טוב מפרק 2. בפרק 1 יש דיווחים שהוא לא פותח.",
  "notes": "אומת מול VGC (20.11), gta6gang (22.12), GameRant ו-Vice (15.12).",
  "src": [
   "wr1",
   "wr2"
  ]
 },
 {
  "id": "jimmy",
  "name": "Drunk Jimmy (Bullhead speargun)",
  "he": "ג'ימי השיכור (רובה דיג Bullhead)",
  "region": "The Rusty Anchor / The Cheeky Mutineer, Key Lento",
  "cats": [
   "weapon"
  ],
  "ch": 1,
  "conf": "multi",
  "prec": "exact",
  "pos": [
   442.2,
   676.5
  ],
  "star": true,
  "isNew": true,
  "reward": [
   "Arras Bullhead Speargun, רובה דיג שקט שנשאר אתכם.",
   "כובע הקפטן שלו (Captain's Hat) על המושב בסירה, נכנס לארון הבגדים."
  ],
  "steps": [
   "מגיעים לקיי לנטו, לאזור הברים על קו המים מדרום-מערב לבית של ג'ייסון. מדריכים ממקמים אותו במגרש החניה של The Cheeky Mutineer, ובאחד המשחקים המתועדים הוא נכנס ל-The Rusty Anchor. שתי הבארים באותו אזור.",
   "ניגשים אליו כג'ייסון. הוא מאיים ברובה דיג ודורש את כל הכסף, 255 דולר.",
   "לוחצים Decline. הוא מוריד את הדרישה ל-5 דולרים. משלמים, או מסרבים שוב.",
   "הולכים אחריו. הוא עוצר ליד עמוד להשתין ומשאיר את הרובה על הרצפה. מרימים אותו.",
   "ממשיכים אחריו לרציף, מחכים שיהיה בסירה, ולוקחים את כובע הקפטן מהמושב."
  ],
  "needs": "ג'ייסון, מפרק 1 (אחרי Buck Me לפי מדריך אחד). לא להסכים לטרמפ הביתה, לא מקבלים כלום.",
  "notes": "אומת מול Leonida Hub (שני משחקים מתועדים, גם ביום), GTA6Smash (25.12), GTA Registry, GTA6CUT ו-GameRant. מדריכים כותבים 2-4 בלילה, אבל יש תיעוד בשעות היום.",
  "src": [
   "jm1",
   "jm2",
   "jm3"
  ]
 },
{
 "id": "marbelle",
 "name": "Marbelle Hotel (Silent Hill)",
 "he": "המלון הרדוף Marbelle (סייל'נט היל)",
 "region": "NW 8th St, Crosstown, Vice City",
 "cats": [
  "money",
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  491.8,
  490.8
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "כספת 955214: כ-$354 במזומן ושעון יוקרה Crowex Ambassador 'Breakfast' (נכנס לארון, לא נמכר)",
  "כרטיס אספנות Death of Swallow (Purple) בקומה העליונה"
 ],
 "steps": [
  "מגיעים ל-Crosstown בוייס סיטי, לרחוב NW 8th, ממש ממערב ל-Pizza Pete. הבניין נטוש.",
  "נכנסים מהדלת האחורית (החזית סגורה). עוברים ליד הכספת בקומת הקרקע בלי לפתוח אותה עדיין, ועולים במדרגות לקומה העליונה.",
  "בקומה העליונה דלת נפתחת מעצמה. נכנסים, עוברים לחדר עם המיטה והשידה ואוספים את הכרטיס.",
  "יורדים שוב, מנסים לצאת כמו שנכנסתם, ואז עולים שוב ויוצאים החוצה. העולם משתנה: ערפל, אזעקה ו-'Get Out' על המסך.",
  "על הגג מונח פתק. קוראים אותו עד הסוף ומקבלים את הקוד 955214 ואת הרקע של מה שקרה כאן.",
  "יורדים לכספת בקומת הקרקע, מקישים 955214, ולוקחים את הכסף ואת השעון. ברגע שיוצאים מהאזור הערפל מתפזר."
 ],
 "needs": "אין דרישת פרק במקורות. נכנסים ברגל, בלי רכב מיוחד.",
 "notes": "המקורות חלוקים על גובה המזומן: Push Square מדווח $354, ו-gta6wiki.eu ו-wikiDB כותבים 'כמה אלפים'. הקוד והשעון זהים בכולם. לפי Push Square אפשר לחזור לכספת גם בלי לסיים את האירוע.",
 "src": [
  "psq",
  "wikeu",
  "wikidb"
 ]
},
{
 "id": "blackeagle",
 "name": "Black Eagle warehouse",
 "he": "מחסן Black Eagle (בלסרו)",
 "region": "Balsero, Vice City (ליד חנות Black Eagle)",
 "cats": [
  "weapon"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  430.8,
  468.9
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Black Eagle Import Kalinga .50, אקדח ייחודי מהכספת, ועוד $4,652 במזומן",
  "Black Eagle Import M306 TMR, רובה ייחודי על שולחן מאחורי הארגזים (ומשגר H-AT לידו)"
 ],
 "steps": [
  "נוסעים לבלסרו, צפון-מערב לוייס סיטי. המחסן צמוד לחנות Black Eagle (Ammu-Nation). מתחילים בחנות.",
  "בחנות עוברים מאחורי הדלפק לדלת 'Staff only', מתכופפים כדי לא להיתפס, ומרימים את הפתק על הלוח. עליו ציור של מטרת ירי עם מספרים בעיגול, ובאותו חדר יש מטרה מתאימה — ממנה קוראים את הקוד 789987.",
  "יוצאים למחסן. שתי דרכים פנימה: הדלת הראשית (יראו אתכם) או סולם בצד דרום-מזרחי, קפיצה לגג החנות וירידה לחצר שבין הבניינים לדלת אחורית שקטה.",
  "בפנים, בצד צפון-מערבי, חדר קטן עם קודן. מקישים 789987 ונכנסים לחדר המחשב.",
  "במחשב מתחברים וקוראים את הפתק עם התאריך הסודי. זה הקוד לכספת: 031462.",
  "פותחים את הכספת שליד המחשב: Kalinga .50, תחמושת ו-$4,652.",
  "לפני שיוצאים: באזור המגודר מאחור יש מלגזה. מזיזים איתה את הארגזים במזרח החדר, עוברים במעבר הקצר, ולוקחים מהשולחן את ה-M306 TMR (ועל הדרך משגר H-AT)."
 ],
 "needs": "לוצ'יה (כך בכל הצילומים במקורות ובמדריך vicecitymapguide). אין דרישת פרק. יש שומרים בחנות ובמחסן — אפשר להתגנב או לירות.",
 "notes": "Polygon ו-GTA6 WikiDB נותנים את אותם שני קודים (789987 לחדר, 031462 לכספת). אם קוד לא עובד, המקורות אומרים שהפתק והמחשב תמיד מציגים אותו.",
 "src": [
  "polybe",
  "wikeu",
  "wikidb"
 ]
},
{
 "id": "sharktooth",
 "done": true,
 "name": "Presidential bunker, Sharktooth Island",
 "he": "הבונקר הנשיאותי באי Sharktooth",
 "region": "Sharktooth Island, Leonard County (צפונית ל-Waning Sands)",
 "cats": [
  "weapon",
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  516.2,
  346.2
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Russo's 1922, אקדח נשיאותי ייחודי מהכספת",
  "התמונה בכספת: הקוד והמיקום של הבונקר השני (הטנק) ליד Big Pine"
 ],
 "steps": [
  "מתחילים באנדרטת ג'ו סי ראסו בוייס סיטי: פארק המים בקצה הצפוני של החוף המזרחי, שורת דגלים וקיר אבן. שם יושב חוסה ברמודס, מסומן 'Stranger'. עונים 'What really happened?' ואז 'Russo?'.",
  "הוא שולח לדירה שלו בליטל קובה, NW 4th Ave, בניין סלמון עם דגלי קובה במרפסת, קומה עליונה. בפנים מסתכלים בהכל: תרשים הבונקר, הלוח, הסליל, התמונה והטלפון — במיוחד בגב התמונה, שם רמז שהתאריך חשוב.",
  "נוסעים לאי Sharktooth, אי חולי קטן מול הקצה של האזור שמסומן Little Hardin Island. שוחים מהסלעים שבקצה, שחייה קצרה.",
  "הבונקר בעצים בחצי המערבי של האי: מבנה בטון עגול עם גרפיטי ודלת אדומה חלודה. הקודן משמאל לדלת — 010317.",
  "בפנים חשוך לגמרי. מפעילים פנס מהציוד, הולכים במנהרה ופונים ימינה לתיבת החשמל עם שלט High Voltage ומדליקים.",
  "חוזרים לכיוון השני לחדר הראשי עם המיטות, השולחן והטלוויזיה. הכספת היא TitanVault ליד הטלוויזיה, קוד 2975. בפנים האקדח והתמונה עם הקוד של הבונקר הבא."
 ],
 "needs": "אין דרישת פרק. חובה קודם לדבר עם חוסה ולבקר בדירה, אחרת הקודן לא מגיב.",
 "notes": "Rare Thief (ביקור מתועד), gta6wiki.eu ו-wikiDB מסכימים על שלושת הקודים. vicecitymapguide מוסיף שהאקדח ייחודי (דרך Game Rant ו-Beebom).",
 "src": [
  "rthb",
  "wikeu",
  "vcmw"
 ]
},
{
 "id": "bigpine",
 "name": "Tank bunker (IAA Black Site), Big Pine",
 "he": "בונקר הטנק ליד Big Pine",
 "region": "Big Pine, Mariana County (מערבית ל-Grassrivers)",
 "cats": [
  "vehicle",
  "weapon"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  334.5,
  562.4
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "טנק חינם שיוצא מהבונקר (וחוזר למי שמאבד אותו, לפי gta6wiki.eu)",
  "Cold War 556, רובה ייחודי בקיר האחורי של ההאנגר",
  "Brainwasher, אקדח ייחודי מאחורי התוכנית האופציונלית Brainwashing Program"
 ],
 "steps": [
  "זה הבונקר השני בשרשרת של ראסו. מגיעים רק אחרי שפתחתם את הכספת בבונקר ב-Sharktooth Island (קוד 2975) וקראתם את התמונה.",
  "נוסעים לאזור Big Pine בצפון מחוז מריאנה, מערבית ל-Grassrivers. הבונקר הוא צוהר באדמה ביער, לא בניין.",
  "מקישים בצוהר 085355 ויורדים בפנים.",
  "בפנים מפעילים את החשמל, נכנסים לחדר הבקרה ולוחצים על הכפתור האדום. שער ההאנגר נפתח, והטנק עומד שם — עולים ונוסעים החוצה.",
  "לפני שיוצאים: בקיר האחורי של ההאנגר מונח ה-Cold War 556. יש גם חדר צדדי עם תוכנית שטיפת המוח — מי שמשלים אותה מקבל את אקדח ה-Brainwasher."
 ],
 "needs": "אחרי בונקר Sharktooth. אין דרישת פרק במקורות.",
 "notes": "הקוד 085355 זהה ב-Rare Thief, gta6wiki.eu ו-wikiDB. ה-Cold War 556 חוזר גם ב-vicecitymapguide. נקודת הצוהר במאגר המפה מסומנת מדויק (easter-egg-325), והטנק עצמו מסומן בנפרד.",
 "src": [
  "rthb",
  "wikeu",
  "vcmw"
 ]
},
{
 "id": "hyde",
 "name": "Hyde Island manhunt (Island Poacher FF-50)",
 "he": "הצייד באי Hyde (רובה Island Poacher FF-50)",
 "region": "Hyde Island, Partridge Bay / East Lummox County",
 "cats": [
  "weapon",
  "money"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  425.1,
  231.8
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Island Poacher FF-50, רובה צלפים כבד ייחודי מגופת הצייד",
  "$20,000 במזח הסירות במערב האי, יחד עם כל הציוד שלקחו מכם"
 ],
 "steps": [
  "מגיעים לאי לבד — ג'ייסון או לוצ'יה, לא שניהם. האי בצורת סהר בקצה הצפוני של המפה, בשפך נהר Moreau, צפון-מזרחית ל-Bonanza. שוחים או באים בסירה ונוחתים בצד הדרום-מערבי.",
  "תוך שניות חוטפים חץ הרדמה ומתעוררים בתוך מכולה אדומה עם קולר נפץ על הצוואר. הכל נלקח: נשקים, כסף וטלפון.",
  "הדלת נפתחת ויש 10 שניות לזוז. רצים ישר לביתן המואר ולוקחים מהשולחן האדום את אקדח Nipper .38 עם שני כדורים בלבד — אותם שומרים לכלב הצייד, שמסומן באור אדום על הקולר.",
  "ממשיכים בין הביתנים המוארים ואוספים תחמושת (MK Longshot shotgun עם שני כדורים) ואדרנלין. לא יוצאים מהמסלול ולא מהאי: הקולר מתפוצץ.",
  "כשהצייד מופיע — קודם הכלב, אחר כך הוא. הוא עם שריון (בערך 10 פגיעות ראש), ומזהים אותו לפי הזוהר הירוק של משקפי הלילה. עם אדרנלין ומרחק זה אפשרי.",
  "אחרי שהוא נופל מרימים את ה-Island Poacher FF-50 מגופתו, הולכים למזח הסירות בחוף המערבי, ושם מחכים כל הציוד ו-$20,000."
 ],
 "needs": "לבד, בלי בן או בת הזוג. אין דרישת פרק. אפשר למות ולנסות שוב — האירוע לא נסגר.",
 "notes": "יש כניסה שנייה: לפגוש אישה שצריכה עזרה להעמיס ספה, היא מפילה אתכם ואתם מתעוררים במכולה. Hold To Reset מתעד את כל המסלול; gta6wiki.eu ו-vicecitymapguide (דרך GameSpot, Dexerto ו-TheGamer) מאשרים את הפרס.",
 "src": [
  "htr",
  "wikeu",
  "vcmw"
 ]
},
{
 "id": "belpoint",
 "name": "Wrecked yacht, Belpoint Island",
 "he": "היאכטה הטבועה בבלפוינט",
 "region": "Belpoint Island (דרום-מערב לקאפרי)",
 "cats": [
  "money",
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  250.7,
  521.7
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "B&G Ark Royal Ashore, שעון יוקרה (Steel Blue) שנכנס לארון ואי אפשר למכור",
  "כ-$153 במזומן בכספת"
 ],
 "steps": [
  "מגיעים לאי Belpoint, שמסומן במפה מדרום-מערב לקאפרי. הדרך הנוחה: מסוק מהליפד על גג New Quay Plaza בוייס סיטי, או ג'ט סקי מחופי דרום קאפרי.",
  "הקצה הדרומי של האי מתעקל כמו וו סביב לגונה קטנה. היאכטה שוכבת על הצד במים הרדודים בצד הצפוני של הלגונה, על קצה לשון יבשה מיוערת. מהיבשה רואים רק את הגוף הלבן.",
  "נכנסים מהחלק האחורי של היאכטה: הסיפון עומד עכשיו כמו קיר, ודרך הדלת הפתוחה שלידו נכנסים פנימה. המים בפנים רדודים.",
  "בפנים מחפשים ציור ירוק על הקיר. ליד הפינה השמאלית-עליונה שלו כתוב בכתב יד הקוד 731997.",
  "הכספת היא TitanVault בקיר המחופה עץ ליד הציור. מקישים 731997 ומקבלים את השעון ואת המזומן."
 ],
 "needs": "אין דרישת פרק. כדאי פנס — התא מוצף וסגור.",
 "notes": "Rare Thief בדק ואין מחיר לשעון ואי אפשר למכור אותו, אז כל מי שמבטיח '2 מיליון דולר' טועה. gta6wiki.eu כותב 'כ-$150', Rare Thief $153. הקוד זהה בשניהם. היאכטה היא רק חלק מהאי: מקס מאנהאורס בצריף שבקצה הצפוני, הטלפון של בעל היאכטה, המטאוריט מתחת למזח, מדיטציית Smooth Sand ופלמינגו הקוקאין מקבלים כל אחד כרטיס משלו במפה.",
 "src": [
  "rthy",
  "wikeu"
 ]
},
{
 "id": "coquette",
 "name": "Spiderweb Coquette (Key Lento party house)",
 "he": "קוקואט העכביש (בית המסיבות בקיי לנטו)",
 "region": "Dolphin Dr, Key Lento (הקצה הצפון-מזרחי)",
 "cats": [
  "vehicle"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  453.6,
  678.9
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Invetero Spiderweb Coquette אדום, רכב ייחודי במוסך (רישום $8,750, מכירה $11,200)",
  "כרטיס האספנות Lionel Taber (Los Santos Pounders) בשירותים, מגזין Pêche 2 ושעון Novak Laurent Alcázar בקומה העליונה"
 ],
 "steps": [
  "מסמנים דרך לקצה הצפון-מזרחי של קיי לנטו. הבית היחיד שנכנסים אליו שם הוא בית עץ מוגבה עם מדרגות בצד שמאל, ועם דקורציית לוטרה ירוקה ליד הדלת.",
  "עולים במדרגות ונכנסים. על הקיר מימין לכניסה לוח House Rules, והראשון בו: 'Stay out of the garage'.",
  "על השולחן משמאל לכניסה יש פטריות וצילום של הרכב, ועל הצילום כתוב התאריך. זה הקוד: 092319.",
  "ממשיכים במסדרון: בחדר עם הצב המתנפח יש עשב, בשירותים הכרטיס של Lionel Taber, ובחדר הראשון משמאל מגזין ושעון.",
  "יורדים למוסך, מקישים 092319 בקודן שליד דלת המוסך האחורית, והקוקואט בפנים. לוקחים ונוסעים."
 ],
 "needs": "אין דרישת פרק. רישום הרכב $8,750, פחות משווי המכירה $11,200.",
 "notes": "Game Rant (25.11) ו-GTA BOOM (18.12, מדריך עם משחק מתועד) נותנים את אותו קוד ומתארים את אותו בית; gta6wiki.eu מוסיף שהמגזין והשעון באותו בית. זה רכב אחר מה-Coquette D10 של Randy.",
 "src": [
  "grq",
  "boom",
  "wikeu"
 ]
},
{
 "id": "freddie",
 "name": "Freddie's bunker (doomsday compound)",
 "he": "הבונקר של פרדי (מתחם האפוקליפסה)",
 "region": "North shore of Lake Leonida, North Leonard County",
 "cats": [
  "vehicle",
  "money",
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  433.0,
  341.7
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Benefactor Dubsta מוזהב, ה-G-Wagon של פרדי, בלי גשש; רישום ב-Pay 'n' Spray עולה $6,250",
  "$6,250 במזומן מפרדי (Push Square כותב $10,000, ו-gta6wiki.eu כותב $5,000 או $6,250 — הסכום שנוי במחלוקת)",
  "הוריקנים נפתחים לתמיד כמזג אוויר אקראי בליאונידה",
  "שהייה בבונקר כלוצ'יה: פיג'מת ארנב (Bunny PJs), פריט שאפשר לפספס"
 ],
 "steps": [
  "נוסעים לצפון מחוז לנארד, לגדה הצפונית של אגם ליאונידה. המתחם גדול, מוקף גדר חשמלית ועם שלטי אפוקליפסה. אין סמן במפה בביקור הראשון, ואפשר לעשות את זה בכל פרק, עם ג'ייסון או לוצ'יה.",
  "ניגשים לשער הראשי ולוחצים על האינטרקום. שתי האפשרויות נגמרות באותו סירוב, אז ממשיכים ברגל סביב הגדר.",
  "דרך כניסה אחת: ליד המכולות מחוץ לגדר חונה דחפור ליד מכולה כתומה. עולים על הדחפור, דוחפים את המכולה, ונפתח בור עם סולם. יורדים, עוברים בביוב עד סולם שני, ועולים לתוך המתחם.",
  "דרך כניסה שנייה: מגדל המים מאחורי המתחם. מטפסים בסולם החופשי, עוברים לפלטפורמה וקופצים על גג הסככה שבפנים. מדריכים חלוקים איזו דרך עובדת בביקור הראשון ואיזו בשני — שתיהן קיימות.",
  "בפנים יש מוקשים ורחפנים. המוקשים נראים כעיגול כהה עם גלאי ומצפצפים מהר יותר ככל שמתקרבים — מזהים ב-Focus ויורים מרחוק. את הרחפנים מורידים בירי; הם מגיעים בזוגות ואחר כך בשלישיות.",
  "מגיעים לדלת הבונקר העגול בפינה הצפון-מערבית ומפעילים אותה. פרדי מדבר ברמקול, מבטל את המוקשים ופותח את השער, ואומר לחזור אחרי שישדרג את ההגנות.",
  "מחכים להודעה שלו, כמה ימים במשחק. ההודעה פותחת את המשימה 'Retest Freddie's Defenses'; בלי ההודעה הביקור השני לא מתחיל.",
  "חוזרים. הכניסה הקודמת חסומה והמוקשים והרחפנים משודרגים, אז משתמשים בדרך השנייה (או בטרקטור עם נגרר ודחפור, לפי VGC). מגיעים שוב לדלת, היא מחושמלת, פרדי פותח, ומתחיל סיור בבונקר.",
  "באמצע הסיור מגיעה אזהרת הוריקן ופרדי שואל אם נשארים או יוצאים. יוצאים: מקבלים $6,250 ויוצאים החוצה לסערה עם הדובסטה המוזהבת מהמוסך. נשארים: מונטאז' של שבוע בבונקר, אותם כסף ורכב, מפספסים את הסערה והקשר עם בן או בת הזוג נפגע.",
  "אחרי המשימה הוריקנים נכנסים למזג האוויר האקראי של ליאונידה לתמיד."
 ],
 "needs": "כל פרק, ג'ייסון או לוצ'יה. אין סמן במפה בביקור הראשון. הביקור השני מתחיל רק מההודעה של פרדי.",
 "notes": "המקורות חלוקים על הסכום ($6,250 ברוב המדריכים, $10,000 ב-Push Square, ו'$5,000 או $6,250' ב-gta6wiki.eu) ועל סדר דרכי הכניסה. במאגר המפה הבונקר נקרא 'Paranoid Prepper's Bunker' והרכב מסומן בנפרד כ-Freddie's Dubsta.",
 "src": [
  "vgc",
  "htrgw",
  "gtalab",
  "psqb",
  "gmaporg",
  "wikeu"
 ]
},
{
 "id": "hogstars",
 "name": "Hog Stars Garage (Devil's Rope Gauntlet)",
 "he": "מוסך Hog Stars (הגאונטלט הממוגן)",
 "region": "Acacia St, Ambrosia (ליד Allied Crystal ו-Pay 'n' Spray)",
 "cats": [
  "vehicle",
  "weapon",
  "money"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  425.5,
  384.9
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Bravado Devil's Rope Gauntlet, גאונטלט Hellfire עם עטיפת תיל ומגן מפני ירי (לא מפני פיצוצים), בלי גשש",
  "$4,150 קריסטל ועוד כסף על שולחן הקלפים, על שולחן המשרד ובכספת שנפתחת בלי קוד",
  "השוטגן הייחודי Final Chapter Shortstraw, ועוד רובה Moreland 850 על שולחן העבודה"
 ],
 "steps": [
  "מגיעים לאמברוזיה, לרחוב Acacia, למוסך של כנופיית Final Chapter, ליד מפעל Allied Crystal ומצפון ל-Pay 'n' Spray. רוקסטאר לא מסמנת אותו בשם במפה.",
  "נכנסים מאחור: חוצים את החצר המכוסה צמחייה ומטפסים בסולם המתכת השחור שעל הקיר האחורי, ליד דלת 'Employees Only Beyond This Point'.",
  "על גג הפח יש כמה חלונות גג, ואחד מהם עם המכסה פתוח. יורדים דרכו ונוחתים בתוך המוסך. ברגע שנוחתים המפה מציגה 'Hog Stars'.",
  "הרכב, Bravado Devil's Rope Gauntlet, עומד ממש שם ליד אופנוע. משאירים אותו לסוף.",
  "בפנים יש בדרך כלל חברי Final Chapter חמושים. אפשר להיכנס בקרב, או לעשות מה שמדריך אחד תיעד: להגיע עם כוכבי מבוקש, לתת למשטרה לנקות את המוסך מהכנופיה, ולחזור לשטח ריק.",
  "בטרקלין: קריסטל על שולחן הקפה (חמש חבילות של $830, $4,150 בסך הכול), השוטגן Final Chapter Shortstraw על מעמד מתחת לאפוד הממוסגר, Moreland 850 על שולחן העבודה, כסף על שולחן הקלפים ועל שולחן העבודה במשרד, וכספת במשרד שנפתחת ב-Break Open בלי קוד.",
  "יוצאים מהשער הקדמי או מהשער הצפוני ונוסעים ל-Pay 'n' Spray הסמוך. רישום עולה $8,500 וצריך מקום פנוי בחניה.",
  "בלי רישום זה רכב גנוב רגיל. מכירה להזמנה של Randy (Gauntlet Hellfire) מוציאה אותו מהמשחק לתמיד; שווי מכירה כ-$21,890."
 ],
 "needs": "כל פרק (המדריך שבדק במשחק עשה את זה בפרק 3). לא צריך Key Cloner. רישום $8,500 ומקום פנוי בחניה.",
 "notes": "המקורות חלוקים על המיגון: PC Gamer כותב שהצמיגים לא ממוגנים, Radio Times מייחס לו צמיגים חסינים, ו-GameSpot כותב שהצמיגים מתרוקנים והחלונות הצדדיים מתנפצים. KeenGamer והמקור שמצטט אותו ממליצים להשאיר חלונות וצמיגים מקוריים עד שיודעים שחלקים חדשים שומרים על המיגון. זה מקום אחר מ-Biker Hideout (The Thirsty Wolf) שכבר במפה — מוסך אחר של אותה כנופיה.",
 "src": [
  "leonida",
  "brief6",
  "vicecar",
  "g6life",
  "gdojo"
 ]
},
{
 "id": "bluegrass",
 "name": "Bluegrass weapons warehouse",
 "he": "מחסן הנשק בדלתות הכחולות (Bluegrass)",
 "region": "Bluegrass, South Vice-Dale County (מתחת לגשר הרכבת)",
 "cats": [
  "weapon",
  "money"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "area",
 "pos": [
  414.7,
  575.5
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "11 כלי נשק חינם, חלקם כבר עם כוונות ואביזרים, ועוד רימונים, סכינים ושריון גוף",
  "המלאי מתחדש כל יום במשחק, והדלתות נשארות פתוחות אחרי הפעם הראשונה",
  "שווי הקנייה של מה שיש בפנים בערך $25,450 לפי מדריך אחד"
 ],
 "steps": [
  "נוסעים ל-Bluegrass בדרום-מערב מחוז Vice-Dale: דרומית-מערבית לשדה התעופה של וייס סיטי וצפונית לכלא בהמלט. יורדים לדרך הצדדית שליד הפסים, לאתר הבנייה שמתחת לגשר הרכבת.",
  "מזהים את המבנה עם דלתות הזזה כחולות גדולות, ליד בניין שעליו כתוב FOR SALE. שומרים את המשחק לפני שמנסים.",
  "דרך פתיחה אחת: עומדים צמוד לדלתות הכחולות ומחליפים בין ג'ייסון ללוצ'יה כמה פעמים בלי לזוז. הדלתות נפתחות.",
  "דרך שנייה: גונבים את הדחפור הכתום שחונה ליד, ומכים עם הכף בקיר הצדדי עד שהדלת נפתחת. זאת הדרך לעבוד בפרק שבו השניים מופרדים.",
  "בפנים הולכים לחדר האחורי: 11 נשקים על המדפים, רימונים, סכינים ושריון גוף.",
  "אחרי הפתיחה הראשונה הדלתות נשארות פתוחות והמלאי מתחדש כל יום במשחק, אז חוזרים למלא את ארונית הנשק."
 ],
 "needs": "מדריך אחד כותב פרק 2 ואילך. אין משימה שמובילה לשם, ואין סימון במפה.",
 "notes": "הסימון כאן הוא נקודת Weapon Stash (armoury room) במאגר המפה, בתוך אותו מתחם; האתר עצמו לא מסומן במאגר בשם, ולכן המיקום ברמת אזור. המקורות חלוקים בדרך הפתיחה (החלפת דמויות מול הדלת או דחפור בקיר), וכותבים שהשנייה עובדת כשהראשונה לא.",
 "src": [
  "hubblue",
  "hid6",
  "wikeu",
  "vcmw"
 ]
},
{
 "id": "hell",
 "done": true,
 "name": "Circles of Hell (Defeat Satan)",
 "he": "מסיבת הגיהינום (קרב נגד השטן)",
 "region": "North Port Gellhorn, בית Hellhole (Kelly County)",
 "cats": [
  "weapon",
  "secret"
 ],
 "ch": 2,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  314.0,
  375.3
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Hellspawn Comshot 12, שוטגן ייחודי שליד כס השטן",
  "עלייה קבועה במקסימום הבריאות",
  "חולצת Circles of Hell וקעקועי שטן במכוני קעקועים"
 ],
 "steps": [
  "מגיעים לבד, בלילה, לבית שעליו כתוב 'Welcome to the Hellhole' בצפון פורט גלהורן, רחוב אחד דרומית למגדל המים. משאירים את הרכב מחוץ לשביל.",
  "מחכים שהמוסך ייפתח עם אור אדום ושני מטאליסטים בפנים. מדברים עם דייב ובעלזבוב: בוחרים 'Having Fun?' ואז 'It's Good', לוקחים בירה אם מציעים, ואף פעם לא Provoke.",
  "כשהחבר שלהם מגיע בוואן נכנסים מאחור, ונוסעים למחנה המדורה.",
  "ליד המדורה מחזיקים את הכפתור ומסתכלים לתוך האש. עוברים דרך הפורטל הירוק.",
  "בפנים: שמאלה ליד גולגולת הענק, דרך הפורטל, ימינה בין כלובי הצלעות, ואז שמאלה. הורגים את השדים בדרך.",
  "ליד הכס: קודם המשרתים בזמן שפס הבר של השטן שחור, ויורים בו כשהוא הופך אדום. חוזרים על זה עד שהוא נופל.",
  "מרימים את ה-Hellspawn Comshot 12 שליד הכס במחנה. שאר הפרסים נכנסים אוטומטית."
 ],
 "needs": "פרק 2 ואילך, לבד, בלילה (מדריכים כותבים 22:00 עד 4:00).",
 "notes": "המיקום במאגר הוא הבית (Defeat Satan, Circles of Hell house), והקרב עצמו במחנה מדורה. vicecitymapguide ממקם את הכס במערב צפון מחוז קלי, ו-gtatown מתאר את המחנה בלי שם אזור. אם המוסך לא נפתח, מנסים בלילה הבא במשחק.",
 "src": [
  "gtatown",
  "vcmw"
 ]
},
{
 "id": "millstation",
 "name": "Mill Station Radar Base (drug lab)",
 "he": "בסיס המכ\"ם Mill Station (מעבדת הסמים)",
 "region": "Grassrivers, Mariana County (מצפון ל-Watson Bay)",
 "cats": [
  "weapon",
  "money",
  "secret"
 ],
 "ch": 1,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  357.4,
  591.6
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "התרופה הניסיונית ליד כיסא הטיפולים: העלאת מקסימום בריאות קבועה, לכל דמות בנפרד",
  "Hostile Super400, שוטגן ייחודי עם כוונת, בארגז נשק על המדף בחדר האחסון",
  "משגר רימונים בתא הקטן על הגג",
  "כספת במשרד שנפתחת בלי קוד, וכ-$5,000 בסך הכול עם הכסף הפזור (לפי VULKK)",
  "גלולות על שולחנות המעבדה שנמכרות תמורת כסף"
 ],
 "steps": [
  "נוסעים ל-Grassrivers, צפונית ל-Watson Bay. הבסיס נראה כמו תחנת מכ\"ם חרבה, ובפנים מעבדת סמים מאובטחת. אין משימה שמובילה לשם: זו Robbery Opportunity, שלפי Hold To Reset פתוחה מפרק 1.",
  "מתקרבים מהצפון, מטפסים על המכל שליד עמדת השמירה ההרוסה, חוצים את הגג שלה וקופצים לצד השני. השומרים עם אפודי מגן, אז עדיף נשק מושתק כדי לא להביא משטרה.",
  "בפנים מחפשים את הבאגי השחור ומטפסים בסולם שמאחוריו לגג הבניין הראשי. על הגג צוהר פתוח, ויורדים דרכו לחדר האחסון.",
  "בחדר האחסון, על המדף: ארגז נשק עם ה-Hostile Super400, גרסה ייחודית עם כוונת של השוטגן Girardi Super400.",
  "דרך הדלתות הכפולות שליד המדף וימינה למשרד. שם כספת בינונית בלי קוד — Break Open — ובתוכה כסף, ועוד כסף פזור בחדרים.",
  "יוצאים מהמשרד בדלת השנייה ומחפשים את חדר הפינה עם כיסא המטופל. על השולחן לידו התרופה הניסיונית. לוקחים ומפעילים: מקסימום הבריאות עולה לתמיד לדמות שלוקחת, אז ג'ייסון ולוצ'יה צריכים לקחת אותה בנפרד.",
  "לפני שיוצאים חוזרים לגג ובודקים את התא הקטן — שם משגר רימונים. בדרך אוספים גלולות משולחנות המעבדה, והן נמכרות תמורת כסף.",
  "יוצאים בשקט: אם התגלתם, קופצים מעל גדר או חומה ומתרחקים לפני שהמשטרה מגיעה."
 ],
 "needs": "פתוח מפרק 1 לפי Hold To Reset, ואין משימה. כדאי אפוד, תחמושת וכלי נשק מושתק.",
 "notes": "ארבעה מדריכים כתובים מתארים את אותו מהלך: GTA6Zoom, VULKK, Hold To Reset ו-GTALAB. הכסף: VULKK מדווח כ-$5,000 בכספת ובחדרים, והריל שמסתובב עם '$20,000' מוגזם. לגלולות אין מקור שקובע מחיר, רק שהן נמכרות תמורת כסף. לפי Hold To Reset השוד נחשב גם לפעולה אחת לכיוון טרופי Pest Control.",
 "src": [
  "g6zoom",
  "vulkk",
  "htrmill",
  "gtalabmill"
 ]
},
{
 "id": "tallgrass",
 "name": "The Voice in the Tall Grass",
 "he": "הקול בשדה הקנה (In the Tall Grass)",
 "region": "Cane fields north of Belville, Leonard County",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  466.1,
  390.0
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "אין פרס: בלי כסף, נשק או פריט, רק הסצנה עצמה",
  "הקלטת הדיאלוג נשמרת בתפריט Brief > Dialogue, אם מפספסים שורה"
 ],
 "steps": [
  "נוסעים לשדות הקנה ממש צפונית לבלוויל, מחוז לנארד. במפה זה בין אמברוזיה ל-Waning Sands, דרומית לאגם ליאונידה.",
  "מגיעים לבד (מתפצלים מבן או בת הזוג), ברגל, בין 2:30 ל-4:30 לפנות בוקר במשחק. אם עדיין יום, ישנים עד הלילה בספה קרובה.",
  "חונים על שביל העפר שבצד הצפוני של השדה ויורדים מהרכב. מפעילים פנס.",
  "נכנסים לשדה וצועדים לאורך השביל. כשערפל סמיך מתגלגל על הקנה, זה עובד.",
  "שומעים קול של ילדה שקוראת לעזרה. בג'ייסון היא קוראת mister, ובלוצ'יה lady או miss.",
  "לוחצים L3+R3 (Focus). מופיעות טבעות לבנות במקום שממנו הקול מגיע. הולכים לשם ומפעילים Focus שוב בכל פעם שהיא עוברת מקום.",
  "אם הולכים לכיוון הלא נכון הקול מתעצבן, ובסוף יש צרחה ו-It's too late. אין פרס בסוף, וזה כל האירוע."
 ],
 "needs": "ברגל, לבד, עם פנס, בין 2:30 ל-4:30 לפנות בוקר במשחק (יש מדריך שכותב שהחל מ-23:00 השדה שקט).",
 "notes": "ארבעה מדריכים כתובים מתארים את אותו אירוע: Dexerto, NoobFeed, KeenGamer ו-GTA Scoop. GTA Scoop עדיין מסמן את זה כשמועה כי רק מדריך אחד תיעד ריצה מלאה, והאחרים מתארים את זה כעובד. זה לא האירוע של Ghost Lady בלומקס קאונטי, שמפחידה אתכם בתוך האוטו.",
 "src": [
  "dexgrass",
  "noobgrass",
  "keengrass",
  "scopegrass"
 ]
},
{
 "id": "pennywise",
 "name": "Pennywise in the Haymarket lift",
 "he": "פניווייז במעלית של Haymarket",
 "region": "Haymarket Building, West Ocean Beach, Vice Beach",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  551.0,
  494.2
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "כרטיס הופעה ScaredShit! שנשאר על הרצפה ליד המעלית, שאפשר להמיר לזוג תחתונים בחינם",
  "אין נשק ואין כסף: הפרס הוא הבדיחה עצמה"
 ],
 "steps": [
  "נוסעים ל-West Ocean Beach בוייס ביץ', לבניין Haymarket. זה בניין משרדים גדול, ובשעות האלה הוא פתוח, אז לא צריך לפרוץ.",
  "מגיעים בין 22:00 ל-2:00 בלילה (מדריכים חלוקים אם זה נמשך עד 3:00). מחוץ לחלון הזה האירוע לא קורה.",
  "נכנסים בכניסה הראשית ללובי ופונים למעליות. הסימן שהאירוע פעיל: מעלית אחת מושבתת עם שלט Out of Order ובלון אדום לידה.",
  "לוחצים על הכפתור של המעלית שלידה. היא נפתחת מלאה בלונים צבעוניים, עם מוזיקת קרנבל.",
  "נכנסים ולוחצים על הכפתור של הגג או של כל קומה. הדלתות נסגרות, האורות כבים, ובין ההבהובים עומד מולך ליצן עם פנים לבנות, שיער אדום ודם על הפנים, עם מצ'טה.",
  "האורות כבים שוב, הליצן נעלם וכל הבלונים מתפוצצים. המעלית ממשיכה לקומה שבחרתם.",
  "על הרצפה מחוץ למעלית נשאר כרטיס ההופעה ScaredShit!. מרימים אותו, ואפשר להמיר אותו לזוג תחתונים בחינם."
 ],
 "needs": "בין 22:00 ל-2:00 בלילה. אין דרישת פרק, והבניין פתוח אז לא צריך לפרוץ.",
 "notes": "שלושה מדריכים כתובים מתארים את אותו אירוע: Vice, ComicBook ו-Leonida Daily. הם חלוקים על סוף חלון הזמן (2:00 או 3:00, ויש דיווחים בודדים על 4:00). הפרס הוא בדיחה, לא נשק ולא כסף. זה לא האירוע של המלון הרדוף Marbelle, שגם הוא נמצא בקרוסטאון הסמוכה.",
 "src": [
  "viceit",
  "comicbook",
  "leondaily"
 ]
},
{
 "id": "rita",
 "name": "Rita the Psychic (3rd Eye Psychic)",
 "he": "ריטה המדיומת (3rd Eye Psychic)",
 "region": "Grayson, Lummox County (ליד ה-Pay 'n' Spray)",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "area",
 "pos": [
  338.6,
  298.7
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "קריאה על הרכב הרדוף: היא קולטת שמשהו נכנס לאוטו ואומרת להביא כומר או שמאן",
  "כל קריאה עולה $50 במזומן. הקריאה החמישית חינם, ואז האורות הופכים לאדומים והיא נשרפת בכיסא שלה והקריאות נגמרות"
 ],
 "steps": [
  "נוסעים לגרייסון, מחוז לומקס. ליד ה-Pay 'n' Spray ותחנת הדלק ממשיכים ימינה ועולים בכביש המשופע עד לבית חד-קומתי עם אורות סגולים, יד ניאון אדומה ושלט PSYCHIC. על דלת העץ כתוב Leave Your Old Self At the Door.",
  "לא מסמנים ניווט ישירות לדלת, היא עלולה להישאר נעולה. מגיעים ל-Pay 'n' Spray והולכים את הקטע האחרון ברגל.",
  "מגיעים אחרי 21:00, עדיף קרוב לחצות, לבד בלי בן או בת הזוג. אם היא ישנה או שיכורה, מעירים אותה ומתיישבים.",
  "היא קוראת את כף היד ואז מבקשת $50 במזומן. משלמים ומקבלים את הקריאה.",
  "אם יש לכם רכב רדוף, היא קולטת את זה מיד ואומרת להביא כומר או שמאן, שהיא בפנים. זו הקריאה שמקדמת את השרשרת לשלב הבא.",
  "אפשר לחזור לקריאות נוספות, אבל שווה לשמור אותן: הקריאה החמישית חינם, האורות הופכים לאדומים והיא נשרפת בכיסא. אחרי זה אין יותר קריאות, אז שומעים קודם את מה שיש לה להגיד על הרכב."
 ],
 "needs": "אחרי 21:00, לבד, ו-$50 במזומן לכל קריאה.",
 "notes": "שלושה מדריכים כתובים מתארים אותה: GTA Culture, GTA Playbook ו-Dexerto. בגרייסון יש מדיומת אחרת, Scarlet Sun, שקוראת אאורה בדוכן עם מטרייה צבעונית, וזו לא ריטה. הסימון כאן הוא הוואן שלה במאגר (Third Eye Youga), בקצה הרחוב שלה, ולכן הוא ברמת אזור.",
 "src": [
  "gtacultll",
  "playbookll",
  "dexcar"
 ]
},
{
 "id": "llorona",
 "name": "La Llorona (the ghost lady's road)",
 "he": "לה יורונה (הכביש של האשה הבוכה)",
 "region": "Sassafrass Rd north of Bret's cabin, Lummox County",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "area",
 "pos": [
  389.5,
  279.0
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "אם משחררים אותה מהרכב הבוער, יורים בחלון לפני הפיצוץ: Focus מוגבר (+1%), ולפי שחקנים גם נקודות Criminal Profile",
  "אם לא משחררים, הרכב נשרף והיא נעלמת איתו. השרשרת נגמרת בכל מקרה"
 ],
 "steps": [
  "נוסעים לאחד משישה כבישים בצפון ליאונידה. לפי GTA Playbook (עודכן 1.1.2027): 1. הכביש הישר שמצפון ל-Lakeside Resort במזרח לומקס; 2. Sassafrass Rd, ממש לפני מעבר מתחת לגשר הרכבת שמעל בקתת Bret; 3. מורו, דרומית לגשר הנהר ומתחת למכרה MacAlister; 4. הכביש הראשי בין מורו לגרייסון, דרומית-מערבית למזלג שממנו יורד כביש לחוף; 5. הכביש המהיר מגרייסון לפורט גלהורן; 6. אמירלד ספרינגס במחוז קלי, הכביש שלאורך הצד המערבי של המעיינות.",
  "מגיעים בלילה, לבד, ברכב משלכם עם ארבעה מקומות, כי בהמשך היא מופיעה גם מאחור ובבגאז'. שולחים את בן או בת הזוג לדרכם עם Split Up.",
  "נוהגים בכביש עד שערפל ירוק מתגלגל, המנוע כבה והיא זוחלת על המכסה. יוצאים, עונים ל-Call Out, וחוזרים לרכב. עכשיו הרכב רדוף.",
  "בשלושת הלילות הבאים היא מופיעה ברדיו, במושב שלידכם, במושב האחורי ובבגאז'. זו השרשרת, לא תקלה.",
  "אפשר לקחת את הרכב לריטה המדיומת בגרייסון, שיש לה כרטיס נפרד במפה, והיא תגיד לכם מה יש בו.",
  "בסוף הרכב עומד דולק עם האורות דולקים, עולה באש והיא כלואה בפנים וצורחת. שולפים אקדח ויורים בחלון לפני שהרכב מתפוצץ: היא יוצאת ואתם מקבלים Focus מוגבר.",
  "הרכב נהרס בכל מקרה. אם הוא רכב שרשום עליכם, מזמינים אותו שוב דרך Scooter Bros והוא חוזר מתוקן ובלי רוח."
 ],
 "needs": "בלילה (החלון האמין 1:00-4:00, ויש דיווחים מ-21:00 עד 5:00), לבד, ברכב שלכם עם ארבעה מקומות ובלי כוכבי מבוקש.",
 "notes": "שלושה מדריכים כתובים מתארים את השרשרת: GTA Culture, GTA Playbook ו-Dexerto. הסימון כאן הוא נקודת Haunted Bridge במאגר, על הכביש שמצפון לבקתת Bret (כביש 2 ברשימה), ולכן הוא ברמת אזור ולא מדויק. GTA Playbook (עודכן 1.1.2027) מפרט את ששת הכבישים לפי ציון דרך, וזה מה שכתוב בצעד הראשון; במאגר המפה יש ארבע נקודות קהילתיות נוספות של רוח על כבישים בצפון, אבל הן לא ממופות בוודאות לאחד מששת הכבישים, ולכן לא הוספתי להן סמנים נפרדים.",
 "src": [
  "gtacultll",
  "playbookll",
  "dexcar"
 ]
},
{
 "id": "pentagram",
 "name": "Capri pentagram ritual",
 "he": "הטקס בקאפרי (הפנטגרם במחסן)",
 "region": "Northern Capri, northwest bank of Tortoise Lake (ליד Top Fun Drones)",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  305.3,
  496.1
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "טרופי ברונזה מוסתר: The Truth Is Out There (אפשר לפתוח אותו גם דרך החייזרים וה-UFO)",
  "אין נשק ואין כסף. VGC לא מצא שום פרס, ו-Game8 מציין רק את הטרופי"
 ],
 "steps": [
  "נוסעים לקאפרי, לגדה הצפון-מערבית של אגם Tortoise, למחסן תעשייתי נטוש ליד Top Fun Drones.",
  "בפנים חדר חשוך: פנטגרם בצבע דם, קו גוף בגיר במרכז, נרות ושולחן מזבח קטן. קוראים את היומן על השולחן, שם ציור של דמות בוערת והמשפט The only escape is to burn.",
  "לבד הפנטגרם לא מפעיל כלום, צריך קורבן אנושי. יוצאים מהמחסן, פונים שמאלה, ושם אדם יושב ליד הקיר עם פטיש. מפילים אותו וסוחבים אותו פנימה.",
  "מניחים אותו על קו הגוף שבמרכז הפנטגרם. החדר מחשיך, הנרות נדלקים, והטקס מתחיל.",
  "שומעים את בן או בת הזוג קוראים לעזרה מלמעלה. עולים במדרגות המתכת לחדר המשרד עם האור הסגול, שעל חלונותיו כתוב FIRE CLEANSES.",
  "בפנים הוא מרחף באוויר וקופץ עליכם. לוחצים מיד על הכפתורים שמופיעים על המסך כדי להשתחרר. אם מפספסים, מופיע שד בדמות של הדמות האחרת וצריך לנסות שוב.",
  "יורדים חזרה לפנטגרם. השדים תוקפים, ואסור לבזבז עליהם כדורים: הם חסינים לירי. שורפים אותם עם בקבוק מולוטוב מהפינה האחורית-ימנית של חדר הטקס או מהמגירה בקומה העליונה, או עם מיכל הדלק שליד המזבח.",
  "כשהם עולים באש הם מתפוצצים, הדמות מקיאה, והאירוע נגמר. הטרופי The Truth Is Out There נפתח."
 ],
 "needs": "אפשר עם ג'ייסון או לוצ'יה. אין דרישת פרק במקורות, ואין צורך בנשק חם, רק במקור אש.",
 "notes": "שלושה מקורות כתובים מתארים את אותו מהלך: VGC, Game8 ו-GTA6 WikiDB. לפי Game8 הפלת האזרח לא פוגעת בפרופיל הפלילי. זה לא בית הגיהינום בפורט גלהורן (קרב נגד השטן) שכבר במפה, אלא מחסן אחר בקאפרי עם טקס אחר.",
 "src": [
  "vgcpenta",
  "game8penta",
  "wikidb"
 ]
},
{
 "id": "youga",
 "name": "Interdimensional Youga (floating van)",
 "he": "הוואן הצף (Interdimensional Youga)",
 "region": "Mount Kalaga National Park, southwest Lummox County (ליד Manifest Canyon)",
 "cats": [
  "vehicle",
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  364.7,
  327.0
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Bravado Interdimensional Youga, הוואן הכתום עם ציור הסוס הסגול, נכנס למוסך שלכם",
  "נפתחת לרכישה עטיפה חדשה ב-Vice Vinyl (Psychedelia לפי אחד התיעודים)",
  "הקלטה בטלפון ליד הדלתות האחוריות: איש בכובע גרב סגול, בקבוק שמתרומם מאחורי הכתף, והבזק אור"
 ],
 "steps": [
  "נוסעים לפארק הלאומי Mount Kalaga, בגבעות דרום-מערב מחוז לומקס ליד הגבול עם מחוז קלי: דרום-מזרחית לגרייסון, בעיקול של הכביש המהיר ליד Manifest Canyon ומתחת לכתובית Mount Kalaga National Park במפה.",
  "מחפשים שביל מסומן שמטפס בין פרחים צהובים לסלע בהיר, ובקצהו מחנה קטן עם סוכך אדום ומספרה צהובה-אדומה.",
  "מתקרבים ברגל, לא ברכב. כשמתקרבים מספיק יש הבזק על המסך, והרכב הכתום מפסיק לרחף ומתייצב על הגלגלים.",
  "מסתכלים על הקרקע ליד הדלתות האחוריות: שם מונח טלפון. מפעילים את הכפתור שלידו ומנגנים את ההקלטה.",
  "בהקלטה איש בכובע גרב סגול מצלם את עצמו, בקבוק מאחורי הכתף מתרומם באוויר, ואז יש הבזק אור. אם אין קול, ייתכן שמצב סטרימר השתיק את הקליפ.",
  "מקיפים את הוואן מהצד השמאלי ונכנסים מהדלת של הנהג. הרכב מזוהה כ-Bravado Interdimensional Youga ואפשר לנסוע איתו.",
  "בודקים את ההודעה על עטיפה חדשה ל-Vice Vinyl. לפני שמחליפים חלקים מקוריים כדאי להסתכל בתצוגה המקדימה, כי אפשר לאבד חלקים ייחודיים."
 ],
 "needs": "אין דרישת פרק או דמות לפי המקורות ואין שעה קבועה. מגיעים ברגל.",
 "notes": "שני מדריכים כתובים מתארים את האירוע: Vice Keys ו-TricknFix, שמצטט גם תיעוד מ-28.12. מה שמאומת: השם, ההבזק, הטלפון והעטיפה. מה שלא: שהחייזרים חטפו אותו, זו פרשנות של שחקנים ולא משהו שהמשחק מאשר. זה לא הוואן של המדיומת בגרייסון (Third Eye Youga) למרות השם הדומה.",
 "src": [
  "vicekeys",
  "tricknfix"
 ]
},
{
 "id": "mushroom",
  "done": true,
 "name": "Mushroom Trip (stamina course)",
 "he": "טריפ הפטריות (קורס מכשולים לסטמינה)",
 "region": "Camp on the south-east shore of Lake Tallaloko, north of Millport",
 "cats": [
  "secret"
 ],
 "ch": 1,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  468.4,
  291.5
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "העלאת סטמינה קבועה לדמות שאוכלת (Cardio)",
  "קעקוע Mind Maze Left Leg Award"
 ],
 "steps": [
  "נוסעים לגדה הדרום-מזרחית של אגם Tallaloko, צפונית למילפורט. במחנה מחפשים את המכולה הפתוחה היחידה: מדריכים מתארים אותה כתומה או צהובה, אז הולכים לפי זו שפתוחה.",
  "בפנים יש קרטון ביצים עם פטריות. אוכלים.",
  "מתחיל טריפ, העולם משתנה ואתם בקורס מכשולים הזייתי. רק לאכול לא מסיים את הפעילות.",
  "בקצה המבוי הסתום הראשון מושכים ידית, וממשיכים דרך חדר הבולים התלויים ומסדרונות המכולות.",
  "בוחרים במסדרון האדום, מטפסים על המכולות ועל החפצים הצפים, וקופצים לכיוון שלט היציאה.",
  "בסוף שוחים במנהרה מוצפת, שם יש חמצן בלי הגבלה, ויוצאים.",
  "בסיום הסטמינה עולה לצמיתות, ונוסף הקעקוע Mind Maze Left Leg Award."
 ],
 "needs": "פרק 1 בלי התקדמות בסיפור, לפי SixShore.",
 "notes": "שני מדריכים כתובים מתארים את אותו מקום ואותו מהלך: Atlas of Vice ו-SixShore (שמצטט את GTABase, PowerPyx ו-games.gg). במאגר המפה יש גם נקודת Mushroom Trip שנייה באזור גראסריברס, אבל שני המדריכים ממקמים את הקורס שעולה סטמינה דווקא באגם Tallaloko, ולכן הסימון כאן הוא זה.",
 "src": [
  "atlasstats",
  "sixshore"
 ]
},
{
 "id": "rodgers",
 "name": "Rodgers Ranch & Shooting Range (Focus)",
 "he": "מטווח Rodgers Ranch (פוקוס)",
 "region": "North-east Port Gellhorn, Kelly County",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  325.6,
  369.8
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "כל אתגר ירי שמריצים מעלה פוקוס, ולפי GTABase מדליית זהב בכל מטווח נותנת עלייה קבועה",
  "12 אתגרים בין שני המטווחים, Rodgers ו-Griffin"
 ],
 "steps": [
  "נוסעים למטווח Rodgers Ranch, בצד הצפון-מזרחי של פורט גלהורן.",
  "קונים מהפקיד ויתור (waiver pass) לפני שאפשר לירות.",
  "בוחרים אתגר. יש כמה מסלולים: Alien, Market, Cops and Robbers, Zombie, Hunting ו-Saloon.",
  "מריצים את המסלול עד הסוף. כל אתגר מעלה פוקוס, ולפי מקור אחד זה קורה גם אם יוצאים באמצע.",
  "לפי GTABase מדליית זהב בכל מטווח נותנת עלייה קבועה בפוקוס, פעם אחת לכל מטווח. המטווח השני הוא Griffin במרכז וייס סיטי."
 ],
 "needs": "ויתור מהפקיד. אין דרישת פרק במקורות.",
 "notes": "המדריכים חלוקים אם העלייה מהמטווחים קבועה או נחשבת אימון רגיל: Atlas of Vice כותב שחלק מהמקורות סופרים אותה כקבועה ואחרים לא, ו-SixShore מצטט את GTABase שמונה מדליית זהב בכל מטווח כעלייה קבועה. פוקוס בכל מקרה לא יורד, אז כל עלייה נשארת.",
 "src": [
  "atlasstats",
  "sixshore"
 ]
},
{
 "id": "griffinrange",
 "name": "Griffin Shooting Range (Focus)",
 "he": "מטווח Griffin (פוקוס)",
 "region": "Griffin, Vice City",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  439.6,
  473.0
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "אתגרי הירי כאן מעלים פוקוס, ומדליית זהב נותנת עלייה קבועה לפי GTABase",
  "זה המטווח השני מתוך השניים עם 12 האתגרים, יחד עם Rodgers Ranch"
 ],
 "steps": [
  "נוסעים למטווח Griffin במרכז וייס סיטי.",
  "בוחרים אתגר מהרשימה: Villa, Compound, Maze, Loop, Hook, 3-Point, Free Fire ועוד.",
  "מריצים את המסלול עד הסוף, ואוספים מדלייה.",
  "חוזרים על אתגרים קצרים בזה אחר זה, כי כל אחד מעלה פוקוס."
 ],
 "needs": "אין דרישת פרק במקורות.",
 "notes": "זה לא הכרטיס של בונקר ה-RV ליד Griffin, שיש לו כרטיס נפרד במפה. העלייה בפוקוס מהמטווחים שנויה במחלוקת בין המדריכים (קבועה או אימון), ופוקוס בכל מקרה לא יורד.",
 "src": [
  "atlasstats",
  "sixshore"
 ]
},
{
 "id": "bttf",
 "name": "Back to the Future Blista (FLX PWRD)",
 "he": "הבליסטה של \"בחזרה לעתיד\" (FLX PWRD)",
 "region": "North end of Waning Sands, Leonard County",
 "cats": [
  "vehicle"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "area",
 "pos": [
  526.0,
  374.5
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Dinka '85 Blista כסופה עם לוחית FLX PWRD, מחווה למקבל השטף מהסרט",
  "רישום ב-Pay 'n' Spray בוויינינג סנדס עולה $2,750, אבל הוא מחליף את הלוחית ואת FLX PWRD מאבדים"
 ],
 "steps": [
  "נוסעים לקצה הצפוני של וויינינג סנדס בחוף המזרחי, לשורת הבתים הצמודים לחוף. הבית המבוקש ממזרח לכביש החוף, ממש דרומית לשבילים המתעקלים שבקצה הרצועה.",
  "עוברים בשער הברזל וממשיכים למזרקה. הבליסטה חונה משמאל, ליד המוסכים שליד דלת הכניסה.",
  "אם היא לא שם, נוסעים משם וחוזרים: היא לא מופיעה בכל ביקור.",
  "פותחים עם Slim Jim בשקט ומניעים בקיצור חשמל. בלי Slim Jim נשבר חלון, ואפשר לתקן ב-Pay 'n' Spray, בתחנת דלק או דרך Scooter Bros.",
  "נוסעים ל-Pay 'n' Spray בוויינינג סנדס ורושמים את הרכב ב-$2,750. שווי המכירה שלו רק $825.",
  "אם רוצים לשמור על מראה הפלדה של הסרט, עוברים ב-Vice Auto Customs ומבצעים צביעה מחדש בגוון Frost – Satin Metallic."
 ],
 "needs": "free roam, בלי דרישת פרק. אין אזעקה ואין גשש.",
 "notes": "שני מדריכים כתובים מתארים את אותו מקום: GamingBible ו-GTA6Smash. הרישום מחליף את הלוחית, אז מי שרוצה לשמור את FLX PWRD משאיר את הרכב לא רשום או מצלם קודם. מדריך אחד ממקם את הרכב בבית בפלמינגו פארק, ו-GTA6Smash מאמת את וויינינג סנדס מול הקלטה, ולכן הסימון כאן ברמת אזור. הסרטון של הדלוריאן עם הקוד 1985 במכונה בפורט גלהורן הוא מזויף, ולא נוסף למפה.",
 "src": [
  "gamingbible",
  "gta6smashbttf"
 ]
},
{
 "id": "maxmanhours",
 "name": "Max Manhours Bro (lone survivor)",
 "he": "מקס מאנהאורס, הניצול האחרון בבלפוינט",
 "region": "North tip of Belpoint Island, Mariana County (מערבית לקאפרי)",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  237.6875,
  496.15625
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "אין פרס ידוע: לא כסף, לא פריט ולא משימה שמתחילה מהשיחה",
  "השיחה נותנת את גרסת הסיפור של מה שקרה במסיבת הנדל\"ן באי"
 ],
 "steps": [
  "מגיעים לבלפוינט (אין כביש ואין גשר: סירה, ג'ט סקי או מסוק מקאפרי) ופונים לקצה הצפוני של האי, שם עומד צריף בודד בין העצים. בלילה רואים שהוא מואר.",
  "הדלת נעולה ולא נפתחת. עומדים מולה ומסתכלים בחלון שמשמאל לדלת עד שרואים את הראש של האיש מבפנים.",
  "מחזיקים L2 (פלייסטיישן) או LT (אקסבוקס) בזמן שהמבט נעול עליו, והשיחה מתחילה. המשחק מציג אותו בשם Max Manhours Bro.",
  "בוחרים \"הכל בסדר?\" (You alright?) ומקבלים את כל הסיפור: מכולה עם קוקאין שנשטפה לחוף, יאכטה שהגיעה, והקבוצה שהתחילה להרוג אחד את השני.",
  "בסוף השיחה הוא מתרחק מהחלון ולא חוזר אליו. לא יורים במכל הגז שליד הצריף: הוא מתפוצץ, והאיש לא מדבר יותר."
 ],
 "needs": "אין דרישת פרק, שעה או דמות. ג'ייסון או לוסיה, ברגע שיש סירה או מסוק.",
 "notes": "ארבעה מדריכים כתובים מתארים אותו ואף אחד מהם לא מצא פרס: GTA 6 Player Tools, GTA Scoop, GTA Playbook ו-HeistAtlas. GTA Playbook מוסיף אזהרה: ירי במכל הגז שליד הצריף מפוצץ אותו ומונע את השיחה לתמיד. במאגר המפה הדמות מופיעה כ-\"Peak Productivity Brother\", ומשם נלקחה הנקודה המדויקת של הצריף.",
 "src": [
  "ptoolsbelp",
  "gtascoopbelp",
  "gtapb",
  "heistatlas"
 ]
},
{
 "id": "belphone",
 "name": "Yacht owner's phone (by the kayak)",
 "he": "הטלפון של בעל היאכטה, על החוף ליד הקיאק",
 "region": "Beach by the wrecked yacht, south end of Belpoint Island",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "area",
 "pos": [
  259.90625,
  525.59375
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "ההקלטה האחרונה של בעל היאכטה, אחרי שהיאכטה נהרסה",
  "ההקלטה מסבירה מי היה האיש שהיאכטה היתה שלו, ולמה הוא בכלל הגיע לאי"
 ],
 "steps": [
  "מגיעים לקצה הדרומי של בלפוינט, לחוף שליד היאכטה ההפוכה.",
  "מחפשים על החול קיאק ומגבת מונחת לידו, רחוק מהבתים. הטלפון שוכב שם.",
  "מרימים את הטלפון ומפעילים את הסרטון. בעל היאכטה מקליט את עצמו: \"Not exactly how I pictured my weekend. Yacht's kind of totaled\".",
  "מדריך אחד ממקם את אותו טלפון דווקא במחנה קטן על האי, וזה המקום שהסמן כאן יושב עליו. אם הוא לא על החוף ליד הקיאק, מחפשים במחנה ובחול סביב היאכטה."
 ],
 "needs": "אין דרישת פרק. אפשר לאסוף אותו בדרך ליאכטה ולכספת.",
 "notes": "הטלפון מאומת בארבעה מקורות כתובים (GTA 6 Player Tools, GTA Playbook, HeistAtlas, Leonida Map Wiki), אבל הם חלוקים לגבי הנקודה: שלושה ממקמים אותו על החוף ליד הקיאק והמגבת ליד היאכטה, ואחד ממקם אותו במחנה קטן. במאגר המפה הטלפון נמצא במחנה, ולכן הסימון כאן ברמת אזור ולא מדויק. HeistAtlas מזהיר במפורש לא להתבלבל עם הטלפון שליד אותיות SOS, שנמצא על SOS Island, אי אחר.",
 "src": [
  "ptoolsbelp",
  "gtapb",
  "heistatlas"
 ]
},
{
 "id": "belmeteorite",
 "name": "Meteorite under the wharf",
 "he": "המטאוריט מתחת למזח שליד הצריף הצפוני",
 "region": "North tip of Belpoint Island, under the wooden wharf",
 "cats": [
  "money"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  238.1875,
  496.34375
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "שבר מטאוריט, עוד פריט לאוסף של קנטון",
  "קנטון שולח הודעה ברגע שאוספים אותו, ואפשר למכור לו או לחנות משכון"
 ],
 "steps": [
  "הולכים לקצה הצפוני של בלפוינט, למזח העץ היחיד שליד הצריף של מקס מאנהאורס.",
  "נכנסים למים מתחת למזח, ליד פסל גן קטן שעומד שם. המים רדודים, אין צורך בציוד צלילה.",
  "מחפשים זוהר סגול על הקרקע. בלילה קל מאוד לראות אותו.",
  "מרימים את השבר. קנטון שולח SMS על מכירת מטאוריטים."
 ],
 "needs": "אין דרישת פרק. לא נדרש ציוד.",
 "notes": "שלושה מדריכים ממקמים אותו מתחת למזח העץ בקצה הצפוני: GTA 6 Player Tools, GTA Scoop ו-GTA Playbook. GTA Scoop מכנה את הפסל שלידו \"פסל סנטה\" ו-GTA Playbook \"פסל גן קטן\", וזה אותו פסל. GTA Playbook מדגיש שהמטאוריט לא נספר ל-100%. במאגר המפה הוא רשום כ-\"Meteorite Fragment - under the dock\", ומשם הנקודה המדויקת.",
 "src": [
  "ptoolsbelp",
  "gtascoopbelp",
  "gtapb"
 ]
},
{
 "id": "belsmooth",
 "name": "Smooth Sand Meditation (north sandbar)",
 "he": "מדיטציית Smooth Sand על שרטון החול שמצפון לאי",
 "region": "Sandbar north of Belpoint Island, off the west coast of Capri",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  239.90625,
  478.03125
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "מדיטציה אחת לג'ייסון ואחת ללוסיה, כל אחד בנפרד",
  "נספר ברשימת נקודות המדיטציה של המשחק"
 ],
 "steps": [
  "השרטון הוא אי חולי קטן שמצפון לבלפוינט, מול החוף המערבי של קאפרי. מגיעים בשחייה או בסירה, לא בהליכה מהאי.",
  "על החול מסודרות אבנים במעגל. נכנסים למעגל.",
  "מחזיקים L2/LT כדי לשבת למדיטציה, ומחכים עד שהפעולה נגמרת.",
  "חוזרים עם הדמות השנייה ועושים את אותו דבר: כל דמות יכולה למדוט כאן פעם אחת בלבד."
 ],
 "needs": "אין דרישת פרק. שתי הדמויות בנפרד, ואפשר לעשות את שתיהן באותה נסיעה.",
 "notes": "GTA 6 Player Tools ו-GTA Playbook מתארים את אותו מעגל אבנים על השרטון שמצפון לאי, ושניהם מדגישים פעם לג'ייסון ופעם ללוסיה. HeistAtlas ממקם אותו \"שחייה קצרה צפונה, מול החוף המערבי של קאפרי\". הנקודה המדויקת במאגר יושבת על שרטון נפרד כעשרים יחידות צפונית לאי, ולכן הסימון על השרטון ולא על האי עצמו.",
 "src": [
  "ptoolsbelp",
  "gtapb",
  "heistatlas"
 ]
},
{
 "id": "belflamingo",
 "name": "Cocaine Flamingos (black-and-white beak)",
 "he": "פלמינגו הקוקאין של בלפוינט",
 "region": "Belpoint Island, Mariana County (מפוזרים בכל האי)",
 "cats": [
  "money"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "area",
 "pos": [
  252.0,
  525.0
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "כל פלמינגו שמפילים חבילת קוקאין, אפשר למכור לגדר (fence) במכה אחת",
  "נספרים ל-100%: 100 מתוך 125"
 ],
 "steps": [
  "מגיעים לבלפוינט ופורקים ברציפים שבצד הדרום-מזרחי, ליד הבתים הלבנים.",
  "מחפשים רק את הפסלים הוורודים עם מקור שחור-לבן. רק הם מפילים חבילה; שאר הפסלים באי הם קישוט.",
  "יורים בפסל עד שהוא נשבר ומרימים את החבילה שנשארת על החול.",
  "המקומות הידועים: על הרציפים בדרום-מזרח, אחד מול הבית הלבן הגדול ואחד בפינת הבית הקטן, אחד בתוך המכולה שעל החוף ואחד על החול ליד המדורה, אחד על המכולה הצהובה שבמים, אחד בראש המגדלור, אחד ליד היאכטה ההפוכה, ושניים ליד המזח הצפוני.",
  "אוספים את כל האי ומביאים לגדר בבת אחת."
 ],
 "needs": "אין דרישת פרק. נשק כלשהו כדי לשבור את הפסל.",
 "notes": "המקור שמבדיל אותם משאר הפסלים זהה בכל המדריכים: רק פלמינגו עם מקור שחור-לבן מפיל חבילה. GTA 6 Player Tools ממקם אותם סביב הבתים, המכולות והמגדלור ומוסיף שהם נספרים ל-100 מתוך 125; GTA Scoop מפרט שישה; HeistAtlas ו-GTA Playbook סופרים עשרה באי ומציינים שמדריכים חלוקים בין עשרה לשנים-עשר. הסימון כאן ברמת אזור, במרכז החלק הדרומי של האי, כי אין נקודה אחת שמכסה את כולם.",
 "src": [
  "ptoolsbelp",
  "gtascoopbelp",
  "gtapb",
  "heistatlas"
 ]
},
{
 "id": "sosisland",
 "name": "SOS / #SEND BEER islet (unsolved)",
 "he": "אי ה-SOS וה-#SEND BEER",
 "region": "Western Leonida Bay, west of Watson Bay, Mariana County (דרומית ל-Bobcat Key)",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  284.9375,
  634.75
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "טלפון על החוף ליד האותיות, עם סרטון של זוג שמדבר למצלמה והקליפ נקטע",
  "שני שברי מטאוריט על האי, בכרטיס נפרד במפה",
  "החידה לא פתורה: אין משימה ממשיכה ואין פרס ידוע"
 ],
 "steps": [
  "מגיעים בסירה מרציפי Watson Bay ופונים מערבה אל תוך מפרץ ליאונידה. האי הוא כתם היבשה היחיד שמצויר שם במפה הרשמית.",
  "מזהים אותו לפי חוף נמוך וכמה דקלי נוף, ונוחתים על החול.",
  "על החול כתוב SOS בעזרת אצות, ענפים, כוסות פלסטיק וקונוס תנועה, וסמוך לו #SEND BEER מאותיות של פחיות ובקבוקי בירה.",
  "ליד האות הראשונה שוכב טלפון. מרימים אותו ובוחרים View Media.",
  "בסרטון זוג מצלם עדכון לעוקבים על כך שהאי שלהם לבד, האישה מסתכלת מעבר למצלמה, והקליפ נקטע. הסרטון לא מראה מה קרה להם.",
  "נכון ל-22.12.2026 אין משימה ממשיכה, אין הסבר ואין פרס, וגם רוקסטאר לא הגיבה. משאירים את זה פתוח."
 ],
 "needs": "free roam, בלי דרישת פרק או שעה. סירה מ-Watson Bay; לא צריך ציוד צלילה.",
 "notes": "שני מקורות כתובים מתארים את האי ומסכימים על מה שיש בו: SOS ו-#SEND BEER על החוף וטלפון עם סרטון שנקטע (GTA Culture ו-ViceCityDB). GTA Culture מוסיף שהחידה לא פתורה נכון ל-22.12.2026, ששום עדכון עד 8.12 לא הזכיר אותה, ושהקשר לסיפור כלב הג'ט סקי הוא ניחוש של שחקנים ולא משהו שאומת. ViceCityDB ממקם אותה בערך 'מערבית לגראסריברס'; הנקודה במאגר (דרומית ל-Bobcat Key, צפונית ל-Mile Zero, מערבית ל-Watson Bay) מתאימה לתיאור המפורט יותר. יש דיווח על כמה מזומנים על האי, ולא הצלחתי לאמת אותו.",
 "src": [
  "gtaculturesos",
  "vcdbsos",
  "ldsos"
 ]
},
{
 "id": "sosmeteorites",
 "name": "Two meteorite fragments (SOS islet)",
 "he": "שני שברי מטאוריט על אי ה-SOS",
 "region": "SOS islet, western Leonida Bay (מערבית ל-Watson Bay)",
 "cats": [
  "money"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  285.0,
  634.25
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "שני שברי מטאוריט לאוסף של קנטון, אפשר למכור לו או לחנות משכון",
  "האחד בתוך ה-O של אותיות ה-SOS, והשני מאחורי שלט ה-#SEND BEER"
 ],
 "steps": [
  "נוחתים על אי ה-SOS במפרץ ליאונידה, בסירה מ-Watson Bay.",
  "הולכים לאותיות ה-SOS שעל החול. השבר הראשון יושב בתוך ה-O.",
  "השבר השני מדווח מאחורי שלט ה-#SEND BEER, ומדריך אחד ממקם אותו בגדה המערבית של האי. שניהם זוהרים ורוד-סגול, וקל לראות אותם בלילה.",
  "מרימים את שניהם. כמו כל מטאוריט, קנטון שולח הודעה אחרי האיסוף."
 ],
 "needs": "free roam, בלי דרישת פרק או שעה.",
 "notes": "שני מקורות מזכירים שני שברים על האי (GTA Culture ו-ViceCityDB), ובמאגר המפה יש שתי נקודות נפרדות שמתארות בדיוק את אותם שני מקומות: 'בתוך ה-O של שלט ה-SOS' ו'מאחורי שלט ה-#SEND BEER'. GTA Culture לעומת זאת מסמן את זה כלא מאומת: הדיווח הגיע ממקור אחד והם לא ראו את השברים בצילומים שלהם. לכן הכרטיס מסומן 'כמה מקורות מסכימים', אבל האימות כאן חלש יותר משאר הכרטיסים במפה. Leonida Decoded מוסיף שהשבר השני מדווח דווקא בגדה המערבית של האי, וששניהם זוהרים ורוד-סגול בלילה, ושהוא וזה שבאות O נמכרים למי שקונה מטאוריטים. שני המדריכים מזכירים גם כתם שרוף ליד החוף המערבי שאיש לא הסביר.",
 "src": [
  "gtaculturesos",
  "vcdbsos",
  "ldsos"
 ]
},
{
 "id": "evergreen",
 "name": "Evergreen Cabin / Four Horsemen ritual room",
 "he": "צריף Evergreen וחדר ארבעת הפרשים",
 "region": "West shore of Lake Tallaloko, Tallaloko Lakeside Resort, Lummox County",
 "cats": [
  "weapon",
  "money",
  "vehicle",
  "secret"
 ],
 "ch": 2,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  452.875,
  292.3125
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Tallaloko Knife, נשק קפא\"ם ייחודי שנשאר אצלכם",
  "קופסת תכשיטים בשווי $67,200 (מדריך אחד כותב 'קצת יותר מ-$62,000')",
  "קלף אספנות Vice City Club de Fútbol, בארון שליד הטלוויזיה בקומה למטה",
  "Beast Chino, רכב Retro נדיר שחונה בחניה של הצריף"
 ],
 "steps": [
  "קודם משיגים את שני המיילים ומצלמים אותם עם הטלפון במשחק. המייל של זנדה בורג יושב על לפטופ במתקן BURG שקוע ממערב ל-Mile Zero Air Station, מתחת למצוף צהוב. נכנסים מלמטה, וצריך ציוד צלילה — קנטון בקיי לנטו נותן אחד.",
  "המייל של מרקוס פילדינג יושב במחשב במשרד האחורי של Poppers Convenience בווטסון ביי, מאחורי דלת Employees Only. פותחים בפריצה, מכבים את האזעקה מיד בכניסה, ומצלמים את המייל עם טבלת הסמלים.",
  "חשוב לצלם, לא רק לקרוא: מי שקורא וממשיך הלאה עלול לגלות שהקודן לא מקבל את הקוד ולחזור להתחלה.",
  "נוסעים לגדה המערבית של אגם Tallaloko, לריזורט Tallaloko Lakeside Resort, לצריף העץ עם השלט Evergreen ליד האמפיתיאטרון. בשער המתחם יש שומרים שמזעיקים משטרה, אז מגיעים בלילה או נכנסים מהצד של האגם.",
  "עולים במדרגות העץ לקומה השנייה, לדלת עם קודן, ומקישים 7304.",
  "בפנים: מעגל זימון עם נרות, הסכין Tallaloko באמצע המעגל, וקופסת התכשיטים בצד ימין של החדר.",
  "בדרך למטה לוקחים את הקלף בארון שליד הטלוויזיה, ואת ה-Zombix והאדרנלין בחדר הרחצה.",
  "לפני שיוצאים: Beast Chino חונה בחניה. אם לא לוקחים אותו באותו ביקור הוא לא חוזר."
 ],
 "needs": "פרק 2 ומעלה, ושני המיילים מצולמים. אין דרישת שעה. יש מדריכים שחולקים על שתי הדרישות — ראו את ההערה.",
 "notes": "חמישה מדריכים כתובים מתארים את אותו צריף ואותו קוד: VGC, games.gg, gta6.house, GTA6 Life ו-GTA Culture. ארבע מחלוקות: (1) פתיחת הקודן — VGC ו-Screen Rant דורשים סוף פרק 2 ושני מיילים, PowerPyx פותח אותו כבר בפרק 2, Game Rant מזכיר רק את שני המיילים, ו-Insider Gaming ו-Polygon רק את המייל של פילדינג. (2) שווי התכשיטים — $67,200 ברוב המדריכים, 'קצת יותר מ-$62,000' ב-GTA Culture; דאנק משלם $19,200 ויאסמני עד $76,800. (3) שומרים — gta6.house כותב שאין שומרים ואין אזעקות בבית עצמו, בעוד VGC ו-GTA Culture מדברים על שומרים בשער המתחם. (4) הכניסה — VGC: הדלת פשוט נפתחת אחרי הדרישות; GTA6 Life: פורצים או שוחים למרפסת האחורית; gta6.house: מסוק על המטווח או כניסה דרך מפל בגדה המערבית. משמעות הסמלים בחדר ושל לוחית 1982 ליד פסל הסוסים עוד לא הוסברה (GTA Culture, 22.12.2026).",
 "src": [
  "vgceg",
  "ggseg",
  "houseeg",
  "lifeeg",
  "gceg"
 ]
},
{
 "id": "nancy",
 "name": "Nancy's Crawler (garage code 6156)",
 "he": "הקרולר של ננסי (קוד מוסך 6156)",
 "region": "Nancy's house in Moreau, Lummox County (ממערב למכרה MacAlister)",
 "cats": [
  "vehicle",
  "money"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  370.0,
  276.7
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Canis Crawler '82 ייחודי, הרכב של ננסי ביוקנן, במוסך של הבית",
  "שקית עם $10,000 בתא המטען (לפי GameSpot, דרך GTA 6 Bunker)",
  "קלף אספנות על ראש מגדל התא, בדרך"
 ],
 "steps": [
  "מתחילים במגדל התא שעל ראש מניפסט קניון, צפונית לפורט גלהורן בקלי קאונטי. הדלת של הצריף נעולה.",
  "דוחפים את הדלת ולא הולכים משם כשהרמקול מורה לכם לעזוב. הטלפון מצלצל ממספר לא ידוע, והמתקשר יודע מי אתם.",
  "חוזרים כעבור ארבעה עד חמישה ימים במשחק — ישנים או עושים משימות — והצריף פתוח.",
  "במחשב בפנים קוראים את הקבצים של ננסי: היא ריגלה אחרי ג'ייסון ולוסיה ומכרה את הנתונים. שם גם הקוד למוסך, 6156. בדרך למעלה שווה לקחת את קלף האספנות מראש המגדל.",
  "נוסעים לבית הירוק על הצוק בלומקס קאונטי, ממערב למכרה MacAlister, למוסך שלידו.",
  "מקישים 6156 ומוציאים את הקרולר. ננסי שוכבת מתה בפנים ליד הטלפון שלה, ובארון לידה הקוד 7522, שאף אחד לא מצא לו מנעול עד 22.12.2026."
 ],
 "needs": "free roam, ג'ייסון או לוסיה. אין דרישת פרק ידועה. צריך להמתין ארבעה עד חמישה ימים במשחק בין הביקורים.",
 "notes": "שלושה מדריכים כתובים מתארים את אותו מהלך (GTA Culture, GTA 6 Bunker ו-GTA6Smash, ובנוסף EZG). המחלוקות: GTA Culture כותב ארבעה ימי משחק ו-GTA 6 Bunker עם GameSpot ארבעה עד חמישה; GTA Culture ממקם את הבית ממערב למכרה MacAlister, EZG צפון-מזרחית לגרייסון בכיוון מוראו, ובמאגר המפה הבית רשום במוראו — שלושתם אותו אזור. ה-$10,000 מופיע במקור אחד בלבד. הקוד 7522 שעל הארון ליד הגופה לא נפתח לשום דבר נכון ל-22.12.2026.",
 "src": [
  "gcnancy",
  "bunkernancy",
  "smashnancy"
 ]
},
{
 "id": "immortal",
 "name": "The Immortal Man (Terminator NPC)",
 "he": "האיש האלמותי במגדל של Key Lento",
 "region": "Badger R&D Tower, Key Lento (ליד Key Lento Candy)",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  429.153125,
  700.721875
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "מפגש אופציונלי ולא משימה: הוא הולך אחריכם ולא נפגע מכלום עד שהזמן שלו נגמר",
  "$2,000 על הגופה אחרי שהוא נהיה בן תמותה (לפי GTA Playbook)",
  "בדרך: רובה צלפים Shrewsbury SM-69 ו-Zombix על המדף, מצנח בראש המגדל, וקלף Thelma בחדר הבקרה"
 ],
 "steps": [
  "נוסעים למגדל Badger R&D באמצע Key Lento, ממערב לכביש המהיר וליד Key Lento Candy. מטפסים על שער הרשת, נכנסים בדלת האפורה עם שלטי האזהרה ועולים בסולם לחדר הבקרה.",
  "על המדף שבחוץ מחכים רובה צלפים Shrewsbury SM-69 ו-Zombix, ובראש המגדל מצנח. לוקחים את שניהם.",
  "מסתכלים דרך הכוונת על אדם בודד למטה ומחזיקים אותו במרכז. לא צריך לירות: הוא עוצר, מסתכל למעלה ומעביר אצבע על הגרון.",
  "מאותו רגע שום דבר לא פוגע בו והוא עולה למגדל. לא נשארים על הרצפה העליונה, הוא מפיל אתכם בבת אחת.",
  "הדרך הבטוחה: יורדים לחצי הסולם ונתלים שם כתשעים שניות, עד שהפרומפטים משתנים מ-Defuse ו-Provoke ל-Greet ו-Taunt.",
  "ואז מטפסים לרצפה, נלחמים בו וזורקים אותו מעל המעקה. או קופצים עם המצנח ובורחים."
 ],
 "needs": "free roam, בלי דרישת פרק. ג'ייסון או לוסיה, ולפי Game8 רק כשהדמות לבד.",
 "notes": "שני מדריכים כתובים מתארים את המפגש (GTA BOOM ו-GTA Playbook), ועוד שניים מאמתים אותו (Game8 ו-GFinity). GTA BOOM מתאר אותו כבלתי ניתן להריגה ובורחים במצנח; GTA Playbook מוסיף את השיטה — תשעים שניות ואז הוא אדם רגיל — ואת ה-$2,000, וזה מופיע רק אצלו. GTA Playbook גם מדווח שהמפגש עובד ממקומות גבוהים אחרים (שלט פרסום בפורט גלהורן, גשר הרכבת), כך שהמגדל הוא נקודת ההתחלה המקובלת ולא היחידה. שווה שמירה ידנית לפני: שחקן אחד דיווח שהוא לא פגש אותו שוב באותה שמירה אחרי שהרג אותו.",
 "src": [
  "boomimmortal",
  "pbimmortal"
 ]
},
{
 "id": "mermaid",
 "name": "Mermaid Display (Oceanarium curiosity)",
 "he": "תצוגת ה-Mermaid וה-Humanatee מאחורי האוקיאנריום",
 "region": "Vice City Oceanarium, Catalan Key (דרומית-מזרחית לוייס סיטי)",
 "cats": [
  "secret"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  518.0,
  563.3
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "סריקת WAiNK של Mermaid Display, אחת מ-35 הקוריוזיטיז שדרושים ל-100% ולטרופי You WAiNKer!",
  "מגזין Mermaid Tattoo Book באותו בניין פותח שני קעקועים סודיים לרגליים"
 ],
 "steps": [
  "מגיעים לאוקיאנריום של וייס סיטי בקטלן קי. נכנסים בשער הרגיל אבל לא נכנסים לבניין עם האקווריומים.",
  "ממשיכים לאחור לאזור הטעינה והמחסנים שליד המים, בפינה הצפון-מזרחית. סל הבאסקט ליד מבני התחזוקה הוא נקודת הציון.",
  "חומקים ליד השומרים ונכנסים בדלת הכחולה שהחזיק פתוחה דלי. בפנים מכולות ומיכלים.",
  "מחפשים דלת עם שלט של בת ים. על הרצפה לידה מונח המגזין — מרימים אותו, והוא פותח שני קעקועים.",
  "עוברים בדלת וממשיכים באזור עם תאורה שחורה עד למיכל הזכוכית עם התאורה הירוקה. השלט עליו: The Mermaid and the Humanatee.",
  "נעמדים קרוב לזכוכית וסורקים עם WAiNK. הסריקה נרשמת כ-Mermaid Display. את הזכוכית אי אפשר לשבור, גם לא עם רקטה."
 ],
 "needs": "free roam, ג'ייסון או לוסיה. אין דרישת פרק. יש שומרים בסביבה — מתגנבים או מנטרלים בלי להרוג.",
 "notes": "שני מדריכים כתובים מתארים את אותו מקום ואותם שני פרסים (Game Rant ו-games.gg). במאגר המפה התצוגה רשומה כ'garage with the reptile terrariums, behind dirty plastic curtains, past the Style magazine' — אותו מבנה מאחורי האוקיאנריום — והמגזין שם נקרא Mermaid Tattoo Book. Game Rant מדגיש שהסריקה נספרת לאחת מ-35 קוריוזיטיז ולטרופי You WAiNKer!, ו-games.gg מפרט שהמגזין פותח שני קעקועים סודיים.",
 "src": [
  "grmermaid",
  "ggsmermaid"
 ]
},
{
 "id": "scarface",
 "name": "Scarface motel room (Little Friend W-10)",
 "he": "החדר של סקרפייס במוטל Sunlite",
 "region": "Sunlite Motel, Shore Dr, Ocean Beach, Vice Beach",
 "cats": [
  "weapon",
  "money"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  572.34375,
  499.5625
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "Little Friend W-10, גרסה ייחודית של Wortham W-10 מיקרו-SMG עם משתיק",
  "כמה גלילי מזומן וקוקאין ליד הגופה",
  "בהמשך: Albany Cereza Manana אדומה וחולצת Hawaii של טוני מונטנה, ברציפים בווקסמן איילנד"
 ],
 "steps": [
  "מגיעים למוטל Sunlite בשדרת Shore בדרום Ocean Beach, ליד מלון Atlantis ובניין הבר-דיינר Bobby Hurricane's, מול מכון Muscle Sands.",
  "עולים במדרגות החיצוניות לקומה השנייה ופונים לדלת הראשונה מימין — דירה 3C — ודוחפים אותה. היא עוד לא נפתחת.",
  "ממשיכים לאורך השביל סביב כל הבניין עד לחזית. שם נשמעות יריות ורואים את סצנת הבריחה במכונית האדומה. אין צורך לרדוף אחריה.",
  "חוזרים ל-3C. הדלת פתוחה: אמבטיה מלאה דם, מסור שרשרת באמבטיה וגופה על הרצפה.",
  "מרימים את ה-Little Friend W-10 שליד הגופה, ואת המזומן והקוקאין. יוצאים מהר: המשטרה מגיעה תוך רגעים.",
  "בהמשך הדרך: המכונית האדומה, Albany Cereza Manana, חונה ברציפים בווקסמן איילנד, דרומית למסעדת The Savannah. בתא המטען חולצת Hawaii אדומה. רישום ב-Pay 'n' Spray עולה $4,900 ומכירה מחזירה כ-$1,550."
 ],
 "needs": "free roam, בלי דרישת פרק. לפי מדריך אחד הסצנה מתנגנת בין 12:00 ל-13:00 בשעון המשחק. לבוא לבד ועם מדרכה פנויה מול הדיינר, אחרת הרכב הבורח לא ייכנס.",
 "notes": "שני מדריכים כתובים מתארים את אותו חדר (GTA Scoop ו-KeenGamer), ו-Dexerto ממקם אותו באותו מוטל. המחלוקות: GTA Scoop כותב שאין דרישת פרק או שעה ומזכיר את חלון 12:00–13:00 כדיווח של מדריך אחד, בעוד KeenGamer ממליץ להגיע בשעה הזאת, לבד, ועם מקום פנוי לרכב הבורח. KeenGamer הוא גם היחיד שמפרט את המכונית והחולצה בווקסמן איילנד ואת מחירי הרישום והמכירה. המזומן והקוקאין מופיעים בשניהם, וכך גם שהמסור עצמו הוא תפאורה ואי אפשר לקחת אותו.",
 "src": [
  "gtscarface",
  "kgscarface"
 ]
},
{
 "id": "eggtower",
 "name": "Easter egg tower (Bluegrass Antenna Mast)",
 "he": "מגדל ביצי הפסחא בבלאגראס",
 "region": "Bluegrass Antenna Mast, north of Hamlet, South Vice-Dale County",
 "cats": [
  "secret",
  "vehicle"
 ],
 "ch": null,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  432.3125,
  585.0
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "קטע סינמטי: הביצה נופלת על השמשה של סוכן נדל\"ן בקומט צהובה פתוחה, שצועק \"I don't have to disclose a history of flooding! It's Leonida, a history of flooding is assumed!\"",
  "הביצה היא חצי מהדרך ל-Pfister Gentrifier Comet, הרכב של אותו סוכן, שמחכה מחוץ למוטל בסלטון"
 ],
 "steps": [
  "מטפסים על תורן Bluegrass, התורן האדום-לבן שמצפון לחמלט, ליד בית הקברות. הדרך למעלה היא סולם ארוך בתוך התורן, ארבע עד שבע דקות טיפוס, עם פלטפורמות בדרך.",
  "לפני העלייה מצטיידים במצנח, כי הדרך למטה היא קפיצה.",
  "מטפסים עד הפלטפורמה שמתחת לרמפה של קפיצת ה-BASE. שם תלוי קן גדול עם ביצים צבעוניות.",
  "עומדים צמוד לקן ולוחצים משולש (Y באקסבוקס) על Easter Egg. בלילה אין פרומפט, אז עולים בשעות היום.",
  "זורקים את הביצה החוצה מעל המעקה ולא על הפלטפורמה: מכוונים עם L2, טוענים כוח עם R2 ומשחררים.",
  "המצלמה יורדת עם הביצה אל הכביש. סוכן נדל\"ן בקומט צהובה פתוחה מדבר בטלפון, הביצה מתנפצת לו על השמשה, והוא צועק.",
  "בהמשך: כדי לקחת את הרכב עצמו מנקים את מעבדת Kitty Litter במוטל בסלטון (נפתחת בפרק 3), ישנים לילה וחוזרים בבוקר. הסוכן מסתובב בחניון ליד Slator Towing, והרכב פתוח בלי אזעקה ובלי גשש. רישום ב-Pay 'n' Spray עולה $9,350."
 ],
 "needs": "free roam, בלי דרישת פרק לזריקת הביצה. מצנח לירידה, ועולים בשעות היום. הרכב עצמו דורש את מעבדת Kitty Litter, שנפתחת בפרק 3.",
 "notes": "ארבעה מקורות כתובים מתארים את אותו תורן ואת אותה ביצה (GTA Playbook, GTA Culture, The Games Wiki ו-Polygon), ובנוסף Leonidapedia מתעד את הציטוט של הסוכן. המחלוקות: זמן הטיפוס — GTA Playbook כותב כארבע דקות ו-GTA Culture חמש עד שבע; GTA Playbook מוסיף שבלילה אין פרומפט לביצה; GTA Culture ממליצה להצטייד במצנח מראש. את שרשרת הרכב המלאה (מעבדת Kitty Litter, הלינה, המחירים) מפרט רק GTA Playbook, בעוד The Games Wiki רק מפנה למוטל בסלטון — ובמאגר המפה הרכב אכן רשום מחוץ למוטל בסלטון. במאגר גם רשום שהביצה עצמה לא נשמרת באינוונטר: זורקים אותה וזהו.",
 "src": [
  "pbeggtower",
  "gceggtower",
  "twseggtower"
 ]
},
{
 "id": "dodorising",
 "done": true,
 "name": "Dodos Rising (animal rights questline)",
 "he": "דודוס רייזינג - קו המשימות של פעילי זכויות בעלי החיים",
 "region": "המפגינים מול האוקיאנריום, Vice City Oceanarium, Catalan Key (או מדרום לשדה התעופה VCIA)",
 "cats": [
  "secret",
  "money"
 ],
 "ch": 2,
 "conf": "multi",
 "prec": "exact",
 "pos": [
  514.53,
  566.69
 ],
 "star": true,
 "isNew": true,
 "reward": [
  "5,000 דולר בסוף הקו - לא בסיום המשימה אלא בהודעה נפרדת של איבון שמגיעה בזמן שמסתובבים בליאונידה",
  "הקריסטל של רוזבוד ב-Sisters of the Sea, אופציונלי, נמצא על הדרך",
  "הקו לא נספר בכל רשימות trophy של Strangers & Freaks; רשימה אחת מוסיפה אותו כגדיל תשיעי - דיווח, לא מאומת"
 ],
 "steps": [
  "מתחילים אצל המפגינים: מדרום לשדה התעופה של וייס סיטי (מוביל בשם Noah) או מול האוקיאנריום בקאטלן קיי (Rosebud). נותנים להם את הפרטים ומחכים להודעה עם המשימה הראשונה - לפי מקור אחד זה בערך יום במשחק.",
  "Bring Out the Chimp - דרום וייס סיטי, יוצאת מההודעה של Noah.",
  "Sisters of the Sea - האוקיאנריום: עוקבים אחרי רוזבוד, מגנים עליה, עונים לה, לוקחים את הקריסטל, גונבים את המשאית ומובילים את האורקה לנקודת המסירה בקורסייר קיי.",
  "Twin Flames - תחנת הדלק בווטסון ביי: פוגשים את טיילר, מתנגשים עם המשאית לתוך אתר הפרקינג, מפעילים את האזעקה, פותחים את השסתומים הנכונים ומטפסים לכבות את המקדחה.",
  "Dodo, Rise! - אמראלד ספרינגס: גונבים ביצה בפארק, מאכילים את הדודו בספרונק, עוברים בשוק הפירות ובווטרינר בקאפרי, הודפים את סוכני מוטנדיס ומטפסים למגדל התצפית של מרכז המבקרים Pelican Valley בווטסון ביי.",
  "בפסגת המגדל מוסרים את הדודו לאיבון, והיא זורקת אותו מהמגדל כדי שיעוף. הדודו לא עף, נופל ומת, ואיבון מאשימה את העוזרים שלה ומבקשת ציפור שיודעת לעוף.",
  "מחכים להודעת ההמשך של איבון בשביל ה-5,000. אם הכסף לא הגיע בסוף הקו, בודקים הודעות לפני שמניחים שמשהו נשבר."
 ],
 "needs": "שתי המשימות הראשונות בכל סדר, ואז Twin Flames, ואז Dodo, Rise!. אפשר להתחיל עם ג'ייסון או לוסיה. הפרק שנוי במחלוקת: מקור אחד כותב 'כל פרק', מקור אחר ממקם את Twin Flames במחצית השנייה של פרק 2.",
 "notes": "הסמן הוא נקודת הפתיחה של המפגינים מול האוקיאנריום (strangers-011 במאגר, מדויק). מגדל הסיום הוא מגדל התצפית של מרכז המבקרים Pelican Valley בווטסון ביי, בערך 395,597 במפה. המקורות חלוקים על מי משחק את Dodo, Rise! (ג'ייסון או לוסיה), על מספר המשימות (ארבע מול שש ברשימה אחת) ועל הפרק. תסריט הסצינה ב-LeonidaPedia מאשר שאיבון זורקת את הדודו מהמגדל והוא נופל.",
 "src": [
  "dodocult",
  "dodohub",
  "dodolex",
  "dodogitm",
  "dodopower"
 ]
}
]