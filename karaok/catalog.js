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
    if (!groups.has(name)) groups.set(name, new Map());
    const tracks = groups.get(name);
    const trackId = song.trackId || song.id;
    if (!tracks.has(trackId)) tracks.set(trackId, []);
    tracks.get(trackId).push({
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
      const tracks = [...groups.get(name).values()].filter(versions =>
        versions.some(({ keywords }) => terms.every(term => keywords.includes(term)))
      );
      if (!tracks.length) continue;
      matches += tracks.length;

      const section = document.createElement("section");
      section.className = "album-group";
      const heading = document.createElement("h2");
      heading.textContent = name;
      const list = document.createElement("ul");
      list.className = "song-list";

      for (const versions of tracks) {
        const { song } = versions[0];
        const item = document.createElement("li");
        item.className = versions.length === 1 ? "song song-single" : "song";
        const glow = song.theme?.glow;
        if (/^#[0-9a-f]{6}$/i.test(glow)) item.style.setProperty("--song-glow", glow);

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
        const title = document.createElement("h3");
        title.textContent = song.title;
        const meta = document.createElement("span");
        meta.className = "song-meta";
        meta.textContent = song.artist;
        const versionList = document.createElement("ul");
        versionList.className = "song-versions";

        for (const { song: version } of versions) {
          const row = document.createElement("li");
          const link = document.createElement("a");
          link.className = "song-version-link";
          link.href = "practice.html?song=" + encodeURIComponent(version.id);
          const name = document.createElement("span");
          name.textContent = version.version || "練唱版";
          const status = document.createElement("span");
          status.className = "song-action";
          const action = version.cues.length ? "開始練唱" : "歌詞待對時";
          status.textContent = action + " →";
          link.setAttribute("aria-label", [song.title, name.textContent, action].join(" · "));
          link.append(name, status);
          row.append(link);
          versionList.append(row);
        }

        body.append(title, meta, versionList);
        item.append(cover, body);
        list.append(item);
      }

      section.append(heading, list);
      content.append(section);
    }

    count.textContent = matches ? matches + " 首歌曲" : "找不到符合的歌曲";
    catalog.replaceChildren(content);
  }

  search.addEventListener("input", render);
  album.addEventListener("change", render);
  render();
})();
