import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-ct { display: grid; gap: 0; max-width: 900px; margin-inline: auto; }
.gr-ct-row { display: grid; gap: 10px; padding: 26px 0; border-bottom: 1px solid var(--ink); }
@container (min-width: 760px) { .gr-ct-row { grid-template-columns: 200px 1fr; gap: 30px; } }
.gr-ct-row cite { font-family: var(--display); font-style: normal; font-size: 1.6rem; color: var(--accent); }
.gr-ct-row cite small { display: block; font-family: var(--sans); font-size: .8rem; color: var(--muted); }
.gr-ct-row p { font-family: Georgia, serif; font-size: 1.12rem; line-height: 1.9; }`;

export default class ChairTalk extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-chair-talk", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ text: localizedString(row.text), name: localizedString(row.name), product: localizedString(row.product) })).filter((row) => row.text);
    return html`<section id="reviews" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="gr-ct">${items.map((row, i) => html`<blockquote class="gr-ct-row gr-rev" style=${`--i:${i % 4}`}><cite>${row.name}${row.product ? html`<small>${row.product}</small>` : nothing}</cite><p>«${row.text}»</p></blockquote>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
