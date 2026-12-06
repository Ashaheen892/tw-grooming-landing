import { html, LitElement } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-fq { max-width: 860px; margin-inline: auto; display: grid; border-top: 3px double var(--ink); }
.gr-fq details { border-bottom: 1px solid var(--ink); }
.gr-fq summary { list-style: none; display: flex; justify-content: space-between; align-items: center; gap: 14px; padding: 18px 4px; cursor: pointer; font-weight: 700; }
.gr-fq summary::-webkit-details-marker { display: none; }
.gr-fq summary::after { content: "✂"; flex: none; color: var(--accent-2); font-size: 1.2rem; transition: transform .3s; }
.gr-fq details[open] summary::after { transform: rotate(-90deg); color: var(--accent); }
.gr-fq p { padding: 0 4px 20px; color: var(--ink-soft); }`;

export default class GroomFaq extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-groom-faq", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items")
      .map((row) => ({ q: localizedString(row.q), a: localizedString(row.a) }))
      .filter((row) => row.q);
    return html`<section id="faq" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="gr-fq">${items.map((row, at) => html`<details class="gr-rev" style=${`--i:${at % 4}`} ?open=${at === 0}>
          <summary>${row.q}</summary>
          <p>${row.a}</p>
        </details>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
