const concertPlaylists = [
  // 每場演出填入 id、title，並在 songIds 依曲目順序列出 songs.js 的影片版本 id。
];

function getKaraokePlaylists(type) {
  if (type === "concert") {
    const songsById = new Map(karaokeSongs.map(song => [song.id, song]));
    return concertPlaylists.map(({ id, title, songIds }) => ({
      id,
      title,
      type,
      tracks: songIds.filter(id => songsById.has(id)).map(id => [songsById.get(id)]),
    })).filter(playlist => playlist.tracks.length);
  }

  const albums = new Map();
  for (const song of karaokeSongs) {
    const title = song.album || "未分類";
    const trackId = song.trackId || song.id;
    if (!albums.has(title)) albums.set(title, new Map());
    const tracks = albums.get(title);
    if (!tracks.has(trackId)) tracks.set(trackId, []);
    tracks.get(trackId).push(song);
  }

  const trackNumber = versions => versions[0].trackNumber ?? Number.MAX_SAFE_INTEGER;
  return [...albums].map(([title, tracks]) => ({
    id: title,
    title,
    type: "album",
    tracks: [...tracks.values()]
      .map(versions => versions.sort(compareKaraokeVersions))
      .sort((first, second) => trackNumber(first) - trackNumber(second)),
  })).sort((first, second) => first.title.localeCompare(second.title, "zh-Hant"));
}

function karaokePracticeUrl(song, playlist, index, autoplay = false) {
  const query = new URLSearchParams({ song: song.id });
  if (playlist) {
    query.set("view", playlist.type);
    query.set("playlist", playlist.id);
    query.set("position", String(index + 1));
    if (autoplay) query.set("autoplay", "1");
  }
  return "practice.html?" + query;
}
