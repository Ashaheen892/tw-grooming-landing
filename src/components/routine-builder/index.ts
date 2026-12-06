import { html, LitElement } from "lit";
import { property, state } from "lit/decorators.js";
import { getConfig, localizedString, t } from "../../utils/config.js";
import { schemeOf, renderCta } from "../../utils/landing.js";
import { sectionStyle } from "../../utils/styles.js";
import { heading, rows, numOf, localDigits, priceText, emptyCopy } from "../../utils/ui.js";
import { mount } from "../../utils/section.js";

const css = `.gr-rb-time { display: inline-flex; margin-bottom: 20px; border: 2px solid var(--ink); }
.gr-rb-time button { padding: 10px 22px; border: 0; background: none; color: var(--ink); font: inherit; font-weight: 800; cursor: pointer; }
.gr-rb-time button.is-on { background: var(--ink); color: var(--page); }
.gr-rb { display: grid; gap: 22px; }
@container (min-width: 880px) { .gr-rb { grid-template-columns: 1fr 280px; align-items: start; } }
.gr-rb-steps { display: grid; gap: 0; counter-reset: st; }
.gr-rb-step { display: grid; grid-template-columns: 44px 1fr auto; gap: 14px; align-items: center; padding: 16px 0; border-bottom: 1px solid var(--line); counter-increment: st; cursor: pointer; }
.gr-rb-step::before { content: counter(st, upper-roman); font-family: Georgia, serif; font-size: 1.4rem; color: var(--accent-2); text-align: center; }
.gr-rb-step small { display: block; color: var(--muted); }
.gr-rb-step input { width: 22px; height: 22px; accent-color: var(--accent); }
.gr-rb-sum { position: sticky; top: 100px; display: grid; gap: 10px; padding: 22px; background: var(--ink); color: var(--page); border-top: 8px solid; border-image: repeating-linear-gradient(45deg, #b22222 0 10px, #fff 10px 20px, #1f3a6e 20px 30px, #fff 30px 40px) 1; }
.gr-rb-sum strong { font-family: Georgia, serif; font-size: 1.8rem; color: var(--accent-2); }`;

export default class RoutineBuilder extends LitElement {
  @property({ type: Object }) config?: Record<string, any>;
  private stop = () => {};
  @state() private time = 0;
  @state() private take: Record<string, boolean> = {};

  protected createRenderRoot() {
    return this;
  }

  connectedCallback() {
    super.connectedCallback();
    this.stop = mount(this, "gr-routine-builder", css);
  }

  disconnectedCallback() {
    this.stop();
    super.disconnectedCallback();
  }

  render() {

    const cfg = getConfig(this.config);
    const items = rows<Record<string, any>>(cfg, "items").map((row, i) => ({ key: String(i), name: localizedString(row.name), step: localizedString(row.step), when: String(row.when || "both"), price: numOf(row.price) })).filter((row) => row.name);
    const when = this.time === 0 ? "am" : "pm";
    const shown = items.filter((row) => row.when === when || row.when === "both");
    const picked = items.filter((row) => this.take[row.key]);
    const total = picked.reduce((sum, row) => sum + row.price, 0);
    return html`<section id="routine" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        <div class="gr-rb-time gr-rev" role="tablist"><button type="button" role="tab" aria-selected=${this.time === 0 ? "true" : "false"} class=${this.time === 0 ? "is-on" : ""} @click=${() => { this.time = 0; }}>${t({ ar: "الصباح", en: "Morning" })}</button><button type="button" role="tab" aria-selected=${this.time === 1 ? "true" : "false"} class=${this.time === 1 ? "is-on" : ""} @click=${() => { this.time = 1; }}>${t({ ar: "المساء", en: "Evening" })}</button></div>
        ${shown.length ? html`<div class="gr-rb">
          <div class="gr-rb-steps gr-rev">${shown.map((row) => html`<label class="gr-rb-step"><span><b>${row.step}</b><small>${row.name} · ${priceText(row.price)}</small></span><input type="checkbox" .checked=${!!this.take[row.key]} @change=${(e: Event) => { this.take = { ...this.take, [row.key]: (e.target as HTMLInputElement).checked }; }} /></label>`)}</div>
          <aside class="gr-rb-sum gr-rev" style="--i:1" aria-live="polite"><b>${t({ ar: `${localDigits(picked.length)} منتجات في روتينك`, en: `${picked.length} products in your routine` })}</b><strong>${priceText(total)}</strong>${renderCta(cfg.button, String(cfg.url || ""), "light")}</aside>
        </div>` : emptyCopy()}
      </div>
    </section>`;
  }
}
