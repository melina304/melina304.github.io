import{t}from"./site.Cb24dS8A.js";var e=document.querySelector(`[data-email-dialog]`),n=document.querySelector(`[data-email-gmail]`),r=document.querySelector(`[data-email-mailto]`),i=document.querySelector(`[data-email-subject]`),a=document.querySelector(`[data-email-body]`),o=document.querySelector(`[data-email-status]`),s=document.querySelector(`[data-copy-email]`),c=document.querySelector(`[data-copy-message]`),l=document.querySelectorAll(`[data-email-dialog-close]`),u=`Lamaran — Tris Agro`,d=``,f,p=`Kepada Tim Rekrutmen Tris Agro,

Saya ingin melamar posisi yang tersedia di Tris Agro.

Nama lengkap:
Nomor WhatsApp:

CV dan dokumen pendukung terlampir pada email ini.

Terima kasih.`;function m(t){o&&(o.textContent=t,f&&window.clearTimeout(f),f=window.setTimeout(()=>{o&&(o.textContent=``)},2800))}async function h(t,e){try{if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(t);else{let e=document.createElement(`textarea`);e.value=t,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select(),document.execCommand(`copy`),e.remove()}m(e)}catch{m(`Gagal menyalin otomatis. Silakan pilih teks lalu salin secara manual.`)}}function g(){e?.open&&e.close()}document.querySelectorAll(`a[href^="mailto:"]`).forEach(s=>{s.addEventListener(`click`,c=>{if(!e||typeof e.showModal!=`function`)return;let l=s.getAttribute(`href`);if(!l)return;c.preventDefault();let f=new URL(l);u=f.searchParams.get(`subject`)||`Lamaran — Tris Agro`,d=f.searchParams.get(`body`)||p,n&&(n.href=function(e,n){return`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(t.email)}&su=${encodeURIComponent(e)}&body=${encodeURIComponent(n)}`}(u,d)),r&&(r.href=l),i&&(i.textContent=`Subjek: ${u}`),a&&(a.textContent=d),o&&(o.textContent=``),e.showModal(),n?.focus()})}),l.forEach(t=>{t.addEventListener(`click`,g)}),e?.addEventListener(`click`,t=>{t.target===e&&g()}),n?.addEventListener(`click`,()=>{g()}),r?.addEventListener(`click`,()=>{g()}),s?.addEventListener(`click`,()=>{h(t.email,`Alamat email berhasil disalin.`)}),c?.addEventListener(`click`,()=>{h(`Subjek: ${u}

${d}`,`Subjek dan pesan berhasil disalin.`)});