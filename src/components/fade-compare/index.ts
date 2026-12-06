import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, img } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-fc { position: relative; max-width: 820px; margin-inline: auto; aspect-ratio: 16 / 10; overflow: hidden; background: var(--soft); border: 8px solid var(--ink); }
.gr-fc figure { position: absolute; inset: 0; }
.gr-fc img, .gr-fc .gr-ph { width: 100%; height: 100%; object-fit: cover; }
.gr-fc-after { clip-path: inset(0 0 0 var(--cut)); }
.gr-fc-line { position: absolute; top: 0; bottom: 0; left: var(--cut); width: 4px; margin-left: -2px; background: repeating-linear-gradient(45deg, #b22222 0 10px, #fff 10px 20px, #1f3a6e 20px 30px, #fff 30px 40px); pointer-events: none; }
.gr-fc input { position: absolute; inset: 0; width: 100%; height: 100%; opacity: 0; cursor: ew-resize; }
.gr-fc-tag { position: absolute; bottom: 12px; padding: 4px 12px; background: rgba(20,20,20,.8); color: #fff; font-weight: 700; font-size: .84rem; pointer-events: none; }
.gr-fc-tag.is-a { left: 12px; }
.gr-fc-tag.is-b { right: 12px; }`;

export default class FadeCompare extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private cut = 50;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-fade-compare", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    return html`<section id="results" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        <div class="gr-fc gr-rev" style=${`--cut:${this.cut}%`} dir="ltr">
          <figure>${img(cfg.before, localizedString(cfg.before_label))}</figure>
          <figure class="gr-fc-after">${img(cfg.after, localizedString(cfg.after_label))}</figure>
          <span class="gr-fc-line" aria-hidden="true"></span>
          <span class="gr-fc-tag is-a">${localizedString(cfg.before_label)}</span><span class="gr-fc-tag is-b">${localizedString(cfg.after_label)}</span>
          <input type="range" min="0" max="100" .value=${String(this.cut)} aria-label=${t({ ar: "قارن قبل وبعد", en: "Compare before and after" })} @input=${(e: Event) => { this.cut = Number((e.target as HTMLInputElement).value); }} />
        </div>
      </div>
    </section>`;
  }
}
