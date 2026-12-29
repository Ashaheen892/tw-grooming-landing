import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { lazyMode, sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-gb { display: flex; flex-wrap: wrap; justify-content: center; gap: 20px; }
.gr-gb-oval { display: grid; justify-items: center; align-content: center; gap: 6px; width: 170px; height: 120px; border-radius: 50%; border: 3px double var(--accent-2); color: var(--ink); text-align: center; }
.gr-gb-oval img { max-height: 40px; max-width: 110px; object-fit: contain; }
.gr-gb-oval span { font-family: var(--display); font-size: 1.4rem; }
.gr-gb-oval small { color: var(--muted); font-size: .74rem; }`;

export default class GroomBrands extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-groom-brands", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), note: localizedString(row.note), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading=${lazyMode()} />` : html`<span>${row.name}</span>`}${row.note ? html`<small>${row.note}</small>` : nothing}`;
    return html`<section id="brands" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="gr-gb">${items.map((row, at) => row.url
          ? html`<a class="gr-gb-oval gr-rev" style=${`--i:${at % 6}`} href=${row.url}>${inner(row)}</a>`
          : html`<div class="gr-gb-oval gr-rev" style=${`--i:${at % 6}`}>${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
