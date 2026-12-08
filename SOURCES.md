# Earth map and historical references

The bundled `dist/earth-data.js` contains rounded polygon coordinates from Natural Earth 1:110m land (127 features), downloaded from the project's public repository:
https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_land.geojson

Natural Earth data is public domain:
https://www.naturalearthdata.com/about/terms-of-use/

This map uses present-day coastlines, without modern political borders. Fictional regional societies and their starting populations are game scenarios, not historical settlement reconstructions. Prehistoric coastlines, migration and human evolution are not modeled.

## Milestones

`dist/history.js` contains 32 selected milestones, each with a source URL. Archaeological dates are approximate evidence markers, not definitive first-invention dates. Technologies developed independently and spread at different times. The single ordered research path, uniform inherited starting knowledge, numerical effects, and research rates are game mechanics, not a universal historical sequence or calibrated forecasts.

Sources include:

- Smithsonian Human Origins, tools and food: https://humanorigins.si.edu/human-characteristics/tools-food
- Smithsonian Human Origins, agriculture: https://humanorigins.si.edu/human-characteristics/humans-change-world
- Metz et al., early archery: https://www.science.org/doi/10.1126/sciadv.add4675
- Wu et al., early pottery: https://pubmed.ncbi.nlm.nih.gov/22745428/
- Denise Schmandt-Besserat, writing: https://sites.utexas.edu/dsb/tokens/the-evolution-of-writing/
- Oregon State engineering history outline: https://web.engr.oregonstate.edu/~funkk/Courses/TGL/Resources/history_of_tech_v4.pdf
- Columbia University, gunpowder: https://afe.easia.columbia.edu/songdynasty-module/tech-gunpowder.html
- Design Museum Den Bosch, industrial milestones: https://designmuseum.nl/en/verdieping-item/timeline-development-of-technology/
- UKHSA, vaccination timeline: https://www.gov.uk/government/publications/vaccination-timeline/vaccination-timeline-from-1796-to-present
- CERN, World Wide Web: https://home.cern/science/computing/the-birth-of-the-web/short-history-web/

## Calendar and model

Internal years use astronomical numbering (0 = 1 BCE, 1 = 1 CE), allowing ages and elapsed time to remain simple differences. Display never shows year zero. Saves from versions 2 and 3 shift all timestamps consistently to preserve displayed dates and ages. Annual steps convert decade mortality and capital depreciation to annual survival/retention rates. Age cohorts remain ten-year bins with approximate annual transfers; individual residents age exactly one year per annual step.

Tests: `node --test tests/*.test.js`
Local run: `python3 -m http.server 8765 --directory dist`

Additional modern references:

- NASA, powered flight: https://www.nasa.gov/history/120-years-ago-the-first-powered-flight-at-kitty-hawk/
- Science History Institute, penicillin: https://www.sciencehistory.org/education/scientific-biographies/alexander-fleming/
- Computer History Museum, ENIAC: https://www.computerhistory.org/timeline/1946/
- NASA, Sputnik: https://www.nasa.gov/history/dawn-of-the-space-age/

## Observer mode

Current saves use version 6; versions 2–5 remain readable. Legacy saves load as already started, with setup locked. The observer interface exposes no live condition controls or event triggers. Seeded initial conditions evolve through illustrative climate cycles and feedback rules; crises arise internally. Playback speed changes annual-step batching only. Both random state and resident records persist across saves, so replay follows the same future.

## Civilization emergence

Five societies seed a new world. There is no maximum civilization count in the model. When enabled before the first advance, an autonomous settlement-splitting process creates new societies. Age cohorts, population, and capital are transferred from a parent; discoveries carry forward and sampled households can move. Candidate settlement coordinates are checked against the bundled Natural Earth land polygons. The cooldown, demographic thresholds, and emergence rates are game parameters, not historical claims. This does not model migration routes or political borders.

The emergence setting and starting era become immutable when Start or any time advance begins a run. Pausing and loading started saves do not unlock them. Choosing New world creates a distinct, unstarted world. No in-run interventions are exposed.

## Regional names

Historical names refer to archaeological cultures, cities, or states, not interchangeable modern nationalities. Eligibility dates are rounded precedents; the simulation does not reproduce actual borders or dynastic succession. Prehistoric names and numbered successor societies are explicitly fictional. Names are never reused within a run.

- Egypt: [Egyptian Ministry of Tourism and Antiquities, Predynastic period](https://egymonuments.gov.eg/en/historical-periods/predynastic-period); [Cambridge chronology](https://assets.cambridge.org/97811087/44133/excerpt/9781108744133_excerpt.pdf).
- Mesopotamia: [Getty, Mesopotamia](https://www.getty.edu/art/exhibitions/mesopotamia/explore.html).
- Indus: [Harappa, reconstructing Harappan history](https://www.harappa.com/content/reconstructing-history-harappan-civilization).
- China: [Metropolitan Museum, China 2000–1000 BCE](https://www.metmuseum.org/de/toah/ht/03/eac.html); [Columbia, early China chronology](https://video.afe.easia.columbia.edu/teaching-guides/early-china-to-600-bce-major-archeological-discoveries-viewing-guide/).
- Mesoamerica: [American Museum of Natural History educator guide](https://www.amnh.org/content/download/58868/954278/file/hall-of-mexico-and-central-america-educator%27s-guide.pdf).

War probabilities, strength coefficients, losses and peace thresholds are illustrative game mechanics, not historically calibrated estimates. Conflicts require settlements within 600 km and a sampled land route, unless both societies know sailing. Territorial markers represent controlled settlements rather than political boundary polygons.

## Contact, trade and diffusion

- Societies are in contact when their nearest settlements fall within the shorter travel range of the pair: 600 km on foot, 900 km with the wheel, 1,500 km with sailing, 4,000 km with the compass, 6,000 km with steam and worldwide with flight. Overland links must cross land; sea links require both societies to know sailing.
- Each society keeps up to six nearest reachable partners (links are mutual), refreshed every ten simulated years and stored in saves.
- Peaceful partners raise productivity by up to about 25%, with diminishing returns and smaller weight for smaller partners. Societies at war with each other do not trade or share ideas.
- A milestone already known by a partner is researched two to three times faster than an independent invention. Adoptions record the teaching society. This is an illustrative simplification of cultural diffusion, not a calibrated rate.
- Outbreaks start in one society, weighted by population, and travel along contact routes with 75% chance per link and 30% lower severity per hop. Health milestones reduce severity. Isolated societies are spared.
