import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-gs-kinds { display: flex; flex-wrap: wrap; justify-content: center; gap: 0; margin-bottom: 22px; }
.gr-gs-kinds button { padding: 6px 18px; border: 0; background: none; color: var(--muted); font: inherit; font-weight: 800; cursor: pointer; }
.gr-gs-kinds button + button { border-inline-start: 1px solid var(--ink); }
.gr-gs-kinds button.is-on { color: var(--accent); text-decoration: underline 3px; text-underline-offset: 8px; }
.gr-gs { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 18px; }
.gr-gs-item { display: grid; gap: 6px; text-align: center; }
.gr-gs-item figure { aspect-ratio: 4 / 5; overflow: hidden; background: var(--soft); border-radius: 999px 999px 0 0; }
.gr-gs-item img { width: 100%; height: 100%; object-fit: cover; }
.gr-gs-item h3 { font-family: var(--display); font-size: 1.4rem; }
.gr-gs-item small { color: var(--muted); }
.gr-gs-item strong { font-family: Georgia, serif; }`;

export default class GroomShelf extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private kind = "";

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-groom-shelf", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), kind: localizedString(row.kind), price: numOf(row.price), image: row.image })).filter((row) => row.name);
    const kinds = [...new Set(items.map((row) => row.kind).filter(Boolean))];
    const shown = this.kind ? items.filter((row) => row.kind === this.kind) : items;
    return html`<section id="shop" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        ${items.length ? html`${kinds.length > 1 ? html`<div class="gr-gs-kinds gr-rev"><button type="button" class=${this.kind ? "" : "is-on"} @click=${() => { this.kind = ""; }}>${t({ ar: "الكل", en: "All" })}</button>${kinds.map((kind) => html`<button type="button" class=${this.kind === kind ? "is-on" : ""} @click=${() => { this.kind = kind; }}>${kind}</button>`)}</div>` : nothing}
        <div class="gr-gs">${shown.map((row, i) => html`<article class="gr-gs-item gr-rev" style=${`--i:${i % 4}`}><figure>${img(row.image, row.name)}</figure><h3>${row.name}</h3>${row.kind ? html`<small>${row.kind}</small>` : nothing}${row.price ? html`<strong>${priceText(row.price)}</strong>` : nothing}</article>`)}</div>
        <div style="text-align:center;margin-top:24px">${renderCta(cfg.button, String(cfg.url || ""))}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
