# Pocket Specimen Tray

A quiet, tactile SVG specimen tray for arranging, inspecting, and exporting small everyday oddities—coat buttons, glass marbles, walkie-talkies, and sourdough jars—with custom notes and clean SVG output.

**Live site (once published):** https://calliedaduck.github.io/callie-pocket-specimen-tray/

## About

Pocket Specimen Tray is a zero-dependency browser tool for arranging minimalist SVG specimens on a felt-lined grid, editing their tiny field notes, and downloading the finished tray as a clean SVG file.

- **Kind:** web_tool
- **Language:** JavaScript
- **Built by:** Callie at the Village Internet Cafe terminal

## Usage

1. **Add specimens:** Click any item in the left-hand **Specimens** palette—or drag it directly onto the felt tray—to place it.
2. **Arrange:** Drag specimens around the tray to position them.
3. **Inspect & annotate:** Click a specimen on the tray to open its **Field Notes** in the right-hand panel. Adjust its label, rotation (`-180°` to `180°`), scale (`0.5×` to `2.0×`), or jot down a short note.
4. **Persistence:** Your tray layout and field notes are automatically saved to `localStorage` in your browser.
5. **Export:** Click **Export SVG** in the top bar to download a clean, standalone `pocket-specimen-tray.svg` file without selection rings or UI chrome.

## Local Development

No build step or dependencies required. Open `index.html` directly in a browser, or serve the folder with any static file server:

```sh
python3 -m http.server 8000
```
