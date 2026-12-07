# Epoch — project progress

Updated: December 7, 2026.

## Project and access

- Local project: `/home/manny/Desktop/epoch-civilization`
- Private GitHub repository: https://github.com/MannyYebz/epoch-civilization
- Private hosted game: https://epoch-civilization-manny.radiantreplacement.chatgpt.site
- Buildless HTML, CSS, and JavaScript. No dependency installation required.
- Run locally: `python3 -m http.server 8765 --directory dist`, then open http://localhost:8765.

## Completed foundations

- Civilization sandbox with five societies, adjustable climate, resources, cooperation, innovation, fertility, and investment.
- Demographic simulation with ten age cohorts, births, mortality, working-age population, food shortages, and life expectancy estimates.
- Economic simulation with output, productive capital, investment, depreciation, food capacity, and environmental pressure.
- Pause/play, variable speed, time jumps, scenario presets, rainfall, outbreaks, and discovery interventions.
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

Implemented in source; final verification and publication are being completed.

- Real Earth coastlines from the public-domain Natural Earth dataset, bundled locally for offline use.
- Larger 1600 × 800 canvas, responsive layout, map dragging, zoom controls, keyboard navigation, fit-to-Earth, and fullscreen expansion.
- Five fictional regional societies anchored to the Nile, Mesopotamia, Indus, Yellow River, and Mesoamerica.
- Annual simulation steps and a BCE/CE calendar with no displayed year zero.
- Start scenarios: 800,000 BCE, 10,000 BCE, 3,500 BCE, 1 CE, 1500 CE, and 2026 CE.
- One-year, decade, century, and millennium controls, plus selectable years per animation tick.
- 32 sourced milestones, including stone tools, fire, archery, pottery, farming, copper, sailing, the wheel, bronze, writing, glass, irrigation, cast iron, paper, water mills, steel, gunpowder, movable type, the compass, clocks, printing presses, steam engines, vaccination, electric motors, telephones, lighting, radio, flight, penicillin, computers, satellites, and the Web.
- Per-society discovery dates and research progress; later starts inherit earlier knowledge.
- Discoveries affect food, productivity, health capacity, and research.
- Historical reference dates are separate from simulated discovery dates.
- Save version 4 preserves the new calendar and discoveries; versions 2 and 3 migrate with resident ages preserved.
- `SOURCES.md` documents data provenance, historical sources, calendar rules, and modeling assumptions.

## Validation

- Automated tests cover annual demographic accounting, BCE/CE transition, milestone effects, research settings, old-save migration, save/load continuity, and deterministic simulation.
- Resident tests cover family relationships, age and occupation, happiness, outbreaks, and 2,000 years of generation turnover.
- A simulated DOM interaction test covers map and society navigation, family selection, time controls, save/load, zoom controls, and the milestone catalog.
- JavaScript syntax and local script/stylesheet references are checked.
- Full browser visual verification is unavailable in this session; the simulated DOM test is not a substitute for visual browser QA.

## Known limitations / future work

- This is an illustrative alternate-history simulation, not a calibrated demographic, economic, or historical forecast.
- The discovery catalog is a selected set of milestones, not every human invention. Its ordered research path is simplified and is not a universal chronology.
- Resident households are a persistent sample, not an agent for every citizen. New households enter the sample when the living sample becomes small.
- Present-day coastlines are used in every era. Historical coastlines, human evolution, migration, and actual settlement dates are not modeled.
- Regional populations are fictional starting values, including in the modern-year scenario.
- Prices, trade flows, political institutions, and detailed wars remain future work.
- Resident archives grow during long runs; browser storage capacity may eventually limit local saves.
