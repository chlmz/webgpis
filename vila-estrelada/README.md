# Noite estrelada no povoado

A small child walks through the starry-night town from the painting and spots 12 animals from southern Brazil.

The whole game is in this folder: `index.html`, `game.js`, `styles.css`, `painting.jpg`, and `vendor/three.module.min.js`. Nothing else is required. No Node, no install, no GPU.

## Play it on your computer

The copy that was tested lives on the cloud computer Cursor gave the agent. Your computer does not see those files until this folder is on your disk.

1. Unzip this folder somewhere you keep projects.
2. In Cursor, choose **File → Open Folder** and open `vila-estrelada`.
3. Open the terminal in that folder and start a tiny local server:

```bash
python3 -m http.server 8765
```

On Windows, if `python3` is not found:

```bash
py -m http.server 8765
```

4. In the browser, open [http://127.0.0.1:8765](http://127.0.0.1:8765).

`127.0.0.1` always means "this computer." The address used during the cloud playtest pointed at the agent's machine, so the same address on yours stays empty until the server above is running here.

Double-clicking `index.html` stays blank. The game loads JavaScript modules, and browsers block those from a `file://` page.

## While you edit

Change `game.js` or `styles.css`, save, and refresh the browser. The server only hands out files. It does not rebuild anything.

- WASD or arrow keys walk. Shift runs.
- Drag the mouse to look around. The wheel zooms.
- C changes clothes. J opens the field notebook.
- On a phone, the on-screen pad walks.

The notebook is saved in that browser's local storage, under the key `vila-estrelada-journal`.
