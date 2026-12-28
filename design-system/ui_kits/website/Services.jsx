(() => {
const { Button, TextLink, IconButton, Icon, Eyebrow, Tag, StepPill, ResidentCard, JourneyStep, FaqItem, Field, PlanChoice, ServiceCheck, ServiceTab, LifeStop, SiteHeader, SiteFooter } = window.MsakinAsbarDesignSystem_adf259;
const A = window.KIT_ASSETS, t = window.kt, EN = window.KIT_EN;

function Services({ addService, openDetail }) {
  const [i, setI] = React.useState(0);
  const s = window.KIT_SERVICES[i];
  return (
    <section className="section" id="services">
      <div className="services-heading">
        <div><Eyebrow number="01">{t('خدماتنا', 'Our services')}</Eyebrow><h2>{t('تفاصيل كثيرة.', 'Many details.')}<br/><span className="red-text">{t('وشريك واحد.', 'One partner.')}</span></h2></div>
        <div className="services-summary"><div className="service-monogram"><Icon name="home" /><span>+</span><Icon name="shield-check" /></div><p>{t('سكن العمالة، النقل، الإعاشة وإدارة المرافق.', 'Worker accommodation, transport, catering and facilities management.')}<br/>{t('اختر الخدمة، واكتشف التفاصيل.', 'Choose a service to see the details.')}</p></div>
      </div>
      <div className="service-tabs" role="tablist">{window.KIT_SERVICES.map((x, j) => <ServiceTab key={x.value} icon={x.icon} label={x.tab} index={'0' + (j + 1)} active={i === j} onClick={() => setI(j)} />)}</div>
      <div className="service-showcase">
        <div className="service-photo"><img key={s.img} className={s.contain ? 'contain' : ''} src={A + s.img} alt={s.name} style={{ animation: 'fadeIn .4s ease-out' }} /><div className="service-photo-caption"><span>{s.tab}</span><span dir="ltr">{'0' + (i + 1)} / 04</span></div></div>
        <article className="service-panel" key={i}>
          <span className="chapter-index" dir="ltr">{'0' + (i + 1)}</span>
          <Eyebrow variant="muted">{s.name}</Eyebrow>
          <h3>{s.h3}</h3><p>{s.p}</p>
          <ul>{s.tags.map(x => <li key={x}><Tag>{x}</Tag></li>)}</ul>
          <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}><TextLink tone="red" onClick={() => addService(s.value)}>{t('أضف لطلبك', 'Add to your request')}</TextLink><TextLink trailing="arrow" onClick={() => openDetail(i)}>{s.slug}</TextLink></div>
        </article>
      </div>
      <div className="service-footnote"><span><Icon name="check" /> {t('خدمات حسب احتياجك', 'Services tailored to your needs')}</span><span><Icon name="check" /> {t('تفاصيل واضحة من البداية', 'Clear details from the start')}</span><a onClick={() => addService(null)}>{t('جهّز طلبك', 'Start your request')} <Icon name={EN ? 'arrow-right' : 'arrow-left'} size={19} /></a></div>
    </section>
  );
}
window.Services = Services;
})();
