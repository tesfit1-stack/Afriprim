import Layout from '../components/Layout';
import { useState } from 'react';
import { useI18n } from '../components/i18n';

export default function Contact(){
  const { t } = useI18n();
  const [state, setState] = useState({ name:'', email:'', company:'', brief:'' });
  const [status, setStatus] = useState('idle');

  async function submit(e){
    e.preventDefault();
    setStatus('loading');
    try{
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type':'application/json' },
        body: JSON.stringify(state)
      });
      if(res.ok){ setStatus('ok'); } else { setStatus('fail'); }
    }catch(err){ setStatus('fail'); }
  }

  return (
    <Layout title="AfriPrim — Contact">
      <section className="py-20" style={{background:'#1C1C1C'}}>
        <div className="container grid md:grid-cols-2 gap-10 items-start text-white">
          <div>
            <h1 className="text-3xl font-extrabold">{t('letsBuild')}</h1>
            <p className="mt-4 text-white/80">{t('contactLead')}</p>
            <div className="mt-6 text-white/90 text-sm">
              <div>AFRIPRIM SOLUTIONS, LDA</div>
              <div>info@afriprims.com • www.afriprims.com</div>
              <div className="text-white/60 mt-1">Luanda, Angola</div>
            </div>
          </div>
          <form onSubmit={submit} className="rounded-2xl p-6 bg-white/5 border border-white/10">
            <div className="grid grid-cols-1 gap-4">
              <input className="w-full rounded-xl px-4 py-3 bg-white text-neutral-900" placeholder={t('yourName')} value={state.name} onChange={e=>setState({...state, name:e.target.value})}/>
              <input type="email" className="w-full rounded-xl px-4 py-3 bg-white text-neutral-900" placeholder={t('email')} value={state.email} onChange={e=>setState({...state, email:e.target.value})}/>
              <input className="w-full rounded-xl px-4 py-3 bg-white text-neutral-900" placeholder={t('companyOptional')} value={state.company} onChange={e=>setState({...state, company:e.target.value})}/>
              <textarea className="w-full rounded-xl px-4 py-3 bg-white text-neutral-900 min-h-[120px]" placeholder={t('projectBrief')} value={state.brief} onChange={e=>setState({...state, brief:e.target.value})}/>
              <button className="rounded-xl px-5 py-3 font-semibold text-white" style={{background:'#E67E22'}}>{t('sendInquiry')}</button>
              {status==='ok' && <p className="text-xs text-green-300">{t('sentOk')}</p>}
              {status==='fail' && <p className="text-xs text-red-300">{t('sentFail')}</p>}
              {status==='loading' && <p className="text-xs text-white/60">Sending…</p>}
              <p className="text-xs text-white/60">This form uses a serverless function. Configure env vars to send emails.</p>
            </div>
          </form>
        </div>
      </section>
    </Layout>
  );
}
