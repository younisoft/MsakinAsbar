(() => {
const { Button, TextLink, IconButton, Icon, Eyebrow, Tag, StepPill, ResidentCard, JourneyStep, FaqItem, Field, PlanChoice, ServiceCheck, ServiceTab, LifeStop, SiteHeader, SiteFooter } = window.MsakinAsbarDesignSystem_adf259;
const A = window.KIT_ASSETS, t = window.kt, EN = window.KIT_EN;

const NAV = EN ? { 'About': 'about', 'Services': 'services', 'Life at Aspar': 'spaces', 'How it works': 'journey' } : { 'عن أسبار': 'about', 'خدماتنا': 'services', 'الحياة في أسبار': 'spaces', 'كيف نبدأ؟': 'journey' };
const KEY = 'ma-kit-page-' + (EN ? 'en' : 'ar');
function App() {
  const [page, setPage] = React.useState(() => localStorage.getItem(KEY) || 'home');
  const [plan, setPlan] = React.useState({ city: '', workers: '', services: [window.KIT_SERVICES[0].value] });
  const [recap, setRecap] = React.useState(false);
  const [current, setCurrent] = React.useState(null);
  React.useEffect(() => localStorage.setItem(KEY, page), [page]);
  const go = (id) => { setTimeout(() => { const el = document.getElementById(id); if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY - 110, behavior: 'smooth' }); else window.scrollTo({ top: 0 }); }, 30); };
  const goHome = (id) => { setPage('home'); go(id || 'top'); };
  const openDetail = (i) => { setPage('detail:' + i); window.scrollTo({ top: 0 }); };
  const addService = (s) => { if (s && !plan.services.includes(s)) setPlan({ ...plan, services: [...plan.services, s] }); go('plan'); };
  const logo = A + 'logo-transparent.webp', lang = EN ? 'en' : 'ar';
  if (page.startsWith('detail:')) return <><ServiceDetail index={+page.split(':')[1]} goHome={goHome} openDetail={openDetail} /><SiteFooter lang={lang} logoSrc={logo} onNavigate={() => goHome()} /></>;
  return (
    <div className="site" id="top">
      <div className="site-header-wrap"><SiteHeader logoSrc={logo} links={Object.keys(NAV)} ctaLabel={t('اطلب عرضك', 'Get a quote')} langLabel={t('English', 'العربية')} current={current} onNavigate={(l) => { setCurrent(l); go(l ? NAV[l] : 'top'); }} onCta={() => go('plan')} /></div>
      <Hero go={go} />
      <PlanSection plan={plan} setPlan={setPlan} onSubmit={() => { setRecap(true); go('contact'); }} />
      <Services addService={addService} openDetail={openDetail} />
      <div id="about"></div>
      <ResidentComfort go={go} />
      <LifeTour go={go} />
      <CareBand />
      <Journey />
      <Faq go={go} />
      <Contact plan={plan} setPlan={setPlan} recap={recap} />
      <div className="closing-line">{t('مكان يليق بفريقك', 'A place for your people')}<span>.</span></div>
      <SiteFooter lang={lang} logoSrc={logo} onNavigate={() => go('top')} />
    </div>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App />);
})();
