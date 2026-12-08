# Epoch

Epoch is a browser simulation of civilizations on a world map. Choose a starting era and whether new civilizations can emerge, then watch history unfold. Select a settlement to explore residents, their work, and their families.

## Requirements

| Purpose | What you need |
| --- | --- |
| Play | A modern browser with JavaScript enabled. Enable browser storage to save and load worlds. |
| Serve the game locally | Python 3.7 or newer for the command below, or any static web server that can serve the `dist/` directory. |
| Clone the repository | Git and a GitHub account with access to this private repository. You can also download and extract the ZIP from GitHub. |
| Run the tests (optional) | Node.js 22 is the tested version. The tests use Node’s built-in test runner. |

The game ships as plain HTML, CSS, and JavaScript, including the map data. There are no third-party packages to install, build steps, API keys, or database services to configure.

## Run locally

Clone the repository and enter its directory. If you already have a copy, open a terminal in the folder containing `dist/`.

```sh
git clone https://github.com/MannyYebz/epoch-civilization.git
cd epoch-civilization
```

Start the local server and leave the terminal open while playing.

```sh
python3 -m http.server 8765 --bind 127.0.0.1 --directory dist
```

On Windows, use `py -3` in place of `python3`. Open [the local game](http://127.0.0.1:8765/), choose your settings, and select **Start simulation**. Press **Ctrl+C** in the terminal to stop the server.

If the terminal reports “Address already in use,” replace `8765` with an available port such as `8766` in both the command and the browser address.

**Save** stores your world in the browser. To resume later, start the server again, open the same address in the same browser profile, and select **Load**.

## Run the tests

Run this command from the repository root.

```sh
node --test
```
