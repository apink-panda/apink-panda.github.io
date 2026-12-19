(() => {
  const search = document.getElementById("search");
  const filter = document.getElementById("playlist-filter");
  const catalog = document.getElementById("catalog");
  const count = document.getElementById("result-count");
  const normalize = value => value.normalize("NFKC").toLocaleLowerCase().trim();

  const params = new URLSearchParams(location.search);
  const isConcert = params.get("view") === "concert";
  const playlists = getKaraokePlaylists(isConcert ? "concert" : "album");
  if (isConcert) {
    document.getElementById("album-tab").removeAttribute("aria-current");
    document.getElementById("concert-tab").setAttribute("aria-current", "page");
    document.getElementById("playlist-filter-label").textContent = "演唱會";
    filter.options[0].textContent = "全部演唱會";
    search.placeholder = "歌名、歌手、演唱會或版本";
  }
  if (!playlists.length) {
    document.getElementById("filters").hidden = true;
    count.textContent = isConcert ? "目前還沒有演唱會播放清單。" : "目前還沒有專輯播放清單。";
    return;
  }

  for (const playlist of playlists) filter.add(new Option(playlist.title, playlist.id));
  const selectedPlaylist = params.get("playlist");
  if (playlists.some(playlist => playlist.id === selectedPlaylist)) filter.value = selectedPlaylist;

  const searchablePlaylists = playlists.map(playlist => ({
    playlist,
    tracks: playlist.tracks.map((versions, index) => ({
      versions,
      index,
      keywords: versions.map(song =>
        normalize([song.title, song.artist, song.version, song.album, playlist.title, ...(song.aliases || [])]
          .filter(Boolean).join(" "))
      ),
    })),
  }));

  function render() {
    const terms = normalize(search.value).split(/\s+/).filter(Boolean);
    let matches = 0;
    const content = document.createDocumentFragment();

    for (const { playlist, tracks } of searchablePlaylists) {
      if (filter.value && filter.value !== playlist.id) continue;
      const matchesInPlaylist = tracks.filter(track =>
        track.keywords.some(keywords => terms.every(term => keywords.includes(term)))
      );
      if (!matchesInPlaylist.length) continue;
      matches += matchesInPlaylist.length;

      const section = document.createElement("section");
      section.className = "playlist-group";
      const header = document.createElement("div");
      header.className = "playlist-heading";
      const heading = document.createElement("h2");
      heading.textContent = playlist.title;
      const play = document.createElement("a");
      play.className = "playlist-control";
      play.href = karaokePracticeUrl(playlist.tracks[0][0], playlist, 0, true);
      play.textContent = "依序播放 →";
      play.setAttribute("aria-label", "依序播放 " + playlist.title);
      header.append(heading, play);
      const list = document.createElement(isConcert ? "ol" : "ul");
      list.className = "song-list";

      for (const { versions, index } of matchesInPlaylist) {
        const song = versions[0];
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
        meta.textContent = isConcert ? "第 " + (index + 1) + " 首 · " + song.artist : song.artist;
        const versionList = document.createElement("ul");
        versionList.className = "song-versions";

        for (const version of versions) {
          const row = document.createElement("li");
          const link = document.createElement("a");
          link.className = "song-version-link";
          link.href = karaokePracticeUrl(version, playlist, index);
          const name = document.createElement("span");
          name.textContent = version.version || "練唱版";
          const status = document.createElement("span");
          status.className = "song-action";
          const action = getKaraokeCues(version).length ? "開始練唱" : "歌詞待對時";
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

      section.append(header, list);
      content.append(section);
    }

    count.textContent = matches ? matches + " 首歌曲" : "找不到符合的歌曲";
    catalog.replaceChildren(content);
  }

  search.addEventListener("input", render);
  filter.addEventListener("change", render);
  render();
})();
