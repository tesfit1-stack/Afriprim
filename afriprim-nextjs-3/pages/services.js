import Layout from '../components/Layout';
import { useI18n } from '../components/i18n';

export default function Services(){
  const { t } = useI18n();
  const items = [
    ['Mine Action Support','Non-technical & technical survey, QA/QC integration, risk education.'],
    ['Construction & Civil Works','Road works, small commercial builds, drainage, walls, and facilities.'],
    ['Environmental Remediation','Oil-impacted soils, site cleanup, monitoring & reporting.'],
    ['Logistics & Plant','Fleet, machinery, field camps, and mobilization support.'],
    ['Program Management','End-to-end delivery, donor liaison, compliance, and reporting.'],
    ['HSE & Quality','Safety culture, SOPs, training, and incident response.'],
  ];
  return (
    <Layout title="AfriPrim — Services">
      <section className="py-20" style={{background:'#F7F7F7'}}>
        <div className="container">
          <h1 className="text-3xl font-extrabold mb-8">{t('whatWeDo')}</h1>
          <div className="grid md:grid-cols-3 gap-6">
            {items.map(([title, desc], i)=>(
              <div key={i} className="rounded-2xl p-6 border bg-white hover:shadow-md" style={{borderColor:'#eee'}}>
                <div className="text-lg font-bold">{title}</div>
                <p className="mt-2 text-sm text-neutral-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
