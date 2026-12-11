# PixelForge Mobile Lab 0.3

Installable mobile web app, based on Mobile Lab 0.2.

## GitHub Pages
1. Create a public repository named PixelForge.
2. Extract the deployment ZIP and upload its contents (not the enclosing folder) to the repository root. Commit the files.
3. Settings > Pages > Deploy from a branch > main > / (root) > Save.
4. Open the Pages URL in Safari. Share > Add to Home Screen > Open as Web App (if offered) > Add.
5. Launch online once to initialize the offline cache; test again in airplane mode.

Artwork stays in local browser storage unless manually exported. Save project files regularly. Existing HTML viewer data may not migrate to the new website; export projects and palettes from the old viewer first.

For future deployments, replace the files and increment the CACHE version in sw.js. Close all running app windows to allow a new service worker to activate.
