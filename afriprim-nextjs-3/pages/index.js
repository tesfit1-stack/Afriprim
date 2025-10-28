import Layout from '../components/Layout';

const COLORS = { orange:'#E67E22', black:'#1C1C1C', light:'#F7F7F7' };

export default function Home() {
  return (
    <Layout title="AfriPrim — Home">
      <section id="home" className="relative overflow-hidden">
        <div className="absolute inset-0" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?q=80&w=1600&auto=format&fit=crop" alt="Construction" className="h-full w-full object-cover" />
          <div className="absolute inset-0" style={{ background: 'linear-gradient(180deg, rgba(0,0,0,.55), rgba(0,0,0,.35))' }} />
        </div>
        <HeroContent />
      </section>
      <About />
    </Layout>
  );
}

import { useI18n } from '../components/i18n';

function HeroContent(){
  const { t } = useI18n();
  return (
    <div className="relative container py-24 md:py-36 text-white">
      <div className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs border border-white/70">{t('brandTag')}</div>
      <h1 className="mt-6 max-w-3xl text-4xl md:text-6xl font-extrabold leading-tight">{t('heroTitle')}</h1>
      <p className="mt-4 max-w-2xl text-white/85">{t('heroLead')}</p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href="/services" className="rounded-full px-5 py-3 font-semibold text-white" style={{ backgroundColor: COLORS.orange }}>{t('exploreServices')}</a>
        <a href="/contact" className="rounded-full px-5 py-3 font-semibold border border-white/50 text-white">{t('requestProposal')}</a>
      </div>
      <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
        <Stat value="156 km+" labelKey="stats1" />
        <Stat value="$2M" labelKey="stats2" />
        <Stat value="10%" labelKey="stats3" />
        <Stat value="QA/QC" labelKey="stats4" />
      </div>
    </div>
  );
}

function Stat({ value, labelKey }){
  const { t } = useI18n();
  return (
    <div className="text-center">
      <div className="text-3xl md:text-4xl font-extrabold" style={{ color: COLORS.orange }}>{value}</div>
      <div className="text-sm text-neutral-200">{t(labelKey)}</div>
    </div>
  );
}

function About(){
  const { t } = useI18n();
  return (
    <section id="about" className="container py-20">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-extrabold"> {t('whoWeAre')} </h2>
          <p className="mt-4 text-neutral-600">{t('aboutText')}</p>
        </div>
        <div className="relative bg-white rounded-2xl shadow-lg p-6">
          <img src="/afriprim-logo.svg" alt="AfriPrim Logo" className="w-full h-72 object-contain" />
        </div>
      </div>
    </section>
  );
}
