(() => {
const { Button, TextLink, IconButton, Icon, Eyebrow, Tag, StepPill, ResidentCard, JourneyStep, FaqItem, Field, PlanChoice, ServiceCheck, ServiceTab, LifeStop, SiteHeader, SiteFooter } = window.MsakinAsbarDesignSystem_adf259;
const A = window.KIT_ASSETS, t = window.kt, EN = window.KIT_EN;

function CareBand() {
  const pts = EN ? [['Direct contact', 'One point of contact for every service.'], ['Clear cost', 'A clear offer before operations start.'], ['Flexible solutions', 'Solutions that fit your team’s size.'], ['Ongoing follow-up', 'We track feedback and service quality.']] : [['تواصل مباشر', 'جهة واحدة لكل الخدمات.'], ['تكلفة واضحة', 'عرض واضح قبل التشغيل.'], ['مرونة في الحلول', 'حلول تناسب حجم فريقك.'], ['متابعة مستمرة', 'متابعة الملاحظات وجودة الخدمات.']];
  return (
    <section className="care-band">
      <Eyebrow variant="apple">{t('لماذا أسبار؟', 'Why Aspar?')}</Eyebrow>
      <div className="care-intro"><h2>{t('إدارة واحدة.', 'One management.')}<br/>{t('وراحة أكبر.', 'Greater comfort.')}</h2><div className="care-equation"><strong>04</strong><span>{t('خدمات مترابطة', 'connected services')}</span><i>/</i><strong>01</strong><span>{t('شريك واحد', 'single partner')}</span></div></div>
      <div className="care-points">{pts.map(([h, p], j) => <div key={h}><span>{'0' + (j + 1)}</span><h3>{h}</h3><p>{p}</p></div>)}</div>
    </section>
  );
}
function Journey() {
  const [active, setActive] = React.useState(0);
  const steps = EN ? [['We define your needs', 'Location, headcount and length of stay.'], ['We prepare the offer', 'Services, package and housing plan.'], ['We start operations', 'We prepare the residence and organize services.'], ['We follow up', 'We review feedback and track maintenance.']] : [['نفهم احتياجك', 'الموقع، العدد ومدة السكن.'], ['نجهّز العرض', 'الخدمات، الباقة وخطة السكن.'], ['نبدأ التشغيل', 'نجهّز السكن وننظّم الخدمات.'], ['نتابع التفاصيل', 'نراجع الملاحظات ونتابع الصيانة.']];
  return (
    <section className="section" id="journey">
      <div className="section-heading"><div><Eyebrow number="04">{t('آلية العمل', 'How it works')}</Eyebrow><h2>{t('خطوات واضحة.', 'Clear steps.')}<br/>{t('من أول تواصل.', 'From the first call.')}</h2></div><p>{t('نفهم احتياجك، نجهّز السكن، ونتابع التشغيل.', 'We understand your needs, prepare the residence and follow up on operations.')}</p></div>
      <ol className="journey-steps">{steps.map(([h, p], j) => <div key={h} onMouseEnter={() => setActive(j)} style={{ display: 'contents' }}><JourneyStep number={'0' + (j + 1)} title={h} active={j <= active}>{p}</JourneyStep></div>)}</ol>
      <div className="sector-line"><span>{t('حلول تناسب أعمالك', 'Solutions for your sector')}</span><p>{t('المقاولات · المصانع · التشغيل · النقل · الضيافة', 'Contracting · Factories · Operations · Logistics · Hospitality')}</p></div>
    </section>
  );
}
function Faq({ go }) {
  const qs = EN ? [['Can I choose the services?', 'Yes. You choose the services, and we set out the details in the offer.'], ['What do you need to prepare a quote?', 'Headcount, location, length of stay and the services you need.'], ['Are cleaning and maintenance included?', 'Yes, according to the site and the agreed package.'], ['Can you work around shift schedules?', 'We arrange transport and meals around your team’s schedule and the agreed plan.']] : [['أقدر أختار الخدمات؟', 'نعم. تختار الخدمات، ونوضح تفاصيلها في العرض.'], ['وش تحتاجون لعرض السعر؟', 'عدد الأفراد، الموقع، مدة السكن والخدمات المطلوبة.'], ['هل تشمل النظافة والصيانة؟', 'نعم، بحسب الموقع والباقة المتفق عليها.'], ['هل تناسب مواعيد الورديات؟', 'نرتّب النقل والوجبات وفق مواعيد فريقك والخطة المتفق عليها.']];
  return (
    <section className="section faq" id="faq">
      <div><Eyebrow number="05">{t('أسئلة شائعة', 'FAQ')}</Eyebrow><h2>{t('أسئلتك.', 'Your questions.')}<br/>{t('وإجاباتنا.', 'Our answers.')}</h2><TextLink onClick={() => go('contact')}>{t('اسأل فريقنا', 'Ask our team')}</TextLink></div>
      <div className="faq-list">{qs.map(([q, a]) => <FaqItem key={q} question={q}>{a}</FaqItem>)}</div>
    </section>
  );
}
Object.assign(window, { CareBand, Journey, Faq });
})();
