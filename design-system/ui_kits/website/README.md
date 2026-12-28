# Website UI kit — msakinasbar.com

Interactive recreation of the Arabic (RTL) marketing site from `younisoft/MsakinAsbar` (index.html + refinement.css/experience.css/life.css/footer.css, and the service detail template from seo-pages.css).

**Screens**
- Home — floating header, orbit hero, plan card (step 1), services switcher, resident amenity deck, "life at Asbar" photo tour with zoom dialog, dark care band, journey steps, FAQ, quote form (step 2), closing line, footer.
- Service detail — `/services/<slug>/` layout: plain header, breadcrumb, hero + photo, copy sections, sticky checklist, related services.

**Interactions**: header nav scrolls; plan card choices sync into the quote form recap; "أضف لطلبك" adds a service; service tabs swap photo + panel; life stops / arrows / zoom; FAQ disclosure; service links open the detail page; WhatsApp submit is simulated.

**Files**: `index.html` (App), `Hero.jsx`, `PlanSection.jsx`, `Services.jsx`, `ResidentComfort.jsx`, `LifeTour.jsx`, `CareJourneyFaq.jsx`, `Contact.jsx`, `ServiceDetail.jsx`, `data.js`, `kit.css` (section layout; primitives come from the DS bundle).

Omitted: the animated about-section SVG illustration (bespoke vector art), mobile dial carousel, reading-progress bar, English /en/ mirror (same layout, LTR).
