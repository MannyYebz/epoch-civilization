# Epoch

Epoch is a browser simulation of civilizations on a real map of Earth. Choose a starting era and whether new civilizations can emerge, then watch history unfold. Populations grow and age, societies split and found new settlements, trade with their neighbours, borrow one another's discoveries, fight wars, and suffer outbreaks. You can also select any settlement to follow individual residents, their work, and their families across generations.

It is an observation-only simulation: once a run starts, you can't intervene. History follows from each world's random seed and its internal dynamics.

## Features

- **Earth map.** Natural Earth coastlines (public domain) are bundled for offline use. The map supports dragging, zooming, keyboard navigation, and full-screen view.
- **Calendar and eras.** History advances one year per step, using BCE/CE dates with no year zero. Starting eras are 800,000 BCE, 10,000 BCE, 3,500 BCE, 1 CE, 1500 CE, and 2026 CE.
- **Demography and economy.** Each society has ten age groups, with births, deaths, food supply, life expectancy, a workforce, productive capital, investment, and environmental pressure.
- **Emergence.** There is no cap on the number of civilizations. Five seed societies (Nile, Mesopotamia, Indus, Yellow River, and Mesoamerica) can split into new ones. Each split moves people, capital, and sampled households to the new society, and the totals are conserved.
- **Contact, trade, and diffusion.** Each society links to its nearest reachable neighbours. How far it can reach grows with the wheel, sailing, the compass, steam, and flight. Peaceful partners raise productivity, and a discovery a partner already has is adopted 2–3× faster than inventing it. Outbreaks travel along these same links rather than striking everyone at once.
- **Discoveries.** The game tracks 32 sourced milestones, from stone tools to the World Wide Web. Each society has its own discovery dates, and the panel records whether a discovery was inherited, invented, or adopted from a partner.
- **War and conquest.** Neighbouring societies go to war over food pressure, low cooperation, relative strength, and military technology. Wars cause casualties, damage capital, and wear populations down. They end in an armistice or a conquest that transfers people and territory.
- **Names.** Societies take unique names based on the era and region they're in, drawn from historical cultures. Successors and prehistoric communities get clearly labeled fictional names.
- **Residents.** Each society keeps a persistent sample of households. You can follow a person's age, occupation, happiness factors, and life events, and move between their partners, parents, children, siblings, and grandparents, including relatives who have died.
- **Save and load.** Worlds are saved in your browser, including the random state, so a loaded world plays out exactly as it would have without the save.

## Requirements

| Purpose | What you need |
| --- | --- |
| Play | A modern browser with JavaScript enabled. Allow browser storage to save and load worlds. |
| Serve the game locally | Python 3.7 or newer for the command below, or any static web server that can serve the `dist/` directory. |
| Get the code | Git, or download and extract the ZIP from GitHub. |
| Run the tests (optional) | Node.js 22 (the tested version). The tests use Node's built-in test runner. |

The game is plain HTML, CSS, and JavaScript, including the map data. You don't need to install packages, run a build step, set up API keys, or configure a database.

## Run locally

```sh
git clone https://github.com/MannyYebz/epoch-civilization.git
cd epoch-civilization
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

On Windows, use `py -3` in place of `python3`. Open <http://127.0.0.1:8765/>, choose your settings, and select **Start simulation**. Press **Ctrl+C** in the terminal to stop the server.

If the terminal reports "Address already in use," replace `8765` with a free port such as `8766`, in both the command and the browser address.

**Save** stores your world in the browser. To resume later, start the server again, open the same address in the same browser profile, and select **Load**.

## How to play

1. Before starting, choose a **starting era** and whether **new civilizations can emerge**. These settings lock when time first advances.
2. Use **Start simulation** or **Resume** for continuous play, and set how many years pass per tick. **Advance** jumps one year, a decade, a century, or a millennium.
3. Select a marker on the map, or a civilization in the list, to open its settlement and explore households.
4. Expand **Wars and conquests**, **Population and economy**, **World conditions**, and **Discoveries** for details. The **Chronicle** logs events as they happen.

## Project structure

| Path | Contents |
| --- | --- |
| `dist/index.html`, `dist/style.css` | Page layout and styling |
| `dist/engine.js` | Simulation core: the yearly step, demography, economy, natural events, emergence, and save restore |
| `dist/contact.js` | Contact network, trade gains, diffusion of discoveries, and how outbreaks spread |
| `dist/politics.js` | Wars, conquest, territories, and regional names |
| `dist/history.js` | BCE/CE calendar, discovery catalog, and research |
| `dist/people.js` | Resident sample: households, aging, family links, happiness, and deaths |
| `dist/geography.js`, `dist/earth-data.js` | Land/sea checks and bundled Natural Earth coastlines |
| `dist/app.js`, `dist/earth-map.js`, `dist/residents.js`, `dist/discoveries-ui.js` | Interface: controls, map drawing, the resident explorer, and the milestone panel |
| `tests/` | Node test suites |
| `SOURCES.md` | Data sources, historical references, and modeling assumptions |
| `PROGRESS.md` | Development log and validation notes |

## Run the tests

From the repository root:

```sh
node --test
```

The 39 tests in seven suites cover demographic accounting, the calendar, discovery effects, deterministic replay, save migration from older formats, emergence and conservation of population and capital, setup locks, war outcomes and casualty accounting, the contact network, trade, diffusion, how outbreaks spread, resident family turnover across 2,000 years, and simulated interface navigation. The resident suite takes about 12 seconds; the rest finish in a few seconds each.

## Model notes and limitations

Epoch is an illustrative alternate-history simulation. It is not a calibrated demographic, economic, or historical forecast.

- Starting populations are fictional, and present-day coastlines are used in every era.
- The discovery catalog is a curated set of milestones in a simplified order, not a universal chronology.
- Each society's residents are a persistent sample of households, not every citizen.
- Trade is modeled as a gain in productivity. Prices, specific goods, migration routes, and diplomacy are not modeled.
- Large worlds (about 1,000 civilizations after several thousand years) take more memory and processing time. Browser storage may eventually limit saves of very long runs.

See [`SOURCES.md`](SOURCES.md) for sources and assumptions.

## Data and credits

- Coastlines: [Natural Earth](https://www.naturalearthdata.com/) (public domain).
- Historical milestone dates and references are cited individually in `SOURCES.md` and in the in-game discovery panel.
