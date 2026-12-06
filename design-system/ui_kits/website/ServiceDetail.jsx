(() => {
const { Button, TextLink, IconButton, Icon, Eyebrow, Tag, StepPill, ResidentCard, JourneyStep, FaqItem, Field, PlanChoice, ServiceCheck, ServiceTab, LifeStop, SiteHeader, SiteFooter } = window.MsakinAsbarDesignSystem_adf259;
const A = window.KIT_ASSETS, t = window.kt, EN = window.KIT_EN;

const BODY = {
  ar: [['سكن يناسب يوم فريقك', 'اختيار السكن يبدأ من طبيعة العمل. موقع المشروع، أوقات الورديات ومدة الإقامة تساعد في تحديد الاحتياج. شاركنا هذه التفاصيل لنراجع الخيارات والتجهيزات المناسبة قبل الاتفاق على التشغيل.'], ['ما الذي يشمله سكن العمالة؟', 'تشمل التجهيزات غرفًا مفروشة وأسرّة وخزائن. تتوفر مرافق مشتركة، وتختلف تفاصيل التجهيز والخدمات بحسب الموقع والباقة. نوضح لك ما يشمله العرض وما يحتاج إلى ترتيب إضافي قبل التعاقد.'], ['سكن ونقل وإعاشة في طلب واحد', 'يمكنك طلب الإسكان وحده أو إضافة النقل والإعاشة وإدارة المرافق. عند جمع الخدمات، يصبح احتياج السكن ومواعيد الرحلات والوجبات ضمن خطة متفق عليها، مع جهة واحدة للتواصل والمتابعة.']],
  en: [['Housing that fits your team’s day', 'Choosing accommodation starts with the nature of the work. Project location, shift times and length of stay all shape what you need. Share these details and we will review the right options and furnishings before operations are agreed.'], ['What does worker accommodation include?', 'Rooms come furnished with beds and lockers, with shared facilities. Furnishings and services vary by site and package, so we set out exactly what the offer includes, and what needs extra arrangement, before you sign.'], ['Housing, transport and catering in one request', 'You can request accommodation on its own or add transport, catering and facilities management. When services are combined, housing needs, trip times and meals sit within one agreed plan, with a single point of contact for follow-up.']],
};
const FAQ = {
  ar: [['هل يمكن طلب السكن دون خدمات إضافية؟', 'نعم، يمكنك اختيار الإسكان وحده أو إضافة النقل والإعاشة وإدارة المرافق، وتوضح التفاصيل في عرض السعر.'], ['هل تكلفة سكن العمالة ثابتة؟', 'يعتمد العرض على الموقع وعدد الأفراد ومدة السكن والتجهيزات والخدمات المطلوبة. تواصل معنا لمراجعة احتياجك.']],
  en: [['Can I book accommodation without extra services?', 'Yes. You can choose accommodation alone or add transport, catering and facilities management. The quote sets out the details.'], ['Is the cost of worker accommodation fixed?', 'The offer depends on location, headcount, length of stay, furnishings and services. Contact us to review your needs.']],
};
function ServiceDetail({ index, goHome, openDetail }) {
  const S = window.KIT_SERVICES, s = S[index], L = EN ? 'en' : 'ar', arrow = t('←', '→');
  return (
    <div style={{ background: '#f7f7f3' }}>
      <header className="detail-header"><a onClick={() => goHome()} style={{ cursor: 'pointer' }}><img src={A + 'logo-transparent.webp'} width="88" height="88" alt={t('مساكن أسبار', 'Aspar Residences')} style={{ objectFit: 'contain' }} /></a><nav><a onClick={() => goHome('services')}>{t('خدماتنا', 'Services')}</a><a onClick={() => goHome()}>{t('عن أسبار', 'About')}</a><a>{t('English', 'العربية')}</a><a className="detail-btn" onClick={() => goHome('plan')}>{t('اطلب عرضك', 'Get a quote')}</a></nav></header>
      <main className="detail-main">
        <nav className="breadcrumb"><a onClick={() => goHome()}>{t('الرئيسية', 'Home')}</a><span> / </span><span>{s.slug}</span></nav>
        <div className="detail-hero"><div><span className="eyebrow">{t('مساكن أسبار · خدماتنا', 'Aspar Residences · Our services')}</span><h1>{s.slug}</h1><p>{s.lede}</p><a className="detail-btn" onClick={() => goHome('plan')}>{t('جهّز احتياج فريقك', 'Plan your team’s needs')} {arrow}</a></div><img src={A + s.img} alt={s.slug} /></div>
        <div className="detail-layout">
          <article className="detail-copy">
            {BODY[L].map(([h, p]) => <section key={h}><h2>{h}</h2><p>{p}</p></section>)}
            <section style={{ borderBottom: 0 }}><h2>{t('أسئلة عن ', 'Questions about ')}{s.slug}</h2>{FAQ[L].map(([q, a]) => <FaqItem key={q} question={q}>{a}</FaqItem>)}</section>
          </article>
          <aside className="detail-checklist"><h2>{t('قبل طلب العرض', 'Before you request a quote')}</h2><p>{t('تفاصيل بسيطة. وعرض أوضح.', 'A few details. A clearer offer.')}</p><ul>{(EN ? ['City and work site', 'Headcount and length of stay', 'Preferred start date', 'Services and furnishings needed'] : ['المدينة وموقع العمل', 'عدد الأفراد ومدة السكن', 'موعد البدء المطلوب', 'الخدمات والتجهيزات المطلوبة']).map(x => <li key={x}>{x}</li>)}</ul><a className="detail-btn" onClick={() => goHome('contact')}>{t('تواصل مع فريقنا', 'Talk to our team')}</a><a className="phone" dir="ltr">+966 50 055 8677</a></aside>
        </div>
        <section className="related"><span className="eyebrow" style={{ fontSize: 16, color: 'var(--red-eyebrow)', fontWeight: 700 }}>{t('شريك واحد. خدمات مترابطة.', 'One partner. Connected services.')}</span><h2>{t('اكتشف خدمات مساكن أسبار', 'Explore Aspar Residences services')}</h2><div className="related-links">{S.map((x, j) => <a key={x.slug} onClick={() => openDetail(j)}>{x.slug}<span> {arrow}</span></a>)}</div></section>
      </main>
    </div>
  );
}
window.ServiceDetail = ServiceDetail;
})();
