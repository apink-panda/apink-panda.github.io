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
            <button id="early">提前 0.1 秒</button>
            <button id="reset" title="重設歌詞時間">0.0 秒</button>
            <button id="late">延後 0.1 秒</button>
          </footer>
        </section>`;
      this.parts = Object.fromEntries(["time", "current", "phonetic", "translation", "next"].map(id => [id, root.getElementById(id)]));
      this.offset = 0;
      for (const [id, part] of [["phon", "phonetic"], ["trans", "translation"]]) {
        const button = root.getElementById(id);
        button.onclick = () => {
          const target = this.parts[part];
          target.hidden = !target.hidden;
          button.setAttribute("aria-pressed", String(!target.hidden));
        };
      }
      const reset = root.getElementById("reset");
      for (const [id, delta] of [["early", 1], ["reset", 0], ["late", -1]]) {
        root.getElementById(id).onclick = () => {
          this.offset = delta ? this.offset + delta : 0;
          const direction = this.offset > 0 ? "提前 " : this.offset < 0 ? "延後 " : "";
          reset.textContent = direction + (Math.abs(this.offset) / 10).toFixed(1) + " 秒";
          this.update();
        };
      }
    }

    setSong(song) {
      this.cues = song.cues;
      this.renderedCue = null;
      this.render(0);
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
      const t = Math.max(0, seconds + this.offset / 10);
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
