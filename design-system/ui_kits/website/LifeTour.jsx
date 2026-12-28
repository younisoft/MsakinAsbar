(() => {
const { Button, TextLink, IconButton, Icon, Eyebrow, Tag, StepPill, ResidentCard, JourneyStep, FaqItem, Field, PlanChoice, ServiceCheck, ServiceTab, LifeStop, SiteHeader, SiteFooter } = window.MsakinAsbarDesignSystem_adf259;
const A = window.KIT_ASSETS, t = window.kt, EN = window.KIT_EN;

function LifeTour({ go }) {
  const P = window.KIT_PHOTOS;
  const [i, setI] = React.useState(0);
  const [zoom, setZoom] = React.useState(false);
  const p = P[i], num = '0' + (i + 1);
  const sel = (j) => setI((j + P.length) % P.length);
  return (
    <section className="life-tour" id="spaces">
      <header className="life-heading">
        <div><Eyebrow number="03">{t('الحياة في أسبار', 'Life at Aspar')}</Eyebrow><h2>{t('وراء كل باب،', 'Behind every door,')}<br/><span>{t('راحة.', 'comfort.')}</span></h2></div>
        <div className="life-intro"><p>{t('للراحة تفاصيل. من سرير مرتّب،', 'Comfort lives in the details. From a tidy bed')}<br/>{t('إلى مرافق تسهّل كل يوم.', 'to facilities that make every day easier.')}</p><span className="life-invitation">{t('خذ جولة في تفاصيل المكان', 'Take a tour of the place')} <span>{t('↙', '↘')}</span></span></div>
      </header>
      <div className="life-layout">
        <div>
          <div className="life-route-heading"><span className="life-route-dot"></span> {t('خمس محطات. ليوم أريح.', 'Five stops. An easier day.')}</div>
          <div className="life-stops">{P.map((s, j) => <LifeStop key={j} number={'0' + (j + 1)} label={s.kicker} sub={s.sub} active={i === j} arrow={t('↖', '↗')} onClick={() => sel(j)} />)}</div>
          <div style={{ marginTop: 27 }}><TextLink trailing="arrow" onClick={() => go('plan')}>{t('مكان يليق بفريقك', 'A place worthy of your team')}</TextLink></div>
        </div>
        <div>
          <div className="life-photo-wrap">
            <button className="life-zoom" onClick={() => setZoom(true)}><img key={p.file} src={A + p.file} alt={p.kicker} /><span className="life-zoom-label"><Icon name="expand" /><span>{t('شاهد التفاصيل', 'View details')}</span></span></button>
            <div className="life-stamp">{t('راحتهم،', 'Their comfort,')}<br/>{t('في كل تفصيلة.', 'in every detail.')}</div>
          </div>
          <div className="life-caption"><span className="life-scene-number" dir="ltr">{num}</span><div><small>{p.kicker}</small><h3>{p.title}</h3><p>{p.copy}</p></div></div>
          <div className="life-navigation"><span className="life-progress"><span style={{ width: (i + 1) / P.length * 100 + '%' }}></span></span><span className="life-page" dir="ltr">{num} <span>/ 05</span></span><div style={{ display: 'flex', gap: 8 }}><IconButton icon={EN ? 'arrow-left' : 'arrow-right'} label={t('المحطة السابقة', 'Previous stop')} onClick={() => sel(i - 1)} /><IconButton icon={EN ? 'arrow-right' : 'arrow-left'} label={t('المحطة التالية', 'Next stop')} onClick={() => sel(i + 1)} /></div></div>
        </div>
      </div>
      {zoom && <div className="photo-backdrop" onClick={(e) => e.target === e.currentTarget && setZoom(false)}><div className="photo-dialog"><IconButton variant="white" icon="close" label={t('إغلاق الصورة', 'Close photo')} onClick={() => setZoom(false)} /><img src={A + p.file} alt={p.kicker} /><p>{p.kicker}</p></div></div>}
    </section>
  );
}
window.LifeTour = LifeTour;
})();
