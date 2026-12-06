import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, img, numOf, linesOf, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-bs-faces { display: flex; flex-wrap: wrap; justify-content: center; gap: 14px; margin-bottom: 24px; }
.gr-bs-faces button { display: grid; justify-items: center; gap: 8px; padding: 10px; border: 0; background: none; color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.gr-bs-faces button i { width: 54px; height: 66px; border: 3px solid currentColor; border-radius: var(--r); }
.gr-bs-faces button.is-on { color: var(--accent); }
.gr-bs { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; }
.gr-bs-card { display: grid; gap: 10px; padding: 14px 14px 20px; background: var(--card); border-top: 4px solid var(--accent-2); }
.gr-bs-card figure { aspect-ratio: 4 / 3; overflow: hidden; background: var(--soft); }
.gr-bs-card img { width: 100%; height: 100%; object-fit: cover; }
.gr-bs-card h3 { font-family: var(--display); font-size: 1.6rem; }
.gr-bs-card p { color: var(--ink-soft); font-size: .95rem; }`;

export default class BeardStyles extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private face = 0;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-beard-styles", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const shapes = ["50%", "16px", "50% 50% 40% 40% / 60% 60% 40% 40%", "40% 40% 50% 50% / 30% 30% 70% 70%"];
    const faces = linesOf(localizedString(cfg.faces));
    const items = rows<Record<string, any>>(cfg, "items").map((row) => ({ name: localizedString(row.name), text: localizedString(row.text), face: numOf(row.face, 1) - 1, image: row.image })).filter((row) => row.name);
    const shown = items.filter((row) => row.face === this.face);
    return html`<section id="beards" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        ${faces.length ? html`<div class="gr-bs-faces gr-rev" role="radiogroup">${faces.map((name, i) => html`<button type="button" role="radio" aria-checked=${i === this.face ? "true" : "false"} class=${i === this.face ? "is-on" : ""} @click=${() => { this.face = i; }}><i style=${`--r:${shapes[i % shapes.length]}`} aria-hidden="true"></i>${name}</button>`)}</div>` : nothing}
        ${shown.length ? html`<div class="gr-bs" aria-live="polite">${shown.map((row, i) => html`<article class="gr-bs-card gr-rev" style=${`--i:${i}`}><figure>${img(row.image, row.name)}</figure><h3>${row.name}</h3><p>${row.text}</p></article>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
