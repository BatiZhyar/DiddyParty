(() => {
  const games = window.PLAYZONE_GAMES || [];
  const grid = document.getElementById("game-grid");
  const recentGrid = document.getElementById("recent-grid");
  const recentSection = document.getElementById("recent-section");
  const search = document.getElementById("search");
  const count = document.getElementById("result-count");
  const empty = document.getElementById("empty-state");
  const modal = document.getElementById("game-modal");
  const frame = document.getElementById("game-frame");
  const frameWrap = document.getElementById("frame-wrap");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const recentKey = "playzone-recent-v1";

  function readRecent() {
    try { return JSON.parse(localStorage.getItem(recentKey) || "[]"); } catch { return []; }
  }
  function card(game) {
    const el = document.createElement("article");
    el.className = "game-card";
    el.tabIndex = 0;
    el.setAttribute("role", "button");
    el.setAttribute("aria-label", "Play " + game.title);
    const art = document.createElement("div");
    art.className = "game-art";
    art.style.background = game.color || "linear-gradient(135deg,#34436d,#7157b7)";
    const tag = document.createElement("span"); tag.className = "game-tag"; tag.textContent = game.category || "GAME";
    const emoji = document.createElement("span"); emoji.className = "game-emoji"; emoji.textContent = game.emoji || "🎮";
    art.append(tag, emoji);
    const info = document.createElement("div"); info.className = "game-info";
    const title = document.createElement("h3"); title.textContent = game.title;
    const desc = document.createElement("p"); desc.textContent = game.description;
    const bottom = document.createElement("div"); bottom.className = "game-bottom";
    const play = document.createElement("span"); play.className = "play-label"; play.textContent = "PLAY NOW";
    const arrow = document.createElement("span"); arrow.className = "play-arrow"; arrow.textContent = "↗";
    bottom.append(play, arrow); info.append(title, desc, bottom); el.append(art, info);
    el.addEventListener("click", () => openGame(game));
    el.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openGame(game); } });
    return el;
  }
  function render(list) {
    grid.replaceChildren(...list.map(card));
    count.textContent = `${list.length} ${list.length === 1 ? "game" : "games"}`;
    empty.hidden = list.length !== 0;
  }
  function renderRecent() {
    const ids = readRecent();
    const recent = ids.map(id => games.find(g => g.id === id)).filter(Boolean);
    recentGrid.replaceChildren(...recent.map(card));
    recentSection.hidden = recent.length === 0;
  }
  function openGame(game) {
    modalTitle.textContent = game.title;
    modalDescription.textContent = game.description;
    frame.src = game.file;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    const ids = [game.id, ...readRecent().filter(id => id !== game.id)].slice(0, 6);
    try { localStorage.setItem(recentKey, JSON.stringify(ids)); } catch {}
    renderRecent();
    document.getElementById("close-btn").focus();
  }
  function closeGame() {
    modal.hidden = true;
    frame.src = "about:blank";
    document.body.style.overflow = "";
  }
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    render(games.filter(g => [g.title, g.description, g.category].some(v => v.toLowerCase().includes(q))));
  });
  document.getElementById("close-btn").addEventListener("click", closeGame);
  modal.addEventListener("click", e => { if (e.target === modal) closeGame(); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !modal.hidden) closeGame();
    if (e.key === "/" && document.activeElement !== search && modal.hidden) { e.preventDefault(); search.focus(); }
  });
  document.getElementById("fullscreen-btn").addEventListener("click", async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await frameWrap.requestFullscreen();
    } catch { /* Fullscreen may be blocked by browser/device settings. */ }
  });
  render(games);
  renderRecent();
})();