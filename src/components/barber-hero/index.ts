import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { rows, img, numOf, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-bh-in { display: grid; gap: 40px; align-items: center; }
@container (min-width: 940px) { .gr-bh-in { grid-template-columns: 1.1fr .9fr; min-height: 620px; } }
.gr-bh-copy { display: grid; gap: 16px; justify-items: start; }
.gr-bh-title { font-family: var(--display); font-size: clamp(2.8rem, 7vw, 5.4rem); line-height: 1.2; }
.gr-bh-title em { font-style: normal; color: var(--accent); }
.gr-bh-text { color: var(--ink-soft); max-width: 46ch; }
.gr-bh-list { display: flex; flex-wrap: wrap; gap: 0; }
.gr-bh-list span { padding: 2px 16px; font-weight: 700; }
.gr-bh-list span + span { border-inline-start: 1px solid var(--ink); }
.gr-bh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 16px; }
.gr-bh-buy strong { font-size: 1.7rem; font-family: Georgia, serif; }
.gr-bh-mirror { justify-self: center; width: min(100%, 400px); aspect-ratio: 3 / 4; padding: 14px; border-radius: 50%; background: linear-gradient(140deg, #e7c766, #9a7a1c, #e7c766, #8a6a14); box-shadow: 0 30px 60px -30px rgba(0,0,0,.6); }
.gr-bh-mirror figure { width: 100%; height: 100%; border-radius: 50%; overflow: hidden; background: var(--soft); box-shadow: inset 0 0 0 3px rgba(0,0,0,.3); }
.gr-bh-mirror img, .gr-bh-mirror .gr-ph { width: 100%; height: 100%; object-fit: cover; }`;

export default class BarberHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-barber-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const price = numOf(cfg.price);
    const list = rows<Record<string, any>>(cfg, "list").map((row) => localizedString(row.label)).filter(Boolean);
    return html`<section class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap gr-bh-in">
        <div class="gr-bh-copy gr-rev">
          ${localizedString(cfg.kicker) ? html`<p class="gr-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="gr-bh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="gr-bh-text">${localizedString(cfg.text)}</p>` : nothing}
          ${list.length ? html`<div class="gr-bh-list">${list.map((item) => html`<span>${item}</span>`)}</div>` : nothing}
          <div class="gr-bh-buy">${price ? html`<strong>${priceText(price)}</strong>` : nothing}${renderCta(cfg.button, String(cfg.url || ""))}</div>
        </div>
        <div class="gr-bh-mirror gr-rev" style="--i:1"><figure>${img(cfg.image, title)}</figure></div>
      </div>
    </section>`;
  }
}
