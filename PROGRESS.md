# Epoch — project progress

Updated: December 7, 2026.

## Project and access

- Local project: `/home/manny/Desktop/epoch-civilization`
- Public GitHub repository: https://github.com/MannyYebz/epoch-civilization
- Buildless HTML, CSS, and JavaScript. No dependency installation required.
- Run locally: `python3 -m http.server 8765 --directory dist`, then open http://localhost:8765.

## Completed foundations

- Civilization simulation, beginning with five seed societies, with climate, resources, cooperation, innovation, fertility, and investment. Earlier live-adjustment controls have now been removed in favor of observation-only play.
- Demographic simulation with ten age cohorts, births, mortality, working-age population, food shortages, and life expectancy estimates.
- Economic simulation with output, productive capital, investment, depreciation, food capacity, and environmental pressure.
- Pause/play, variable speed, time jumps, rainfall, outbreaks, and discoveries. Earlier scenario-switching and intervention buttons have now been removed.
- Population chart, historical event log, and local browser save/load.
- Initial simulator and resident-life update were published privately and pushed to GitHub.

## Completed individual-life view

- Select a society to open a neighborhood of sampled households.
- Inspect a resident's name, age, occupation, happiness, and life events.
- Navigate partners, parents, children, siblings, and grandparents, including deceased relatives.
- Persistent identities, yearly aging in the latest model, household formation, births, retirement, and deaths.
- Happiness breakdown: food, community safety, living family, bereavement, environment, and temperament.
- Society conditions and discoveries influence daily life and available work.
- Exploration pauses the simulation; advance one year or ten years from the resident view.

## Latest Earth and history update

The Earth/history update was published successfully on December 7, 2026 (application commit `6f506d3`).

- Real Earth coastlines from the public-domain Natural Earth dataset, bundled locally for offline use.
- Larger 1600 × 800 canvas, responsive layout, map dragging, zoom controls, keyboard navigation, fit-to-Earth, and fullscreen expansion.
- Five initial fictional regional societies anchored to the Nile, Mesopotamia, Indus, Yellow River, and Mesoamerica.
- Annual simulation steps and a BCE/CE calendar with no displayed year zero.
- Start scenarios: 800,000 BCE, 10,000 BCE, 3,500 BCE, 1 CE, 1500 CE, and 2026 CE.
- One-year, decade, century, and millennium controls, plus selectable years per animation tick.
- 32 sourced milestones, including stone tools, fire, archery, pottery, farming, copper, sailing, the wheel, bronze, writing, glass, irrigation, cast iron, paper, water mills, steel, gunpowder, movable type, the compass, clocks, printing presses, steam engines, vaccination, electric motors, telephones, lighting, radio, flight, penicillin, computers, satellites, and the Web.
- Per-society discovery dates and research progress; later starts inherit earlier knowledge.
- Discoveries affect food, productivity, health capacity, and research.
- Historical reference dates are separate from simulated discovery dates.
- Save version 6 preserves dynamic civilizations, the pre-run emergence setting, and the permanent started/locked state. Versions 2–5 remain supported; existing legacy runs load with setup locked.
- `SOURCES.md` documents data provenance, historical sources, calendar rules, and modeling assumptions.

## Observation-only update

Published successfully on December 7, 2026. Application commit: `d5548a4`. Private Site deployment status: `succeeded`.

- No condition sliders, live scenario switches, forced outbreaks, rainfall buttons, or instant-discovery controls.
- Removed the engine's player-intervention method and research boost function.
- Read-only condition meters explain what is happening in the world.
- Initial conditions vary by seed; climate cycles, resource availability, cooperation, innovation, fertility, and investment evolve internally.
- Rainfall and outbreaks arise autonomously, alongside existing conflict and harvest failures.
- Starting-era selection creates a separate new world; it does not modify a running world.
- Pause, viewing speed, map navigation, and resident inspection affect observation only.
- Annual history recording is independent of playback batching. Tests compare one 100-year advance with 100 single-year advances.
- Save/load retains random state, preventing replay from rerolling future outcomes.

## Uncapped civilization emergence and locked setup

Published successfully on December 7, 2026. Application commit: `438f6e1`. Private Site deployment status: `succeeded`.

- No fixed maximum civilization count. The five initial societies are starting seeds, not a limit.
- **New civilizations can emerge** is enabled by default and can be toggled only before the run begins.
- Starting era is also a pre-run option. Pressing Start or advancing any amount of time permanently locks both options for that run.
- Pausing, inspecting residents, and loading a started save cannot unlock setup. New world creates a separate unstarted history.
- Interventions remain unavailable in every configuration.
- New societies emerge autonomously when population, time since the last split, resource pressure, and cooperation permit.
- Each split transfers population, age cohorts, productive capital, and sampled households; discoveries are carried forward. Population and capital are conserved across a split.
- New societies receive persistent identities, names, colors, founding years, parent-society links, and land-based Earth locations.
- Civilization counters, map markers, selectors, resident validation, and save/load support dynamic counts.
- Family links remain navigable across societies, and a selected resident can be followed when their household moves.
- Resident processing is grouped by society to reduce the cost of growing populations.

## Validation

Latest update: all five test suites passed (26 tests), including 40-civilization save/load, autonomous emergence, conserved population/capital, pre-start toggling, permanent setup locks, and dynamic UI navigation. JavaScript parsing, script dependency order, and whitespace checks passed.

All four test suites passed after the observer update (19 tests across history, residents, observer behavior, and simulated UI interactions). JavaScript syntax and Git whitespace checks passed.

- Automated tests cover annual demographic accounting, BCE/CE transition, milestone effects, research settings, old-save migration, save/load continuity, and deterministic simulation.
- Resident tests cover family relationships, age and occupation, happiness, outbreaks, and 2,000 years of generation turnover.
- A simulated DOM interaction test covers map and society navigation, family selection, time controls, save/load, zoom controls, and the milestone catalog.
- JavaScript syntax and local script/stylesheet references are checked.
- Observer-mode tests cover the absence of intervention controls, autonomous condition changes, natural events, playback invariance, and deterministic save replay.
- Full browser visual verification is unavailable in this session; the simulated DOM test is not a substitute for visual browser QA.

## Known limitations / future work

- This is an illustrative alternate-history simulation, not a calibrated demographic, economic, or historical forecast.
- The discovery catalog is a selected set of milestones, not every human invention. Its ordered research path is simplified and is not a universal chronology.
- Resident households are a persistent sample, not an agent for every citizen. New households enter the sample when the living sample becomes small.
- Present-day coastlines are used in every era. Historical coastlines, human evolution, migration, and actual settlement dates are not modeled.
- Regional populations are fictional starting values, including in the modern-year scenario.
- Detailed migration routes, borders, prices, detailed trade goods, political institutions, diplomacy, and detailed battle tactics remain future work. Emergence uses a simplified settlement-splitting model.
- There is no programmed civilization ceiling; large worlds still require more browser memory and processing time.
- Resident archives grow during long runs; browser storage capacity may eventually limit local saves.

## Autonomous wars and regional identities — December 7, 2026

- Replaced anonymous random conflict losses with wars between nearby civilizations, driven by cooperation, food pressure, relative manpower, supplies and military discoveries.
- Added casualties, damage to capital, defensive advantage, exhaustion, peace cooldowns, armistices and conquest. Wars resolve within 20 simulated years.
- Conquest transfers surviving population, cohorts, productive assets and controlled settlements. Defeated civilizations remain in the archive; living households change rulers while retaining family links and life histories.
- Residents can become conscripts; war exhaustion and recent conquest affect happiness.
- Added active war lines, occupation markers, conflict history and conquered/independent status in society views.
- Added unique, era-aware regional names based on historical cultures, cities and states, with explicit prehistoric and fictional successor labels. Finite historical name pools do not cap civilization counts.
- Save format 7 retains wars and territorial ownership and supports older saves. Pre-start emergence settings remain locked after starting; no intervention controls were added.
- Historical references and model limitations are recorded in SOURCES.md.
- Validation: all 32 tests across six suites passed, including war outcomes, casualty accounting, conquest conservation, naming uniqueness, save replay, setup locks, resident turnover and simulated UI navigation. Browser visual QA remains unavailable.
- Published privately successfully: application commit `f327d7b`, Site version 6.

## Observatory interface cleanup

The year, population, map, and civilization list now lead the main view. Setup becomes a read-only summary when time starts. A single Advance control covers one year through a millennium. Economic measures, environmental conditions, and discoveries open on demand. The conflict report appears after the first war.

Removed repeated observer instructions, decorative labels, and generic resident descriptions. Profiles emphasize occupation, family links, life events, and the factors currently affecting happiness. Map markers scale for phone screens, and names appear where they fit. Expanded milestones stay open during playback.

All six test suites passed. Headless Chrome rendered both desktop and phone layouts and verified time advancement, setup locking, milestone expansion, save/load, household selection, and relative navigation.

## Contact networks, trade, and idea diffusion — December 7, 2026

- New `contact.js`: societies link to up to six nearest reachable partners. Reach grows with the wheel, sailing, the compass, steam, and flight; overland links must cross land.
- Peaceful partners raise productivity (+4% at the periphery to roughly +18% at well-connected hubs in a 2,000-year test run). War cuts trade and idea flow between the warring pair.
- Milestones known by a partner are adopted 2–3× faster than they are invented. The chronicle and discovery panel name the teaching society.
- Outbreaks now begin in one society and spread along contact routes, losing strength with each hop, instead of striking every society at once. Health milestones reduce severity.
- Map shows faint trade routes; society view lists trade partners and the output gain.
- Contacts are stored in saves (format 7, no version bump); older saves rebuild them on load.
- Performance: the resident index is now extended incrementally instead of rebuilt each birth. A 4,000-year run with 700–900 civilizations now takes 34–79 s instead of 210–307 s, and the resident test suite dropped from 70 s to 12 s.
- Validation: 39 tests across seven suites pass (new `tests/contacts.test.js`). Headless Chrome rendered an 1,800-year world without script errors.
