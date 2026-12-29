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
function flag(value) {
  const raw = unwrapValue(value);
  if (raw === !0 || raw === 1) return !0;
  if (typeof raw == "string") {
    const text = raw.trim().toLowerCase();
    return text === "true" || text === "1" || text === "on" || text === "yes";
  }
  return !1;
}
__name(flag, "flag");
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
      const salla = window.Salla;
      on = window.self !== window.top || ((_b2 = (_a2 = salla == null ? void 0 : salla.config) == null ? void 0 : _a2.get) == null ? void 0 : _b2.call(_a2, "page.is_landing_page")) !== !0;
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
function emptyCopy() {
  return html`<p class="gr-empty">${t({ ar: "أضف عناصر هذا القسم من الإعدادات", en: "Add this section's items in the settings" })}</p>`;
}
__name(emptyCopy, "emptyCopy");
function rows(cfg, key) {
  return getCollectionItems(cfg[key], key);
}
__name(rows, "rows");
function heading(cfg, extra = "") {
  const kicker = localizedString(cfg.kicker), title = localizedString(cfg.title), text = localizedString(cfg.text);
  return !kicker && !title && !text ? nothing : html`<header class="gr-head ${extra}">
    ${kicker ? html`<p class="gr-kicker">${kicker}</p>` : nothing}
    ${title ? html`<h2 class="gr-h2">${title}</h2>` : nothing}
    ${text ? html`<p class="gr-lead">${text}</p>` : nothing}
  </header>`;
}
__name(heading, "heading");
const AR = "٠١٢٣٤٥٦٧٨٩", NUM = /[+-]?[\d٠-٩]+(?:[.,٫٬][\d٠-٩]+)*/;
function parse(text) {
  const match = text.match(NUM);
  if (!match || match.index === void 0) return null;
  const raw = match[0], arabic = /[٠-٩]/.test(raw), latin = raw.replace(/[٠-٩]/g, (d) => String(AR.indexOf(d))), decimalMark = /[.٫](\d+)$/.exec(latin), decimals = decimalMark && decimalMark[1].length < 3 ? decimalMark[1].length : 0, grouped = /[,٬]/.test(latin) || !decimals && /[.٫]\d{3}/.test(latin), clean = decimals ? latin.replace(/[,٬]/g, "").replace(/[٫]/, ".") : latin.replace(/[.,٫٬]/g, ""), value = Number(clean);
  return !Number.isFinite(value) || value === 0 ? null : { before: text.slice(0, match.index), after: text.slice(match.index + raw.length), value, decimals, arabic, grouped };
}
__name(parse, "parse");
function format(n, p) {
  let out = p.decimals ? n.toFixed(p.decimals) : String(Math.round(n));
  return p.grouped && (out = out.replace(/\B(?=(\d{3})+(?!\d))/g, p.arabic ? "٬" : ",")), p.arabic && (out = out.replace(/\d/g, (d) => AR[Number(d)]).replace(".", "٫")), p.before + out + p.after;
}
__name(format, "format");
const done = /* @__PURE__ */ new WeakSet();
function countUp(root, selector, duration = 1400) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches, nodes = Array.from(root.querySelectorAll(selector)).filter((el) => !done.has(el));
  if (reduced || !nodes.length || !("IntersectionObserver" in window)) return () => {
  };
  const frames = /* @__PURE__ */ new Set(), io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      io.unobserve(el);
      const final = el.dataset.countFinal || el.textContent || "", parsed = parse(final);
      if (!parsed) return;
      el.dataset.countFinal = final, done.add(el);
      const start = performance.now(), tick = /* @__PURE__ */ __name((now) => {
        const k = Math.min(1, (now - start) / duration), eased = 1 - Math.pow(1 - k, 3);
        el.textContent = k < 1 ? format(parsed.value * eased, parsed) : final, k < 1 && frames.add(requestAnimationFrame(tick));
      }, "tick");
      el.textContent = format(0, parsed), frames.add(requestAnimationFrame(tick));
    });
  }, { threshold: 0.4 });
  return nodes.forEach((el) => io.observe(el)), () => {
    io.disconnect(), frames.forEach((id) => cancelAnimationFrame(id));
  };
}
__name(countUp, "countUp");
function mount(host, id, css2) {
  host.classList.add("gr-host"), injectFonts(), injectStyles("gr-base", baseCss), injectStyles(id, css2);
  const stopLocale = watchLocale(host), stopReveal = watchReveal(host);
  return () => {
    stopLocale(), stopReveal();
  };
}
__name(mount, "mount");
var __defProp2 = Object.defineProperty, __decorateClass = /* @__PURE__ */ __name((decorators, target, key, kind) => {
  for (var result = void 0, i = decorators.length - 1, decorator; i >= 0; i--)
    (decorator = decorators[i]) && (result = decorator(target, key, result) || result);
  return result && __defProp2(target, key, result), result;
}, "__decorateClass");
const css = `.gr-st { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); border-block: 3px double var(--ink); }
.gr-st-cell { display: grid; justify-items: center; gap: 4px; padding: 26px 14px; text-align: center; }
.gr-st-cell + .gr-st-cell { border-inline-start: 1px solid var(--ink); }
.gr-st-cell b { font-family: Georgia, serif; font-size: 2.6rem; line-height: 1.1; }
.gr-st-cell span { font-size: .86rem; letter-spacing: .06em; color: var(--ink-soft); }`, _GroomStats = class _GroomStats extends LitElement {
  constructor() {
    super(...arguments), this.stop = () => {
    }, this.stopCount = () => {
    };
  }
  updated() {
    const cfg = getConfig(this.config);
    cfg.count_up !== void 0 && cfg.count_up !== "" && !flag(cfg.count_up) || (this.stopCount(), this.stopCount = countUp(this, ".gr-st-cell b"));
  }
  createRenderRoot() {
    return this;
  }
  connectedCallback() {
    super.connectedCallback(), this.stop = mount(this, "gr-groom-stats", css);
  }
  disconnectedCallback() {
    this.stop(), this.stopCount(), super.disconnectedCallback();
  }
  render() {
    const cfg = getConfig(this.config), items = rows(cfg, "items").map((row) => ({ value: localizedString(row.value), label: localizedString(row.label) })).filter((row) => row.value);
    return html`<section id="stats" class=${`gr-root gr-sec ${schemeOf(cfg)}`} style=${sectionStyle(cfg)}>
      <div class="gr-wrap">
        ${heading(cfg)}
        ${items.length ? html`<div class="gr-st gr-rev">${items.map((row) => html`<div class="gr-st-cell"><b .textContent=${row.value}></b><span>${row.label}</span></div>`)}</div>` : emptyCopy()}
      </div>
    </section>`;
  }
};
__name(_GroomStats, "GroomStats");
let GroomStats = _GroomStats;
__decorateClass([
  property({ type: Object })
], GroomStats.prototype, "config");
typeof GroomStats < "u" && GroomStats.registerSallaComponent("salla-groom-stats");
export {
  GroomStats as default
};
