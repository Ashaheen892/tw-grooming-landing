var __defProp = Object.defineProperty;
var __name = (target, value) => __defProp(target, "name", { value, configurable: !0 });
import { nothing, html, LitElement } from "lit";
import { property } from "lit/decorators.js";
function getConfig(raw) {
  return raw ? raw.component && typeof raw.component == "object" ? raw.component : raw : {};
}
__name(getConfig, "getConfig");
function getLocale() {
  var _a, _b, _c;
  const lang = ((_c = (_b = (_a = window.Salla) == null ? void 0 : _a.lang) == null ? void 0 : _b.getLocale) == null ? void 0 : _c.call(_b)) || document.documentElement.lang || "ar";
  return String(lang).toLowerCase().startsWith("en") ? "en" : "ar";
}
__name(getLocale, "getLocale");
function localizedString(value) {
  if (value == null || value === "") return "";
  if (typeof value == "string") return value;
  if (typeof value == "object") {
    const obj = value, text = obj[getLocale()] || obj.ar || obj.en;
    return typeof text == "string" ? text : "";
  }
  return String(value);
}
__name(localizedString, "localizedString");
function t(strings) {
  return getLocale() === "ar" ? strings.ar : strings.en;
}
__name(t, "t");
function unwrapValue(value) {
  var _a;
  return Array.isArray(value) ? unwrapValue(((_a = value[0]) == null ? void 0 : _a.value) ?? value[0] ?? "") : value && typeof value == "object" && "value" in value ? value.value : value ?? "";
}
__name(unwrapValue, "unwrapValue");
function getCollectionItems(items, prefix) {
  return Array.isArray(items) ? items.map((item) => {
    if (!item || typeof item != "object") return {};
    const normalized = {};
    for (const [key, val] of Object.entries(item))
      normalized[key.startsWith(`${prefix}.`) ? key.slice(prefix.length + 1) : key] = val;
    return normalized;
  }) : [];
}
__name(getCollectionItems, "getCollectionItems");
function watchLocale(host) {
  const update = /* @__PURE__ */ __name(() => host.requestUpdate(), "update");
  return window.addEventListener("language-changed", update), () => window.removeEventListener("language-changed", update);
}
__name(watchLocale, "watchLocale");
function salla() {
  return window.Salla;
}
__name(salla, "salla");
function landingSettings() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("theme.settings")) || {};
}
__name(landingSettings, "landingSettings");
function isLandingPage() {
  var _a, _b;
  return ((_b = (_a = salla()) == null ? void 0 : _a.config) == null ? void 0 : _b.get("page.is_landing_page")) === !0;
}
__name(isLandingPage, "isLandingPage");
function pageMode() {
  var _a;
  const value = landingSettings().page_for_product;
  return typeof value == "boolean" || value == null ? value === !1 ? "promotion" : "product" : typeof value == "string" ? value === "promotion" ? "promotion" : "product" : Array.isArray(value) && ((_a = value[0]) == null ? void 0 : _a.value) === "promotion" ? "promotion" : "product";
}
__name(pageMode, "pageMode");
function landingProductId() {
  var _a, _b;
  if (!isLandingPage() || pageMode() !== "product") return null;
  const id = (_b = (_a = landingSettings().product) == null ? void 0 : _a.value) == null ? void 0 : _b[0];
  return id ? String(id) : null;
}
__name(landingProductId, "landingProductId");
function money(amount) {
  var _a;
  const api = window.Salla, raw = api != null && api.money ? String(api.money(amount)) : String(amount);
  if (!/[<&]/.test(raw)) return raw;
  const riyal = /sicon-sar/.test(raw), label = raw.replace(/<[^>]*>/g, " ").replace(/&#?\w+;/g, " ").replace(/\s+/g, " ").trim();
  return riyal ? `${label} ${(_a = document.documentElement.lang) != null && _a.startsWith("en") ? "SAR" : "ر.س"}` : label;
}
__name(money, "money");
function mainButton() {
  const settings = landingSettings();
  return { text: String(settings.main_btn_text || ""), url: String(settings.main_btn_url || "") };
}
__name(mainButton, "mainButton");
function openCheckout() {
  const checkout = document.querySelector(".s-block--fast-checkout"), layout = checkout == null ? void 0 : checkout.getAttribute("data-layout");
  if (window.innerWidth < 1024 || layout === "side-drawer" || !checkout) {
    window.dispatchEvent(new CustomEvent("open-checkout-drawer"));
    return;
  }
  checkout.scrollIntoView({ behavior: "smooth", block: "center" });
}
__name(openCheckout, "openCheckout");
function renderCta(labelValue, fallbackUrl = "", tone = "solid") {
  const label = localizedString(labelValue).trim();
  if (!label) return nothing;
  const cls = tone === "ghost" ? "gr-btn ghost" : tone === "light" ? "gr-btn light" : "gr-btn", productPage = !!landingProductId(), demo = !isLandingPage();
  if (productPage || demo && !fallbackUrl)
    return html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
  const href = (isLandingPage() && pageMode() === "promotion" ? mainButton().url : "") || fallbackUrl;
  return href ? html`<a class=${cls} href=${href}>${label}</a>` : html`<button type="button" class=${cls} @click=${() => openCheckout()}>${label}</button>`;
}
__name(renderCta, "renderCta");
function schemeOf(cfg) {
  const scheme = String(unwrapValue(cfg.color_scheme) || "auto");
  return scheme === "dark" ? "gr-dark" : scheme === "light" ? "gr-light" : "gr-auto";
}
__name(schemeOf, "schemeOf");
function markEditing() {
  var _a, _b;
  const root = document.documentElement, read = /* @__PURE__ */ __name(() => {
    var _a2, _b2;
    let on = !0;
    try {
      const salla2 = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla2 == null ? void 0 : salla2.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
    } catch {
      on = !0;
    }
    root.dataset.lpEditing = on ? "1" : "0";
  }, "read");
  if (!root.dataset.lpEditing) {
    read();
    try {
      (_b = (_a = window.Salla) == null ? void 0 : _a.onReady) == null || _b.call(_a, read);
    } catch {
    }
  }
}
__name(markEditing, "markEditing");
function lazyMode() {
  return document.documentElement.dataset.lpEditing === "0" ? "lazy" : "eager";
}
__name(lazyMode, "lazyMode");
function markOnPrimary() {
  const root = document.documentElement, css2 = getComputedStyle(root);
  if (css2.getPropertyValue("--color-primary-reverse").trim() || !css2.getPropertyValue("--color-primary").trim()) return;
  const probe = document.createElement("i");
  probe.style.cssText = "display:none;color:var(--color-primary)", root.appendChild(probe);
  const [r, g, b] = (getComputedStyle(probe).color.match(/[\d.]+/g) || ["0", "0", "0"]).map(Number);
  probe.remove(), root.style.setProperty("--gr-on-primary", (r * 299 + g * 587 + b * 114) / 1e3 > 150 ? "#1a1a1a" : "#ffffff");
}
__name(markOnPrimary, "markOnPrimary");
function injectStyles(id, css2) {
  markEditing(), markOnPrimary();
  let style = document.getElementById(id);
  style || (style = document.createElement("style"), style.id = id, document.head.appendChild(style)), style.textContent !== css2 && (style.textContent = css2);
}
__name(injectStyles, "injectStyles");
const KIT_FONT = "https://fonts.googleapis.com/css2?family=Blaka+Ink&family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&display=swap";
function setKitFont(on) {
  if (document.documentElement.classList.toggle("gr-kit-font", on), document.getElementById("gr-fonts")) return;
  const link = document.createElement("link");
  link.id = "gr-fonts", link.rel = "stylesheet", link.href = KIT_FONT, document.head.appendChild(link);
}
__name(setKitFont, "setKitFont");
function injectFonts() {
  document.documentElement.classList.contains("gr-kit-font") && setKitFont(!0);
}
__name(injectFonts, "injectFonts");
function sectionStyle(cfg) {
  return cfg.bg_color ? `--gr-section-bg:${cfg.bg_color}` : "";
}
__name(sectionStyle, "sectionStyle");
function watchReveal(host) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window))
    return host.querySelectorAll(".gr-rev").forEach((el) => el.classList.add("in")), () => {
    };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      entry.isIntersecting && (entry.target.classList.add("in"), io.unobserve(entry.target));
    });
  }, { threshold: 0.12 }), scan = /* @__PURE__ */ __name(() => host.querySelectorAll(".gr-rev:not(.in)").forEach((el) => io.observe(el)), "scan"), mo = new MutationObserver(scan);
  return mo.observe(host, { childList: !0, subtree: !0 }), scan(), () => {
    io.disconnect(), mo.disconnect();
  };
}
__name(watchReveal, "watchReveal");
const LIGHT = "--ink:#141414; --ink-soft:#3a3632; --muted:#80786d; --line:#ddd6ca; --page:#f3efe8; --card:#fbf9f5; --soft:#e9e3d8; --soft-2:#d9d0c1; --accent:#b22222; --accent-2:#c9a227;", DARK = "--ink:#f0ebe3; --ink-soft:#d2cabd; --muted:#9e9588; --line:rgba(240,235,227,.13); --page:#101010; --card:#1a1918; --soft:#232120; --soft-2:#2e2b29; --accent:#e04a4a; --accent-2:#e7c766;", baseCss = `
html[data-lp-editing="0"] .gr-empty, html[data-lp-editing="0"] .gr-hint { display: none !important; }
.gr-host { display: block; width: 100%; min-width: 0; container-type: inline-size; }
body:has(.gr-host) { background: #f3efe8; }
.component-card:has(> .gr-host:not(:empty)) { min-height: 0; }
.gr-root {
  ${LIGHT}
  --max:1200px; --pad:clamp(18px,4vw,44px);
  --display:inherit; --sans:inherit;
  display: block; box-sizing: border-box; color: var(--ink); background: var(--gr-section-bg, var(--page)); font-family: var(--font-main, inherit); line-height: 1.75;
  -webkit-font-smoothing: antialiased;
}
.gr-root.gr-light { ${LIGHT} }
.gr-root.gr-dark { ${DARK} }
.gr-root *, .gr-root *::before, .gr-root *::after { box-sizing: border-box; }
.gr-root img { max-width: 100%; display: block; }
.gr-root :where(a) { color: inherit; text-decoration: none; }
.gr-root :where(h1, h2, h3, h4, p, ul, ol, figure, blockquote) { margin: 0; }
.gr-root :where(ul, ol) { padding: 0; list-style: none; }
.gr-root :where(button, a, input, select, textarea) { font: inherit; }
.gr-wrap { max-width: var(--max); margin-inline: auto; padding-inline: var(--pad); }
.gr-sec { padding-block: clamp(56px, 8vw, 112px); }
.gr-head { max-width: 680px; margin: 0 auto clamp(28px, 4vw, 52px); text-align: center; }
.gr-head.is-start { margin-inline: 0; text-align: start; }
.gr-lead { color: var(--muted); margin-top: 10px; }
.gr-btn { display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 3rem; padding: 12px 28px; font-weight: 600; cursor: pointer; text-decoration: none; transition: background .3s, color .3s, border-color .3s, transform .3s; border: 1px solid var(--color-primary, var(--accent)); background: var(--color-primary, var(--accent)); color: var(--color-primary-reverse, var(--gr-on-primary, #fff)); }
.gr-root a.gr-btn, .gr-root button.gr-btn { color: var(--color-primary-reverse, var(--gr-on-primary, #fff)); }
.gr-root a.gr-btn.ghost, .gr-root button.gr-btn.ghost { background: transparent; color: var(--ink); border-color: var(--line); }
.gr-root a.gr-btn.ghost:hover, .gr-root button.gr-btn.ghost:hover { border-color: var(--ink); }
.gr-root a.gr-btn.light, .gr-root button.gr-btn.light { background: #fff; border-color: #fff; color: #1a1a1a; }
.gr-btn:focus-visible, .gr-root a:focus-visible, .gr-root button:focus-visible, .gr-root input:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px; }
.gr-rev { transform: translateY(14px); transition: transform .8s cubic-bezier(.2,.7,.2,1); transition-delay: calc(var(--i, 0) * 90ms); }
.gr-rev.in { transform: none; }
.gr-empty { padding: 1.2rem; border: 1px dashed var(--line); color: var(--muted); text-align: center; }
.gr-ph { display: block; width: 100%; height: 100%; min-height: 120px; background: linear-gradient(135deg, var(--soft), var(--soft-2)); }
.gr-hint { font-size: .72rem; color: var(--muted); }
.gr-kicker { display: inline-flex; align-items: center; gap: 10px; margin: 0 0 8px; color: var(--accent); font-family: Georgia, var(--sans); font-style: italic; font-size: 1rem; font-weight: 700; }
.gr-kicker::before, .gr-kicker::after { content: ""; width: 26px; height: 3px; border-block: 1px solid currentColor; }
.gr-gc .gr-kicker { color: #e7c766; }
.gr-h2 { font-family: var(--display); font-weight: 400; font-size: clamp(2.2rem, 5.4vw, 3.6rem); line-height: 1.3; }
.gr-btn { border-radius: 0; padding-inline: 28px; font-weight: 700; outline: 1px solid currentColor; outline-offset: 3px; }
.gr-btn:hover { transform: translateY(-2px); }
@media (prefers-reduced-motion: reduce) {
  .gr-rev { opacity: 1; transform: none; transition: none; }
  .gr-root *, .gr-root *::before, .gr-root *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; }
}
`;
function mount(host, id, css2) {
  host.classList.add("gr-host"), injectFonts(), injectStyles("gr-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
function localDigits(value) {
  const text = String(value);
  return getLocale() === "en" ? text : text.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)]);
}
__name(localDigits, "localDigits");
function numOf(value, fallback = 0) {
  const raw = unwrapValue(value), n = typeof raw == "number" ? raw : Number(String(raw ?? "").replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d))).replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) && String(raw ?? "") !== "" ? n : fallback;
}
__name(numOf, "numOf");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function img(src, alt, extra = "") {
  const url = String(src || "").trim();
  return url ? html`<img class=${extra} src=${url} alt=${alt} loading=${lazyMode()} decoding="async" />` : html`<span class="gr-ph ${extra}" aria-hidden="true"></span>`;
}
__name(img, "img");
function priceText(amount) {
  const api = window.Salla;
  if (api != null && api.money && document.documentElement.dataset.lpEditing === "0")
    try {
      return money(amount);
    } catch {
    }
  return `${localDigits(Math.round(amount).toLocaleString("en-US"))} ${t({ ar: "ر.س", en: "SAR" })}`;
}
__name(priceText, "priceText");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.gr-sh { position: relative; overflow: hidden; }
.gr-sh-pole { height: 16px; background: repeating-linear-gradient(120deg, #b22222 0 22px, #f7f3ec 22px 44px, #1f3a6e 44px 66px, #f7f3ec 66px 88px); }
.gr-sh-in { display: grid; gap: clamp(26px, 4vw, 48px); padding-block: clamp(44px, 6vw, 84px); }
.gr-sh-shots { display: grid; grid-template-columns: 1.4fr 1fr; grid-template-rows: 1fr 1fr; gap: 12px; min-height: clamp(340px, 46vw, 560px); }
.gr-sh-shots figure { position: relative; overflow: hidden; background: var(--soft); }
.gr-sh-shots figure:first-child { grid-row: 1 / 3; }
.gr-sh-shots figure:only-child { grid-column: 1 / 3; }
.gr-sh-shots img, .gr-sh-shots .gr-ph { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.gr-sh-copy { display: grid; align-content: center; gap: 18px; justify-items: start; }
.gr-sh-title { text-wrap: balance; font-family: var(--display); font-size: clamp(2.3rem, 5.4vw, 4rem); line-height: 1.25; }
.gr-sh-title em { font-style: normal; color: var(--accent); }
.gr-sh-text { color: var(--ink-soft); max-width: 48ch; }
.gr-sh-menu { width: 100%; padding: 18px 22px; border: 1px solid var(--ink); outline: 1px solid var(--ink); outline-offset: 4px; background: var(--card); }
.gr-sh-menu li { display: flex; align-items: baseline; gap: 12px; padding-block: 9px; }
.gr-sh-menu li + li { border-top: 1px dotted var(--muted); }
.gr-sh-menu i { flex: 1; border-bottom: 2px dotted var(--line); }
.gr-sh-menu b { font-size: 1.05rem; white-space: nowrap; }
.gr-sh-buy { display: flex; flex-wrap: wrap; align-items: center; gap: 14px 24px; margin-top: 8px; }
.gr-sh-buy small { color: var(--muted); }
@container (min-width: 940px) { .gr-sh-in { grid-template-columns: 1.15fr 1fr; align-items: center; } }`, _ShopHero = class _ShopHero extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    };
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "gr-shop-hero", css);
  }
  disconnectedCallback() {
    this.stop(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), title = localizedString(cfg.title), note = localizedString(cfg.note), shots = rows(cfg, "shots").map((row) => ({ image: row.image, alt: localizedString(row.alt) })).slice(0, 3), menu = rows(cfg, "menu").map((row) => ({ name: localizedString(row.name), price: numOf(row.price) })).filter((row) => row.name);
    return html`<section class=${`gr-root gr-sh ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-sh-pole" aria-hidden="true"></div>
      <div class="gr-wrap gr-sh-in">
        <div class="gr-sh-copy gr-rev">
          ${localizedString(cfg.kicker) ? html`<p class="gr-kicker">${localizedString(cfg.kicker)}</p>` : nothing}
          <h1 class="gr-sh-title">${title} ${localizedString(cfg.title_accent) ? html`<em>${localizedString(cfg.title_accent)}</em>` : nothing}</h1>
          ${localizedString(cfg.text) ? html`<p class="gr-sh-text">${localizedString(cfg.text)}</p>` : nothing}
          ${menu.length ? html`<ul class="gr-sh-menu">${menu.map((row) => html`<li><span>${row.name}</span><i></i>${row.price ? html`<b>${priceText(row.price)}</b>` : nothing}</li>`)}</ul>` : nothing}
          <div class="gr-sh-buy">${renderCta(cfg.button, String(cfg.url || ""))}${note ? html`<small>${note}</small>` : nothing}</div>
        </div>
        ${shots.length ? html`<div class="gr-sh-shots gr-rev" style="--i:1">${shots.map((row) => html`<figure>${img(row.image, row.alt || title)}</figure>`)}</div>` : nothing}
      </div>
    </section>`;
  }
};
__name(_ShopHero, "ShopHero");
let ShopHero = _ShopHero;
__decorateClass([
  property({ type: Object })
], ShopHero.prototype, "config");
typeof ShopHero < "u" && ShopHero.registerSallaComponent("salla-shop-hero");
export {
  ShopHero as default
};
