import Layout from '../components/Layout';

export default function Projects(){
  const items = [
    { name: 'Road Corridor Survey (EN250)', img: 'https://images.unsplash.com/photo-1492173370608-7b43878e84a0?q=80&w=1200&auto=format&fit=crop', text: 'Scope tailored for 156 km segment; daily internal QA/QC with external oversight.' },
    { name: 'Wall Construction • Benguela', img: 'https://images.unsplash.com/photo-1531831108325-7fe9b2c24e9f?q=80&w=1200&auto=format&fit=crop', text: 'Medium-size builds with strong HSE and schedule discipline.' },
    { name: 'Site Cleanup • Oil-Impacted Soils', img: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?q=80&w=1200&auto=format&fit=crop', text: 'Remediation, monitoring and transparent reporting for clients.' },
  ];
  return (
    <Layout title="AfriPrim — Projects">
      <section className="container py-20">
        <h1 className="text-3xl font-extrabold mb-8">Selected projects</h1>
        <div className="grid md:grid-cols-3 gap-6">
          {items.map((it, idx)=>(
            <article key={idx} className="group rounded-2xl overflow-hidden border bg-white" style={{borderColor:'#eee'}}>
              <div className="h-44 w-full overflow-hidden">
                <img src={it.img} alt={it.name} className="h-full w-full object-cover group-hover:scale-105 transition" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold">{it.name}</h3>
                <p className="mt-2 text-sm text-neutral-600">{it.text}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
