import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { renderCta, schemeOf } from "../../utils/landing.js";
import { mount } from "../../utils/section.js";
import { sectionStyle } from "../../utils/styles.js";
import { img, numOf, priceText, rows } from "../../utils/ui.js";

const css = `.gr-sh { position: relative; overflow: hidden; }
.gr-sh-pole { height: 16px; background: repeating-linear-gradient(120deg, #b22222 0 22px, #f7f3ec 22px 44px, #1f3a6e 44px 66px, #f7f3ec 66px 88px); }
.gr-sh-in { display: grid; gap: clamp(26px, 4vw, 48px); padding-block: clamp(44px, 6vw, 84px); }
.gr-sh-shots { display: grid; grid-template-columns: 1.4fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; min-height: clamp(340px, 46vw, 560px); }
.gr-sh-shots figure { position: relative; overflow: hidden; background: var(--soft); }
.gr-sh-shots figure:first-child { grid-row: 1 / 3; }
.gr-sh-shots figure:only-child { grid-column: 1 / 3; }
.gr-sh-shots img, .gr-sh-shots .gr-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.gr-sh-copy { display: grid; align-content: center; gap: 18px; justify-items: start; }
.gr-sh-title { text-wrap: balance; font-family: var(--display); font-size: clamp(2.3rem, 5.4vw, 4rem); line-height: 1.25; }
.gr-sh-title em { font-style: normal; color: var(--accent); }
.gr-sh-text { color: var(--ink-soft); max-width: 48ch; }
.gr-sh-menu { width: 100%; padding: 18px 22px; border: 1px solid var(--ink); outline: 1px solid var(--ink); outline-offset: 4px; background: var(--card); }
.gr-sh-menu li { display: flex; align-items: baseline; gap: 12px; padding-block: 9px; }
.gr-sh-menu li + li { border-top: 1px dotted var(--muted); }
.gr-sh-menu i { flex: 1; border-bottom: 2px dotted var(--line); }
.gr-sh-menu b { font-size: 1.05rem; white-space: nowrap; }
.gr-sh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; margin-top: 8px; }
.gr-sh-buy small { color: var(--muted); }
@container (min-width: 940px) { .gr-sh-in { grid-template-columns: 1.15fr 1fr; align-items: center; } }`;

export default class ShopHero extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-shop-hero", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {
    const cfg = getConfig(this.config);
    const title = localizedString(cfg.title);
    const note = localizedString(cfg.note);
    const shots = rows<Record<string, any>>(cfg, "shots").map((row) => ({ image: row.image, alt: localizedString(row.alt) })).slice(0, 3);
    const menu = rows<Record<string, any>>(cfg, "menu").map((row) => ({ name: localizedString(row.name), price: numOf(row.price) })).filter((row) => row.name);
    return html`<section class=${`gr-root gr-sh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-sh-pole" aria-hidden="true"></div>
      <div class="gr-wrap gr-sh-in">
        <div class="gr-sh-copy gr-rev">
          ${localizedString(cfg.kicker) ? html`<p class="gr-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="gr-sh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="gr-sh-text">${localizedString(cfg.text)}</p>` : nothing}
          ${menu.length ? html`<ul class="gr-sh-menu">${menu.map((row) => html`<li><span>${row.name}</span><i></i>${row.price ? html`<b>${priceText(row.price)}</b>` : nothing}</li>`)}</ul>` : nothing}
          <div class="gr-sh-buy">${renderCta(cfg.button, String(cfg.url || ""))}${note ? html`<small>${note}</small>` : nothing}</div>
        </div>
        ${shots.length ? html`<div class="gr-sh-shots gr-rev" style="--i:1">${shots.map((row) => html`<figure>${img(row.image, row.alt || title)}</figure>`)}</div>` : nothing}
      </div>
    </section>`;
  }
}
