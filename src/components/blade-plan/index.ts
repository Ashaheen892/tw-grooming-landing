import { html, LitElement, nothing } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, numOf, localDigits, priceText } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-bp { display: grid; gap: 20px; padding: clamp(22px, 4vw, 40px); background: var(--card); border: 1px solid var(--ink); outline: 1px solid var(--ink); outline-offset: 5px; }
@container (min-width: 860px) { .gr-bp { grid-template-columns: 1fr 1fr; align-items: center; } }
.gr-bp label { display: grid; gap: 10px; font-weight: 700; }
.gr-bp input { accent-color: var(--accent); }
.gr-bp-every { display: flex; gap: 6px; margin-top: 14px; }
.gr-bp-every button { flex: 1; padding: 10px; border: 1px solid var(--ink); background: none; color: var(--ink); font: inherit; font-weight: 700; cursor: pointer; }
.gr-bp-every button.is-on { background: var(--accent); border-color: var(--accent); color: #fff; }
.gr-bp-out { display: grid; gap: 8px; text-align: center; }
.gr-bp-out b { font-family: Georgia, serif; font-size: 2.6rem; color: var(--accent); }
.gr-bp-out s { color: var(--muted); }
.gr-bp-out em { font-style: normal; padding: 6px 12px; background: var(--accent-2); color: #141414; font-weight: 800; justify-self: center; }`;

export default class BladePlan extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private shaves = 4;
  @state() private every = 1;

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-blade-plan", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const cartridge = numOf(cfg.cartridge_price, 12);
    const store = numOf(cfg.store_price, 22);
    const per = numOf(cfg.shaves_per_blade, 8);
    const months = [1, 2, 3];
    const bladesMonth = (this.shaves * 4.3) / per;
    const ours = Math.round(bladesMonth * cartridge);
    const theirs = Math.round(bladesMonth * store);
    const pack = Math.max(1, Math.round(bladesMonth * months[this.every - 1]));
    return html`<section id="blades" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        <div class="gr-bp gr-rev" aria-live="polite">
          <div>
            <label>${t({ ar: `تحلق ${localDigits(this.shaves)} مرات في الأسبوع`, en: `You shave ${this.shaves} times a week` })}<input type="range" min="1" max="7" .value=${String(this.shaves)} @input=${(e: Event) => { this.shaves = Number((e.target as HTMLInputElement).value); }} /></label>
            <div class="gr-bp-every" role="radiogroup">${months.map((m) => html`<button type="button" role="radio" aria-checked=${m === this.every ? "true" : "false"} class=${m === this.every ? "is-on" : ""} @click=${() => { this.every = m; }}>${t({ ar: m === 1 ? "كل شهر" : m === 2 ? "كل شهرين" : "كل ٣ أشهر", en: m === 1 ? "Monthly" : `Every ${m} months` })}</button>`)}</div>
          </div>
          <div class="gr-bp-out">
            <small>${t({ ar: `${localDigits(pack)} شفرات في كل شحنة`, en: `${pack} blades per delivery` })}</small>
            <b>${priceText(ours)}</b><small>${t({ ar: "شهرياً", en: "a month" })}</small>
            <s>${priceText(theirs)}</s>
            ${theirs > ours ? html`<em>${t({ ar: `توفّر ${localDigits(theirs - ours)} ر.س شهرياً`, en: `Save SAR ${theirs - ours} a month` })}</em>` : nothing}
            ${localizedString(cfg.note) ? html`<small>${localizedString(cfg.note)}</small>` : nothing}
            <div>${renderCta(cfg.button, String(cfg.url || ""))}</div>
          </div>
        </div>
      </div>
    </section>`;
  }
}
