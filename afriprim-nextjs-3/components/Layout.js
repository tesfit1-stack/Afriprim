import Head from 'next/head';
import Link from 'next/link';
import Analytics from './Analytics';
import { useI18n } from './i18n';

const COLORS = { orange:'#E67E22', black:'#1C1C1C' };

export default function Layout({ children, title = 'AfriPrim Solutions' }) {
  const { t, lang, setLang } = useI18n();
  return (
    <div className="min-h-screen bg-white text-neutral-900">
      <Head>
        <title>{title}</title>
        <link rel="icon" href="/favicon.svg" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#E67E22" />
        <meta name="description" content="AfriPrim Solutions — Operational excellence for safer, better-built communities." />
      </Head>
      <Analytics />
      <header className="sticky top-0 z-50 backdrop-blur bg-white/70 border-b" style={{borderColor:'#eee'}}>
        <div className="container py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-full grid place-items-center font-black text-white" style={{backgroundColor: COLORS.orange}}>AP</div>
            <div className="leading-tight">
              <div className="font-bold" style={{color: COLORS.black}}>AFRIPRIM SOLUTIONS, LDA</div>
              <div className="text-xs text-neutral-500">Clearing the Way, Building the Future</div>
            </div>
          </div>
          <nav className="hidden md:flex items-center gap-1">
            <Link href="/" className="px-3 py-2 text-sm hover:opacity-90">{t('home')}</Link>
            <Link href="/services" className="px-3 py-2 text-sm hover:opacity-90">{t('services')}</Link>
            <Link href="/projects" className="px-3 py-2 text-sm hover:opacity-90">{t('projects')}</Link>
            <Link href="/contact" className="px-3 py-2 text-sm hover:opacity-90">{t('contact')}</Link>
          </nav>
          <div className="flex items-center gap-2">
            <button onClick={()=>setLang(lang==='en'?'pt':'en')} className="text-xs rounded-full px-3 py-1 border" aria-label="Toggle language">
              {lang === 'en' ? 'PT' : 'EN'}
            </button>
            <Link href="/contact" className="hidden md:inline-flex rounded-full px-4 py-2 text-sm font-semibold text-white" style={{backgroundColor: COLORS.black}}>{t('talkToUs')}</Link>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <footer className="border-t bg-white" style={{borderColor:'#eee'}}>
        <div className="container py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-sm text-neutral-500">© {new Date().getFullYear()} AfriPrim Solutions, LDA. All rights reserved.</div>
          <div className="flex items-center gap-3 text-xs">
            <a href="/#about" className="hover:underline">{t('whoWeAre')}</a>
            <a href="/services" className="hover:underline">{t('services')}</a>
            <a href="/contact" className="hover:underline">{t('contact')}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
