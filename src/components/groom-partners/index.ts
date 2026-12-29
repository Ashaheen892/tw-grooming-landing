import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, linkHref } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { lazyMode, sectionStyle } from "../../utils/styles.js";
import { rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-gp { display: grid; gap: 24px; }
@container (min-width: 880px) { .gr-gp { grid-template-columns: 1fr 1.4fr; align-items: center; } }
.gr-gp-plates { display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 12px; }
.gr-gp-plate { position: relative; display: grid; gap: 2px; padding: 18px 20px; background: linear-gradient(140deg, #e7c766, #b8932c); color: #141414; text-align: center; box-shadow: inset 0 0 0 3px rgba(0,0,0,.15); }
.gr-gp-plate::before, .gr-gp-plate::after { content: ""; position: absolute; top: 8px; width: 6px; height: 6px; border-radius: 50%; background: #5a4410; }
.gr-gp-plate::before { left: 8px; }
.gr-gp-plate::after { right: 8px; }
.gr-gp-plate img { max-height: 30px; width: auto; margin-inline: auto; }
.gr-gp-plate b { font-family: var(--display); font-size: 1.25rem; }
.gr-gp-plate small { font-size: .74rem; }`;

export default class GroomPartners extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-groom-partners", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ name: localizedString(row.name), role: localizedString(row.role), logo: String(row.logo || "").trim(), url: linkHref(row.url) }))
      .filter((row) => row.name || row.logo);
    const inner = (row: (typeof items)[number]) => html`${row.logo ? html`<img src=${row.logo} alt=${row.name} loading=${lazyMode()} />` : html`<b>${row.name}</b>`}${row.role ? html`<small>${row.role}</small>` : nothing}`;
    return html`<section id="partners" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap gr-gp">
        <div class="gr-rev">
          ${localizedString(cfg.kicker) ? html`<p class="gr-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          ${localizedString(cfg.title) ? html`<h2 class="gr-h2">${localizedString(cfg.title)}</h2>` : nothing}
          ${localizedString(cfg.text) ? html`<p class="gr-lead">${localizedString(cfg.text)}</p>` : nothing}
        </div>
        ${items.length ? html`<div class="gr-gp-plates gr-rev" style="--i:1">${items.map((row) => row.url
          ? html`<a class="gr-gp-plate" href=${row.url}>${inner(row)}</a>`
          : html`<div class="gr-gp-plate">${inner(row)}</div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
