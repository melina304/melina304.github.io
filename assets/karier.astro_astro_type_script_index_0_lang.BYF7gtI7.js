import{t as e}from"./site.Wo6WrEd_.js";var t=document.querySelector(`[data-email-dialog]`),n=document.querySelector(`[data-email-gmail]`),r=document.querySelector(`[data-email-mailto]`),i=document.querySelector(`[data-email-subject]`),a=document.querySelector(`[data-email-body]`),o=document.querySelector(`[data-email-status]`),s=document.querySelector(`[data-copy-email]`),c=document.querySelector(`[data-copy-message]`),l=document.querySelectorAll(`[data-email-dialog-close]`),u=`Lamaran — Tris Agro`,d=``,f,p=`Kepada Tim Rekrutmen Tris Agro,

Saya ingin melamar posisi yang tersedia di Tris Agro.

Nama lengkap:
Nomor WhatsApp:

CV dan dokumen pendukung terlampir pada email ini.

Terima kasih.`;function m(e){o&&(o.textContent=e,f&&window.clearTimeout(f),f=window.setTimeout(()=>{o&&(o.textContent=``)},2800))}async function h(e,t){try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(e);else{let t=document.createElement(`textarea`);t.value=e,t.setAttribute(`readonly`,``),t.style.position=`fixed`,t.style.opacity=`0`,document.body.appendChild(t),t.select(),document.execCommand(`copy`),t.remove()}m(t)}catch{m(`Gagal menyalin otomatis. Silakan pilih teks lalu salin secara manual.`)}}function g(){t?.open&&t.close()}document.querySelectorAll(`a[href^="mailto:"]`).forEach(s=>{s.addEventListener(`click`,c=>{if(!t||typeof t.showModal!=`function`)return;let l=s.getAttribute(`href`);if(!l)return;c.preventDefault();let f=new URL(l);u=f.searchParams.get(`subject`)||`Lamaran — Tris Agro`,d=f.searchParams.get(`body`)||p,n&&(n.href=function(t,n){return`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(e.email)}&su=${encodeURIComponent(t)}&body=${encodeURIComponent(n)}`}(u,d)),r&&(r.href=l),i&&(i.textContent=`Subjek: ${u}`),a&&(a.textContent=d),o&&(o.textContent=``),t.showModal(),n?.focus()})}),l.forEach(e=>{e.addEventListener(`click`,g)}),t?.addEventListener(`click`,e=>{e.target===t&&g()}),n?.addEventListener(`click`,()=>{g()}),r?.addEventListener(`click`,()=>{g()}),s?.addEventListener(`click`,()=>{h(e.email,`Alamat email berhasil disalin.`)}),c?.addEventListener(`click`,()=>{h(`Subjek: ${u}

${d}`,`Subjek dan pesan berhasil disalin.`)});