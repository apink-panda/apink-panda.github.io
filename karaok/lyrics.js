(() => {
  function clock(seconds) {
    return Math.floor(seconds / 60) + ":" + String(Math.floor(seconds % 60)).padStart(2, "0");
  }

  class KaraokeLyrics extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({ mode: "open" });
      root.innerHTML = `
        <style>
          :host { display: block; }
          section { text-align: center; padding: 14px; border: 1px solid #fff3; border-radius: 16px; background: var(--panel); }
          #time, #next { color: #ddd4f3; font-size: .875rem; }
          #current { display: inline-block; color: #fff; font-size: clamp(1.25rem, 4vw, 2rem); font-weight: 700; margin: 8px 0; }
          @supports (background-clip: text) {
            #current { background: linear-gradient(90deg, var(--accent) var(--progress, 0%), #fff var(--progress, 0%)); background-clip: text; color: transparent; }
          }
          #phonetic { color: var(--accent); font-size: 1.125rem; }
          #translation, #next { margin: 5px 0; }
          footer { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; margin-top: 12px; }
          #timing-controls { display: contents; }
          button { min-height: 36px; border: 1px solid #fff5; border-radius: 18px; background: #fff1; color: #fff; padding: 4px 12px; font: inherit; font-size: .875rem; cursor: pointer; }
          button:hover, button[aria-pressed="true"] { background: #fff2; }
          button:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
        </style>
        <section aria-label="同步歌詞">
          <div id="time"></div>
          <div id="current"></div>
          <div id="phonetic"></div>
          <div id="translation"></div>
          <div id="next"></div>
          <footer>
            <button id="phon" aria-pressed="true">空耳</button>
            <button id="trans" aria-pressed="true">繁中</button>
            <span id="timing-controls"></span>
          </footer>
        </section>`;
      this.parts = Object.fromEntries(["time", "current", "phonetic", "translation", "next"].map(id => [id, root.getElementById(id)]));
      this.defaultOffset = 0;
      this.offset = 0;
      for (const [id, part] of [["phon", "phonetic"], ["trans", "translation"]]) {
        const button = root.getElementById(id);
        button.onclick = () => {
          const target = this.parts[part];
          target.hidden = !target.hidden;
          button.setAttribute("aria-pressed", String(!target.hidden));
        };
      }
    }

    setSong(song, showTimingControls = false) {
      this.cues = song.cues;
      this.defaultOffset = Math.round((song.lyricOffsetSeconds ?? 0) * 1000);
      const root = this.shadowRoot;
      root.getElementById("timing-controls").innerHTML = showTimingControls ? `
        <button id="early">提前 0.1 秒</button>
        <button id="reset" title="恢復此版本的預設時間"></button>
        <button id="late">延後 0.1 秒</button>
      ` : "";
      this.offsetButton = root.getElementById("reset");
      if (this.offsetButton) {
        for (const [id, delta] of [["early", -100], ["reset", 0], ["late", 100]]) {
          root.getElementById(id).onclick = () => {
            this.setOffset(delta ? this.offset + delta : this.defaultOffset);
            this.update();
          };
        }
      }
      this.setOffset(this.defaultOffset);
      this.renderedCue = null;
      this.render(0);
    }

    setOffset(milliseconds) {
      this.offset = milliseconds;
      if (!this.offsetButton) return;
      const direction = milliseconds < 0 ? "提前 " : milliseconds > 0 ? "延後 " : "";
      const seconds = (Math.abs(milliseconds) / 1000).toLocaleString("zh-TW", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 3,
        useGrouping: false,
      });
      this.offsetButton.textContent = direction + seconds + " 秒";
    }

    update() {
      const seconds = this.player?.getCurrentTime();
      if (Number.isFinite(seconds)) this.render(seconds);
    }

    connectedCallback() {
      this.timer = setInterval(() => this.update(), 60);
    }

    disconnectedCallback() {
      clearInterval(this.timer);
    }

    render(seconds) {
      const t = seconds - this.offset / 1000;
      const index = this.cues.findLastIndex(cue => cue.start <= t);
      const cue = this.cues[index];
      const next = this.cues[index + 1];
      const end = cue && (cue.end ?? next?.start ?? cue.start + 4);
      const active = cue && t < end;
      const { time, current, phonetic, translation } = this.parts;
      const timestamp = clock(seconds);
      if (time.textContent !== timestamp) time.textContent = timestamp;
      const cueKey = index + ":" + Boolean(active);
      if (this.renderedCue !== cueKey) {
        this.renderedCue = cueKey;
        const waiting = this.cues.length ? "等待歌詞進場" : "歌詞待對時";
        current.textContent = active ? cue.text : index < 0 ? waiting : next ? "♪ 間奏 ♪" : "練唱結束";
        phonetic.textContent = active ? cue.phonetic || "" : "";
        translation.textContent = active ? cue.translation || "" : "";
        this.parts.next.textContent = next ? "接下來　" + next.text : "";
      }
      current.style.setProperty("--progress", active ? (100 * (t - cue.start) / (end - cue.start)) + "%" : "100%");
    }
  }

  customElements.define("karaoke-lyrics", KaraokeLyrics);
})();
