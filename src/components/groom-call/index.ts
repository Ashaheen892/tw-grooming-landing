import { html, LitElement, nothing } from "lit";
import { property } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { emptyCopy } from "../../utils/ui.js";
import { contactActions } from "../../utils/contact.js";
import { mount } from "../../utils/section.js";

const css = `.gr-gc { position: relative; display: grid; gap: 22px; padding: clamp(28px, 5vw, 50px); padding-inline-start: clamp(50px, 7vw, 80px); background: var(--accent); color: #fff; }
.gr-gc::before { content: ""; position: absolute; top: 0; bottom: 0; inset-inline-start: 0; width: clamp(20px, 3vw, 30px); background: repeating-linear-gradient(45deg, #b22222 0 10px, #fff 10px 20px, #1f3a6e 20px 30px, #fff 30px 40px); }
@container (min-width: 820px) { .gr-gc { grid-template-columns: 1.1fr 1fr; align-items: center; } }
.gr-gc .gr-h2, .gr-gc .gr-kicker { color: inherit; }
.gr-gc-hours { margin-top: 8px; font-family: Georgia, serif; font-style: italic; color: #e7c766; }
.gr-gc-acts { display: grid; gap: 8px; }
.gr-gc-acts a { display: grid; gap: 2px; padding: 14px 18px; background: #fff; color: #141414; border-inline-start: 6px solid #e7c766; }
.gr-gc-acts small { color: var(--accent); font-weight: 700; font-size: .76rem; }
.gr-gc-acts b { overflow-wrap: anywhere; }`;

export default class GroomCall extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-groom-call", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const actions = contactActions(cfg);
    return html`<section id="contact" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)} aria-label=${localizedString(cfg.title) || t({ ar: "تواصل", en: "Contact" })}>
      <div class="gr-wrap">
        <div class="gr-gc gr-rev">
          <div>
            ${localizedString(cfg.kicker) ? html`<p class="gr-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
            ${localizedString(cfg.title) ? html`<h2 class="gr-h2">${localizedString(cfg.title)}</h2>` : nothing}
            ${localizedString(cfg.text) ? html`<p>${localizedString(cfg.text)}</p>` : nothing}
            ${localizedString(cfg.hours) ? html`<p class="gr-gc-hours">${localizedString(cfg.hours)}</p>` : nothing}
          </div>
          ${actions.length ? html`<div class="gr-gc-acts">${actions.map((item) => html`<a href=${item.href} target=${item.kind === "wa" ? "_blank" : "_self"} rel="noopener"><small>${item.kicker}</small><b>${item.value}</b></a>`)}</div>` : emptyCopy()}
        </div>
      </div>
    </section>`;
  }
}
