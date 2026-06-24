const SUPABASE_URL      = 'https://zjmsbgstxetvtnrqpqqu.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InpqbXNiZ3N0eGV0dnRucnFwcXF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1NzMzOTksImV4cCI6MjA5NzE0OTM5OX0.FE9tjqxjUzMMofzA0mZrjJP54JMJ402cMvB5ZGTgro8';
const GAS_URL = 'https://script.google.com/macros/s/AKfycbyZKFkekf3cIESHi9tbmWhd-YGq0lZpJlLsIDT4my6tmeNUuvecIjVnMjbRSMlRDm8V/exec';

async function submitForm(btn) {
  const nombre   = document.getElementById('f-nombre').value.trim();
  const telefono = document.getElementById('f-tel').value.trim();
  const correo   = document.getElementById('f-email').value.trim();
  const area     = document.getElementById('f-area').value;
  const contacto = document.getElementById('f-contacto').value;
  const desc     = document.getElementById('f-desc').value.trim();

  if (!nombre || !telefono || !correo || !area || !desc) {
    alert('Por favor complete todos los campos obligatorios (*).');
    return;
  }

  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo);
  if (!emailOk) { alert('Correo electrónico inválido.'); return; }

  if (btn) { btn.querySelector('span').textContent = 'Enviando...'; btn.disabled = true; }

  const payload = {
    nombre,
    telefono,
    correo,
    area,
    contacto_preferido: contacto,
    descripcion: desc
  };

  console.log('Payload enviado:', JSON.stringify(payload));

  let supabaseOk = false;
  let gasOk      = false;

  // ── Supabase ──
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/consultas`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Prefer': 'return=minimal'
      },
      body: JSON.stringify(payload)
    });
    supabaseOk = res.ok;
  } catch (e) {
    console.error('Supabase error:', e);
  }

  // ── Google Sheets via Apps Script ──
  try {
    await fetch(GAS_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: JSON.stringify(payload)
    });
    gasOk = true;
  } catch (e) {
    console.error('Google Sheets error:', e);
  }

  if (supabaseOk || gasOk) {
    const msg = document.getElementById('formSuccessMsg');
    if (msg) msg.style.display = 'block';
    if (btn) btn.querySelector('span').textContent = '✅ Enviado';
    document.getElementById('f-nombre').value   = '';
    document.getElementById('f-tel').value      = '';
    document.getElementById('f-email').value    = '';
    document.getElementById('f-area').value     = '';
    document.getElementById('f-contacto').value = '';
    document.getElementById('f-desc').value     = '';
  } else {
    alert('Ocurrió un error al enviar. Por favor intente de nuevo o contáctenos por WhatsApp.');
    if (btn) { btn.querySelector('span').textContent = 'Enviar Consulta Gratuita →'; btn.disabled = false; }
  }
}