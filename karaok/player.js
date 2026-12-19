(() => {
  const songId = new URLSearchParams(location.search).get("song");
  const song = karaokeSongs.find(entry => entry.id === songId);
  if (!song) {
    document.getElementById("missing").hidden = false;
    return;
  }

  document.title = [song.title, song.version, "Apink Panda 卡拉 OK"].filter(Boolean).join("｜");
  document.getElementById("song-title").textContent = song.title;
  document.getElementById("song-meta").textContent = [song.artist, song.album, song.version].filter(Boolean).join(" · ");

  const versions = song.trackId ? karaokeSongs.filter(entry => entry.trackId === song.trackId) : [song];
  if (versions.length > 1) {
    const nav = document.getElementById("practice-versions");
    for (const version of versions) {
      const link = document.createElement("a");
      link.href = "practice.html?song=" + encodeURIComponent(version.id);
      link.textContent = version.version || "練唱版";
      if (version.id === song.id) link.setAttribute("aria-current", "page");
      nav.append(link);
    }
    nav.hidden = false;
  }

  for (const [key, color] of Object.entries(song.theme || {})) {
    if (["glow", "background", "panel", "accent"].includes(key) && /^#[0-9a-f]{6}$/i.test(color)) {
      document.documentElement.style.setProperty("--" + key, color);
    }
  }
  document.getElementById("youtube-link").href = "https://www.youtube.com/watch?v=" + song.youtubeId;

  const practice = document.getElementById("practice");
  const lyrics = song.cues.length ? document.createElement("karaoke-lyrics") : null;
  if (lyrics) {
    if (song.timingNote) {
      const note = document.getElementById("timing-note");
      note.textContent = song.timingNote;
      note.hidden = false;
    }
    lyrics.setSong(song);
    practice.append(lyrics);
  } else {
    document.getElementById("pending-lyrics").hidden = false;
  }
  practice.hidden = false;

  const iframe = document.getElementById("youtube-player");
  iframe.title = [song.title, song.version, "YouTube"].filter(Boolean).join(" · ");
  const status = document.getElementById("status");
  const embedUrl = new URL("https://www.youtube.com/embed/" + song.youtubeId);
  embedUrl.searchParams.set("enablejsapi", "1");
  embedUrl.searchParams.set("playsinline", "1");

  const isWebPage = ["http:", "https:"].includes(window.location.protocol);
  if (isWebPage) embedUrl.searchParams.set("origin", window.location.origin);
  iframe.src = embedUrl.href;

  if (!isWebPage) {
    status.textContent = "請透過網站網址開啟此頁，以使用 YouTube 播放器。";
    return;
  }

  const waiting = window.setTimeout(() => {
    status.textContent = "仍在等待 YouTube 播放器。若畫面沒有載入，請確認網路後重新整理。";
  }, 12000);

  window.onYouTubeIframeAPIReady = () => {
    new window.YT.Player(iframe, {
      events: {
        onReady(event) {
          window.clearTimeout(waiting);
          if (lyrics) {
            lyrics.player = event.target;
            lyrics.update();
          }
          status.textContent = "";
        },
        onError(event) {
          window.clearTimeout(waiting);
          const messages = {
            100: "YouTube 影片已移除或設為私人。",
            101: "這支影片已停用內嵌播放，請使用 YouTube 連結。",
            150: "這支影片已停用內嵌播放，請使用 YouTube 連結。",
            153: "YouTube 無法識別此網頁。請確認瀏覽器允許傳送網站來源，或直接在 YouTube 開啟。",
          };
          status.textContent = messages[event.data] || "YouTube 無法播放這支影片，請重新整理。";
        },
      },
    });
  };

  const api = document.createElement("script");
  api.src = "https://www.youtube.com/iframe_api";
  api.onerror = () => {
    window.clearTimeout(waiting);
    status.textContent = "YouTube 播放器載入失敗，請確認網路後重新整理。";
  };
  document.head.append(api);
})();
