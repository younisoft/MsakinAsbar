(() => {
const { Button, TextLink, IconButton, Icon, Eyebrow, Tag, StepPill, ResidentCard, JourneyStep, FaqItem, Field, PlanChoice, ServiceCheck, ServiceTab, LifeStop, SiteHeader, SiteFooter } = window.MsakinAsbarDesignSystem_adf259;
const A = window.KIT_ASSETS, t = window.kt, EN = window.KIT_EN;

function PlanSection({ plan, setPlan, onSubmit }) {
  const n = plan.services.length;
  const status = EN ? (n === 0 ? 'Choose at least one service' : n === 1 ? '1 service selected' : n + ' services selected') : (n === 0 ? 'اختر خدمة واحدة على الأقل' : n === 1 ? 'خدمة واحدة مختارة' : n === 2 ? 'خدمتان مختارتان' : n + ' خدمات مختارة');
  const toggle = (s) => setPlan({ ...plan, services: plan.services.includes(s) ? plan.services.filter(x => x !== s) : [...plan.services, s] });
  return (
    <section className="plan-section" id="plan">
      <div className="plan-intro">
        <Eyebrow>{t('البداية عندك. والتفاصيل علينا.', 'You start. We handle the details.')}</Eyebrow>
        <h2>{t('احتياجك واضح.', 'Your needs are clear.')}<br/><span>{t('وحلّه عندنا.', 'We have the answer.')}</span></h2>
        <p>{t('حدّد الموقع، عدد الأفراد والخدمات.', 'Tell us the location, team size and services.')}</p>
        <TextLink trailing="arrow">{t('تعرّف على أسبار', 'Company profile (Arabic)')}</TextLink>
      </div>
      <form className="plan-card" onSubmit={(e) => { e.preventDefault(); if (n) onSubmit(); }}>
        <div className="plan-card-top"><span>{t('جهّز احتياج فريقك', 'Plan your team’s needs')}</span><StepPill>01 / 02</StepPill></div>
        <div className="plan-fields">
          <Field label={t('أين يقع مشروعك؟', 'Where is your project?')} placeholder={t('المدينة أو موقع العمل', 'City or work site')} value={plan.city} onChange={(e) => setPlan({ ...plan, city: e.target.value })} />
          <Field label={t('كم عدد أفراد فريقك؟', 'How many people on your team?')} type="number" placeholder={t('مثال: 50', 'e.g. 50')} value={plan.workers} onChange={(e) => setPlan({ ...plan, workers: e.target.value })} />
        </div>
        <fieldset><legend>{t('الخدمات التي تحتاجها', 'Services you need')}</legend>
          <div className="plan-options">{window.KIT_SERVICES.map(s => <PlanChoice key={s.value} icon={s.icon} label={s.tab} value={s.value} checked={plan.services.includes(s.value)} onChange={() => toggle(s.value)} />)}</div>
        </fieldset>
        <div className="plan-card-bottom"><p>{status}</p><Button type="submit" variant="dark" size="sm" arrow>{t('أكمل طلبك', 'Continue')}</Button></div>
        <p className="plan-note">{t('راجع احتياجك مع فريقنا.', 'Review your needs with our team.')}</p>
      </form>
    </section>
  );
}
window.PlanSection = PlanSection;
})();
