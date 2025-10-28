export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok:false, error:'Method not allowed' });
  try{
    const { name='', email='', company='', brief='' } = req.body || {};
    const RESEND_API_KEY = process.env.RESEND_API_KEY || '';
    const TO_EMAIL = process.env.CONTACT_TO_EMAIL || 'info@afriprims.com';
    const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || 'no-reply@afriprims.com';

    if (!RESEND_API_KEY){
      // Fallback: accept request but don’t send; instruct configuration
      return res.status(200).json({ ok:true, message:'Received. Add RESEND_API_KEY to send emails for real.' });
    }

    // Send via Resend REST API
    const payload = {
      from: FROM_EMAIL,
      to: [TO_EMAIL],
      subject: `New AfriPrim inquiry from ${name || 'Unknown'}`,
      html: `<h2>AfriPrim Inquiry</h2>
             <p><b>Name:</b> ${name}</p>
             <p><b>Email:</b> ${email}</p>
             <p><b>Company:</b> ${company}</p>
             <p><b>Brief:</b><br/>${(brief||'').replace(/\n/g,'<br/>')}</p>`
    };

    const r = await fetch('https://api.resend.com/emails', {
      method:'POST',
      headers: { 'Authorization': `Bearer ${RESEND_API_KEY}`, 'Content-Type':'application/json' },
      body: JSON.stringify(payload)
    });

    if (!r.ok){
      const txt = await r.text();
      return res.status(500).json({ ok:false, error:'Resend failed', details: txt });
    }
    const data = await r.json();
    return res.status(200).json({ ok:true, id: data.id || null });
  }catch(e){
    return res.status(500).json({ ok:false, error: e?.message || 'Unknown error' });
  }
}
