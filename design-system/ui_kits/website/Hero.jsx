(() => {
const { Button, TextLink, IconButton, Icon, Eyebrow, Tag, StepPill, ResidentCard, JourneyStep, FaqItem, Field, PlanChoice, ServiceCheck, ServiceTab, LifeStop, SiteHeader, SiteFooter } = window.MsakinAsbarDesignSystem_adf259;
const A = window.KIT_ASSETS, t = window.kt, EN = window.KIT_EN;

function Hero({ go }) {
  return (
    <section className="hero">
      <div className="hero-copy">
        <Eyebrow variant="pill">{t('مساكن أسبار · راحتهم مسؤوليتنا', 'Aspar Residences · Their comfort is our responsibility')}</Eyebrow>
        <h1><span>{t('راحة فريقك.', 'Your team at ease.')}</span><br/><span className="outline-word">{t('بداية نجاحك.', 'Your work on track.')}</span></h1>
        <p>{t('سكن العمالة للشركات، نقل وإعاشة.', 'Worker accommodation for companies, with transport and catering.')}<br/>{t('راحة فريقك مع شريك واحد.', 'Your team’s comfort, through one partner.')}</p>
        <div className="hero-actions"><Button size="hero" arrow onClick={() => go('plan')}>{t('جهّز سكن فريقك', 'Plan your team’s housing')}</Button><TextLink onClick={() => go('services')}>{t('اكتشف خدماتنا', 'Explore our services')}</TextLink></div>
        <div className="hero-bottom"><div className="hero-pills">{(EN ? ['Housing', 'Transport', 'Catering', 'Facilities'] : ['إسكان', 'نقل', 'إعاشة', 'إدارة مرافق']).map(p => <span key={p}>{p}</span>)}</div><span className="scroll-dot"></span></div>
      </div>
      <div className="orbit-visual">
        <div className="orbit-disc"></div><div className="orbit-ring"></div>
        <span className="orbit-topline">{t('عناية بكل يوم.', 'Care, every day.')}</span>
        <img className="orbit-art" src={A + 'hero-service-orbit.webp'} alt={t('رسم ثلاثي الأبعاد لسترة وخوذة سلامة تحيط بهما خدمات السكن والنقل والإعاشة', '3D illustration of a safety vest and helmet surrounded by housing, transport and catering services')} />
        <div className="orbit-note"><Icon name="shield-check" /><span>{t('أكثر من سكن.', 'More than housing.')}<small>{t('عناية يومية', 'Daily care')}</small></span></div>
        <a className="orbit-link" onClick={() => go('spaces')}><span>{t('راحة فريقك تبدأ هنا', 'Your team’s comfort starts here')}<small>{t('اكتشف مساكننا', 'See our residences')}</small></span><Icon name={EN ? 'arrow-right' : 'arrow-left'} /></a>
      </div>
    </section>
  );
}
window.Hero = Hero;
})();
