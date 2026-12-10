PLAYZONE — FREE BROWSER GAME PORTAL

WHAT'S INCLUDED
- Responsive game portal homepage
- Search across game titles, descriptions and categories
- Game cards with descriptions
- In-page game player using an iframe
- Fullscreen button
- Recently played games saved in this browser
- Three example standalone HTML games

TEST IT
1. Extract the ZIP file.
2. Open index.html in a modern browser.
3. Click a game card.

ADD YOUR OWN GAMES
1. Copy each standalone HTML game into the games folder (or a subfolder).
2. Open games.js in a text editor.
3. Add a new object to window.PLAYZONE_GAMES, following this example:

  {
    id: "my-game",
    title: "My Game",
    category: "ARCADE",
    description: "A short description of the game.",
    emoji: "🕹️",
    color: "linear-gradient(135deg,#315caa,#8058c9)",
    file: "games/my-game.html"
  }

4. Make sure the file path in "file" exactly matches the location and filename.
5. Save and refresh the homepage.

FREE HOSTING WITH GITHUB PAGES
1. Create/sign in to a GitHub account at https://github.com/
2. Create a NEW PUBLIC repository, for example: playzone.
3. Upload the contents of this folder (index.html, styles.css, app.js,
   games.js, games folder and README.txt) to the repository's root.
   Upload the files inside this folder, not the outer ZIP file.
4. In the repository, open Settings > Pages.
5. Under Build and deployment, choose "Deploy from a branch".
6. Choose branch "main" and folder "/ (root)", then Save.
7. Wait a few minutes. GitHub will show your website URL, usually:
   https://YOUR-USERNAME.github.io/playzone/

NOTES
- GitHub Pages serves static files; no server or database is required.
- The repository and game files are public. Do not upload private files.
- Keep each game's supporting images/audio/scripts in its folder and preserve
  relative paths used by that game.
- Some games may not work if they rely on server-side code, special browser
  permissions, or external services. Test each game after uploading.
- The fullscreen button uses the browser's fullscreen API; device/browser
  settings may restrict it.
- Recently played is stored in each visitor's own browser, not shared between
  devices.
- Google Fonts is an optional online font import; the site still works if
  the font service is unavailable.
