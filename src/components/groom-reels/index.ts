import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { lazyMode, sectionStyle } from "../../utils/styles.js";
import { heading, rows, localDigits, emptyCopy } from "../../utils/ui.js";
import { watchReels } from "../../utils/reels.js";
import { clipUrl, isFileClip, frameSrc } from "../../utils/video.js";
import { mount } from "../../utils/section.js";

const css = `.gr-rl-media { position: relative; overflow: hidden; background: #111; }
.gr-rl-media > video, .gr-rl-media > img, .gr-rl-media > iframe, .gr-rl-media > .gr-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; border: 0; }
.gr-rl-tap { position: absolute; z-index: 2; inset: 0; border: 0; background: transparent; cursor: pointer; }
.gr-rl-snd { position: absolute; z-index: 3; top: 10px; inset-inline-end: 10px; padding: 3px 10px; border-radius: 999px; background: rgba(0,0,0,.55); color: #fff; font-size: .7rem; pointer-events: none; }

.gr-rl-cp { display: grid; gap: 18px; justify-items: center; }
.gr-rl-tabs { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }
.gr-rl-tabs button { padding: 10px 18px; border: 2px solid var(--ink); border-radius: 4px; background: none; color: var(--ink); font-weight: 700; cursor: pointer; }
.gr-rl-tabs button.is-on { background: var(--ink); color: var(--page); }
.gr-rl-cp-in { display: grid; gap: 22px; align-items: end; width: 100%; max-width: 900px; }
@container (min-width: 760px) { .gr-rl-cp-in { grid-template-columns: 1fr 320px 1fr; } }
.gr-rl-cp-in .gr-rl-media { aspect-ratio: 9 / 16; border: 3px solid var(--ink); }
.gr-rl-cp-side { display: grid; gap: 8px; padding-bottom: 20px; }
.gr-rl-cp-side.is-end { text-align: end; }
.gr-rl-cp-side b { font-family: var(--display); font-size: 1.6rem; }
.gr-rl-cp-side small { color: var(--muted); }
.gr-rl-cp-side span { font-family: var(--display); font-size: 4rem; line-height: 1; color: var(--accent); opacity: .5; }`;

export default class GroomReels extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private active = -1;
  @state() private opened: number[] = [];
  @state() private at = 0;
  private stopReels = () => {};
  protected updated() {
    this.stopReels();
    this.stopReels = watchReels(this);
  }
  private tap(index: number, video: string) {
    this.at = index;
    if (!video) return;
    if (!isFileClip(video)) {
      if (!this.opened.includes(index)) this.opened = [...this.opened, index];
      return;
    }
    this.active = this.active === index ? -1 : index;
    this.querySelectorAll<HTMLVideoElement>("video[data-reel]").forEach((el) => {
      const mine = Number(el.dataset.reel) === this.active;
      el.muted = !mine;
      if (mine) void el.play().catch(() => undefined);
    });
  }
  private media(clip: { video: string; poster: string; name: string }, index: number) {
    const file = clip.video && isFileClip(clip.video);
    const frame = clip.video && !file && this.opened.includes(index);
    return html`${file
      ? html`<video data-reel=${index} src=${clip.video} poster=${clip.poster || nothing} muted loop playsinline preload="metadata" aria-label=${clip.name}></video>`
      : frame
        ? html`<iframe src=${frameSrc(clip.video)} title=${clip.name} allow="autoplay; encrypted-media; picture-in-picture"></iframe>`
        : clip.poster ? html`<img src=${clip.poster} alt=${clip.name} loading=${lazyMode()} />` : html`<span class="gr-ph"></span>`}
      ${frame ? nothing : html`<button type="button" class="gr-rl-tap" aria-label=${file ? (this.active === index ? t({ ar: "كتم الصوت", en: "Mute" }) : t({ ar: "تشغيل بالصوت", en: "Play with sound" })) : t({ ar: "تشغيل الفيديو", en: "Play video" })} @click=${() => this.tap(index, clip.video)}></button>`}
      ${clip.video && !frame ? html`<span class="gr-rl-snd" aria-hidden="true">${file && this.active === index ? t({ ar: "بالصوت", en: "Sound on" }) : t({ ar: "▶ اضغط للصوت", en: "▶ Tap for sound" })}</span>` : nothing}`;
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-groom-reels", css);
  }

  disconnectedCallback() {
    this.stop();
    this.stopReels();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const clips = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ video: clipUrl(row.video), poster: String(row.poster || "").trim(), name: localizedString(row.name), detail: localizedString(row.detail), button: localizedString(row.button), url: String(row.url || "").trim() }))
      .filter((row) => row.video || row.poster);
    const at = Math.min(this.at, Math.max(0, clips.length - 1));
    void at;

    const clip = clips[at];
    return html`<section id="reels" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        ${clip ? html`<div class="gr-rl-cp">
          <div class="gr-rl-tabs gr-rev" role="tablist">${clips.map((row, i) => html`<button type="button" role="tab" aria-selected=${i === at ? "true" : "false"} class=${i === at ? "is-on" : ""} @click=${() => { this.at = i; this.active = -1; }}>${row.name}</button>`)}</div>
          <div class="gr-rl-cp-in gr-rev" style="--i:1">
            <div class="gr-rl-cp-side"><span>${localDigits(String(at + 1).padStart(2, "0"))}</span><b>${clip.name}</b></div>
            <div class="gr-rl-media">${this.media(clip, at)}</div>
            <div class="gr-rl-cp-side is-end">${clip.detail ? html`<small>${clip.detail}</small>` : nothing}${clip.button ? renderCta(clip.button, clip.url) : nothing}</div>
          </div>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
