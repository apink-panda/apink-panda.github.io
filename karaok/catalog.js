(() => {
  const search = document.getElementById("search");
  const album = document.getElementById("album");
  const catalog = document.getElementById("catalog");
  const count = document.getElementById("result-count");
  const albumName = song => song.album || "未分類";
  const normalize = value => value.normalize("NFKC").toLocaleLowerCase().trim();

  const groups = new Map();
  for (const song of karaokeSongs) {
    const name = albumName(song);
    if (!groups.has(name)) groups.set(name, []);
    groups.get(name).push({
      song,
      keywords: normalize([song.title, song.artist, song.version, name, ...(song.aliases || [])].filter(Boolean).join(" ")),
    });
  }

  const albums = [...groups.keys()].sort((first, second) => first.localeCompare(second, "zh-Hant"));
  for (const name of albums) album.add(new Option(name, name));

  function render() {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    const content = document.createDocumentFragment();

    for (const name of albums) {
      if (album.value && album.value !== name) continue;
      const songs = groups.get(name).filter(({ keywords }) => terms.every(term => keywords.includes(term)));
      if (!songs.length) continue;
      matches += songs.length;

      const section = document.createElement("section");
      section.className = "album-group";
      const heading = document.createElement("h2");
      heading.textContent = name;
      const list = document.createElement("ul");
      list.className = "song-list";

      for (const { song } of songs) {
        const item = document.createElement("li");
        const link = document.createElement("a");
        link.className = "song";
        link.href = "practice.html?song=" + encodeURIComponent(song.id);
        const glow = song.theme?.glow;
        if (/^#[0-9a-f]{6}$/i.test(glow)) link.style.setProperty("--song-glow", glow);

        const cover = document.createElement("div");
        cover.className = "song-cover";
        cover.setAttribute("aria-hidden", "true");
        const image = document.createElement("img");
        image.alt = "";
        image.loading = "lazy";
        image.width = 480;
        image.height = 270;
        image.addEventListener("error", () => image.remove(), { once: true });
        image.src = song.cover || "https://i.ytimg.com/vi/" + song.youtubeId + "/mqdefault.jpg";
        cover.append(image);

        const body = document.createElement("div");
        body.className = "song-body";
        const title = document.createElement("strong");
        title.textContent = song.title;
        const meta = document.createElement("span");
        meta.className = "song-meta";
        meta.textContent = [song.artist, song.version].filter(Boolean).join(" · ");
        const action = document.createElement("span");
        action.className = "song-action";
        action.textContent = "開始練唱 →";
        body.append(title, meta, action);
        link.append(cover, body);
        item.append(link);
        list.append(item);
      }

      section.append(heading, list);
      content.append(section);
    }

    count.textContent = matches ? matches + " 個練唱版本" : "找不到符合的歌曲";
    catalog.replaceChildren(content);
  }

  search.addEventListener("input", render);
  album.addEventListener("change", render);
  render();
})();
