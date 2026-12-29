'use strict';
const $=s=>document.querySelector(s), escapeHtml=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const config=window.STOCKFLOW_CONFIG;
let db,session,profile,products=[],variants=[],movements=[],counts=[],tab='dashboard',pollTimer=null;
function message(txt){$('#message').textContent=txt;setTimeout(()=>{if($('#message').textContent===txt)$('#message').textContent=''},6500)}
function err(e){console.error(e);message('Gagal: '+(e?.message||e))}
function makeOptions(){return variants.map(v=>`<option value="${escapeHtml(v.id)}">${escapeHtml(v.sku)} · ${escapeHtml(productName(v.product_id))} / ${escapeHtml(v.label)} (${v.stock} pcs)</option>`).join('')}
function productName(id){return products.find(p=>p.id===id)?.name||'Produk tidak ditemukan'}
function dtime(v){return v?new Date(v).toLocaleString('id-ID',{dateStyle:'medium',timeStyle:'short'}):'-'}
async function load(){if(!db||!session)return;let [p,v,m,c]=await Promise.all([db.from('products').select('*').order('name'),db.from('variants').select('*').order('sku'),db.from('stock_movements').select('*').order('created_at',{ascending:false}).limit(200),db.from('stock_counts').select('*').order('counted_at',{ascending:false}).limit(200)]);for(let r of [p,v,m,c])if(r.error)throw r.error;products=p.data;variants=v.data;movements=m.data;counts=c.data;render()}
function cards(){return `<div class="grid">${[['SKU',variants.length],['Total unit',variants.reduce((a,v)=>a+Number(v.stock),0).toLocaleString('id-ID')],['Menipis',variants.filter(v=>v.stock>0&&v.stock<=v.minimum_stock).length],['Habis',variants.filter(v=>v.stock===0).length]].map(x=>`<article class="metric-card"><p>${x[0]}</p><div class="metric">${x[1]}</div><span class="metric-decor">●</span></article>`).join('')}</div>`}
function statusFor(v){return Number(v.stock)===0?'Habis':Number(v.stock)<=Number(v.minimum_stock)?'Menipis':'Tersedia'}
function productTable(a){if(!a.length)return '<div class="empty-state">Belum ada varian yang cocok. Coba kata kunci lain atau tambahkan varian baru.</div>';
 return `<div class="product-cards">${a.map(v=>{let status=statusFor(v);return `<article class="product-card"><div class="product-card-top"><div><span class="sku">${escapeHtml(v.sku)}</span><h3>${escapeHtml(productName(v.product_id))}</h3><p class="variant-text">${escapeHtml(v.label)}</p></div><span class="stock-pill ${status==='Habis'?'pill-empty':status==='Menipis'?'pill-low':'pill-ok'}">${status}</span></div><div class="product-card-bottom"><div><small>Stok tercatat</small><strong>${Number(v.stock).toLocaleString('id-ID')} <em>unit</em></strong></div><div><small>Lokasi</small><b>${escapeHtml(v.location||'Belum diatur')}</b></div><div><small>Minimum</small><b>${Number(v.minimum_stock).toLocaleString('id-ID')}</b></div></div><div class="product-footer"><span>Opname: ${dtime(v.last_verified_at)}</span><button class="mini-action" data-quick-move="${escapeHtml(v.id)}" type="button">+ Transaksi</button></div></article>`}).join('')}</div>`}
function wireQuickMove(){document.querySelectorAll('[data-quick-move]').forEach(b=>b.addEventListener('click',()=>{const id=b.dataset.quickMove;tab='moves';render();const sel=document.querySelector('#moveStock select[name="variant"]');if(sel)sel.value=id;window.scrollTo({top:0,behavior:'smooth'})}))}

function render(){document.querySelectorAll('[data-tab]').forEach(b=>{b.classList.toggle('active',b.dataset.tab===tab);b.setAttribute('aria-current',b.dataset.tab===tab?'page':'false')});const titles={dashboard:['Ringkasan stok','Pantau kondisi gudang terbaru.'],products:['Katalog produk','Temukan SKU, varian, dan lokasi dalam hitungan detik.'],moves:['Transaksi stok','Catat barang masuk atau keluar dengan cepat.'],bulk:['Transaksi massal','Rekap banyak varian sekaligus.'],counts:['Stock opname','Cocokkan stok fisik dan sistem.'],history:['Riwayat mutasi','Lacak seluruh perubahan stok yang tercatat.']};$('#pageTitle').textContent=titles[tab][0];$('#pageSubtitle').textContent=titles[tab][1];let html='';if(tab==='dashboard')html=`<section class="hero-strip"><div><small>AKSES CEPAT</small><h2>Cek stok tanpa buka rak.</h2><p>Cari SKU dan varian, lihat saldo tercatat dan terakhir opname.</p></div><button data-go-products type="button">Cari stok →</button></section>`+cards()+`<section class="panel"><div class="section-heading"><h2>Perlu perhatian</h2><span class="counter-chip">${variants.filter(v=>v.stock<=v.minimum_stock).length} varian</span></div>${productTable(variants.filter(v=>v.stock<=v.minimum_stock).slice(0,30))}</section><section class="panel"><h2>Mutasi terbaru</h2>${movementTable(movements.slice(0,8))}</section>`;
if(tab==='products')html=`<section class="panel"><div class="product-search-wrap"><label for="search">Cari stok cepat</label><input id="search" type="search" placeholder="Nama produk, SKU, varian, atau lokasi..." autocomplete="off"><p class="muted">${variants.length} SKU terdaftar · ketik untuk memfilter</p></div><div id="productList">${productTable(variants)}</div></section>`+(profile.role==='leader'?`<section class="panel"><h2>Tambah produk</h2><form id="addProduct" class="inline"><label>Nama produk<input name="name" required maxlength="120"></label><label>Kategori<input name="category" maxlength="80"></label><button>Tambah produk</button></form></section><section class="panel"><h2>Tambah varian (SKU otomatis)</h2><form id="addVariant" class="inline"><label>Produk<select name="product_id" required>${products.map(p=>`<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)}</option>`).join('')}</select></label><label>Varian<input name="label" placeholder="Hitam / XL" required></label><label>Lokasi rak<input name="location"></label><label>Minimum stok<input type="number" min="0" step="1" name="minimum" value="5" required></label><button>Tambah varian</button></form></section>`:'');
if(tab==='moves')html=`<section class="panel"><h2>Catat barang masuk / keluar</h2><form id="moveStock" class="inline"><label>Varian<select name="variant" required>${makeOptions()}</select></label><label>Jenis<select name="kind"><option value="IN">Barang masuk</option><option value="OUT">Barang keluar</option></select></label><label>Jumlah<input type="number" name="qty" min="1" step="1" required></label><label>Catatan<input name="note" maxlength="250"></label><button>Catat transaksi</button></form><p>Perubahan dijalankan atomik pada server dan tercatat atas nama akun yang masuk.</p></section>`;
if(tab==='bulk')html=`<section class="panel"><h2>Bulk stok masuk / keluar</h2><p>Catat beberapa varian sekaligus. Jika satu baris gagal, seluruh batch dibatalkan dan stok tetap seperti semula. Maksimal 100 baris.</p><form id="bulkForm"><label>Jenis transaksi<select name="kind"><option value="OUT">Barang keluar</option><option value="IN">Barang masuk</option></select></label><label>Daftar SKU dan jumlah, satu baris per SKU<textarea name="lines" rows="9" required placeholder="STF-000001, 12\nSTF-000002, 5"></textarea></label><label>Catatan<input name="note" maxlength="250" placeholder="Rekap shift sore"></label><button type="submit">Simpan batch</button></form><p id="bulkInfo">Contoh: STF-000001, 12 (SKU koma jumlah). Cek ulang sebelum menyimpan.</p></section>`;
if(tab==='counts')html=`<section class="panel"><h2>Ajukan hasil hitung fisik</h2><form id="countStock" class="inline"><label>Varian<select name="variant" required>${makeOptions()}</select></label><label>Jumlah fisik<input type="number" name="qty" min="0" step="1" required></label><label>Catatan<input name="note" maxlength="250"></label><button>Ajukan opname</button></form><p>Stok tidak langsung diubah. Leader harus menyetujui hasil opname.</p></section><section class="panel"><h2>Pengajuan opname</h2>${countTable()}</section>`;
if(tab==='history')html=`<section class="panel"><h2>Riwayat mutasi (200 terbaru)</h2>${movementTable(movements)}</section>`;
$('#content').innerHTML=html;
wireQuickMove();const go=$('[data-go-products]');if(go)go.onclick=()=>{tab='products';render();$('#search')?.focus()};if(tab==='products')$('#search').oninput=e=>{const q=e.target.value.toLowerCase();{$('#productList').innerHTML=productTable(variants.filter(v=>[v.sku,v.label,v.location,productName(v.product_id)].join(' ').toLowerCase().includes(q)));wireQuickMove()}};
if($('#addProduct'))$('#addProduct').onsubmit=e=>perform(e,'create_product',f=>({p_name:f.get('name'),p_category:f.get('category')}));
if($('#addVariant'))$('#addVariant').onsubmit=e=>perform(e,'create_variant',f=>({p_product_id:f.get('product_id'),p_label:f.get('label'),p_location:f.get('location'),p_minimum:Number(f.get('minimum'))}));
if($('#moveStock'))$('#moveStock').onsubmit=e=>perform(e,'move_stock',f=>({p_variant_id:f.get('variant'),p_kind:f.get('kind'),p_qty:Number(f.get('qty')),p_note:f.get('note'),p_request_id:crypto.randomUUID()}));
if($('#bulkForm'))$('#bulkForm').onsubmit=handleBulk;
if($('#countStock'))$('#countStock').onsubmit=e=>perform(e,'submit_count',f=>({p_variant_id:f.get('variant'),p_count:Number(f.get('qty')),p_note:f.get('note')}));
document.querySelectorAll('[data-review]').forEach(b=>b.onclick=async()=>{if(!confirm('Proses pengajuan opname ini?'))return;try{await call('review_count',{p_count_id:b.dataset.review,p_approve:b.dataset.approve==='true'});await load();message('Pengajuan ditinjau')}catch(e){err(e)}})}
function movementTable(a){return `<div class="tablewrap"><table><tr><th>Waktu</th><th>SKU / Varian</th><th>Jenis</th><th>Perubahan</th><th>Saldo</th><th>Catatan</th></tr>${a.map(m=>{let v=variants.find(v=>v.id===m.variant_id);return `<tr><td>${dtime(m.created_at)}</td><td>${escapeHtml(v?.sku||'-')} / ${escapeHtml(v?.label||'-')}</td><td>${escapeHtml(m.kind)}</td><td class="${m.delta>0?'good':'bad'}">${m.delta>0?'+':''}${m.delta}</td><td>${m.balance_after}</td><td>${escapeHtml(m.note)}</td></tr>`}).join('')}</table></div>`}
function countTable(){return `<div class="tablewrap"><table><tr><th>Waktu</th><th>SKU</th><th>Sistem saat dihitung</th><th>Fisik</th><th>Status</th><th>Tindakan</th></tr>${counts.map(c=>{let v=variants.find(v=>v.id===c.variant_id);return `<tr><td>${dtime(c.counted_at)}</td><td>${escapeHtml(v?.sku||'-')}</td><td>${c.snapshot_qty}</td><td>${c.counted_qty}</td><td><span class="chip">${escapeHtml(c.status)}</span></td><td>${profile.role==='leader'&&c.status==='pending'?`<button data-review="${c.id}" data-approve="true">Setujui</button> <button class="secondary" data-review="${c.id}" data-approve="false">Tolak</button>`:'-'}</td></tr>`}).join('')}</table></div>`}
async function handleBulk(e){
 e.preventDefault();const form=e.target, f=new FormData(form), button=form.querySelector('button');
 const lines=String(f.get('lines')).split(/\r?\n/).map(s=>s.trim()).filter(Boolean);
 if(lines.length<1||lines.length>100){message('Batch harus 1-100 baris');return}
 const seen=new Set(),items=[];
 for(const line of lines){
  const m=line.match(/^([^,;]+)[,;]\s*([0-9]+)$/);
  if(!m){message('Format salah: '+line);return}
  const sku=m[1].trim().toUpperCase(),v=variants.find(v=>v.sku.toUpperCase()===sku),qty=Number(m[2]);
  if(!v||!Number.isSafeInteger(qty)||qty<=0||seen.has(v.id)){message('SKU tak ditemukan, jumlah salah, atau duplikat: '+sku);return}
  seen.add(v.id);items.push({variant_id:v.id,kind:f.get('kind'),qty});
 }
 if(!confirm(`Proses ${items.length} SKU untuk ${f.get('kind')==='OUT'?'barang keluar':'barang masuk'}?`))return;
 button.disabled=true;
 // Keep retry ID and payload in sessionStorage until completion, including timeout ambiguity.
 const pendingKey='stockflow_pending_bulk';
 try{
  const pending=JSON.parse(sessionStorage.getItem(pendingKey)||'null');
  if(pending){message('Ada batch sebelumnya yang belum dikonfirmasi. Gunakan tombol Coba ulang batch tertunda.');return}
  const args={p_items:items,p_note:f.get('note'),p_request_id:crypto.randomUUID()};
  sessionStorage.setItem(pendingKey,JSON.stringify(args));
  await call('bulk_move_stock',args);
  sessionStorage.removeItem(pendingKey);await load();message('Batch berhasil disimpan');
 }catch(ex){err(ex);message('Status batch belum pasti. Gunakan Coba ulang batch tertunda dengan ID yang sama.');}
 finally{button.disabled=false;refreshPendingButton()}
}
function refreshPendingButton(){
 let el=$('#retryPending'),pending=sessionStorage.getItem('stockflow_pending_bulk');
 if(el)el.hidden=!pending;
}
async function retryPending(){
 const pending=sessionStorage.getItem('stockflow_pending_bulk');if(!pending)return;
 try{await call('bulk_move_stock',JSON.parse(pending));sessionStorage.removeItem('stockflow_pending_bulk');await load();message('Batch terkonfirmasi dan tersimpan')}catch(ex){err(ex)}refreshPendingButton();
}
function exportCsv(){
 const cols=['SKU','Produk','Varian','Lokasi','Stok','Minimum','Terakhir dicek'];
 const rows=variants.map(v=>[v.sku,productName(v.product_id),v.label,v.location,v.stock,v.minimum_stock,v.last_verified_at||'']);
 const esc=x=>'"'+String(x??'').replaceAll('"','""')+'"';
 const csv='\uFEFF'+[cols,...rows].map(r=>r.map(esc).join(',')).join('\r\n');
 const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download='stockflow-stok-'+new Date().toISOString().slice(0,10)+'.csv';a.click();URL.revokeObjectURL(url);
}
async function call(name,args){const r=await db.rpc(name,args);if(r.error)throw r.error;return r.data}
async function perform(e,name,map){e.preventDefault();const btn=e.target.querySelector('button[type=submit],button:not([type])');if(btn)btn.disabled=true;try{let args=map(new FormData(e.target));await call(name,args);await load();message('Berhasil disimpan')}catch(e){err(e)}finally{if(btn)btn.disabled=false}}
// The shared v2 configuration may contain the diagnostic URL. The SDK appends its own paths.
function projectOrigin(value) {
  const u = new URL(String(value).trim());
  if (u.protocol !== 'https:' || !/^[a-z0-9-]+\.supabase\.co$/.test(u.hostname)
      || u.username || u.password || u.port || u.search || u.hash
      || !/^\/(?:auth\/v1\/health\/?)?$/.test(u.pathname)) {
    throw new Error('Periksa URL proyek Supabase di v2/config.js.');
  }
  return u.origin;
}
async function checkAuthService(origin, key) {
  // Diagnostic only. Never prevent login if this check times out.
  const label = $('#connection');
  if (!label) return;
  label.textContent = 'Mengecek koneksi…';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  try {
    const response = await fetch(origin + '/auth/v1/settings', {
      headers: {apikey:key}, credentials:'omit', redirect:'error', cache:'no-store', signal:controller.signal
    });
    if (!response.ok) {
      label.textContent = [401,403].includes(response.status)
        ? 'Periksa konfigurasi akses Supabase (' + response.status + ').'
        : 'Server login merespons dengan kode ' + response.status + '.';
      return;
    }
    const settings = await response.json();
    if (!settings?.external) throw new Error('Format respons tidak sesuai');
    label.textContent = settings.external.email === false
      ? 'Login email dinonaktifkan oleh pengelola proyek.'
      : 'Layanan login terhubung';
  } catch {
    label.textContent = 'Koneksi belum terverifikasi. Coba masuk atau muat ulang.';
  } finally { clearTimeout(timer); }
}
function loginError(error) {
  const reason = String(error?.message || '');
  if (/invalid login credentials/i.test(reason)) return 'Email atau kata sandi kurang tepat.';
  if (/failed to fetch|networkerror|load failed/i.test(reason)) return 'Koneksi ke server gagal. Cek jaringan dan coba lagi.';
  if (/JSON|unexpected token/i.test(reason)) return 'Respons server login tidak sesuai. Periksa URL proyek Supabase.';
  if (/email not confirmed/i.test(reason)) return 'Email akun belum dikonfirmasi.';
  if (/rate limit/i.test(reason)) return 'Terlalu banyak percobaan. Tunggu sebentar sebelum masuk lagi.';
  return 'Gagal memuat akun. Coba lagi atau hubungi Leader.';
}
async function initSession() {
  const {data,error} = await db.auth.getSession();
  if (error) throw error;
  session = data.session;
  $('#app').classList.add('hidden');
  $('#auth').classList.remove('hidden');
  $('#identity').textContent='Belum masuk';
  if (!session) {
    profile = null;
    $('#content').replaceChildren();
    return;
  }
  const r=await db.from('profiles').select('display_name,role').eq('user_id',session.user.id).maybeSingle();
  if (r.error) throw r.error;
  if (!r.data) {
    await db.auth.signOut({scope:'local'});
    session=null;
    message('Akun belum terdaftar sebagai Leader atau Staff.');
    return;
  }
  profile=r.data;
  $('#identity').textContent=profile.display_name+' · '+profile.role;
  $('#auth').classList.add('hidden');
  $('#app').classList.remove('hidden');
  try { await load(); } catch { message('Sudah masuk, tapi data stok belum termuat. Tekan Refresh.'); }
}
async function init() {
  let origin;
  try {
    origin = projectOrigin(config?.url);
    const key = config.anonKey.trim();
    if (!key.startsWith('sb_publishable_') && !key.startsWith('eyJ')) throw new Error('Konfigurasi tidak lengkap');
    if (!window.supabase) {
      $('#setup p').textContent='Komponen login gagal dimuat. Periksa internet dan muat ulang halaman.';
      throw new Error('SDK tidak tersedia');
    }
    db=window.supabase.createClient(origin,key);
  } catch {
    $('#setup').classList.remove('hidden');
    return;
  }
  const form=$('#login'), button=form.querySelector('button');
  form.onsubmit=async e=>{
    e.preventDefault();
    if (button.disabled) return;
    button.disabled=true;
    button.textContent='Memeriksa akun…';
    $('#message').textContent='';
    const f=new FormData(form);
    try {
      const r=await db.auth.signInWithPassword({email:f.get('email').trim(),password:f.get('password')});
      if (r.error) throw r.error;
      form.reset();
      await initSession();
    } catch (error) { message(loginError(error)); }
    finally { button.disabled=false; button.textContent='Masuk'; }
  };
  button.disabled=false;
  $('#logout').onclick=async()=>{await db.auth.signOut();await initSession()};
  $('#refresh').onclick=()=>load().catch(err);
  $('#export').onclick=exportCsv;
  $('#retryPending').onclick=retryPending;
  refreshPendingButton();
  document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{
    tab=b.dataset.tab;render();window.scrollTo({top:0,behavior:'smooth'});
  });
  try { await initSession(); }
  catch (e) { $('#auth').classList.remove('hidden'); message(loginError(e)); }
  if (!$('#auth').classList.contains('hidden')) void checkAuthService(origin,config.anonKey.trim());
  pollTimer=setInterval(()=>{if(session&&profile&&!document.hidden)load().catch(err)},30000);
  db.auth.onAuthStateChange(event=>{if(event==='SIGNED_OUT')setTimeout(()=>initSession().catch(err),0)});
}
init().catch(err);
