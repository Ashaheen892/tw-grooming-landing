import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, flag, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, localDigits } from "../../utils/ui.js";
import { partsOf, parseEnd } from "../../utils/clock.js";
import { mount } from "../../utils/section.js";

const css = `.gr-of-pop { position: fixed; inset: 0; z-index: 130; display: grid; place-items: center; padding: 20px; background: rgba(10,10,14,.6); animation: gr-ofin .35s ease; }
@keyframes gr-ofin { from { opacity: 0; } }
.gr-of-popin { position: relative; width: min(94vw, 760px); max-height: 92vh; overflow: auto; }
.gr-of-x { position: absolute; z-index: 6; top: 10px; inset-inline-end: 10px; width: 38px; height: 38px; border: 0; border-radius: 50%; background: #fff; color: #222; font-size: 1rem; cursor: pointer; box-shadow: 0 6px 14px -8px rgba(0,0,0,.5); }
.gr-of-code { display: flex; flex-wrap: wrap; align-items: stretch; gap: 0; width: fit-content; max-width: 100%; }
.gr-of-code code { padding: 10px 18px; font: 800 1.15rem/1.4 ui-monospace, monospace; letter-spacing: .14em; }
.gr-of-code button { padding: 10px 16px; border: 0; font: inherit; font-weight: 700; cursor: pointer; }
.gr-of-time b { font-variant-numeric: tabular-nums; }
.gr-of-note { display: block; opacity: .75; font-size: .76rem; }
.gr-of-pic img, .gr-of-pic .gr-ph { width: 100%; height: 100%; object-fit: cover; }

.gr-of-card { position: relative; display: grid; gap: 22px; align-items: center; max-width: 880px; margin-inline: auto; padding: clamp(36px, 5vw, 54px) clamp(28px, 4vw, 50px); background: #fbf9f5; color: #141414; border: 2px solid #141414; outline: 6px solid #fbf9f5; box-shadow: 0 0 0 8px #141414; }
@container (min-width: 760px) { .gr-of-card { grid-template-columns: auto 1fr 180px; } }
.gr-of-corners { position: absolute; inset: 10px; pointer-events: none; }
.gr-of-corners i { position: absolute; width: 26px; height: 26px; border: 3px solid #c9a227; }
.gr-of-corners i:nth-child(1) { top: 0; left: 0; border-right: 0; border-bottom: 0; }
.gr-of-corners i:nth-child(2) { top: 0; right: 0; border-left: 0; border-bottom: 0; }
.gr-of-corners i:nth-child(3) { bottom: 0; left: 0; border-right: 0; border-top: 0; }
.gr-of-corners i:nth-child(4) { bottom: 0; right: 0; border-left: 0; border-top: 0; }
.gr-of-big { font-family: Georgia, serif; font-size: clamp(3.6rem, 9vw, 5.4rem); line-height: 1; color: #b22222; }
.gr-of-body { display: grid; gap: 10px; justify-items: start; }
.gr-of-kick { font-family: Georgia, serif; font-style: italic; color: #80786d; }
.gr-of-title { font-family: var(--display); font-weight: 400; font-size: clamp(1.9rem, 4.4vw, 2.8rem); line-height: 1.3; }
.gr-of-code { border: 1px solid #141414; outline: 1px solid #141414; outline-offset: 3px; }
.gr-of-code code { color: #141414; }
.gr-of-code button { background: #141414; color: #e7c766; }
.gr-of-pic { aspect-ratio: 3 / 4; border-radius: 50%; overflow: hidden; box-shadow: 0 0 0 6px #c9a227; }`;

export default class GroomOffer extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private copied = false;
  @state() private pop = false;
  @state() private tick = 0;
  private timers: number[] = [];
  protected firstUpdated() {
    const cfg = getConfig(this.config);
    const key = "gr-offer-seen";
    if (parseEnd(cfg.ends)) this.timers.push(window.setInterval(() => { if (!this.isConnected) return this.clear(); this.tick++; }, 1000));
    let editing = document.documentElement.dataset.lpEditing === "1";
    try { if (window.self !== window.top) editing = true; } catch { editing = true; }
    let seen = false;
    try { seen = sessionStorage.getItem(key) === "1"; } catch { seen = false; }
    if (flag(cfg.popup) && !editing && !seen) {
      this.timers.push(window.setTimeout(() => {
        if (!this.isConnected) return;
        this.pop = true;
        try { sessionStorage.setItem(key, "1"); } catch { /* storage blocked */ }
      }, Math.max(1, numOf(cfg.delay, 8)) * 1000));
    }
  }
  private clear() {
    this.timers.forEach((id) => { window.clearInterval(id); window.clearTimeout(id); });
    this.timers = [];
  }
  private async copy(code: string) {
    try { await navigator.clipboard.writeText(code); } catch {
      const area = document.createElement("textarea");
      area.value = code; document.body.appendChild(area); area.select();
      try { document.execCommand("copy"); } catch { /* ignore */ }
      area.remove();
    }
    this.copied = true;
    window.setTimeout(() => { this.copied = false; }, 1800);
  }

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-groom-offer", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    void this.tick;
    const code = String(cfg.code || "").trim();
    const end = parseEnd(cfg.ends);
    const p = end ? partsOf(end) : null;
    const card = (inPop: boolean) => html`<div class=${`gr-of-card ${inPop ? "is-pop" : "gr-rev"}`}>
      <span class="gr-of-corners" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      ${localizedString(cfg.percent) ? html`<p class="gr-of-big">${localizedString(cfg.percent)}</p>` : nothing}
      <div class="gr-of-body">
        ${localizedString(cfg.kicker) ? html`<p class="gr-of-kick">${localizedString(cfg.kicker)}</p>` : nothing}
        ${localizedString(cfg.title) ? html`<h2 class="gr-of-title">${localizedString(cfg.title)}</h2>` : nothing}
        ${localizedString(cfg.text) ? html`<p class="gr-of-text">${localizedString(cfg.text)}</p>` : nothing}
        ${code ? html`<div class="gr-of-code"><code>${code}</code><button type="button" @click=${() => this.copy(code)}>${this.copied ? t({ ar: "تم النسخ ✓", en: "Copied ✓" }) : t({ ar: "انسخ الكود", en: "Copy code" })}</button></div>` : nothing}
        ${p && !p.over ? html`<p class="gr-of-time" role="timer">${t({ ar: "ينتهي خلال", en: "Ends in" })} <b>${localDigits(p.d)}</b>${t({ ar: "ي", en: "d" })} <b>${localDigits(String(p.h).padStart(2, "0"))}</b>:<b>${localDigits(String(p.m).padStart(2, "0"))}</b>:<b>${localDigits(String(p.s).padStart(2, "0"))}</b></p>` : nothing}
        ${renderCta(cfg.button, String(cfg.url || ""))}
        ${localizedString(cfg.note) ? html`<small class="gr-of-note">${localizedString(cfg.note)}</small>` : nothing}
      </div>
      ${cfg.image ? html`<figure class="gr-of-pic">${img(cfg.image, localizedString(cfg.title))}</figure>` : nothing}
    </div>`;
    return html`<section id="offer" class=${`gr-root gr-sec gr-of ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">${card(false)}</div>
      ${this.pop ? html`<div class="gr-of-pop" role="dialog" aria-modal="true" aria-label=${localizedString(cfg.title)} @click=${(e: Event) => { if (e.target === e.currentTarget) this.pop = false; }}>
        <div class="gr-of-popin"><button type="button" class="gr-of-x" aria-label=${t({ ar: "إغلاق", en: "Close" })} @click=${() => { this.pop = false; }}>✕</button>${card(true)}</div>
      </div>` : nothing}
    </section>`;
  }
}
