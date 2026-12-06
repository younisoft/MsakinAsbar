(() => {
const { Button, TextLink, IconButton, Icon, Eyebrow, Tag, StepPill, ResidentCard, JourneyStep, FaqItem, Field, PlanChoice, ServiceCheck, ServiceTab, LifeStop, SiteHeader, SiteFooter } = window.MsakinAsbarDesignSystem_adf259;
const A = window.KIT_ASSETS, t = window.kt, EN = window.KIT_EN;

function ResidentComfort({ go }) {
  return (
    <section className="resident-comfort">
      <header className="resident-heading"><Eyebrow>{t('تفاصيل صغيرة. وراحة أكبر.', 'Small details. Greater comfort.')}</Eyebrow><h2>{t('راحة تليق بكل فرد.', 'Comfort for every resident.')}</h2><p>{t('احتياجات يومية، مرتّبة من البداية.', 'Everyday needs, arranged from day one.')}</p></header>
      <div className="resident-deck">
        <ResidentCard tone="locker" icon="locker" index="01" title={EN ? <>A locker<br/>of their own.</> : <>خزانة<br/>لأغراضه.</>}>{t('مساحة خاصة للملابس والمتعلقات.', 'Private space for clothes and belongings.')}</ResidentCard>
        <ResidentCard tone="bed" icon="bed" index="02" title={EN ? <>A made-up bed.<br/>Restful sleep.</> : <>سرير مجهّز.<br/>ونوم مريح.</>}>{t('راحة بعد يوم العمل.', 'Real rest after the working day.')}</ResidentCard>
        <div className="resident-portrait"><Icon name="home" size={96} strokeWidth={1.2} /><h3>{t('ما الذي يحصل عليه', 'What every worker')}<span>{t('كل عامل', 'gets')}</span></h3><div className="resident-portrait-caption"><span className="resident-status"></span>{t('راحتهم مسؤوليتنا.', 'Their comfort is our responsibility.')}</div></div>
        <ResidentCard tone="shared" icon="sofa" index="03" title={EN ? <>A place to meet.<br/>Time to unwind.</> : <>مساحة للقاء.<br/>ووقت للراحة.</>}>{t('جلسات مشتركة للراحة والتواصل.', 'Shared seating for rest and connection.')}</ResidentCard>
        <ResidentCard tone="care" icon="shield-check" index="04" title={EN ? <>A cared-for place.<br/>Every day.</> : <>عناية بالمكان.<br/>كل يوم.</>}>{t('نظافة وصيانة ومتابعة.', 'Cleaning, maintenance and follow-up.')}</ResidentCard>
      </div>
      <div className="resident-actions"><Button size="sm" arrow onClick={() => go('plan')}>{t('جهّز سكن فريقك', 'Plan your team’s housing')}</Button><p>{t('التجهيزات بحسب الموقع والباقة.', 'Amenities vary by site and package.')}</p></div>
    </section>
  );
}
window.ResidentComfort = ResidentComfort;
})();
