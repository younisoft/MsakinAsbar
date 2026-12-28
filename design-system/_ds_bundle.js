/* @ds-bundle: {"format":4,"namespace":"MsakinAsbarDesignSystem_adf259","components":[{"name":"Button","sourcePath":"components/actions/Button.jsx"},{"name":"IconButton","sourcePath":"components/actions/IconButton.jsx"},{"name":"TextLink","sourcePath":"components/actions/TextLink.jsx"},{"name":"Icon","sourcePath":"components/brand/Icon.jsx"},{"name":"ICON_NAMES","sourcePath":"components/brand/Icon.jsx"},{"name":"IsoMark","sourcePath":"components/brand/IsoMark.jsx"},{"name":"Logo","sourcePath":"components/brand/Logo.jsx"},{"name":"Eyebrow","sourcePath":"components/content/Eyebrow.jsx"},{"name":"FaqItem","sourcePath":"components/content/FaqItem.jsx"},{"name":"JourneyStep","sourcePath":"components/content/JourneyStep.jsx"},{"name":"ResidentCard","sourcePath":"components/content/ResidentCard.jsx"},{"name":"Tag","sourcePath":"components/content/Tag.jsx"},{"name":"StepPill","sourcePath":"components/content/Tag.jsx"},{"name":"Field","sourcePath":"components/forms/Field.jsx"},{"name":"PlanChoice","sourcePath":"components/forms/PlanChoice.jsx"},{"name":"ServiceCheck","sourcePath":"components/forms/ServiceCheck.jsx"},{"name":"LifeStop","sourcePath":"components/navigation/LifeStop.jsx"},{"name":"ServiceTab","sourcePath":"components/navigation/ServiceTab.jsx"},{"name":"SiteFooter","sourcePath":"components/navigation/SiteFooter.jsx"},{"name":"SiteHeader","sourcePath":"components/navigation/SiteHeader.jsx"}],"sourceHashes":{"components/actions/Button.jsx":"af88e2684ece","components/actions/IconButton.jsx":"2a62d6132419","components/actions/TextLink.jsx":"730881a25b85","components/brand/Icon.jsx":"6b650ded3401","components/brand/IsoMark.jsx":"75afc0786398","components/brand/Logo.jsx":"2fd7a6b79ea0","components/content/Eyebrow.jsx":"137e969abb00","components/content/FaqItem.jsx":"ea2df16f0747","components/content/JourneyStep.jsx":"1949f9561e38","components/content/ResidentCard.jsx":"7dfc14e851bc","components/content/Tag.jsx":"1a158c063d36","components/forms/Field.jsx":"390bd0e313ce","components/forms/PlanChoice.jsx":"c24e6f26edae","components/forms/ServiceCheck.jsx":"48a19e93b14b","components/navigation/LifeStop.jsx":"470d0342942d","components/navigation/ServiceTab.jsx":"6458279b76b9","components/navigation/SiteFooter.jsx":"a0fc1714200b","components/navigation/SiteHeader.jsx":"0b726b2a5ee3","ui_kits/website/App.jsx":"d5fdb4c9721d","ui_kits/website/CareJourneyFaq.jsx":"37c92489ff63","ui_kits/website/Contact.jsx":"80147d6198c1","ui_kits/website/Hero.jsx":"238827f56ec9","ui_kits/website/LifeTour.jsx":"887941a7736e","ui_kits/website/PlanSection.jsx":"1f24be810bb1","ui_kits/website/ResidentComfort.jsx":"ad1a2ce00b69","ui_kits/website/ServiceDetail.jsx":"e6753f49d345","ui_kits/website/Services.jsx":"ab11754b1695","ui_kits/website/data.js":"4e625e063039"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.MsakinAsbarDesignSystem_adf259 = window.MsakinAsbarDesignSystem_adf259 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Icon.jsx
try { (() => {
// Stroke icons copied verbatim from the MsakinAsbar site markup (24×24, stroke 1.6, round caps).
const P = {
  'arrow-left': ['M20 12H4m7-7-7 7 7 7'],
  'arrow-right': ['M4 12h16m-7-7 7 7-7 7'],
  'home': ['m3 10 9-7 9 7M5 9v12h14V9M9 21v-7h6v7'],
  'shield-check': ['m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Z', 'm8 12 3 3 5-6'],
  'meal': ['M3 17h18M5 17a7 7 0 0 1 14 0M12 10V7M10 7h4M5 21h14'],
  'check': ['m5 12 4 4L19 6'],
  'expand': ['M9 3H3v6m12-6h6v6M3 15v6h6m12-6v6h-6'],
  'close': ['m6 6 12 12M6 18 18 6'],
  'bed': ['M3 18V7m18 11v-7H3M3 17h18M5 11V7h5a3 3 0 0 1 3 3v1m0-2h5a3 3 0 0 1 3 3M3 21v-3m18 3v-3'],
  'sofa': ['M5 12V9a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3M5 12a2 2 0 0 0-2 2v4h18v-4a2 2 0 0 0-4 0v1H7v-1a2 2 0 0 0-2-2Zm0 6v3m14-3v3'],
  'x': ['M4 3h4l12 18h-4L4 3Zm16 0L4 21'],
  'tiktok': ['M14 3h3c.5 2.5 2 4 4 4v3a8 8 0 0 1-4-1v7a5 5 0 1 1-5-5v3a2 2 0 1 0 2 2V3Z']
};
function Shapes({
  name
}) {
  if (name === 'bus') return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "4",
    y: "3",
    width: "16",
    height: "16",
    rx: "4"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 11h16M8 3v8M16 3v8M7 19v2M17 19v2M7 15h2M15 15h2"
  }));
  if (name === 'locker') return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "5",
    y: "3",
    width: "14",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M12 3v18M8 8h1M15 8h1M9 12v3M15 12v3"
  }));
  if (name === 'linkedin') return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M7 10v7m4 0v-7m0 3a3 3 0 0 1 6 0v4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "7",
    r: ".7",
    fill: "currentColor",
    stroke: "none"
  }));
  if (name === 'instagram') return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("rect", {
    x: "3",
    y: "3",
    width: "18",
    height: "18",
    rx: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "6.5",
    r: "1",
    fill: "currentColor",
    stroke: "none"
  }));
  return (P[name] || []).map((d, i) => /*#__PURE__*/React.createElement("path", {
    key: i,
    d: d
  }));
}
function Icon({
  name,
  size,
  strokeWidth = 1.6,
  className = '',
  style
}) {
  const s = size ? {
    width: size,
    height: size,
    ...style
  } : style;
  return /*#__PURE__*/React.createElement("svg", {
    className: 'ma-icon ' + className,
    style: s,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: strokeWidth,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement(Shapes, {
    name: name
  }));
}
const ICON_NAMES = ['arrow-left', 'arrow-right', 'home', 'bus', 'meal', 'shield-check', 'check', 'expand', 'close', 'locker', 'bed', 'sofa', 'linkedin', 'x', 'instagram', 'tiktok'];
Object.assign(__ds_scope, { Icon, ICON_NAMES });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Icon.jsx", error: String((e && e.message) || e) }); }

// components/actions/Button.jsx
try { (() => {
function Button({
  children,
  variant = 'primary',
  size = 'md',
  arrow = false,
  block = false,
  href,
  type = 'button',
  disabled,
  onClick,
  className = ''
}) {
  const cls = ['ma-button', variant !== 'primary' && 'ma-button--' + variant, size === 'sm' && 'ma-button--sm', size === 'hero' && 'ma-button--hero', block && 'ma-button--block', className].filter(Boolean).join(' ');
  const inner = /*#__PURE__*/React.createElement(React.Fragment, null, children, arrow && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-left"
  }));
  if (href) return /*#__PURE__*/React.createElement("a", {
    className: cls,
    href: href,
    onClick: onClick,
    "aria-disabled": disabled
  }, inner);
  return /*#__PURE__*/React.createElement("button", {
    className: cls,
    type: type,
    disabled: disabled,
    onClick: onClick
  }, inner);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/Button.jsx", error: String((e && e.message) || e) }); }

// components/actions/IconButton.jsx
try { (() => {
function IconButton({
  icon,
  label,
  variant = 'outline',
  onClick,
  href
}) {
  const cls = 'ma-icon-button' + (variant !== 'outline' ? ' ma-icon-button--' + variant : '');
  if (href) return /*#__PURE__*/React.createElement("a", {
    className: cls,
    href: href,
    "aria-label": label,
    title: label,
    target: "_blank",
    rel: "noopener noreferrer"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: variant === 'social' ? 21 : undefined
  }));
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: cls,
    "aria-label": label,
    onClick: onClick
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/actions/TextLink.jsx
try { (() => {
function TextLink({
  children,
  href,
  onClick,
  trailing = 'line',
  tone = 'ink'
}) {
  const cls = 'ma-text-link' + (tone === 'red' ? ' ma-text-link--red' : '');
  const tail = trailing === 'line' ? /*#__PURE__*/React.createElement("span", {
    className: "ma-link-line"
  }) : trailing === 'arrow' ? /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-left"
  }) : null;
  return /*#__PURE__*/React.createElement("a", {
    className: cls,
    href: href,
    onClick: onClick
  }, children, tail);
}
Object.assign(__ds_scope, { TextLink });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/actions/TextLink.jsx", error: String((e && e.message) || e) }); }

// components/brand/IsoMark.jsx
try { (() => {
function IsoMark({
  standard,
  label
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "ma-iso",
    "aria-label": label ? 'ISO ' + standard + ' — ' + label : 'ISO ' + standard
  }, /*#__PURE__*/React.createElement("div", {
    className: "ma-iso__mark",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", null, "ISO")), /*#__PURE__*/React.createElement("b", {
    dir: "ltr"
  }, standard));
}
Object.assign(__ds_scope, { IsoMark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/IsoMark.jsx", error: String((e && e.message) || e) }); }

// components/brand/Logo.jsx
try { (() => {
function Logo({
  src = '/assets/logo-transparent.webp',
  width = 86,
  height = 68,
  alt = 'مساكن أسبار',
  invert = false,
  style
}) {
  return /*#__PURE__*/React.createElement("img", {
    src: src,
    width: width,
    height: height,
    alt: alt,
    style: {
      objectFit: 'contain',
      filter: invert ? 'brightness(0) invert(1)' : 'none',
      ...style
    }
  });
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Logo.jsx", error: String((e && e.message) || e) }); }

// components/content/Eyebrow.jsx
try { (() => {
function Eyebrow({
  children,
  number,
  variant = 'plain'
}) {
  if (variant === 'pill') return /*#__PURE__*/React.createElement("span", {
    className: "ma-eyebrow ma-eyebrow--pill"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ma-dot"
  }), children);
  const cls = 'ma-eyebrow' + (variant !== 'plain' ? ' ma-eyebrow--' + variant : '');
  return /*#__PURE__*/React.createElement("span", {
    className: cls
  }, number && /*#__PURE__*/React.createElement("b", {
    dir: "ltr"
  }, number, " /"), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/content/FaqItem.jsx
try { (() => {
function FaqItem({
  question,
  children,
  open
}) {
  return /*#__PURE__*/React.createElement("details", {
    className: "ma-faq-item",
    open: open
  }, /*#__PURE__*/React.createElement("summary", null, question), /*#__PURE__*/React.createElement("p", null, children));
}
Object.assign(__ds_scope, { FaqItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/FaqItem.jsx", error: String((e && e.message) || e) }); }

// components/content/JourneyStep.jsx
try { (() => {
function JourneyStep({
  number,
  title,
  children,
  active = false
}) {
  return /*#__PURE__*/React.createElement("li", {
    className: 'ma-journey-step' + (active ? ' is-active' : '')
  }, /*#__PURE__*/React.createElement("span", {
    className: "ma-step-number"
  }, number), /*#__PURE__*/React.createElement("h3", null, title), /*#__PURE__*/React.createElement("p", null, children));
}
Object.assign(__ds_scope, { JourneyStep });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/JourneyStep.jsx", error: String((e && e.message) || e) }); }

// components/content/ResidentCard.jsx
try { (() => {
function ResidentCard({
  tone = 'locker',
  icon = 'locker',
  index,
  title,
  children
}) {
  return /*#__PURE__*/React.createElement("article", {
    className: 'ma-resident-card ma-resident-card--' + tone
  }, /*#__PURE__*/React.createElement("div", {
    className: "ma-resident-card__top"
  }, /*#__PURE__*/React.createElement("span", {
    className: "ma-resident-card__icon"
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    strokeWidth: 1.5
  })), index && /*#__PURE__*/React.createElement("small", {
    dir: "ltr"
  }, index)), /*#__PURE__*/React.createElement("h3", null, title), /*#__PURE__*/React.createElement("p", null, children));
}
Object.assign(__ds_scope, { ResidentCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/ResidentCard.jsx", error: String((e && e.message) || e) }); }

// components/content/Tag.jsx
try { (() => {
function Tag({
  children,
  variant = 'soft'
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: 'ma-tag' + (variant === 'outline' ? ' ma-tag--outline' : '')
  }, children);
}
function StepPill({
  children
}) {
  return /*#__PURE__*/React.createElement("span", {
    className: "ma-step-pill"
  }, children);
}
Object.assign(__ds_scope, { Tag, StepPill });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/content/Tag.jsx", error: String((e && e.message) || e) }); }

// components/forms/Field.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
function Field({
  label,
  optional,
  optionalLabel = '(اختياري)',
  multiline,
  rows = 2,
  ...input
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: "ma-field"
  }, label, optional && /*#__PURE__*/React.createElement("span", {
    className: "ma-optional"
  }, " ", optionalLabel), multiline ? /*#__PURE__*/React.createElement("textarea", _extends({
    rows: rows
  }, input)) : /*#__PURE__*/React.createElement("input", input));
}
Object.assign(__ds_scope, { Field });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Field.jsx", error: String((e && e.message) || e) }); }

// components/forms/PlanChoice.jsx
try { (() => {
function PlanChoice({
  icon,
  label,
  checked,
  defaultChecked,
  onChange,
  name = 'service',
  value
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: "ma-plan-choice"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    name: name,
    value: value || label,
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange
  }), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon
  }), label));
}
Object.assign(__ds_scope, { PlanChoice });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/PlanChoice.jsx", error: String((e && e.message) || e) }); }

// components/forms/ServiceCheck.jsx
try { (() => {
function ServiceCheck({
  label,
  checked,
  defaultChecked,
  onChange,
  name = 'service'
}) {
  return /*#__PURE__*/React.createElement("label", {
    className: "ma-service-check"
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    name: name,
    value: label,
    checked: checked,
    defaultChecked: defaultChecked,
    onChange: onChange
  }), " ", label);
}
Object.assign(__ds_scope, { ServiceCheck });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ServiceCheck.jsx", error: String((e && e.message) || e) }); }

// components/navigation/LifeStop.jsx
try { (() => {
function LifeStop({
  number,
  label,
  sub,
  active,
  onClick,
  arrow = '↖'
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-pressed": !!active,
    className: 'ma-life-stop' + (active ? ' is-active' : ''),
    onClick: onClick
  }, /*#__PURE__*/React.createElement("span", {
    className: "ma-life-stop__num",
    dir: "ltr"
  }, number), /*#__PURE__*/React.createElement("span", {
    className: "ma-life-stop__label"
  }, label, /*#__PURE__*/React.createElement("small", null, sub)), /*#__PURE__*/React.createElement("span", {
    className: "ma-life-stop__arrow",
    "aria-hidden": "true"
  }, arrow));
}
Object.assign(__ds_scope, { LifeStop });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/LifeStop.jsx", error: String((e && e.message) || e) }); }

// components/navigation/ServiceTab.jsx
try { (() => {
function ServiceTab({
  icon,
  label,
  index,
  active,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "tab",
    "aria-selected": !!active,
    className: 'ma-service-tab' + (active ? ' is-active' : ''),
    onClick: onClick
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon
  }), /*#__PURE__*/React.createElement("span", null, label), index && /*#__PURE__*/React.createElement("small", {
    dir: "ltr"
  }, index));
}
Object.assign(__ds_scope, { ServiceTab });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/ServiceTab.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteFooter.jsx
try { (() => {
const COPY = {
  ar: {
    links: ['تواصل معنا', 'ملف الشركة التعريفي', 'خدماتنا', 'الأسئلة الشائعة', 'دليل اختيار السكن', 'الشروط والأحكام', 'سياسة الخصوصية', 'سياسة الإلغاء', 'English ↗'],
    company: 'شركة أسبار الموحدة التجارية',
    hq: 'المقر الرئيسي:',
    address: 'جدة، طريق الملك فهد الفرعي، حي البوادي، 23443',
    rights: '© 2026 مساكن أسبار. جميع الحقوق محفوظة.',
    tagline: 'راحتهم مسؤوليتنا.',
    alt: 'مساكن أسبار',
    iso: ['إدارة الجودة', 'الصحة والسلامة المهنية', 'إدارة المرافق']
  },
  en: {
    links: ['Contact us', 'Company profile', 'Our services', 'Frequently asked questions', 'Accommodation guide', 'Terms and conditions', 'Privacy policy', 'Cancellation policy', 'العربية ↗'],
    company: 'Aspar Unified Trading Company',
    hq: 'Head office:',
    address: 'Jeddah, King Fahad Branch Road, Al Bawadi District, 23443',
    rights: '© 2026 Aspar Residences. All rights reserved.',
    tagline: 'Their comfort is our responsibility.',
    alt: 'Aspar Residences',
    iso: ['Quality management', 'Occupational health & safety', 'Facility management']
  }
};
function SiteFooter({
  logoSrc = '/assets/logo-transparent.webp',
  lang = 'ar',
  links,
  onNavigate
}) {
  const t = COPY[lang] || COPY.ar;
  return /*#__PURE__*/React.createElement("footer", {
    className: "ma-footer",
    style: {
      '--ma-logo-mask': 'url("' + new URL(logoSrc, document.baseURI).href + '")'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "ma-footer__inner"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "ma-footer__nav"
  }, (links || t.links).map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    onClick: () => onNavigate && onNavigate(l)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "ma-footer__company"
  }, /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: t.alt
  }), /*#__PURE__*/React.createElement("p", null, t.company), /*#__PURE__*/React.createElement("address", {
    className: "ma-footer__address"
  }, /*#__PURE__*/React.createElement("strong", null, t.hq), " ", t.address), /*#__PURE__*/React.createElement("nav", {
    className: "ma-footer__social"
  }, /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "social",
    icon: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/msakin-asbar-85256b44a/"
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "social",
    icon: "x",
    label: "X",
    href: "https://x.com/msakinasbar"
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "social",
    icon: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/msakinasbar/"
  }), /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    variant: "social",
    icon: "tiktok",
    label: "TikTok",
    href: "https://www.tiktok.com/@msakinasbar"
  })), /*#__PURE__*/React.createElement("div", {
    className: "ma-footer__standards"
  }, /*#__PURE__*/React.createElement(__ds_scope.IsoMark, {
    standard: "9001:2015",
    label: t.iso[0]
  }), /*#__PURE__*/React.createElement(__ds_scope.IsoMark, {
    standard: "45001:2018",
    label: t.iso[1]
  }), /*#__PURE__*/React.createElement(__ds_scope.IsoMark, {
    standard: "41001:2018",
    label: t.iso[2]
  }))), /*#__PURE__*/React.createElement("div", {
    className: "ma-footer__bottom"
  }, /*#__PURE__*/React.createElement("small", null, t.rights), /*#__PURE__*/React.createElement("span", null, t.tagline))));
}
Object.assign(__ds_scope, { SiteFooter });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteFooter.jsx", error: String((e && e.message) || e) }); }

// components/navigation/SiteHeader.jsx
try { (() => {
const DEFAULT_LINKS = ['عن أسبار', 'خدماتنا', 'الحياة في أسبار', 'كيف نبدأ؟'];
function SiteHeader({
  logoSrc = '/assets/logo-transparent.webp',
  links = DEFAULT_LINKS,
  current,
  onNavigate,
  ctaLabel = 'اطلب عرضك',
  onCta,
  langLabel = 'English'
}) {
  return /*#__PURE__*/React.createElement("header", {
    className: "ma-header"
  }, /*#__PURE__*/React.createElement("a", {
    className: "ma-header__brand",
    onClick: () => onNavigate && onNavigate(null),
    style: {
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "\u0634\u0639\u0627\u0631 \u0623\u0633\u0628\u0627\u0631"
  })), /*#__PURE__*/React.createElement("nav", null, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    className: current === l ? 'is-current' : '',
    onClick: () => onNavigate && onNavigate(l)
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "ma-header__actions"
  }, /*#__PURE__*/React.createElement("a", {
    style: {
      cursor: "pointer"
    }
  }, langLabel), /*#__PURE__*/React.createElement(__ds_scope.Button, {
    size: "sm",
    arrow: true,
    onClick: onCta
  }, ctaLabel)));
}
Object.assign(__ds_scope, { SiteHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/SiteHeader.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/App.jsx
try { (() => {
(() => {
  const {
    Button,
    TextLink,
    IconButton,
    Icon,
    Eyebrow,
    Tag,
    StepPill,
    ResidentCard,
    JourneyStep,
    FaqItem,
    Field,
    PlanChoice,
    ServiceCheck,
    ServiceTab,
    LifeStop,
    SiteHeader,
    SiteFooter
  } = window.MsakinAsbarDesignSystem_adf259;
  const A = window.KIT_ASSETS,
    t = window.kt,
    EN = window.KIT_EN;
  const NAV = EN ? {
    'About': 'about',
    'Services': 'services',
    'Life at Aspar': 'spaces',
    'How it works': 'journey'
  } : {
    'عن أسبار': 'about',
    'خدماتنا': 'services',
    'الحياة في أسبار': 'spaces',
    'كيف نبدأ؟': 'journey'
  };
  const KEY = 'ma-kit-page-' + (EN ? 'en' : 'ar');
  function App() {
    const [page, setPage] = React.useState(() => localStorage.getItem(KEY) || 'home');
    const [plan, setPlan] = React.useState({
      city: '',
      workers: '',
      services: [window.KIT_SERVICES[0].value]
    });
    const [recap, setRecap] = React.useState(false);
    const [current, setCurrent] = React.useState(null);
    React.useEffect(() => localStorage.setItem(KEY, page), [page]);
    const go = id => {
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) window.scrollTo({
          top: el.getBoundingClientRect().top + scrollY - 110,
          behavior: 'smooth'
        });else window.scrollTo({
          top: 0
        });
      }, 30);
    };
    const goHome = id => {
      setPage('home');
      go(id || 'top');
    };
    const openDetail = i => {
      setPage('detail:' + i);
      window.scrollTo({
        top: 0
      });
    };
    const addService = s => {
      if (s && !plan.services.includes(s)) setPlan({
        ...plan,
        services: [...plan.services, s]
      });
      go('plan');
    };
    const logo = A + 'logo-transparent.webp',
      lang = EN ? 'en' : 'ar';
    if (page.startsWith('detail:')) return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(ServiceDetail, {
      index: +page.split(':')[1],
      goHome: goHome,
      openDetail: openDetail
    }), /*#__PURE__*/React.createElement(SiteFooter, {
      lang: lang,
      logoSrc: logo,
      onNavigate: () => goHome()
    }));
    return /*#__PURE__*/React.createElement("div", {
      className: "site",
      id: "top"
    }, /*#__PURE__*/React.createElement("div", {
      className: "site-header-wrap"
    }, /*#__PURE__*/React.createElement(SiteHeader, {
      logoSrc: logo,
      links: Object.keys(NAV),
      ctaLabel: t('اطلب عرضك', 'Get a quote'),
      langLabel: t('English', 'العربية'),
      current: current,
      onNavigate: l => {
        setCurrent(l);
        go(l ? NAV[l] : 'top');
      },
      onCta: () => go('plan')
    })), /*#__PURE__*/React.createElement(Hero, {
      go: go
    }), /*#__PURE__*/React.createElement(PlanSection, {
      plan: plan,
      setPlan: setPlan,
      onSubmit: () => {
        setRecap(true);
        go('contact');
      }
    }), /*#__PURE__*/React.createElement(Services, {
      addService: addService,
      openDetail: openDetail
    }), /*#__PURE__*/React.createElement("div", {
      id: "about"
    }), /*#__PURE__*/React.createElement(ResidentComfort, {
      go: go
    }), /*#__PURE__*/React.createElement(LifeTour, {
      go: go
    }), /*#__PURE__*/React.createElement(CareBand, null), /*#__PURE__*/React.createElement(Journey, null), /*#__PURE__*/React.createElement(Faq, {
      go: go
    }), /*#__PURE__*/React.createElement(Contact, {
      plan: plan,
      setPlan: setPlan,
      recap: recap
    }), /*#__PURE__*/React.createElement("div", {
      className: "closing-line"
    }, t('مكان يليق بفريقك', 'A place for your people'), /*#__PURE__*/React.createElement("span", null, ".")), /*#__PURE__*/React.createElement(SiteFooter, {
      lang: lang,
      logoSrc: logo,
      onNavigate: () => go('top')
    }));
  }
  ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/CareJourneyFaq.jsx
try { (() => {
(() => {
  const {
    Button,
    TextLink,
    IconButton,
    Icon,
    Eyebrow,
    Tag,
    StepPill,
    ResidentCard,
    JourneyStep,
    FaqItem,
    Field,
    PlanChoice,
    ServiceCheck,
    ServiceTab,
    LifeStop,
    SiteHeader,
    SiteFooter
  } = window.MsakinAsbarDesignSystem_adf259;
  const A = window.KIT_ASSETS,
    t = window.kt,
    EN = window.KIT_EN;
  function CareBand() {
    const pts = EN ? [['Direct contact', 'One point of contact for every service.'], ['Clear cost', 'A clear offer before operations start.'], ['Flexible solutions', 'Solutions that fit your team’s size.'], ['Ongoing follow-up', 'We track feedback and service quality.']] : [['تواصل مباشر', 'جهة واحدة لكل الخدمات.'], ['تكلفة واضحة', 'عرض واضح قبل التشغيل.'], ['مرونة في الحلول', 'حلول تناسب حجم فريقك.'], ['متابعة مستمرة', 'متابعة الملاحظات وجودة الخدمات.']];
    return /*#__PURE__*/React.createElement("section", {
      className: "care-band"
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      variant: "apple"
    }, t('لماذا أسبار؟', 'Why Aspar?')), /*#__PURE__*/React.createElement("div", {
      className: "care-intro"
    }, /*#__PURE__*/React.createElement("h2", null, t('إدارة واحدة.', 'One management.'), /*#__PURE__*/React.createElement("br", null), t('وراحة أكبر.', 'Greater comfort.')), /*#__PURE__*/React.createElement("div", {
      className: "care-equation"
    }, /*#__PURE__*/React.createElement("strong", null, "04"), /*#__PURE__*/React.createElement("span", null, t('خدمات مترابطة', 'connected services')), /*#__PURE__*/React.createElement("i", null, "/"), /*#__PURE__*/React.createElement("strong", null, "01"), /*#__PURE__*/React.createElement("span", null, t('شريك واحد', 'single partner')))), /*#__PURE__*/React.createElement("div", {
      className: "care-points"
    }, pts.map(([h, p], j) => /*#__PURE__*/React.createElement("div", {
      key: h
    }, /*#__PURE__*/React.createElement("span", null, '0' + (j + 1)), /*#__PURE__*/React.createElement("h3", null, h), /*#__PURE__*/React.createElement("p", null, p)))));
  }
  function Journey() {
    const [active, setActive] = React.useState(0);
    const steps = EN ? [['We define your needs', 'Location, headcount and length of stay.'], ['We prepare the offer', 'Services, package and housing plan.'], ['We start operations', 'We prepare the residence and organize services.'], ['We follow up', 'We review feedback and track maintenance.']] : [['نفهم احتياجك', 'الموقع، العدد ومدة السكن.'], ['نجهّز العرض', 'الخدمات، الباقة وخطة السكن.'], ['نبدأ التشغيل', 'نجهّز السكن وننظّم الخدمات.'], ['نتابع التفاصيل', 'نراجع الملاحظات ونتابع الصيانة.']];
    return /*#__PURE__*/React.createElement("section", {
      className: "section",
      id: "journey"
    }, /*#__PURE__*/React.createElement("div", {
      className: "section-heading"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
      number: "04"
    }, t('آلية العمل', 'How it works')), /*#__PURE__*/React.createElement("h2", null, t('خطوات واضحة.', 'Clear steps.'), /*#__PURE__*/React.createElement("br", null), t('من أول تواصل.', 'From the first call.'))), /*#__PURE__*/React.createElement("p", null, t('نفهم احتياجك، نجهّز السكن، ونتابع التشغيل.', 'We understand your needs, prepare the residence and follow up on operations.'))), /*#__PURE__*/React.createElement("ol", {
      className: "journey-steps"
    }, steps.map(([h, p], j) => /*#__PURE__*/React.createElement("div", {
      key: h,
      onMouseEnter: () => setActive(j),
      style: {
        display: 'contents'
      }
    }, /*#__PURE__*/React.createElement(JourneyStep, {
      number: '0' + (j + 1),
      title: h,
      active: j <= active
    }, p)))), /*#__PURE__*/React.createElement("div", {
      className: "sector-line"
    }, /*#__PURE__*/React.createElement("span", null, t('حلول تناسب أعمالك', 'Solutions for your sector')), /*#__PURE__*/React.createElement("p", null, t('المقاولات · المصانع · التشغيل · النقل · الضيافة', 'Contracting · Factories · Operations · Logistics · Hospitality'))));
  }
  function Faq({
    go
  }) {
    const qs = EN ? [['Can I choose the services?', 'Yes. You choose the services, and we set out the details in the offer.'], ['What do you need to prepare a quote?', 'Headcount, location, length of stay and the services you need.'], ['Are cleaning and maintenance included?', 'Yes, according to the site and the agreed package.'], ['Can you work around shift schedules?', 'We arrange transport and meals around your team’s schedule and the agreed plan.']] : [['أقدر أختار الخدمات؟', 'نعم. تختار الخدمات، ونوضح تفاصيلها في العرض.'], ['وش تحتاجون لعرض السعر؟', 'عدد الأفراد، الموقع، مدة السكن والخدمات المطلوبة.'], ['هل تشمل النظافة والصيانة؟', 'نعم، بحسب الموقع والباقة المتفق عليها.'], ['هل تناسب مواعيد الورديات؟', 'نرتّب النقل والوجبات وفق مواعيد فريقك والخطة المتفق عليها.']];
    return /*#__PURE__*/React.createElement("section", {
      className: "section faq",
      id: "faq"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
      number: "05"
    }, t('أسئلة شائعة', 'FAQ')), /*#__PURE__*/React.createElement("h2", null, t('أسئلتك.', 'Your questions.'), /*#__PURE__*/React.createElement("br", null), t('وإجاباتنا.', 'Our answers.')), /*#__PURE__*/React.createElement(TextLink, {
      onClick: () => go('contact')
    }, t('اسأل فريقنا', 'Ask our team'))), /*#__PURE__*/React.createElement("div", {
      className: "faq-list"
    }, qs.map(([q, a]) => /*#__PURE__*/React.createElement(FaqItem, {
      key: q,
      question: q
    }, a))));
  }
  Object.assign(window, {
    CareBand,
    Journey,
    Faq
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/CareJourneyFaq.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Contact.jsx
try { (() => {
(() => {
  const {
    Button,
    TextLink,
    IconButton,
    Icon,
    Eyebrow,
    Tag,
    StepPill,
    ResidentCard,
    JourneyStep,
    FaqItem,
    Field,
    PlanChoice,
    ServiceCheck,
    ServiceTab,
    LifeStop,
    SiteHeader,
    SiteFooter
  } = window.MsakinAsbarDesignSystem_adf259;
  const A = window.KIT_ASSETS,
    t = window.kt,
    EN = window.KIT_EN;
  function Contact({
    plan,
    setPlan,
    recap
  }) {
    const [sent, setSent] = React.useState(false);
    const [name, setName] = React.useState('');
    const [company, setCompany] = React.useState('');
    const toggle = s => setPlan({
      ...plan,
      services: plan.services.includes(s) ? plan.services.filter(x => x !== s) : [...plan.services, s]
    });
    const recapText = (plan.workers || '—') + t(' فرد · ', ' people · ') + (plan.city || t('الموقع', 'Location')) + ' · ' + (plan.services.join(t('، ', ', ')) || t('اختر الخدمات', 'Choose services'));
    return /*#__PURE__*/React.createElement("section", {
      className: "section contact",
      id: "contact"
    }, /*#__PURE__*/React.createElement("div", {
      className: "contact-copy"
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      number: "06"
    }, t('نبدأ من احتياجك', 'We start with your needs')), /*#__PURE__*/React.createElement("h2", null, t('ركّز على أعمالك.', 'Focus on your business.'), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", null, t('والسكن علينا.', 'Leave the housing to us.'))), /*#__PURE__*/React.createElement("p", null, t('أخبرنا عن مشروعك، ونبدأ.', 'Tell us about your project, and we’ll get started.')), /*#__PURE__*/React.createElement("div", {
      className: "contact-links"
    }, /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement("span", null, t('اتصل بنا', 'Call us')), /*#__PURE__*/React.createElement("strong", {
      dir: "ltr"
    }, "+966 50 055 8677")), /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement("span", null, t('رقم إضافي', 'Second number')), /*#__PURE__*/React.createElement("strong", {
      dir: "ltr"
    }, "+966 55 701 1839")), /*#__PURE__*/React.createElement("a", null, /*#__PURE__*/React.createElement("span", null, t('البريد الإلكتروني', 'Email')), /*#__PURE__*/React.createElement("strong", {
      dir: "ltr"
    }, "info@msakinasbar.com"))), /*#__PURE__*/React.createElement(TextLink, null, t('بروفايل الشركة', 'Company profile (Arabic)'))), /*#__PURE__*/React.createElement("form", {
      className: "quote-form",
      onSubmit: e => {
        e.preventDefault();
        setSent(true);
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "form-step"
    }, t('الخطوة الأخيرة · بيانات التواصل', 'Final step · Contact details')), /*#__PURE__*/React.createElement("h3", null, t('خلّنا نجهّز عرضك', 'Let’s prepare your offer')), recap && /*#__PURE__*/React.createElement("div", {
      className: "plan-recap"
    }, recapText), /*#__PURE__*/React.createElement("p", null, t('بياناتك، ونرتّب الباقي.', 'Share your details, and we’ll arrange the rest.')), /*#__PURE__*/React.createElement("div", {
      className: "form-grid"
    }, /*#__PURE__*/React.createElement(Field, {
      label: t('اسمك', 'Your name'),
      placeholder: t('الاسم الكامل', 'Full name'),
      value: name,
      onChange: e => setName(e.target.value)
    }), /*#__PURE__*/React.createElement(Field, {
      label: t('اسم الشركة', 'Company name'),
      placeholder: t('شركتك أو مؤسستك', 'Your company or organization'),
      value: company,
      onChange: e => setCompany(e.target.value)
    }), /*#__PURE__*/React.createElement(Field, {
      label: t('المدينة / موقع العمل', 'City / work site'),
      placeholder: t('مثال: الرياض', 'e.g. Riyadh'),
      value: plan.city,
      onChange: e => setPlan({
        ...plan,
        city: e.target.value
      })
    }), /*#__PURE__*/React.createElement(Field, {
      label: t('عدد العمالة', 'Number of workers'),
      type: "number",
      placeholder: t('عدد الأفراد', 'Headcount'),
      value: plan.workers,
      onChange: e => setPlan({
        ...plan,
        workers: e.target.value
      })
    })), /*#__PURE__*/React.createElement("fieldset", null, /*#__PURE__*/React.createElement("legend", null, t('ما الخدمات التي تحتاجها؟', 'Which services do you need?')), /*#__PURE__*/React.createElement("div", {
      className: "service-checks"
    }, window.KIT_SERVICES.map(s => /*#__PURE__*/React.createElement(ServiceCheck, {
      key: s.value,
      label: s.value,
      checked: plan.services.includes(s.value),
      onChange: () => toggle(s.value)
    })))), /*#__PURE__*/React.createElement(Field, {
      label: t('تفاصيل إضافية', 'Additional details'),
      optional: true,
      optionalLabel: t('(اختياري)', '(optional)'),
      multiline: true,
      placeholder: t('مدة السكن أو موعد البداية', 'Length of stay or start date')
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 22
      }
    }, /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      variant: "dark",
      block: true
    }, t('أكمل عبر واتساب', 'Continue on WhatsApp'))), /*#__PURE__*/React.createElement("p", {
      className: "form-note"
    }, sent ? t('راجع طلبك في واتساب. (معاينة — لا يتم الإرسال)', 'Review your request in WhatsApp. (Preview — nothing is sent)') : t('راجع رسالتك وأرسلها عبر واتساب.', 'Review your message and send it on WhatsApp.'))));
  }
  window.Contact = Contact;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Contact.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
(() => {
  const {
    Button,
    TextLink,
    IconButton,
    Icon,
    Eyebrow,
    Tag,
    StepPill,
    ResidentCard,
    JourneyStep,
    FaqItem,
    Field,
    PlanChoice,
    ServiceCheck,
    ServiceTab,
    LifeStop,
    SiteHeader,
    SiteFooter
  } = window.MsakinAsbarDesignSystem_adf259;
  const A = window.KIT_ASSETS,
    t = window.kt,
    EN = window.KIT_EN;
  function Hero({
    go
  }) {
    return /*#__PURE__*/React.createElement("section", {
      className: "hero"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hero-copy"
    }, /*#__PURE__*/React.createElement(Eyebrow, {
      variant: "pill"
    }, t('مساكن أسبار · راحتهم مسؤوليتنا', 'Aspar Residences · Their comfort is our responsibility')), /*#__PURE__*/React.createElement("h1", null, /*#__PURE__*/React.createElement("span", null, t('راحة فريقك.', 'Your team at ease.')), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      className: "outline-word"
    }, t('بداية نجاحك.', 'Your work on track.'))), /*#__PURE__*/React.createElement("p", null, t('سكن العمالة للشركات، نقل وإعاشة.', 'Worker accommodation for companies, with transport and catering.'), /*#__PURE__*/React.createElement("br", null), t('راحة فريقك مع شريك واحد.', 'Your team’s comfort, through one partner.')), /*#__PURE__*/React.createElement("div", {
      className: "hero-actions"
    }, /*#__PURE__*/React.createElement(Button, {
      size: "hero",
      arrow: true,
      onClick: () => go('plan')
    }, t('جهّز سكن فريقك', 'Plan your team’s housing')), /*#__PURE__*/React.createElement(TextLink, {
      onClick: () => go('services')
    }, t('اكتشف خدماتنا', 'Explore our services'))), /*#__PURE__*/React.createElement("div", {
      className: "hero-bottom"
    }, /*#__PURE__*/React.createElement("div", {
      className: "hero-pills"
    }, (EN ? ['Housing', 'Transport', 'Catering', 'Facilities'] : ['إسكان', 'نقل', 'إعاشة', 'إدارة مرافق']).map(p => /*#__PURE__*/React.createElement("span", {
      key: p
    }, p))), /*#__PURE__*/React.createElement("span", {
      className: "scroll-dot"
    }))), /*#__PURE__*/React.createElement("div", {
      className: "orbit-visual"
    }, /*#__PURE__*/React.createElement("div", {
      className: "orbit-disc"
    }), /*#__PURE__*/React.createElement("div", {
      className: "orbit-ring"
    }), /*#__PURE__*/React.createElement("span", {
      className: "orbit-topline"
    }, t('عناية بكل يوم.', 'Care, every day.')), /*#__PURE__*/React.createElement("img", {
      className: "orbit-art",
      src: A + 'hero-service-orbit.webp',
      alt: t('رسم ثلاثي الأبعاد لسترة وخوذة سلامة تحيط بهما خدمات السكن والنقل والإعاشة', '3D illustration of a safety vest and helmet surrounded by housing, transport and catering services')
    }), /*#__PURE__*/React.createElement("div", {
      className: "orbit-note"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "shield-check"
    }), /*#__PURE__*/React.createElement("span", null, t('أكثر من سكن.', 'More than housing.'), /*#__PURE__*/React.createElement("small", null, t('عناية يومية', 'Daily care')))), /*#__PURE__*/React.createElement("a", {
      className: "orbit-link",
      onClick: () => go('spaces')
    }, /*#__PURE__*/React.createElement("span", null, t('راحة فريقك تبدأ هنا', 'Your team’s comfort starts here'), /*#__PURE__*/React.createElement("small", null, t('اكتشف مساكننا', 'See our residences'))), /*#__PURE__*/React.createElement(Icon, {
      name: EN ? 'arrow-right' : 'arrow-left'
    }))));
  }
  window.Hero = Hero;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/LifeTour.jsx
try { (() => {
(() => {
  const {
    Button,
    TextLink,
    IconButton,
    Icon,
    Eyebrow,
    Tag,
    StepPill,
    ResidentCard,
    JourneyStep,
    FaqItem,
    Field,
    PlanChoice,
    ServiceCheck,
    ServiceTab,
    LifeStop,
    SiteHeader,
    SiteFooter
  } = window.MsakinAsbarDesignSystem_adf259;
  const A = window.KIT_ASSETS,
    t = window.kt,
    EN = window.KIT_EN;
  function LifeTour({
    go
  }) {
    const P = window.KIT_PHOTOS;
    const [i, setI] = React.useState(0);
    const [zoom, setZoom] = React.useState(false);
    const p = P[i],
      num = '0' + (i + 1);
    const sel = j => setI((j + P.length) % P.length);
    return /*#__PURE__*/React.createElement("section", {
      className: "life-tour",
      id: "spaces"
    }, /*#__PURE__*/React.createElement("header", {
      className: "life-heading"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
      number: "03"
    }, t('الحياة في أسبار', 'Life at Aspar')), /*#__PURE__*/React.createElement("h2", null, t('وراء كل باب،', 'Behind every door,'), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", null, t('راحة.', 'comfort.')))), /*#__PURE__*/React.createElement("div", {
      className: "life-intro"
    }, /*#__PURE__*/React.createElement("p", null, t('للراحة تفاصيل. من سرير مرتّب،', 'Comfort lives in the details. From a tidy bed'), /*#__PURE__*/React.createElement("br", null), t('إلى مرافق تسهّل كل يوم.', 'to facilities that make every day easier.')), /*#__PURE__*/React.createElement("span", {
      className: "life-invitation"
    }, t('خذ جولة في تفاصيل المكان', 'Take a tour of the place'), " ", /*#__PURE__*/React.createElement("span", null, t('↙', '↘'))))), /*#__PURE__*/React.createElement("div", {
      className: "life-layout"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "life-route-heading"
    }, /*#__PURE__*/React.createElement("span", {
      className: "life-route-dot"
    }), " ", t('خمس محطات. ليوم أريح.', 'Five stops. An easier day.')), /*#__PURE__*/React.createElement("div", {
      className: "life-stops"
    }, P.map((s, j) => /*#__PURE__*/React.createElement(LifeStop, {
      key: j,
      number: '0' + (j + 1),
      label: s.kicker,
      sub: s.sub,
      active: i === j,
      arrow: t('↖', '↗'),
      onClick: () => sel(j)
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 27
      }
    }, /*#__PURE__*/React.createElement(TextLink, {
      trailing: "arrow",
      onClick: () => go('plan')
    }, t('مكان يليق بفريقك', 'A place worthy of your team')))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      className: "life-photo-wrap"
    }, /*#__PURE__*/React.createElement("button", {
      className: "life-zoom",
      onClick: () => setZoom(true)
    }, /*#__PURE__*/React.createElement("img", {
      key: p.file,
      src: A + p.file,
      alt: p.kicker
    }), /*#__PURE__*/React.createElement("span", {
      className: "life-zoom-label"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "expand"
    }), /*#__PURE__*/React.createElement("span", null, t('شاهد التفاصيل', 'View details')))), /*#__PURE__*/React.createElement("div", {
      className: "life-stamp"
    }, t('راحتهم،', 'Their comfort,'), /*#__PURE__*/React.createElement("br", null), t('في كل تفصيلة.', 'in every detail.'))), /*#__PURE__*/React.createElement("div", {
      className: "life-caption"
    }, /*#__PURE__*/React.createElement("span", {
      className: "life-scene-number",
      dir: "ltr"
    }, num), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("small", null, p.kicker), /*#__PURE__*/React.createElement("h3", null, p.title), /*#__PURE__*/React.createElement("p", null, p.copy))), /*#__PURE__*/React.createElement("div", {
      className: "life-navigation"
    }, /*#__PURE__*/React.createElement("span", {
      className: "life-progress"
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: (i + 1) / P.length * 100 + '%'
      }
    })), /*#__PURE__*/React.createElement("span", {
      className: "life-page",
      dir: "ltr"
    }, num, " ", /*#__PURE__*/React.createElement("span", null, "/ 05")), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement(IconButton, {
      icon: EN ? 'arrow-left' : 'arrow-right',
      label: t('المحطة السابقة', 'Previous stop'),
      onClick: () => sel(i - 1)
    }), /*#__PURE__*/React.createElement(IconButton, {
      icon: EN ? 'arrow-right' : 'arrow-left',
      label: t('المحطة التالية', 'Next stop'),
      onClick: () => sel(i + 1)
    }))))), zoom && /*#__PURE__*/React.createElement("div", {
      className: "photo-backdrop",
      onClick: e => e.target === e.currentTarget && setZoom(false)
    }, /*#__PURE__*/React.createElement("div", {
      className: "photo-dialog"
    }, /*#__PURE__*/React.createElement(IconButton, {
      variant: "white",
      icon: "close",
      label: t('إغلاق الصورة', 'Close photo'),
      onClick: () => setZoom(false)
    }), /*#__PURE__*/React.createElement("img", {
      src: A + p.file,
      alt: p.kicker
    }), /*#__PURE__*/React.createElement("p", null, p.kicker))));
  }
  window.LifeTour = LifeTour;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/LifeTour.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/PlanSection.jsx
try { (() => {
(() => {
  const {
    Button,
    TextLink,
    IconButton,
    Icon,
    Eyebrow,
    Tag,
    StepPill,
    ResidentCard,
    JourneyStep,
    FaqItem,
    Field,
    PlanChoice,
    ServiceCheck,
    ServiceTab,
    LifeStop,
    SiteHeader,
    SiteFooter
  } = window.MsakinAsbarDesignSystem_adf259;
  const A = window.KIT_ASSETS,
    t = window.kt,
    EN = window.KIT_EN;
  function PlanSection({
    plan,
    setPlan,
    onSubmit
  }) {
    const n = plan.services.length;
    const status = EN ? n === 0 ? 'Choose at least one service' : n === 1 ? '1 service selected' : n + ' services selected' : n === 0 ? 'اختر خدمة واحدة على الأقل' : n === 1 ? 'خدمة واحدة مختارة' : n === 2 ? 'خدمتان مختارتان' : n + ' خدمات مختارة';
    const toggle = s => setPlan({
      ...plan,
      services: plan.services.includes(s) ? plan.services.filter(x => x !== s) : [...plan.services, s]
    });
    return /*#__PURE__*/React.createElement("section", {
      className: "plan-section",
      id: "plan"
    }, /*#__PURE__*/React.createElement("div", {
      className: "plan-intro"
    }, /*#__PURE__*/React.createElement(Eyebrow, null, t('البداية عندك. والتفاصيل علينا.', 'You start. We handle the details.')), /*#__PURE__*/React.createElement("h2", null, t('احتياجك واضح.', 'Your needs are clear.'), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", null, t('وحلّه عندنا.', 'We have the answer.'))), /*#__PURE__*/React.createElement("p", null, t('حدّد الموقع، عدد الأفراد والخدمات.', 'Tell us the location, team size and services.')), /*#__PURE__*/React.createElement(TextLink, {
      trailing: "arrow"
    }, t('تعرّف على أسبار', 'Company profile (Arabic)'))), /*#__PURE__*/React.createElement("form", {
      className: "plan-card",
      onSubmit: e => {
        e.preventDefault();
        if (n) onSubmit();
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "plan-card-top"
    }, /*#__PURE__*/React.createElement("span", null, t('جهّز احتياج فريقك', 'Plan your team’s needs')), /*#__PURE__*/React.createElement(StepPill, null, "01 / 02")), /*#__PURE__*/React.createElement("div", {
      className: "plan-fields"
    }, /*#__PURE__*/React.createElement(Field, {
      label: t('أين يقع مشروعك؟', 'Where is your project?'),
      placeholder: t('المدينة أو موقع العمل', 'City or work site'),
      value: plan.city,
      onChange: e => setPlan({
        ...plan,
        city: e.target.value
      })
    }), /*#__PURE__*/React.createElement(Field, {
      label: t('كم عدد أفراد فريقك؟', 'How many people on your team?'),
      type: "number",
      placeholder: t('مثال: 50', 'e.g. 50'),
      value: plan.workers,
      onChange: e => setPlan({
        ...plan,
        workers: e.target.value
      })
    })), /*#__PURE__*/React.createElement("fieldset", null, /*#__PURE__*/React.createElement("legend", null, t('الخدمات التي تحتاجها', 'Services you need')), /*#__PURE__*/React.createElement("div", {
      className: "plan-options"
    }, window.KIT_SERVICES.map(s => /*#__PURE__*/React.createElement(PlanChoice, {
      key: s.value,
      icon: s.icon,
      label: s.tab,
      value: s.value,
      checked: plan.services.includes(s.value),
      onChange: () => toggle(s.value)
    })))), /*#__PURE__*/React.createElement("div", {
      className: "plan-card-bottom"
    }, /*#__PURE__*/React.createElement("p", null, status), /*#__PURE__*/React.createElement(Button, {
      type: "submit",
      variant: "dark",
      size: "sm",
      arrow: true
    }, t('أكمل طلبك', 'Continue'))), /*#__PURE__*/React.createElement("p", {
      className: "plan-note"
    }, t('راجع احتياجك مع فريقنا.', 'Review your needs with our team.'))));
  }
  window.PlanSection = PlanSection;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/PlanSection.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ResidentComfort.jsx
try { (() => {
(() => {
  const {
    Button,
    TextLink,
    IconButton,
    Icon,
    Eyebrow,
    Tag,
    StepPill,
    ResidentCard,
    JourneyStep,
    FaqItem,
    Field,
    PlanChoice,
    ServiceCheck,
    ServiceTab,
    LifeStop,
    SiteHeader,
    SiteFooter
  } = window.MsakinAsbarDesignSystem_adf259;
  const A = window.KIT_ASSETS,
    t = window.kt,
    EN = window.KIT_EN;
  function ResidentComfort({
    go
  }) {
    return /*#__PURE__*/React.createElement("section", {
      className: "resident-comfort"
    }, /*#__PURE__*/React.createElement("header", {
      className: "resident-heading"
    }, /*#__PURE__*/React.createElement(Eyebrow, null, t('تفاصيل صغيرة. وراحة أكبر.', 'Small details. Greater comfort.')), /*#__PURE__*/React.createElement("h2", null, t('راحة تليق بكل فرد.', 'Comfort for every resident.')), /*#__PURE__*/React.createElement("p", null, t('احتياجات يومية، مرتّبة من البداية.', 'Everyday needs, arranged from day one.'))), /*#__PURE__*/React.createElement("div", {
      className: "resident-deck"
    }, /*#__PURE__*/React.createElement(ResidentCard, {
      tone: "locker",
      icon: "locker",
      index: "01",
      title: EN ? /*#__PURE__*/React.createElement(React.Fragment, null, "A locker", /*#__PURE__*/React.createElement("br", null), "of their own.") : /*#__PURE__*/React.createElement(React.Fragment, null, "\u062E\u0632\u0627\u0646\u0629", /*#__PURE__*/React.createElement("br", null), "\u0644\u0623\u063A\u0631\u0627\u0636\u0647.")
    }, t('مساحة خاصة للملابس والمتعلقات.', 'Private space for clothes and belongings.')), /*#__PURE__*/React.createElement(ResidentCard, {
      tone: "bed",
      icon: "bed",
      index: "02",
      title: EN ? /*#__PURE__*/React.createElement(React.Fragment, null, "A made-up bed.", /*#__PURE__*/React.createElement("br", null), "Restful sleep.") : /*#__PURE__*/React.createElement(React.Fragment, null, "\u0633\u0631\u064A\u0631 \u0645\u062C\u0647\u0651\u0632.", /*#__PURE__*/React.createElement("br", null), "\u0648\u0646\u0648\u0645 \u0645\u0631\u064A\u062D.")
    }, t('راحة بعد يوم العمل.', 'Real rest after the working day.')), /*#__PURE__*/React.createElement("div", {
      className: "resident-portrait"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "home",
      size: 96,
      strokeWidth: 1.2
    }), /*#__PURE__*/React.createElement("h3", null, t('ما الذي يحصل عليه', 'What every worker'), /*#__PURE__*/React.createElement("span", null, t('كل عامل', 'gets'))), /*#__PURE__*/React.createElement("div", {
      className: "resident-portrait-caption"
    }, /*#__PURE__*/React.createElement("span", {
      className: "resident-status"
    }), t('راحتهم مسؤوليتنا.', 'Their comfort is our responsibility.'))), /*#__PURE__*/React.createElement(ResidentCard, {
      tone: "shared",
      icon: "sofa",
      index: "03",
      title: EN ? /*#__PURE__*/React.createElement(React.Fragment, null, "A place to meet.", /*#__PURE__*/React.createElement("br", null), "Time to unwind.") : /*#__PURE__*/React.createElement(React.Fragment, null, "\u0645\u0633\u0627\u062D\u0629 \u0644\u0644\u0642\u0627\u0621.", /*#__PURE__*/React.createElement("br", null), "\u0648\u0648\u0642\u062A \u0644\u0644\u0631\u0627\u062D\u0629.")
    }, t('جلسات مشتركة للراحة والتواصل.', 'Shared seating for rest and connection.')), /*#__PURE__*/React.createElement(ResidentCard, {
      tone: "care",
      icon: "shield-check",
      index: "04",
      title: EN ? /*#__PURE__*/React.createElement(React.Fragment, null, "A cared-for place.", /*#__PURE__*/React.createElement("br", null), "Every day.") : /*#__PURE__*/React.createElement(React.Fragment, null, "\u0639\u0646\u0627\u064A\u0629 \u0628\u0627\u0644\u0645\u0643\u0627\u0646.", /*#__PURE__*/React.createElement("br", null), "\u0643\u0644 \u064A\u0648\u0645.")
    }, t('نظافة وصيانة ومتابعة.', 'Cleaning, maintenance and follow-up.'))), /*#__PURE__*/React.createElement("div", {
      className: "resident-actions"
    }, /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      arrow: true,
      onClick: () => go('plan')
    }, t('جهّز سكن فريقك', 'Plan your team’s housing')), /*#__PURE__*/React.createElement("p", null, t('التجهيزات بحسب الموقع والباقة.', 'Amenities vary by site and package.'))));
  }
  window.ResidentComfort = ResidentComfort;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ResidentComfort.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ServiceDetail.jsx
try { (() => {
(() => {
  const {
    Button,
    TextLink,
    IconButton,
    Icon,
    Eyebrow,
    Tag,
    StepPill,
    ResidentCard,
    JourneyStep,
    FaqItem,
    Field,
    PlanChoice,
    ServiceCheck,
    ServiceTab,
    LifeStop,
    SiteHeader,
    SiteFooter
  } = window.MsakinAsbarDesignSystem_adf259;
  const A = window.KIT_ASSETS,
    t = window.kt,
    EN = window.KIT_EN;
  const BODY = {
    ar: [['سكن يناسب يوم فريقك', 'اختيار السكن يبدأ من طبيعة العمل. موقع المشروع، أوقات الورديات ومدة الإقامة تساعد في تحديد الاحتياج. شاركنا هذه التفاصيل لنراجع الخيارات والتجهيزات المناسبة قبل الاتفاق على التشغيل.'], ['ما الذي يشمله سكن العمالة؟', 'تشمل التجهيزات غرفًا مفروشة وأسرّة وخزائن. تتوفر مرافق مشتركة، وتختلف تفاصيل التجهيز والخدمات بحسب الموقع والباقة. نوضح لك ما يشمله العرض وما يحتاج إلى ترتيب إضافي قبل التعاقد.'], ['سكن ونقل وإعاشة في طلب واحد', 'يمكنك طلب الإسكان وحده أو إضافة النقل والإعاشة وإدارة المرافق. عند جمع الخدمات، يصبح احتياج السكن ومواعيد الرحلات والوجبات ضمن خطة متفق عليها، مع جهة واحدة للتواصل والمتابعة.']],
    en: [['Housing that fits your team’s day', 'Choosing accommodation starts with the nature of the work. Project location, shift times and length of stay all shape what you need. Share these details and we will review the right options and furnishings before operations are agreed.'], ['What does worker accommodation include?', 'Rooms come furnished with beds and lockers, with shared facilities. Furnishings and services vary by site and package, so we set out exactly what the offer includes, and what needs extra arrangement, before you sign.'], ['Housing, transport and catering in one request', 'You can request accommodation on its own or add transport, catering and facilities management. When services are combined, housing needs, trip times and meals sit within one agreed plan, with a single point of contact for follow-up.']]
  };
  const FAQ = {
    ar: [['هل يمكن طلب السكن دون خدمات إضافية؟', 'نعم، يمكنك اختيار الإسكان وحده أو إضافة النقل والإعاشة وإدارة المرافق، وتوضح التفاصيل في عرض السعر.'], ['هل تكلفة سكن العمالة ثابتة؟', 'يعتمد العرض على الموقع وعدد الأفراد ومدة السكن والتجهيزات والخدمات المطلوبة. تواصل معنا لمراجعة احتياجك.']],
    en: [['Can I book accommodation without extra services?', 'Yes. You can choose accommodation alone or add transport, catering and facilities management. The quote sets out the details.'], ['Is the cost of worker accommodation fixed?', 'The offer depends on location, headcount, length of stay, furnishings and services. Contact us to review your needs.']]
  };
  function ServiceDetail({
    index,
    goHome,
    openDetail
  }) {
    const S = window.KIT_SERVICES,
      s = S[index],
      L = EN ? 'en' : 'ar',
      arrow = t('←', '→');
    return /*#__PURE__*/React.createElement("div", {
      style: {
        background: '#f7f7f3'
      }
    }, /*#__PURE__*/React.createElement("header", {
      className: "detail-header"
    }, /*#__PURE__*/React.createElement("a", {
      onClick: () => goHome(),
      style: {
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: A + 'logo-transparent.webp',
      width: "88",
      height: "88",
      alt: t('مساكن أسبار', 'Aspar Residences'),
      style: {
        objectFit: 'contain'
      }
    })), /*#__PURE__*/React.createElement("nav", null, /*#__PURE__*/React.createElement("a", {
      onClick: () => goHome('services')
    }, t('خدماتنا', 'Services')), /*#__PURE__*/React.createElement("a", {
      onClick: () => goHome()
    }, t('عن أسبار', 'About')), /*#__PURE__*/React.createElement("a", null, t('English', 'العربية')), /*#__PURE__*/React.createElement("a", {
      className: "detail-btn",
      onClick: () => goHome('plan')
    }, t('اطلب عرضك', 'Get a quote')))), /*#__PURE__*/React.createElement("main", {
      className: "detail-main"
    }, /*#__PURE__*/React.createElement("nav", {
      className: "breadcrumb"
    }, /*#__PURE__*/React.createElement("a", {
      onClick: () => goHome()
    }, t('الرئيسية', 'Home')), /*#__PURE__*/React.createElement("span", null, " / "), /*#__PURE__*/React.createElement("span", null, s.slug)), /*#__PURE__*/React.createElement("div", {
      className: "detail-hero"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
      className: "eyebrow"
    }, t('مساكن أسبار · خدماتنا', 'Aspar Residences · Our services')), /*#__PURE__*/React.createElement("h1", null, s.slug), /*#__PURE__*/React.createElement("p", null, s.lede), /*#__PURE__*/React.createElement("a", {
      className: "detail-btn",
      onClick: () => goHome('plan')
    }, t('جهّز احتياج فريقك', 'Plan your team’s needs'), " ", arrow)), /*#__PURE__*/React.createElement("img", {
      src: A + s.img,
      alt: s.slug
    })), /*#__PURE__*/React.createElement("div", {
      className: "detail-layout"
    }, /*#__PURE__*/React.createElement("article", {
      className: "detail-copy"
    }, BODY[L].map(([h, p]) => /*#__PURE__*/React.createElement("section", {
      key: h
    }, /*#__PURE__*/React.createElement("h2", null, h), /*#__PURE__*/React.createElement("p", null, p))), /*#__PURE__*/React.createElement("section", {
      style: {
        borderBottom: 0
      }
    }, /*#__PURE__*/React.createElement("h2", null, t('أسئلة عن ', 'Questions about '), s.slug), FAQ[L].map(([q, a]) => /*#__PURE__*/React.createElement(FaqItem, {
      key: q,
      question: q
    }, a)))), /*#__PURE__*/React.createElement("aside", {
      className: "detail-checklist"
    }, /*#__PURE__*/React.createElement("h2", null, t('قبل طلب العرض', 'Before you request a quote')), /*#__PURE__*/React.createElement("p", null, t('تفاصيل بسيطة. وعرض أوضح.', 'A few details. A clearer offer.')), /*#__PURE__*/React.createElement("ul", null, (EN ? ['City and work site', 'Headcount and length of stay', 'Preferred start date', 'Services and furnishings needed'] : ['المدينة وموقع العمل', 'عدد الأفراد ومدة السكن', 'موعد البدء المطلوب', 'الخدمات والتجهيزات المطلوبة']).map(x => /*#__PURE__*/React.createElement("li", {
      key: x
    }, x))), /*#__PURE__*/React.createElement("a", {
      className: "detail-btn",
      onClick: () => goHome('contact')
    }, t('تواصل مع فريقنا', 'Talk to our team')), /*#__PURE__*/React.createElement("a", {
      className: "phone",
      dir: "ltr"
    }, "+966 50 055 8677"))), /*#__PURE__*/React.createElement("section", {
      className: "related"
    }, /*#__PURE__*/React.createElement("span", {
      className: "eyebrow",
      style: {
        fontSize: 16,
        color: 'var(--red-eyebrow)',
        fontWeight: 700
      }
    }, t('شريك واحد. خدمات مترابطة.', 'One partner. Connected services.')), /*#__PURE__*/React.createElement("h2", null, t('اكتشف خدمات مساكن أسبار', 'Explore Aspar Residences services')), /*#__PURE__*/React.createElement("div", {
      className: "related-links"
    }, S.map((x, j) => /*#__PURE__*/React.createElement("a", {
      key: x.slug,
      onClick: () => openDetail(j)
    }, x.slug, /*#__PURE__*/React.createElement("span", null, " ", arrow)))))));
  }
  window.ServiceDetail = ServiceDetail;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ServiceDetail.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Services.jsx
try { (() => {
(() => {
  const {
    Button,
    TextLink,
    IconButton,
    Icon,
    Eyebrow,
    Tag,
    StepPill,
    ResidentCard,
    JourneyStep,
    FaqItem,
    Field,
    PlanChoice,
    ServiceCheck,
    ServiceTab,
    LifeStop,
    SiteHeader,
    SiteFooter
  } = window.MsakinAsbarDesignSystem_adf259;
  const A = window.KIT_ASSETS,
    t = window.kt,
    EN = window.KIT_EN;
  function Services({
    addService,
    openDetail
  }) {
    const [i, setI] = React.useState(0);
    const s = window.KIT_SERVICES[i];
    return /*#__PURE__*/React.createElement("section", {
      className: "section",
      id: "services"
    }, /*#__PURE__*/React.createElement("div", {
      className: "services-heading"
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Eyebrow, {
      number: "01"
    }, t('خدماتنا', 'Our services')), /*#__PURE__*/React.createElement("h2", null, t('تفاصيل كثيرة.', 'Many details.'), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
      className: "red-text"
    }, t('وشريك واحد.', 'One partner.')))), /*#__PURE__*/React.createElement("div", {
      className: "services-summary"
    }, /*#__PURE__*/React.createElement("div", {
      className: "service-monogram"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "home"
    }), /*#__PURE__*/React.createElement("span", null, "+"), /*#__PURE__*/React.createElement(Icon, {
      name: "shield-check"
    })), /*#__PURE__*/React.createElement("p", null, t('سكن العمالة، النقل، الإعاشة وإدارة المرافق.', 'Worker accommodation, transport, catering and facilities management.'), /*#__PURE__*/React.createElement("br", null), t('اختر الخدمة، واكتشف التفاصيل.', 'Choose a service to see the details.')))), /*#__PURE__*/React.createElement("div", {
      className: "service-tabs",
      role: "tablist"
    }, window.KIT_SERVICES.map((x, j) => /*#__PURE__*/React.createElement(ServiceTab, {
      key: x.value,
      icon: x.icon,
      label: x.tab,
      index: '0' + (j + 1),
      active: i === j,
      onClick: () => setI(j)
    }))), /*#__PURE__*/React.createElement("div", {
      className: "service-showcase"
    }, /*#__PURE__*/React.createElement("div", {
      className: "service-photo"
    }, /*#__PURE__*/React.createElement("img", {
      key: s.img,
      className: s.contain ? 'contain' : '',
      src: A + s.img,
      alt: s.name,
      style: {
        animation: 'fadeIn .4s ease-out'
      }
    }), /*#__PURE__*/React.createElement("div", {
      className: "service-photo-caption"
    }, /*#__PURE__*/React.createElement("span", null, s.tab), /*#__PURE__*/React.createElement("span", {
      dir: "ltr"
    }, '0' + (i + 1), " / 04"))), /*#__PURE__*/React.createElement("article", {
      className: "service-panel",
      key: i
    }, /*#__PURE__*/React.createElement("span", {
      className: "chapter-index",
      dir: "ltr"
    }, '0' + (i + 1)), /*#__PURE__*/React.createElement(Eyebrow, {
      variant: "muted"
    }, s.name), /*#__PURE__*/React.createElement("h3", null, s.h3), /*#__PURE__*/React.createElement("p", null, s.p), /*#__PURE__*/React.createElement("ul", null, s.tags.map(x => /*#__PURE__*/React.createElement("li", {
      key: x
    }, /*#__PURE__*/React.createElement(Tag, null, x)))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 28,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(TextLink, {
      tone: "red",
      onClick: () => addService(s.value)
    }, t('أضف لطلبك', 'Add to your request')), /*#__PURE__*/React.createElement(TextLink, {
      trailing: "arrow",
      onClick: () => openDetail(i)
    }, s.slug)))), /*#__PURE__*/React.createElement("div", {
      className: "service-footnote"
    }, /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Icon, {
      name: "check"
    }), " ", t('خدمات حسب احتياجك', 'Services tailored to your needs')), /*#__PURE__*/React.createElement("span", null, /*#__PURE__*/React.createElement(Icon, {
      name: "check"
    }), " ", t('تفاصيل واضحة من البداية', 'Clear details from the start')), /*#__PURE__*/React.createElement("a", {
      onClick: () => addService(null)
    }, t('جهّز طلبك', 'Start your request'), " ", /*#__PURE__*/React.createElement(Icon, {
      name: EN ? 'arrow-right' : 'arrow-left',
      size: 19
    }))));
  }
  window.Services = Services;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Services.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/data.js
try { (() => {
window.KIT_ASSETS = '/assets/';
window.KIT_EN = document.documentElement.lang === 'en';
window.kt = (ar, en) => window.KIT_EN ? en : ar;
window.KIT_SERVICES = window.KIT_EN ? [{
  name: 'Accommodation',
  tab: 'Accommodation',
  value: 'Accommodation',
  icon: 'home',
  img: 'room-red-bedding.webp',
  contain: true,
  h3: 'A place worthy of your team.',
  p: 'Furnished rooms with beds and lockers, plus day-to-day operations and cleaning.',
  tags: ['Furnished rooms', 'Shared facilities', 'Operational follow-up'],
  slug: 'Worker accommodation for companies',
  lede: 'A place worthy of your team. We provide worker accommodation for companies, with furnished rooms and ongoing operations, and arrange services around your project location, headcount and length of stay.'
}, {
  name: 'Transport',
  tab: 'Transport',
  value: 'Transport',
  icon: 'bus',
  img: 'team.webp',
  h3: 'Their day starts at ease.',
  p: 'Trips between residence and work, aligned with your team’s schedule and the agreed plan.',
  tags: ['Organized trips', 'Shift-aligned timing', 'Residence-to-site link'],
  slug: 'Worker transport',
  lede: 'Their day starts at ease. We organize trips between accommodation and work around your team’s schedule, and tie transport into a clear, agreed operating plan.'
}, {
  name: 'Catering',
  tab: 'Catering',
  value: 'Catering',
  icon: 'meal',
  img: 'kitchen.webp',
  h3: 'Care in every meal.',
  p: 'Varied meals at times that suit your project, with attention to food safety.',
  tags: ['Varied meals', 'Custom meal times', 'Food safety care'],
  slug: 'Worker catering',
  lede: 'Care in every meal. We arrange catering for your team at times that suit the project, with attention to food safety and a clear scope of service from the start.'
}, {
  name: 'Facilities management',
  tab: 'Facilities',
  value: 'Facilities management',
  icon: 'shield-check',
  img: 'facilities-management.webp',
  h3: 'We take care of the details.',
  p: 'Cleaning, maintenance and supervision, with every issue followed up until it is resolved.',
  tags: ['Cleaning and maintenance', 'Security and supervision', 'Reports and follow-up'],
  slug: 'Worker accommodation facilities management',
  lede: 'We take care of the details. We handle cleaning, maintenance, supervision and operational follow-up to keep accommodation facilities ready, within the agreed scope.'
}] : [{
  name: 'الإسكان',
  tab: 'الإسكان',
  value: 'الإسكان',
  icon: 'home',
  img: 'room-red-bedding.webp',
  contain: true,
  h3: 'مكان يليق بفريقك.',
  p: 'غرف مفروشة وأسرّة وخزائن، مع متابعة التشغيل والنظافة.',
  tags: ['غرف مجهّزة', 'مرافق مشتركة', 'متابعة تشغيلية'],
  slug: 'سكن العمالة للشركات',
  lede: 'مكان يليق بفريقك. نوفّر سكن العمالة للشركات مع غرف مجهزة ومتابعة للتشغيل، ونرتّب الخدمات بحسب موقع المشروع وعدد الأفراد ومدة السكن.'
}, {
  name: 'النقل',
  tab: 'النقل',
  value: 'النقل',
  icon: 'bus',
  img: 'team.webp',
  h3: 'يومهم يبدأ براحة.',
  p: 'رحلات بين السكن والعمل، وفق مواعيد فريقك والخطة المتفق عليها.',
  tags: ['تنظيم الرحلات', 'توافق مع الورديات', 'ربط السكن بالعمل'],
  slug: 'نقل العمالة',
  lede: 'يومهم يبدأ براحة. رحلات بين السكن والعمل، وفق مواعيد فريقك والخطة المتفق عليها.'
}, {
  name: 'الإعاشة',
  tab: 'الإعاشة',
  value: 'الإعاشة',
  icon: 'meal',
  img: 'kitchen.webp',
  h3: 'عناية في كل وجبة.',
  p: 'وجبات متنوعة بمواعيد تناسب مشروعك، مع العناية بسلامة الغذاء.',
  tags: ['وجبات متنوعة', 'مواعيد مخصصة', 'عناية بسلامة الغذاء'],
  slug: 'إعاشة العمالة',
  lede: 'عناية في كل وجبة. وجبات متنوعة بمواعيد تناسب مشروعك، مع العناية بسلامة الغذاء.'
}, {
  name: 'إدارة المرافق',
  tab: 'إدارة المرافق',
  value: 'إدارة المرافق',
  icon: 'shield-check',
  img: 'facilities-management.webp',
  h3: 'التفاصيل علينا.',
  p: 'نظافة وصيانة وإشراف، مع متابعة الملاحظات حتى معالجتها.',
  tags: ['نظافة وصيانة', 'أمن وإشراف', 'تقارير ومتابعة'],
  slug: 'إدارة مرافق سكن العمالة',
  lede: 'التفاصيل علينا. نظافة وصيانة وإشراف، مع متابعة الملاحظات حتى معالجتها.'
}];
window.KIT_PHOTOS = window.KIT_EN ? [{
  file: 'room-red-bedding.webp',
  kicker: 'Residence rooms',
  sub: 'Their space to rest.',
  title: 'This is where the day’s fatigue ends.',
  copy: 'Made-up beds and lockers for personal belongings. An orderly space to rest after work.'
}, {
  file: 'kitchen.webp',
  kicker: 'Central kitchen',
  sub: 'Where care for every meal begins.',
  title: 'Care starts here.',
  copy: 'A central kitchen equipped for meal preparation. Details that support your team’s day.'
}, {
  file: 'lounge.webp',
  kicker: 'Laundry areas',
  sub: 'Everyday tasks, made easier.',
  title: 'A lighter day. Cleaner clothes.',
  copy: 'A shared laundry area that makes caring for clothes part of an easy daily routine.'
}, {
  file: 'private-bathroom.webp',
  kicker: 'Bathrooms',
  sub: 'Privacy for every room.',
  title: 'Privacy completes comfort.',
  copy: 'A private bathroom for each room, because comfort starts with everyday needs.'
}, {
  file: 'facilities-management.webp',
  kicker: 'Facilities and corridors',
  sub: 'Care at every step.',
  title: 'Behind the comfort, constant care.',
  copy: 'Orderly corridors, with cleaning, maintenance and follow-up that keep the place ready.'
}] : [{
  file: 'room-red-bedding.webp',
  kicker: 'غرف السكن',
  sub: 'مساحتهم للراحة.',
  title: 'هنا، ينتهي التعب.',
  copy: 'أسرّة مجهّزة وخزائن للأغراض. مساحة مرتّبة للراحة بعد يوم العمل.'
}, {
  file: 'kitchen.webp',
  kicker: 'المطبخ المركزي',
  sub: 'هنا تبدأ العناية بالوجبة.',
  title: 'العناية، تبدأ من هنا.',
  copy: 'مطبخ مركزي وتجهيزات لإعداد الوجبات. تفاصيل تدعم يوم فريقك.'
}, {
  file: 'lounge.webp',
  kicker: 'مناطق الغسيل',
  sub: 'تفاصيل يومية، أسهل.',
  title: 'ليوم أخفّ. وملابس أنظف.',
  copy: 'منطقة مشتركة للغسيل، مجهّزة لتسهيل العناية بالملابس ضمن روتينهم اليومي.'
}, {
  file: 'private-bathroom.webp',
  kicker: 'دورات المياه',
  sub: 'خصوصية لكل غرفة.',
  title: 'خصوصية، تكمّل الراحة.',
  copy: 'حمّام خاص لكل غرفة. لأن الراحة تبدأ من تلبية الاحتياجات اليومية.'
}, {
  file: 'facilities-management.webp',
  kicker: 'المرافق والممرات',
  sub: 'عناية بكل خطوة.',
  title: 'خلف الراحة، عناية مستمرة.',
  copy: 'ممرات منظّمة، ونظافة وصيانة ومتابعة تحافظ على جاهزية المكان.'
}];
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/data.js", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.TextLink = __ds_scope.TextLink;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.ICON_NAMES = __ds_scope.ICON_NAMES;

__ds_ns.IsoMark = __ds_scope.IsoMark;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.FaqItem = __ds_scope.FaqItem;

__ds_ns.JourneyStep = __ds_scope.JourneyStep;

__ds_ns.ResidentCard = __ds_scope.ResidentCard;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.StepPill = __ds_scope.StepPill;

__ds_ns.Field = __ds_scope.Field;

__ds_ns.PlanChoice = __ds_scope.PlanChoice;

__ds_ns.ServiceCheck = __ds_scope.ServiceCheck;

__ds_ns.LifeStop = __ds_scope.LifeStop;

__ds_ns.ServiceTab = __ds_scope.ServiceTab;

__ds_ns.SiteFooter = __ds_scope.SiteFooter;

__ds_ns.SiteHeader = __ds_scope.SiteHeader;

})();
