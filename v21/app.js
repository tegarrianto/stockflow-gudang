'use strict';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 trash:'M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7',
 person:'M20 21v-2a5 5 0 0 0-5-5H9a5 5 0 0 0-5 5v2M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 team:'M15 21v-2a5 5 0 0 0-5-5H7a5 5 0 0 0-5 5v2m10-14a4 4 0 1 1-8 0 4 4 0 1 1 8 0m4-4a4 4 0 0 1 0 8m2 4a5 5 0 0 1 4 5v1',
 star:'M12 2l3.05 6.24 6.89 1-4.98 4.85 1.17 6.85L12 17.7 5.87 21l1.17-6.91-4.98-4.85 6.89-1z',
 share:'M18 2a3 3 0 1 0 .001 6A3 3 0 0 0 18 2M18 16a3 3 0 1 0 .001 6A3 3 0 0 0 18 16M5 9a3 3 0 1 0 .001 6A3 3 0 0 0 5 9M8 11l7-4M8 13l7 4',
 graph:'M3 3v18h18M8 16v-5m5 5V5m5 11V8',
 supply:'M3 12v8h18v-8M3 12h5l2 3h4l2-3h5M12 2v8M8 6l4 4 4-4',
 bell:'M18 9a6 6 0 0 0-12 0c0 5-2 6-3 8h18c-1-2-3-3-3-8M10 20a2.4 2.4 0 0 0 4 0M12 2v1',
 archive:'M3 4h18v4H3zM5 8v12h14V8m-9 5h4',
 edit:'M4 16 16 4l4 4L8 20H4zm10-10 4 4',
 print:'M6 9V3h12v6M6 17H3V9h18v8h-3M6 14h12v7H6zm11-2h1',
 scan:'M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M7 9v6m3-6v6m4-6v6m3-6v6',
 home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z',
 box:'M3 7 12 2l9 5v10l-9 5-9-5ZM3 7l9 5 9-5M12 12v10M7.5 4.5l9 5',
 moves:'M3 7h17l-4-4m5 14H4l4 4',
 count:'M9 5H6a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-3M9 3h6v4H9zM8 14l3 3 5-6',
 history:'M3 5v5h5M3 10a9 9 0 1 1 1 7M12 7v5l3 2',
 refresh:'M20 5v5h-5M4 19v-5h5M20 10a8 8 0 0 0-15-3M4 14a8 8 0 0 0 15 3',
 search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0ZM16 16l5 5',
 mail:'M3 5h18v14H3ZM3 6l9 7 9-7',lock:'M5 10h14v11H5ZM8 10V7a4 4 0 1 1 8 0v3m-4 4v3',
 eye:'M2 12Q12-4 22 12 12 28 2 12ZM15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 hide:'M3 3l18 18M10 5q7-1 12 7l-2 3M5 7l-3 5q6 10 15 6M10 10l4 4',
 arrow:'M4 12h16m-6-6 6 6-6 6',right:'m9 5 7 7-7 7',plus:'M12 5v14M5 12h14',minus:'M5 12h14',close:'M6 6l12 12M18 6 6 18',
 IN:'M5 5v14h14M19 5 5 19',OUT:'M5 5h14v14M5 19 19 5',batch:'m2 7 10-5 10 5-10 5ZM2 12l10 5 10-5M2 17l10 5 10-5',
 down:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',exit:'M10 4H4v16h6M9 12h12l-5-5m5 5-5 5',
 moon:'M21 14a9 9 0 0 1-11-11A9.1 9.1 0 1 0 21 14Z',sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 check:'m5 12 5 5 10-11',pin:'M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0ZM15 10a3 3 0 1 1-6 0 3 3 0 1 1 6 0Z',
 code:'M3 4v16M7 4v16M11 4v16m2-16v16m4-16v16m4-16v16',warn:'M12 3 1.8 21h20.4ZM12 10v4m0 3v.5',upload:'M12 16V3M7 8l5-5 5 5M4 15v6h16v-6'
};
const ico=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(i=>i.outerHTML=ico(i.dataset.icon));
const panes=[['home','Beranda'],['box','Produk'],['moves','Transaksi'],['count','Opname'],['history','Riwayat']];
$('#nav').innerHTML=panes.map(([k,v])=>`<button data-go="${k}"><span>${ico(k)}</span>${v}</button>`).join('');
const N=n=>Number(n).toLocaleString('id-ID'),dt=d=>d?new Date(d).toLocaleString('id-ID',{day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Jakarta'})+' WIB':'Belum pernah';
const signed=n=>n>0?'+'+N(n):N(n),status=v=>v.sf_waiting?stage16(v):+v.stock===0?'Habis':+v.stock<=+v.minimum_stock?'Menipis':'Tersedia';
const tone=v=>v.sf_waiting?'blue':critical27(v)?'red':({Habis:'red',Menipis:'amber',Tersedia:'green'})[status(v)];
const join=(...xs)=>xs.filter(Boolean).map(esc).join(' · ');
const empty=(s,k='box')=>`<div class="empty">${ico(k)}${esc(s)}</div>`;
const search=(ph,q='',id='query')=>`<div class="input search">${ico('search')}<input id="${id}" type="search" autocomplete="off" aria-label="${ph}" value="${esc(q)}" placeholder="${ph}"></div>`;
const tabs=(id,opts,val)=>`<div class="tabs">${opts.map(([k,v])=>`<button data-${id}="${k}" aria-pressed="${val===k}">${v}</button>`).join('')}</div>`;
const head=(name,action='')=>`<div class="row heading"><h1>${name}</h1>${action}</div>`;
const section=(s,go,label='Lihat semua')=>`<div class="row group"><h2>${s}</h2><button class="text" data-go="${go}">${label}${ico('right')}</button></div>`;
const state=()=>({page:'home',cap28:{},filter:'Semua',q:'',limit:40,kind:'IN',cart:{},zones:{},note:'',countFilter:'pending',bulk:false,physical:{},bulkQuery:'',bulkNote:'',bulkLimit:35,batchRequest:null});
let ui=state(),db,user,role,products=[],vs=[],moves=[],counts=[],byId=new Map(),names=new Map(),stamp,epoch=0,request=0,busy=false,installPrompt,timer;
const leader=()=>role?.role==='leader',title=v=>v?.name||'Varian', find=id=>byId.get(id);
const who=id=>names.get(id)||'Tim gudang';
const matches=(s,q)=>q.toLowerCase().trim().split(/\s+/).every(t=>s.toLowerCase().includes(t));
const filterBy=q=>search27(q);
const dialog=$('#sheet');
function toast(t){
 if(dialog.open){$('#warning').textContent=t;return}
 clearTimeout(timer);$('#toast').textContent=t;timer=setTimeout(()=>$('#toast').textContent='',4500)
}
function sheet(t,html){
 stopScanner();
 $('#sheetTitle').textContent=t;$('#body').innerHTML=html;$('#warning').textContent='';
 if(!dialog.open)dialog.showModal();dialog.scrollTop=0;
}
function closeSheet(){stopScanner();if(dialog.open)dialog.close();$('#body').textContent=''}
dialog.oncancel=e=>{if(busy)e.preventDefault()};
dialog.onclick=e=>{if(e.target===dialog&&!busy&&e.clientY<dialog.getBoundingClientRect().top)closeSheet()};
const menu=(k,label,attr)=>`<button class="menu" ${attr}>${ico(k)}<span>${label}</span>${ico('right')}</button>`;
const appVersion = "2.9.17";
function account(){
 const dark=document.documentElement.dataset.theme==='dark';
 sheet('Akun & pengaturan',`<div class="who"><strong>${esc(role.display_name)}</strong><small>${leader()?'Team Leader':'Staff'} · StockFlow ${appVersion}</small>${role.sf_username?`<small>@${esc(role.sf_username)}</small>`:''}</div>
 ${leader()?menu('team','Manajemen tim','data-team271'):''}
 ${user.email&&!role.sf_username&&!('sf_version' in role)?menu('person','Username di HP ini','data-device271'):''}
 ${user.email?menu('lock','Ganti kata sandi','data-pass271'):''}
 ${menu(dark?'sun':'moon',dark?'Gunakan tema terang':'Gunakan tema gelap','data-theme-switch')}
 ${menu('graph','Laporan stok dan tim','data-report="balance"')}
 ${menu('down','Ekspor stok CSV','data-export')}
 ${!matchMedia('(display-mode: standalone)').matches?menu('plus',installPrompt?'Pasang StockFlow':'Cara pasang di HP','data-install'):''}
 ${menu('exit','Keluar dari akun','data-logout')}`);
}
function stockRow(v,attr='data-detail',right=''){
 if(v.sf_waiting&&!right)right='<span class="end blue" style="max-width:92px;font-size:13px">'+stage16(v)+'</span>';
 return `<button class="item" ${attr}="${v.id}">
 <span class="tile ${tone(v)}">${ico('box')}</span>
 <span class="grow"><b>${esc(title(v))}</b><small>${join(v.label,places(v))}</small>${ui.page!=='home'?`<small>${esc(v.sku)}</small>`:''}${ui.page==='box'&&!v.sf_waiting?avail28(find(v.id)||v):''}</span>
 ${right||`<span class="end"><b>${N(v.stock)} <em>unit</em></b><small class="${critical27(v)?'red':tone(v)}">${critical27(v)?'Kritis · '+estimate27(v)+' hari':status(v)}</small></span>`}
 </button>`
}
const typeName={IN:'Masuk',OUT:'Keluar',ADJUSTMENT:'Koreksi',OPENING:'Stok awal'};
function activity(list,full=false){
 return list.map(m=>historyLine27(m,full)).join('')||empty('Belum ada mutasi yang cocok.','history')
}
function home(){
 const total=N(vs.reduce((a,v)=>a+Number(v.stock),0));
 const low=vs.filter(v=>status(v)==='Menipis'),out=vs.filter(v=>!+v.stock),risk=out.concat(low),pending=counts.filter(c=>c.status==='pending').length;
 const date=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long',timeZone:'Asia/Jakarta'});
 return `<div class="row welcome"><div><small>${date}</small><h1>Halo, ${esc(role.display_name.trim().split(' ')[0])}</h1></div><span class="sync">${stamp?'Diperbarui '+stamp:''}</span></div>
 ${ui.scan29?.pages.length?`<button class="launch272" data-scan29><span class="tile blue">${ico('scan')}</span><span class="grow"><b>Lanjutkan draf faktur</b><small>${ui.scan29.pages.length} lembar · ${ui.scan29.unsaved?'Belum tersimpan':'Buka antrean'}</small></span>${ico('right')}</button>`:''}
 <button class="input search find" data-lookup>${ico('search')}Cari produk, varian, SKU, atau rak</button>
 <div class="hero"><div class="row heroMain"><div><span>${imported16().some(v=>v.sf_waiting)?'Stok terhitung':'Total stok'}</span><strong class="${total.length>9?'longTotal':total.length>6?'mediumTotal':''}">${total} <em>unit</em></strong></div><img class="art" src="depot.svg" alt=""></div>
 <div class="stats">${[['Semua',active16().length,'Total SKU'],['Menipis',low.length,'Menipis'],['Habis',out.length,'Habis']].map(([k,n,s])=>`<button data-stock="${k}"><b>${N(n)}</b><small>${s}</small></button>`).join('')}</div></div>
 <div class="quick">${[['IN','Masuk','green'],['OUT','Keluar','amber'],['batch','Massal','violet'],['count','Opname','blue']].map(([k,t,c])=>`<button data-quick="${k}"><span class="tile ${c}">${ico(k)}</span>${t}</button>`).join('')}</div>
 ${launch16(true)}
 ${!active16().length||ui.pending272||draft272().rows.length?launch272():''}
 <div class="jump25"><button data-report="balance">${ico('graph')} Laporan ${ico('right')}</button><button data-report="supply">${ico('supply')} Restock ${ico('right')}</button></div>
 ${pending?`<button class="prompt" data-go="count">${ico('count')}${pending} opname menunggu persetujuan ${ico('right')}</button>`:''}
 <div id="critical27">${criticalBanner27()}</div>${quickStars27()}
 <div class="columns"><section>${section('Perlu perhatian','risk')}<div class="list">${risk.slice(0,5).map(v=>stockRow(v)).join('')||empty(imported16().some(v=>v.sf_waiting)?'Belum dihitung tidak masuk peringatan stok.':vs.length?'Semua stok di atas batas minimum.':'Belum ada varian.',vs.length?'check':'box')}</div></section>
 <section>${section('Mutasi terbaru','history')}<div class="list">${activity(moves.slice(0,5))}</div></section></div>`
}
// Leader catalog actions keep SKU identity and stock history intact.
// One setup per warehouse. A readiness check never applies a move.
const sql2915="-- StockFlow 2.9.15 | Pindahkan varian. Jalankan sekali di SQL Editor proyek gudang.\n-- Hanya memasang fungsi. Langkah aktivasi tidak memindahkan barang atau mengubah stok.\nbegin;\nset local lock_timeout='5s';\n\n-- Same product + variant identity as the catalogue, ignoring pack metadata.\ncreate or replace function public.sf2915_key(product_name text, variant_label text)\nreturns text language plpgsql immutable strict set search_path='' as $$\ndeclare\n n text:=lower(btrim(regexp_replace(product_name,'[[:space:]]+',' ','g')));\n l text:=lower(btrim(regexp_replace(variant_label,'[[:space:]]+',' ','g')));\nbegin\n l:=regexp_replace(l,' · [1-9][0-9]{0,8} pcs/(dus|plastik|kantong|kemasan)( · [1-9][0-9]{0,8} kantong/dus)?$','');\n if n ~ '\\mkabel *(ties?|tis|tys?)\\M|\\mcable *ties?\\M' then\n  l:=regexp_replace(l,'([0-9])[,.]([0-9])','\\1.\\2','g');\n  l:=regexp_replace(l,' *mm *[x×*] *','mm×','g');\n  l:=regexp_replace(regexp_replace(l,' *mm\\M','mm','g'),' */ *','/','g');\n end if;\n if n='ks' then n:='kabel spiral'; end if;\n if n='cupang' then n:='toples cupang'; end if;\n if n='toples cupang' then l:=regexp_replace(l,' (pakai|tanpa) tutup$',''); end if;\n if n='pot lulur' and l='bening' then l:='kecil natural'; end if;\n if n='kale' or n like 'botol %' then l:=regexp_replace(n,'^botol ','')||' '||l; n:='botol'; end if;\n if n='botol' then l:=regexp_replace(l,' transparan',''); end if;\n return jsonb_build_array(n,regexp_replace(l,'([0-9]) +(ml|l)\\M','\\1\\2','g'))::text;\nend $$;\nrevoke all on function public.sf2915_key(text,text) from public,anon,authenticated;\n\ncreate or replace function public.sf2915_move(p_id uuid,p_from uuid,p_to uuid,p_rev bigint,p_expected jsonb,p_apply boolean)\nreturns text language plpgsql security definer set search_path='' as $$\ndeclare\n v public.variants%rowtype; src public.products%rowtype; dst public.products%rowtype;\n markers text[]; n text; l text; part text;\nbegin\n if public.my_role() is distinct from 'leader' then raise exception 'Hanya Leader yang bisa memindahkan varian.'; end if;\n if p_apply is false then return 'ready'; end if;\n if p_apply is not true or p_id is null or p_from is null or p_to is null or p_to=p_from then\n  raise exception 'Pilih produk tujuan yang berbeda.'; end if;\n\n -- Serialize with stock opening batches and concurrent catalogue edits.\n lock table public.products,public.variants in share row exclusive mode;\n select * into v from public.variants where id=p_id;\n if not found or v.product_id<>p_from or v.archived_at is not null or v.sf_catalog_rev is distinct from p_rev\n    or v.label ~ '^\\[SF27:' then raise exception 'Varian berubah atau tidak aktif. Perbarui katalog.'; end if;\n select * into src from public.products where id=p_from;\n select * into dst from public.products where id=p_to;\n if src.id is null or dst.id is null or\n    p_expected is distinct from jsonb_build_array(src.name,src.category,dst.name,dst.category)\n    then raise exception 'Produk berubah. Perbarui katalog lalu pilih lagi.'; end if;\n\n n:=lower(btrim(regexp_replace(dst.name,'[[:space:]]+',' ','g')));\n l:=regexp_replace(lower(btrim(regexp_replace(v.label,'[[:space:]]+',' ','g'))),\n   ' · [1-9][0-9]{0,8} pcs/(dus|plastik|kantong|kemasan)( · [1-9][0-9]{0,8} kantong/dus)?$','');\n if (n in ('cupang','toples cupang') and l like '%tutup%')\n    or (n in ('tutup cupang','tutup toples cupang') and l<>'datar merah')\n    or (n='tutup botol' and l !~ '^(besar (hitam|putih)|kecil (hitam|putih|merah|biru tua|biru muda|hijau|kuning))$')\n    or (n='pot lulur' and l like '%glossy%' and l<>'glossy putih')\n    then raise exception 'Nama varian tidak cocok dengan produk tujuan. Edit namanya dulu.'; end if;\n\n if exists(select 1 from public.variants x join public.products p on p.id=x.product_id\n   where x.id<>v.id and public.sf2915_key(p.name,x.label)=public.sf2915_key(dst.name,v.label))\n   then raise exception 'Varian ini sudah ada. Periksa juga SKU yang diarsipkan.'; end if;\n\n -- Components cannot become their own parent or form a nested kit.\n part:=substring(dst.category from '@(STF-[0-9]+)⟧$');\n if part is not null and (part=v.sku or not exists(\n   select 1 from public.variants x join public.products p on p.id=x.product_id\n   where x.sku=part and x.archived_at is null and x.product_id<>dst.id and x.label !~ '^\\[SF27:'\n   and p.category !~ '@STF-[0-9]+⟧$' and lower(btrim(p.name)) !~ '^(botol|kale)\\M|^(toples )?cupang$'))\n   then raise exception 'Komponen produk tujuan tidak valid. Cek pengaturan produk.'; end if;\n if (part is not null or n ~ '^(botol|kale)\\M|^(toples )?cupang$') and exists(\n   select 1 from public.products p where right(p.category,length(v.sku)+2)='@'||v.sku||'⟧')\n   then raise exception 'SKU masih menjadi komponen produk lain. Lepaskan kaitannya dulu.'; end if;\n\n markers:=array['[SF27:R:'||v.sku||']','[SF27:D:'||v.sku||']'];\n if exists(select 1 from public.variants x where x.label=any(markers) and x.product_id<>src.id)\n   then raise exception 'Data retur atau rusak tidak konsisten. Periksa SKU terlebih dahulu.'; end if;\n update public.variants set product_id=dst.id,sf_catalog_rev=sf_catalog_rev+1\n where product_id=src.id and (id=v.id or label=any(markers));\n return 'moved';\nend $$;\nrevoke all on function public.sf2915_move(uuid,uuid,uuid,bigint,jsonb,boolean) from public,anon,authenticated;\ngrant execute on function public.sf2915_move(uuid,uuid,uuid,bigint,jsonb,boolean) to authenticated;\nnotify pgrst,'reload schema';\ncommit;\n";
function args2915(v,p){
 return {p_id:v?.id||null,p_from:v?.product_id||null,p_to:p?.id||null,p_rev:v?.sf_catalog_rev??null,
  p_expected:p?[v.name,v.raw281??v.category,p.name,p.raw281??p.category]:null,p_apply:!!p}
}
function activate2915(v){
 if(!leader())return;
 const project=new URL(window.STOCKFLOW_CONFIG.url).hostname.split('.')[0];
 sheet('Aktifkan pindah varian',`
 <button class="text" data-detail="${esc(v.id)}">‹ Detail stok</button>
 <p>Leader cukup mengaktifkan fitur ini sekali untuk satu gudang. Aktivasi tidak mengubah produk atau stok.</p>
 <div class="step271"><b>1. Salin kode aktivasi</b>
 <p>Kode ini memasang fungsi pemindahan varian khusus Leader.</p>
 <button class="soft wide" id="copy2915">${ico('batch')} Salin SQL 2.9.15</button></div>
 <div class="step271"><b>2. Jalankan di Supabase</b><p>Di kueri baru proyek gudang, tempel kode dan tekan Run. Setelah berhasil, kembali ke sini.</p>
 <a class="soft wide" target="_blank" rel="noopener noreferrer" href="https://supabase.com/dashboard/project/${project}/sql/new">Buka SQL Editor ${ico('arrow')}</a></div>
 <button class="primary wide" id="verify2915">${ico('refresh')} Cek aktivasi</button>`);
 const copy=$('#copy2915');
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(sql2915);copy.textContent='SQL tersalin ✓'}
  catch{
   let field=$('#raw2915');
   if(!field){field=document.createElement('textarea');field.id='raw2915';field.readOnly=true;field.value=sql2915;copy.after(field)}
   field.select();toast('Tekan lama, pilih semua, lalu salin kode.')
  }
 };
 $('#verify2915').onclick=()=>open2915(v,true)
}
function open2915(v,verify=false){
 if(!leader()||!v||v.archived_at||isBucket27(v))return;
 if(ui.ready2915)return pick2915(v);
 const session=epoch;
 run(async()=>{
  try{
   const result=await rpc('sf2915_move',args2915());
   if(epoch!==session||!leader())return;
   if(result!=='ready')throw Error('Cek versi fungsi pindah varian di Supabase.');
   ui.ready2915=true;pick2915(v)
  }catch(e){
   if(epoch!==session)return;
   if(missing272(e)){
    if(verify)return toast('Belum aktif. Pastikan SQL berhasil dijalankan lalu coba lagi sebentar lagi.');
    return activate2915(v)
   }
   throw e
  }
 })
}
function moveReason2915(v,p,keys){
 if(!p||p.id===v.product_id)return 'Pilih produk tujuan lain.';
 const next={name:p.name,label:v.label};
 try{
  validate28(next);
  if(key272(p.name)==='cupang'&&/tutup/i.test(read28(v.label).label))return 'Gunakan ukuran toples tanpa keterangan tutup.';
  if(key272(p.name)==='tutup toples cupang'&&key272(read28(v.label).label)!=='datar merah')return 'Gunakan varian Datar merah.';
 }catch(e){return e.message}
 const other=keys.get(key28(next));
 if(other)return 'Varian sudah ada · '+other.sku+(other.archived_at?' (arsip)':'');
 if(p.part281===v.sku)return 'SKU ini adalah komponen produk tujuan.';
 if(p.part281&&!linked281({...p,product_id:p.id}))return 'Periksa komponen produk tujuan dulu.';
 if((p.part281||info28(next).body)&&products.some(x=>x.part281===v.sku))return 'SKU sudah dipakai sebagai komponen produk lain.';
 return ''
}
const moveKeys2915=v=>new Map([...byId.values()].filter(x=>x.id!==v.id&&!isBucket27(x)).map(x=>[key28(x),x]));
function pick2915(v,q=''){
 if(!leader())return;
 const targets=products.filter(p=>p.id!==v.product_id),keys=moveKeys2915(v),sizes=new Map();
 for(const x of active16())sizes.set(x.product_id,(sizes.get(x.product_id)||0)+1);
 sheet('Pindahkan varian',`<button class="text" data-detail="${esc(v.id)}">‹ Detail stok</button>
 <div class="hero29"><span class="tile blue">${ico('moves')}</span><b>${esc(read28(v.label).label)}</b>
 <small>${join(v.name,v.sku,v.sf_waiting?stage16(v):N(v.stock)+' unit')}</small></div>
 <h3>Produk tujuan</h3>
 ${targets.length?search('Cari produk atau kategori',q,'to2915'):''}
 <small id="total2915" role="status"></small><div class="list" id="list2915"></div>
 ${targets.length?'':empty('Belum ada produk tujuan. Buat produk lain dulu lewat menu Produk.')}`);
 if(!targets.length)return;
 const input=$('#to2915'),list=$('#list2915');
 let limit=30;
 const renderTargets=()=>{
  const rows=targets.filter(p=>matches(p.name+' '+p.category,input.value));
  $('#total2915').textContent=rows.length?N(rows.length)+' produk · Pilih satu untuk meninjau':'Produk tidak ditemukan.';
  list.innerHTML=rows.slice(0,limit).map(p=>{
   const reason=moveReason2915(v,p,keys);
   return `<button class="item" data-dest2915="${esc(p.id)}" ${reason?'disabled':''}>
    <span class="tile ${reason?'amber':'blue'}">${ico(reason?'warn':'box')}</span>
    <span class="grow"><b>${esc(p.name)}</b><small>${reason?esc(reason):join(p.category,N(sizes.get(p.id)||0)+' varian')}</small></span>
    ${reason?'':ico('right')}</button>`
  }).join('')+(rows.length>limit?'<button class="text wide" id="more2915">Tampilkan lagi</button>':'')
 };
 input.oninput=()=>{limit=30;renderTargets()};
 list.onclick=e=>{
  const btn=e.target.closest('button');
  if(!btn||btn.disabled||busy)return;
  if(btn.id==='more2915'){limit+=30;return renderTargets()}
  const p=targets.find(x=>x.id===btn.dataset.dest2915);
  if(p)confirm2915(v,p,input.value)
 };
 renderTargets()
}
function confirm2915(v,p,q){
 if(!leader())return;
 const reason=moveReason2915(v,p,moveKeys2915(v));
 if(reason)return toast(reason);
 const next=info28({name:p.name,label:v.label}),part=p.part281?linked281({...p,product_id:p.id}):null;
 const links=part?'Komponen tujuan · '+part.name+' · '+read28(part.label).label:
  next.body?'Tutup tujuan · '+desc28(next.body):next.cap?'Varian ini akan menjadi tutup.':
  v.part281||info28(v).body||info28(v).cap?'Aturan komponen produk asal tidak ikut pindah.':'';
 sheet('Tinjau pemindahan',`
  <div class="who"><small>${esc(v.sku)} · ${v.sf_waiting?stage16(v):N(v.stock)+' unit'}</small><h2>${esc(read28(v.label).label)}</h2>
  <small>${esc(places(v)||'Belum ada lokasi')}</small></div>
  <div class="step271"><small>Produk asal</small><b>${esc(v.name)}</b></div>
  <div class="step271"><small>Produk tujuan</small><b>${esc(p.name)}</b><small>${esc(p.category||'Tanpa kategori')}</small></div>
  ${links?`<div class="warn29">${esc(links)} Cek aturan komponen sebelum transaksi berikutnya.</div>`:''}
  <p>Hanya varian ini yang pindah. SKU, barcode, stok, lokasi, kemasan, minimum dan riwayat tetap sama.</p>
  ${ready27(v)||held27(v)?'<small>Data retur dan rusak ikut pindah.</small>':''}
  ${!active16().some(x=>x.product_id===v.product_id&&x.id!==v.id)?'<small>Produk asal tetap ada tanpa varian aktif.</small>':''}
  <button class="primary wide" id="apply2915">${ico('moves')} Pindahkan varian</button>
  <button class="text wide" id="back2915">Kembali pilih produk</button>`);
 $('#back2915').onclick=()=>{if(!busy)pick2915(v,q)};
 $('#apply2915').onclick=()=>run(async()=>{
  const session=epoch;
  if(!leader())return;
  try{
   const res=await rpc('sf2915_move',args2915(v,p));
   if(session!==epoch)return;
   if(res!=='moved')throw Error('Belum ada konfirmasi. Perbarui katalog dan cek SKU.');
  }catch(e){
   if(session!==epoch)return;
   if(missing272(e)){ui.ready2915=false;return activate2915(v)}
   if(!e.code||e.message?.includes('Failed to fetch'))throw Error('Hasil belum diketahui. Sinkronkan dulu lalu cari SKU '+v.sku+'.');
   throw e
  }
  ui.q='';ui.filter='Semua';ui.limit=40;ui.favOnly=false;
  delete ui.cap28[v.id];
  await saved(v.sku+' dipindahkan ke '+p.name+'.');
  if(session===epoch&&find(v.id)?.product_id===p.id&&!dialog.open)detail(find(v.id))
 })
}

function editItem(v){
 const siblings=[...byId.values()].filter(a=>a.product_id===v.product_id&&!isBucket27(a)).length;
 sheet('Edit produk',`<form id="editItem">
 <div class="row name24"><b>${esc(v.sku)}</b><small>${v.sf_waiting?stage16(v):N(v.stock)+' unit'}</small></div>
 <button type="button" id="move2915" class="soft wide">${ico('moves')} Pindahkan varian</button>
 <label>Nama produk<input name="product" required maxlength="120" value="${esc(v.name)}"></label>
 <label>Kategori<input name="category" maxlength="80" value="${esc(v.category)}"></label>
 <small class="hint24">Nama dan kategori berlaku untuk ${siblings} varian produk ini, termasuk yang diarsipkan.</small>
 <label>Nama varian<input name="variant" required maxlength="120" value="${esc(info28(v).label)}"></label>${packFields28(info28(v))}
 <details class="prefs28"><summary>Atribut dan komponen produk</summary>${settings281(v)}
 <small>Perubahan berlaku untuk seluruh produk. Nama varian lama tetap sama.</small></details>
 <label>Stok minimum<input name="minimum" type="number" min="0" max="999999999" required inputmode="numeric" value="${v.minimum_stock}"></label>
 <button class="primary wide">Simpan perubahan</button>
 <button type="button" class="text wide danger24" data-archive="${v.id}">${ico('archive')} Arsipkan SKU ini</button>
 <button type="button" class="soft wide danger17" data-delete17="${esc(v.id)}">${ico('trash')} Hapus permanen varian</button></form>`);
 const form=$('#editItem');
 hook28(form);mount281(form);
 const initial2915=JSON.stringify([...new FormData(form)]);
 $('#move2915').onclick=()=>{
  if(JSON.stringify([...new FormData(form)])!==initial2915)return toast('Simpan perubahan atau batalkan edit dulu sebelum memindahkan varian.');
  open2915(v)
 };
 $('#editItem').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target);
  const edit={op:'edit',name:f.get('product').trim(),category:f.get('category').trim(),label:f.get('variant').trim(),minimum:Number(f.get('minimum')),original_name:v.name,original_category:v.raw281??v.category};
  try{
   edit.category=packCategory281(f,edit.name,v);edit.label=storeLabel28(edit.label,f);validate28(edit);
   if([...byId.values()].some(x=>x.id!==v.id&&key28(x)===key28(edit)))throw Error('Varian ini sudah ada. Periksa juga arsip.');
  }catch(e){return toast(e.message)}
  if(bucket27(edit.label))return toast('Nama ini dipakai sistem karantina.');
  if(!edit.name||!edit.label)return toast('Nama produk dan varian wajib diisi.');
  catalogChange(v,edit,'Perubahan tersimpan.')
 }
}
function catalogChange(v,edit,msg){
 run(async()=>{
  await rpc('sf24_catalog',{p_id:v.id,p_rev:v.sf_catalog_rev,p_edit:edit});
  if(edit.op==='archive'){delete ui.cart[v.id];delete ui.zones[v.id];delete ui.physical[v.id]}
  ui.q='';ui.filter='Semua';await saved(msg)
 })
}
function archiveItem(v){
 const restore=!!v.archived_at;
 const reason=restore?'':vs.some(x=>x.part281===v.sku)?'Masih dipakai sebagai komponen. Ubah produk terkait dulu.':held27(v)?'Masih ada barang di karantina. Selesaikan retur atau barang rusak dulu.':v.stock>0?'Stok masih '+N(v.stock)+' unit. Hanya SKU dengan stok nol yang bisa diarsipkan.':
 counts.some(c=>c.status==='pending'&&c.variant_id===v.id)?'Selesaikan pengajuan opname terlebih dulu.':
 v.id in ui.cart||v.id in ui.physical?'Keluarkan dulu SKU ini dari draf transaksi atau opname.':'';
 sheet(restore?'Pulihkan SKU?':'Arsipkan SKU?',placeTitle(v)+
 `<p>${reason||(restore?'SKU akan muncul kembali di daftar produk dengan riwayat yang sama.':'SKU ini akan disembunyikan dari daftar aktif. Riwayatnya tetap ada dan SKU bisa dipulihkan lewat Produk → Arsip.')}</p>
 <div class="pair"><button class="soft" data-close>${reason?'Tutup':'Batal'}</button>
 ${reason?'':`<button id="archiveConfirm" class="primary">${restore?'Pulihkan':'Arsipkan'}</button>`}</div>`);
 if(!reason)$('#archiveConfirm').onclick=()=>catalogChange(v,{op:restore?'restore':'archive'},restore?'SKU dipulihkan.':'SKU dipindahkan ke arsip.')
}
const sql2917="-- StockFlow 2.9.17 · Kelola katalog. Jalankan sekali sesudah aktivasi 2.9.16.\n-- Pemasangan hanya menambahkan fungsi. Tidak ada produk atau stok yang diubah.\nbegin;\nset local lock_timeout='5s';\ndo $check$\nbegin\n if to_regprocedure('public.sf2916_import(uuid,jsonb)') is null\n    or to_regclass('public.sf272_batches') is null then\n  raise exception 'Aktifkan stok awal 2.7.2 dan impor katalog 2.9.16 dahulu.';\n end if;\nend $check$;\n\n-- A null expected plan only previews. Applying recomputes the complete selection\n-- under the same catalogue locks as import/move. Never skip a protected row.\ncreate or replace function public.sf2917_manage(p_action text,p_ids uuid[],p_expected jsonb)\nreturns jsonb language plpgsql security definer set search_path='' set lock_timeout='5s' as $fn$\ndeclare\n parent public.products%rowtype;\n targets uuid[]; report jsonb; blocked boolean; changed integer;\nbegin\n perform 1 from public.profiles where user_id=auth.uid() and sf_active and role='leader' for share;\n if not found then raise exception 'Hanya Leader aktif yang bisa mengelola katalog.'; end if;\n if p_action='check' then return '{\"ready\":true}'::jsonb; end if;\n if p_action is null or p_action not in ('delete','archive','product')\n   or coalesce(cardinality(p_ids),0)=0 or array_ndims(p_ids)<>1\n   or cardinality(p_ids)<>(select count(distinct k) from unnest(p_ids) k)\n   or (p_action='product' and cardinality(p_ids)<>1)\n then raise exception 'Periksa pilihan katalog.'; end if;\n\n if p_expected is not null then\n  lock table public.products,public.variants in share row exclusive mode;\n end if;\n if p_action='product' then\n  select * into parent from public.products where id=p_ids[1];\n  if not found then raise exception 'Produk sudah berubah. Sinkronkan katalog.';end if;\n  if exists(select 1 from public.sf272_batches b cross join lateral jsonb_array_elements(b.items) e\n   where b.status='pending' and public.sf272_key(e->>'name')=public.sf272_key(parent.name))\n   then raise exception 'Selesaikan kiriman stok awal untuk produk ini terlebih dahulu.'; end if;\n  select coalesce(array_agg(id),'{}'::uuid[]) into targets from public.variants where product_id=parent.id;\n else\n  targets:=p_ids;\n end if;\n\n with chosen as (\n  select v.*,p.name,p.category from public.variants v join public.products p on p.id=v.product_id\n    where v.id=any(targets)\n ), reviewed as (\n  select v.*,case\n   when v.label ~* '^\\[SF27:' then 'SKU khusus retur atau barang rusak.'\n   when p_action='archive' and v.archived_at is not null then 'Sudah diarsipkan.'\n   when v.stock<>0 then 'Stok masih ada.'\n   when exists(select 1 from public.stock_counts c where c.variant_id=v.id and c.status='pending') then 'Ada opname menunggu persetujuan.'\n   when exists(select 1 from public.products p where right(p.category,length(v.sku)+2)='@'||v.sku||'⟧') then 'Dipakai sebagai komponen produk.'\n   when exists(select 1 from public.variants x where x.label in ('[SF27:R:'||v.sku||']','[SF27:D:'||v.sku||']')\n     and (p_action<>'archive' or x.stock<>0)) then 'Terhubung ke data retur atau rusak.'\n   when exists(select 1 from public.sf272_batches b cross join lateral jsonb_array_elements(b.items) e\n     where b.status='pending' and public.sf2915_key(e->>'name',e->>'label')=public.sf2915_key(v.name,v.label)) then 'Ada pengajuan stok awal.'\n   when p_action='archive' then null\n   when exists(select 1 from public.stock_movements m where m.variant_id=v.id) then 'Ada riwayat transaksi.'\n   when v.last_verified_at is not null or exists(select 1 from public.stock_counts c where c.variant_id=v.id) then 'Ada riwayat hitung fisik.'\n   when v.sf_bins is not null or exists(select 1 from public.sf_location_log l where l.variant_id=v.id) then 'Ada rincian atau riwayat lokasi.'\n  end reason from chosen v\n )\n select jsonb_build_object('action',p_action,'product',case when parent.id is not null then\n  jsonb_build_object('id',parent.id,'name',parent.name,'category',parent.category) end,\n  'items',coalesce(jsonb_agg(jsonb_build_object('id',id,'sku',sku,'name',name,'label',label,'product_id',product_id,\n   'category',category,'stock',stock,'waiting',sf_waiting,'archive',archived_at,'rev',sf_rev,'catalog',sf_catalog_rev,\n   'reason',reason) order by sku),'[]'::jsonb)),coalesce(bool_or(reason is not null),false)\n into report,blocked from reviewed;\n if jsonb_array_length(report->'items')<>cardinality(targets) then\n  raise exception 'Ada SKU yang tidak ditemukan. Sinkronkan katalog.'; end if;\n if p_expected is null then return report;end if;\n if report is distinct from p_expected then raise exception 'Katalog berubah. Periksa ulang pilihan sebelum melanjutkan.';end if;\n if blocked then raise exception 'Pilihan masih memuat SKU yang dilindungi.';end if;\n\n if p_action='archive' then\n  update public.variants set archived_at=now(),sf_catalog_rev=sf_catalog_rev+1 where id=any(targets);\n else\n  delete from public.variants where id=any(targets);\n end if;\n get diagnostics changed=row_count;\n if changed<>cardinality(targets) then raise exception 'Jumlah SKU berubah. Proses dibatalkan.'; end if;\n if p_action='product' then\n  delete from public.products where id=parent.id;\n  if not found then raise exception 'Produk sudah berubah.';end if;\n end if;\n return jsonb_build_object('done',true,'changed',changed,'action',p_action);\nend $fn$;\nrevoke all on function public.sf2917_manage(text,uuid[],jsonb) from public,anon,authenticated;\ngrant execute on function public.sf2917_manage(text,uuid[],jsonb) to authenticated;\nnotify pgrst,'reload schema';\ncommit;\n";
// 2.9.17 · A null expected plan is read-only. The server always rechecks at commit.
function activate17(resume){
 if(!leader())return;
 const project=new URL(window.STOCKFLOW_CONFIG.url).hostname.split('.')[0];
 sheet('Aktifkan kelola katalog',`<p>Jalankan sekali untuk tim. Aktivasi tidak menghapus data atau mengubah stok.</p>
 <div class="step271"><b>1. Salin kode aktivasi</b><button class="soft wide" id="copy17">${ico('batch')} Salin SQL 2.9.17</button></div>
 <div class="step271"><b>2. Jalankan di Supabase</b><p>Di proyek gudang, tempel ke kueri baru dan tekan Run. Kembali setelah berhasil.</p>
 <a class="soft wide" href="https://supabase.com/dashboard/project/${project}/sql/new" target="_blank" rel="noopener noreferrer">Buka SQL Editor ${ico('arrow')}</a></div>
 <button class="primary wide" id="verify17">Cek aktivasi</button>`);
 const copy=$('#copy17');
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(sql2917);copy.textContent='SQL tersalin ✓'}
  catch{let area=$('#raw17');if(!area){area=document.createElement('textarea');area.id='raw17';area.readOnly=true;area.value=sql2917;copy.after(area)}area.select();toast('Tekan lama, pilih semua, lalu salin kode.')}
 };
 $('#verify17').onclick=()=>open17(resume,true)
}
const rpc17=(action,ids=[],expected=null)=>rpc('sf2917_manage',{p_action:action,p_ids:ids,p_expected:expected});
function open17(resume=()=>manage17(),verify=false){
 if(!leader())return;
 const session=epoch;
 run(async()=>{
  try{
   const x=await rpc17('check');
   if(session!==epoch||!leader())return;
   if(x?.ready!==true)throw Error('Periksa aktivasi 2.9.17.');
   await load();
   if(session===epoch&&leader())return resume()
  }catch(e){
   if(session!==epoch)return;
   if(missing272(e))return verify?toast('Aktivasi belum terdeteksi. Periksa hasil Run lalu coba lagi.'):activate17(resume);
   throw e
  }
 })
}
function manage17(mode='active',q='',ids=new Set()){
 if(!leader())return;
 const parent=mode==='product',arch=mode==='archived';
 const variants=[...byId.values()].filter(v=>!isBucket27(v)&&!bucket27(v.label));
 const groups=new Map(products.map(p=>[p.id,[]]));
 for(const v of variants)groups.get(v.product_id)?.push(v);
 const rows=parent?products:variants.filter(v=>!!v.archived_at===arch);
 const chosen=new Set(rows.filter(v=>ids.has(v.id)).map(v=>v.id));
 const hint=parent?'Termasuk semua varian aktif dan arsip. Pilih satu produk untuk ditinjau.':arch?'Untuk memulihkan SKU, buka Produk → Arsip.':'Pilih satu atau beberapa SKU. Stok dan riwayat akan diperiksa sebelum konfirmasi.';
 sheet('Kelola katalog',`<div id="manage17">
 ${tabs('mode17',[['active','Varian'],['product','Produk induk'],['archived','Arsip']],mode)}
 ${search(parent?'Cari produk induk':'Cari produk, varian atau SKU',q,'query17')}
 <small class="hint17">${hint}</small>
 <div class="row"><b id="total17" aria-live="polite"></b>${parent?'':'<button class="text" id="select17"></button>'}</div>
 <div id="choices17"></div>
 ${parent?'':`<div class="bar17"><div class="row"><b id="size17"></b><button class="text" id="clear17">Kosongkan pilihan</button></div>
 <div class="${arch?'':'pair'}">${arch?'':'<button id="archive17" class="soft">Arsipkan</button>'}<button id="delete17" class="soft danger17">Hapus permanen</button></div></div>`}
 </div>`);
 const field=$('#query17'),box=$('#choices17'),all=$('#select17');
 let list=[];
 for(const btn of document.querySelectorAll('#manage17 [data-mode17]'))btn.onclick=()=>{if(!busy&&btn.dataset.mode17!==mode)manage17(btn.dataset.mode17)};
 const back=()=>manage17(mode,field.value,chosen);
 const update=()=>{
  $('#total17').textContent=N(list.length)+(parent?' produk':' varian');
  if(parent)return;
  all.disabled=!list.length;
  all.textContent=list.length&&list.every(v=>chosen.has(v.id))?'Batal pilih hasil':'Pilih semua hasil';
  $('#size17').textContent=N(chosen.size)+' dipilih';
  for(const b of document.querySelectorAll('.bar17 button'))b.disabled=!chosen.size
 };
 const draw=()=>{
  list=rows.filter(v=>matches(parent?v.name+' '+v.category:v.index,field.value));
  box.innerHTML=list.map((v,i)=>{
   if(parent){
    const a=groups.get(v.id),n=a.filter(v=>v.archived_at).length;
    return `<button class="entry17" data-parent17="${i}"><span class="tile blue">${ico('box')}</span><span class="grow"><b>${esc(v.name)}</b><small>${a.length?N(a.length-n)+' aktif · '+N(n)+' arsip':'Belum ada SKU'}</small></span>${ico('right')}</button>`
   }
   return `<label class="entry17"><input type="checkbox" value="${i}" ${chosen.has(v.id)?'checked':''}><span class="grow"><b>${esc(v.name)}</b><span>${esc(v.label)}</span><small>${join(v.sku,arch?'Arsip':'',v.sf_waiting?stage16(v):N(v.stock)+' unit')}</small></span></label>`
  }).join('')||empty('Tidak ada hasil.');
  update()
 };
 field.oninput=draw;draw();
 if(parent){
  box.onclick=e=>{const b=e.target.closest('[data-parent17]');if(b&&!busy)preview17('product',[list[+b.dataset.parent17].id],back)};
  return
 }
 box.onchange=e=>{const v=list[+e.target.value];if(v){if(e.target.checked)chosen.add(v.id);else chosen.delete(v.id);update()}};
 all.onclick=()=>{const op=list.every(v=>chosen.has(v.id))?'delete':'add';for(const v of list)chosen[op](v.id);draw()};
 $('#clear17').onclick=()=>{chosen.clear();draw()};
 if(!arch)$('#archive17').onclick=()=>preview17('archive',[...chosen],back);
 $('#delete17').onclick=()=>preview17('delete',[...chosen],back)
}
function localReason17(id){
 if(id in ui.cart||id in ui.physical||Object.values(ui.cap28).includes(id))return 'Ada di draf transaksi atau opname pada perangkat ini.';
 if(ui.scan29?.pages?.some(p=>p.rows?.some(r=>r.id===id)))return 'Ada di draf faktur pada perangkat ini.';
 return ''
}
function draftParent17(p){
 if(!p)return false;
 const d=draft272();
 return [...d.rows,d.form].some(row=>row?.name&&key272(row.name)===key272(p.name)&&(row.label||String(row.qty??'')))
}
function preview17(action,ids,back){
 if(!leader()||!ids.length)return;
 return run(()=>fetchPlan17(action,ids,back))
}
async function fetchPlan17(action,ids,back){
 const session=epoch;
 const plan=await rpc17(action,ids);
 if(session!==epoch||!leader())return;
 if(!plan||plan.action!==action||!Array.isArray(plan.items))throw Error('Gagal memuat pratinjau. Coba lagi.');
 review17(plan,ids,back,session)
}
function review17(plan,ids,back,session){
 const {action,items,product}=plan,arch=action==='archive';
 const blocked=items.filter(x=>x.reason||localReason17(x.id));
 const draft=draftParent17(product);
 const safe=items.filter(x=>!x.reason&&!localReason17(x.id));
 const stop=blocked.length>0||draft;
 const count=N(items.length)+' varian';
 const summary=product?'1 produk dan '+count:count;
 const label=arch?'Arsipkan':'Hapus permanen';
 const intro=arch?'Varian akan disembunyikan dari katalog aktif. Riwayat tetap ada dan bisa dipulihkan lewat Arsip.':
 (product?'Produk induk dan semua variannya, termasuk arsip, akan dihapus.':'Hanya varian terpilih yang dihapus. Produk induk tetap ada.')+' Penghapusan berlaku untuk seluruh tim dan tidak bisa dibatalkan.';
 const line=x=>`<div class="entry17"><span class="grow"><b>${esc(x.name)}</b><span>${esc(x.label)}</span><small>${join(x.sku,x.archive?'Arsip':'',x.waiting?'Belum dihitung':N(x.stock)+' unit')}</small>
 ${x.reason||localReason17(x.id)?'<strong class="red">'+esc(x.reason||localReason17(x.id))+'</strong>':''}</span></div>`;
 sheet(arch?'Tinjau arsip':'Tinjau penghapusan',`<div id="review17">
 <button id="back17" class="text">‹ Kembali</button>
 <div class="summary17 ${stop?'stop17':''}"><strong>${esc(product?.name||summary)}</strong>
 ${product?`<small>${join(product.category.split('⟦')[0].trim(),count)}</small>`:''}
 <p>${stop?(draft?'Ada draf stok awal untuk produk ini di HP ini. Selesaikan dulu. ':'')+(blocked.length?N(blocked.length)+' varian dilindungi. ':'')+'Tidak ada perubahan.':intro}</p></div>
 <div id="lines17">${[...blocked,...safe].map(line).join('')}</div>
 ${stop?`<button class="soft wide" id="revise17">${!product&&safe.length?'Pilih ulang '+N(safe.length)+' varian yang memenuhi syarat':'Kembali ke pilihan'}</button>`:`
 ${arch?'':'<label>Ketik HAPUS untuk konfirmasi<input id="word17" autocomplete="off" autocapitalize="characters" placeholder="HAPUS"></label>'}
 <button id="apply17" class="wide ${arch?'primary':'commit17'}" ${arch?'':'disabled'}>${label} · ${summary}</button>
 <button id="cancel17" class="text wide">Batal</button>`}
 </div>`);
 $('#back17').onclick=back;
 if(stop){
  $('#revise17').onclick=()=>!product&&safe.length?manage17(safe[0].archive?'archived':'active','',new Set(safe.map(v=>v.id))):back();
  return
 }
 const word=$('#word17'),apply=$('#apply17');
 const confirmed=()=>arch||word.value.trim()==='HAPUS';
 if(word)word.oninput=()=>{apply.disabled=!confirmed()};
 $('#cancel17').onclick=back;
 apply.onclick=()=>run(async()=>{
  if(!confirmed()||!leader()||session!==epoch||!apply.isConnected)return;
  if(items.some(x=>localReason17(x.id))||draftParent17(product))return review17(plan,ids,back,session);
  apply.disabled=true;
  if(word)word.disabled=true;
  let r;
  try{r=await rpc17(action,ids,plan)}
  catch(e){
   if(session!==epoch)return;
   throw Error(e.code?e.message+' Kembali dan periksa ulang.':'Koneksi terputus. Sinkronkan katalog untuk memeriksa hasilnya.')
  }
  if(session!==epoch)return;
  if(!r?.done||r.action!==action||r.changed!==items.length)throw Error('Sinkronkan katalog untuk memeriksa hasilnya.');
  for(const v of items){
   delete ui.cap28[v.id];delete ui.zones[v.id];
   if(!arch)stars27().delete(v.id)
  }
  if(!arch)try{localStorage.setItem(pref25()+'-stars',JSON.stringify([...stars27()]))}catch{}
  ui.q='';ui.favOnly=false;ui.limit=40;ui.filter='Semua';
  await saved(summary+(arch?' diarsipkan.':' dihapus permanen.'))
 })
}

function showArchive(){
 sheet('Arsip produk',search('Cari produk atau SKU','','archiveQuery')+'<div id="archiveRows"></div>');
 const update=()=>{
  const a=[...byId.values()].filter(v=>v.archived_at&&matches(v.index,$('#archiveQuery').value));
  $('#archiveRows').innerHTML=a.slice(0,100).map(v=>stockRow(v,'data-archive','<span class="badge24">Pulihkan</span>')).join('')||empty('Tidak ada SKU di arsip.','archive');
  if(a.length>100)$('#archiveRows').innerHTML+='<p>Gunakan pencarian untuk melihat SKU lainnya.</p>'
 };$('#archiveQuery').oninput=update;update()
}
// Generate labels locally so product names and identifiers stay within the app.
function showBarcode(v){
 sheet('Barcode SKU',`<div id="label24"><b>${esc(v.name)}</b><small>${esc(v.label)}</small><canvas id="bars24"></canvas></div>
 <div class="pair"><button class="soft" id="saveLabel">${ico('down')} PNG</button><button class="primary" id="printLabel">${ico('print')} Cetak</button></div>
 <small class="hint24">Code 128 untuk gudang. SKU tetap sama saat nama produk diganti.</small>`);
 const canvas=$('#bars24');
 try{
  JsBarcode(canvas,v.sku,{format:'CODE128',width:5,height:180,margin:60,marginTop:16,marginBottom:14,font:'monospace',fontSize:42,textMargin:16,background:'#fff',lineColor:'#000'})
 }catch{ $('#body').textContent='Barcode tidak termuat. Muat ulang aplikasi dan coba lagi.';return }
 $('#printLabel').onclick=()=>window.print();
 $('#saveLabel').onclick=()=>{
  const label=document.createElement('canvas');label.width=canvas.width;
  const ctx=label.getContext('2d'),lines=[];
  for(const name of [v.name,v.label]){
   ctx.font='bold 30px sans-serif';let str='';
   for(const ch of name){if(ctx.measureText(str+ch).width>label.width-60){lines.push(str);str=''}str+=ch}
   lines.push(str)
  }
  const top=lines.length*39+32;label.height=canvas.height+top;
  ctx.fillStyle='white';ctx.fillRect(0,0,label.width,label.height);ctx.fillStyle='black';ctx.font='bold 30px sans-serif';ctx.textAlign='center';
  lines.forEach((s,i)=>ctx.fillText(s,label.width/2,44+i*39));ctx.drawImage(canvas,0,top);
  const a=document.createElement('a');a.download=v.sku+'.png';a.href=label.toDataURL();a.click()
 }
}
let cam24;
function stopScanner(){stop297();if(cam24)cam24.getTracks().forEach(t=>t.stop());cam24=null}
dialog.addEventListener('close',()=>{if(!dialog.open)stopScanner()});
window.addEventListener('pagehide',stopScanner);
document.addEventListener('visibilitychange',()=>{if(document.hidden&&$('#scanVideo'))closeSheet()});
async function scan24(){
 sheet('Pindai SKU',`<video muted autoplay playsinline id="scanVideo"></video><p id="scanHint">Arahkan kamera ke barcode SKU.</p>
 <form id="typeSku"><label>Ketik atau pindai dengan scanner<input required maxlength="80" name="code" autocomplete="off" placeholder="STF-000001"></label>
 <button class="primary wide">Cari barang</button></form>`);
 const video=$('#scanVideo'),hint=$('#scanHint'),f=$('#typeSku'),active=()=>dialog.open&&video.isConnected&&!document.hidden;
 function found(s){
  const v=active16().find(x=>norm(x.sku)===norm(s));
  if(!v){hint.textContent='SKU tidak ditemukan di katalog aktif.';return}
  stopScanner();detail(v)
 }
 f.onsubmit=e=>{e.preventDefault();found(f.elements.code.value)};
 try{
  if(!window.BarcodeDetector||!(await BarcodeDetector.getSupportedFormats()).includes('code_128'))throw Error();
  const detector=new BarcodeDetector({formats:['code_128']});
  if(!active())return;
  const stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}},audio:false});
  if(!active()){stream.getTracks().forEach(t=>t.stop());return}
  cam24=stream;video.srcObject=stream;await video.play();
  while(active()&&cam24===stream){
   const codes=await detector.detect(video);
   if(!active())return;
   if(codes.length)found(codes[0].rawValue);
   await new Promise(r=>setTimeout(r,280))
  }
 }catch{
  if(!active())return;
  stopScanner();video.hidden=true;hint.textContent='Pemindaian kamera belum tersedia atau izin kamera belum aktif. Masukkan SKU di bawah ini.'
 }
}

function catalog(){
 return head('Produk',leader()?`<button class="primary small" data-add>${ico('plus')} Tambah</button>`:'')+'<div class="catalogSearch">'+search('Cari nama, varian, SKU, atau rak',ui.q)+'<button aria-label="Pindai barcode" class="icon" data-scan>'+ico('scan')+'</button></div>'+tabs('filter',(ui.filter==='Perhatian'?['Semua','Perhatian','Menipis','Habis']:['Semua','Menipis','Habis','Tersedia']).map(x=>[x,x]),ui.filter)+`<div class="tools26"><button class="text" data-favorites aria-pressed="${!!ui.favOnly}">${ico('star')} Favorit</button><button class="text" aria-label="Grup produk" data-grouped aria-pressed="${!!ui.grouped}">${ico(ui.grouped?'check':'batch')} Grup</button><button class="text" aria-label="Cetak label" data-labels>${ico('print')} Cetak</button></div>`+'<button class="launch272 mapBtn28" data-map28><span class="tile blue">'+ico('batch')+'</span><span class="grow">Peta varian<small>Stok awal, kemasan dan tutup</small></span>'+ico('right')+'</button><div id="results">'+results()+'</div>'
}
function results(){
 let a;
 if(ui.page==='history'){
  a=moves.filter(m=>(ui.filter==='Semua'||(event27(m)?'Koreksi':typeName[m.kind])===ui.filter)&&matches([find(m.variant_id)?.index,m.note,eventName27(m),who(m.actor_id)].join(' '),ui.q));
  return `<p class="meta">${a.length} hasil dari ${moves.length} mutasi terakhir</p><div class="list">${activity(a.slice(0,ui.limit),true)}</div>`+more(a)
 }
 a=catalogRows26();
 if(ui.favOnly&&!a.length)return empty(favorites27().length?'Tidak ada favorit yang sesuai filter.':'Buka detail produk lalu ketuk Favorit. Tersimpan untuk akun ini di perangkat ini.','star');
 if(ui.grouped)return launch16()+noVariant281()+groups26(a);
 return launch16()+noVariant281()+`<div class="row sku24"><small>${N(a.length)} SKU · ${a.length&&a.every(v=>v.sf_waiting)?'Belum dihitung':N(a.reduce((s,v)=>s+Number(v.stock),0))+' unit'}</small>${leader()?`<span class="catalogLinks17"><button class="text" data-manage17>${ico('edit')} Kelola</button><button class="text" data-archives>${ico('archive')} Arsip</button></span>`:''}</div><div class="list">${a.slice(0,ui.limit).map(v=>stockRow(v)).join('')||(noVariant281()?'':empty('Tidak ada varian yang cocok.'))}</div>`+more(a);
}
const more=a=>a.length>ui.limit?'<button class="soft wide" data-more>Tampilkan lagi</button>':'';
// Locations: a blank label, a free-text label, or per-place balances with a computed remainder.
const looseName='Belum ditempatkan';
const detailed=v=>v.sf_bins!=null;
const binRows=v=>Object.entries(v.sf_bins||{}).sort(([a],[b])=>a.localeCompare(b,'id',{numeric:true}));
const loose=v=>v.stock-binRows(v).reduce((s,[,qty])=>s+qty,0);
const zoneName=s=>s||looseName;
const places=v=>detailed(v)?binRows(v).map(([name])=>name).concat(loose(v)>0?[looseName]:[]).join(' · '):v.location;
const zoneList=v=>binRows(v).concat(loose(v)>0?[['',loose(v)]]:[]);
const optionsFor=rows=>rows.map(([k,n])=>`<option value="${esc(k)}">${esc(zoneName(k))} · ${N(n)} unit</option>`).join('');
const placeHints=()=>`<datalist id="knownPlaces">${[...new Set(vs.flatMap(v=>detailed(v)?Object.keys(v.sf_bins):[v.location]).filter(Boolean))].slice(0,300).map(z=>`<option value="${esc(z)}"></option>`).join('')}</datalist>`;
const placeTitle=v=>`<div class="who"><b>${esc(v.name)}</b><small>${join(v.label,v.sku)} · ${v.sf_waiting?stage16(v):N(v.stock)+' unit'}</small></div>`;
function locationBlock(v){
 const rows=zoneList(v);
 return `<section class="places">
 <div class="row"><b>${ico('pin')} Lokasi</b><button class="text" data-locate="${v.id}">Atur ${ico('right')}</button></div>
 ${detailed(v)?rows.map(([z,n])=>`<div class="row spot ${z?'':'loose'}"><span>${esc(zoneName(z))}</span><b>${N(n)} unit</b></div>`).join('')||'<small>Belum ada stok untuk ditempatkan.</small>':`<div class="spot">${esc(v.location||'Belum diatur')}</div>`}
 <div class="row">${detailed(v)&&v.stock>0?`<button class="soft" data-transfer="${v.id}">${ico('moves')} Pindah</button>`:''}
 ${v.sf_rev!=null?`<button class="text" data-place-history="${v.id}">Riwayat lokasi</button>`:''}</div></section>`
}
function activateLocations(){
 const project=new URL(window.STOCKFLOW_CONFIG.url).hostname.split('.')[0];
 sheet('Aktifkan lokasi',`<p>Lokasi rinci belum terhubung ke database tim. Stok dan lokasi lama tetap bisa dilihat.</p>${leader()?`<p>Pengelola proyek cukup menjalankan pembaruan sekali di SQL Editor Supabase untuk proyek StockFlow. Setelah berhasil, perbarui stok.</p>
 <button id="copyMigration" class="soft wide">Salin SQL lokasi 2.3</button>
 <a class="text wide" href="https://supabase.com/dashboard/project/${project}/sql/new" target="_blank" rel="noopener noreferrer">Buka SQL Editor ${ico('arrow')}</a>
 <button class="primary wide" id="recheck">Perbarui stok</button>`:'<p>Hubungi Leader untuk mengaktifkan fitur ini.</p>'}`);
 if(!leader())return;
 $('#copyMigration').onclick=async()=>{
  try{
   const response=await fetch('./locations-2.3.sql',{cache:'no-store'});
   const sql=await response.text();
   if(!response.ok||!sql.startsWith('-- StockFlow 2.3'))throw Error();
   await navigator.clipboard.writeText(sql);toast('SQL tersalin. Tempel di SQL Editor proyek StockFlow lalu tekan Run.')
  }catch{toast('Gagal menyalin. Gunakan berkas locations-2.3.sql dari repositori.')}
 };
 $('#recheck').onclick=()=>run(async()=>{await load();closeSheet();toast(vs.some(v=>v.sf_rev!=null)?'Lokasi aktif.':'Fitur belum aktif. Periksa kembali pembaruan SQL.')})
}
function writeLocation(v,change){
 run(async()=>{
  await rpc('sf23_location',{p_variant_id:v.id,p_rev:v.sf_rev,p_change:change});
  await saved(change.op==='transfer'?'Barang dipindahkan. Total stok tetap.':'Lokasi tersimpan.')
 })
}
function locationEditor(v){
 if(v.sf_rev==null)return activateLocations();
 const mode=detailed(v)?'detail':v.location?'simple':'none';
 sheet('Atur lokasi',placeTitle(v)+`<form id="locForm">
 <label for="locMode">Cara mencatat lokasi</label>
 <select id="locMode"><option value="none">Tanpa lokasi</option><option value="simple">Nama tempat saja</option><option value="detail">Jumlah per lokasi</option></select>
 <div id="simpleZone"><label>Nama tempat<input id="onePlace" list="knownPlaces" maxlength="80" value="${esc(v.location)}" placeholder="Contoh, tumpukan belakang"></label></div>
 <div id="multiZone"><div id="allocations"></div>
 <button type="button" id="plusPlace" class="soft wide">${ico('plus')} Tambah lokasi</button>
 <div class="row tally"><span id="tallyName"></span><b id="tallyQty"></b></div>
 <small>Sisa stok boleh dibiarkan tanpa lokasi. Total stok tetap sama.</small></div>
 <p id="modeNote"></p><button class="primary wide">Simpan lokasi</button>${placeHints()}</form>`);
 const f=$('#locForm'),pickMode=$('#locMode'),list=$('#allocations');
 const update=()=>{
  const m=pickMode.value;
  $('#simpleZone').hidden=m!=='simple';$('#multiZone').hidden=m!=='detail';
  $('#modeNote').textContent=m==='detail'?'':detailed(v)?'Rincian lama akan diganti. Riwayat tetap tersedia.':m==='none'?'Stok dicatat tanpa nama tempat.':'Nama tempat ini berlaku untuk seluruh varian.';
  const left=v.stock-[...list.querySelectorAll('[name=units]')].reduce((s,x)=>s+Number(x.value||0),0);
  $('#tallyName').textContent=left<0?'Melebihi total':looseName;
  $('#tallyQty').textContent=N(Math.abs(left))+' unit';$('#tallyQty').classList.toggle('red',left<0);
  list.querySelectorAll('input').forEach(i=>i.disabled=m!=='detail');
  $('#onePlace').disabled=m!=='simple';$('#plusPlace').disabled=list.children.length>=50
 };
 function append(name='',qty=''){
  const row=document.createElement('div');row.className='assign';
  row.innerHTML=`<label>Tempat<input name="place" list="knownPlaces" maxlength="80" value="${esc(name)}" placeholder="Rak A1"></label>
   <label>Unit<input name="units" inputmode="numeric" type="number" min="1" max="999999999999999" value="${esc(qty)}" placeholder="0"></label>
   <button type="button" class="icon" aria-label="Hapus baris">${ico('close')}</button>`;
  row.querySelector('button').onclick=()=>{row.remove();update()};
  list.appendChild(row)
 }
 pickMode.value=mode;
 for(const [z,n] of binRows(v))append(z,n);
 if(!list.children.length)append(v.stock?v.location:'',v.location&&v.stock?v.stock:'');
 update();f.oninput=update;pickMode.onchange=update;
 $('#plusPlace').onclick=()=>{append();update();list.lastElementChild.querySelector('input').focus()};
 f.onsubmit=e=>{
  e.preventDefault();const m=pickMode.value,change={op:'set',label:'',bins:null};
  if(m==='simple'){change.label=$('#onePlace').value.trim();if(!change.label)return toast('Isi nama tempat atau pilih Tanpa lokasi.')}
  if(m==='detail'){
   const bins=new Map(),seen=new Set();let total=0;
   for(const row of list.children){
    const name=row.querySelector('[name=place]').value.trim(),qty=Number(row.querySelector('[name=units]').value);
    if(!name&&!qty)continue;
    if(!name||norm(name)===norm(looseName)||!Number.isSafeInteger(qty)||qty<1)return toast('Isi nama tempat dan jumlah unit yang valid.');
    if(seen.has(norm(name)))return toast('Gabungkan jumlah untuk nama tempat yang sama.');
    seen.add(norm(name));bins.set(name,qty);total+=qty
   }
   if(total>v.stock)return toast('Jumlah per lokasi melebihi total stok.');
   change.bins=Object.fromEntries(bins)
  }
  writeLocation(v,change)
 }
}
function transferForm(v){
 const rows=zoneList(v);
 sheet('Pindah barang',placeTitle(v)+`<form id="transferForm">
 <label>Dari<select id="srcPlace">${optionsFor(rows)}</select></label>
 <label>Ke<input list="knownPlaces" id="dstPlace" maxlength="80" required placeholder="Pilih atau ketik tempat baru"></label>
 <label class="option" id="unassign"><input type="checkbox" id="toLoose">Belum ditempatkan</label>
 <label>Jumlah unit<input type="number" inputmode="numeric" min="1" id="transferQty" required placeholder="0"></label>
 <div class="tally" id="projection"></div><button class="primary wide">Simpan perpindahan</button>${placeHints()}</form>`);
 const source=$('#srcPlace'),dest=$('#dstPlace'),qty=$('#transferQty'),unassign=$('#toLoose'),f=$('#transferForm');
 const getDest=()=>unassign.checked?'':Object.keys(v.sf_bins).find(z=>norm(z)===norm(dest.value))||dest.value.trim();
 function update(){
  const [from,n]=rows[source.selectedIndex];
  if(!from)unassign.checked=false;
  $('#unassign').hidden=!from;dest.disabled=unassign.checked;qty.max=n;
  const to=getDest(),q=Number(qty.value);
  $('#projection').textContent=(q>0&&q<=n&&to!==from&&(to||unassign.checked))?zoneName(from)+' → '+zoneName(to)+' · '+N(q)+' unit. Sisa di asal '+N(n-q)+' unit.':'Tersedia '+N(n)+' unit di asal. Total stok tetap.'
 }
 f.oninput=update;f.onchange=update;update();
 f.onsubmit=e=>{
  e.preventDefault();const from=source.value,to=getDest(),q=Number(qty.value);
  if((!to&&!unassign.checked)||norm(from)===norm(to)||norm(to)===norm(looseName))return toast('Pilih lokasi tujuan yang berbeda.');
  if(!Number.isSafeInteger(q)||q<=0||q>Number(qty.max))return toast('Cek jumlah di tempat asal.');
  writeLocation(v,{op:'transfer',from,to,qty:q})
 }
}
function summaryMap(map){
 return typeof map==='string'?(map||'Tanpa lokasi'):Object.entries(map||{}).map(([z,q])=>z+' ('+N(q)+')').join(', ')||'Semua belum ditempatkan'
}
async function locationHistory(v){
 sheet('Riwayat lokasi',placeTitle(v)+'<div id="placeLog">Memuat…</div>');
 const el=$('#placeLog');
 try{
  const {data,error}=await db.from('sf_location_log').select('*').eq('variant_id',v.id).order('created_at',{ascending:false}).limit(100);
  if(error)throw error;
  el.innerHTML=data.map(a=>{
   const title={set:'Lokasi diperbarui',transfer:'Pindah · '+N(a.qty)+' unit',IN:'Masuk · '+N(a.qty)+' unit',OUT:'Keluar · '+N(a.qty)+' unit',reset:'Cek ulang pembagian stok'}[a.action];
   const desc=a.action==='transfer'?zoneName(a.src)+' → '+zoneName(a.dst):a.action==='IN'||a.action==='OUT'?zoneName(a.src??a.dst):summaryMap(a.previous)+' → '+summaryMap(a.current_map);
   return `<div class="line"><b>${title}</b><div>${esc(desc)}</div><small>${join(who(a.actor_id),dt(a.created_at))}</small></div>`
  }).join('')||empty('Belum ada perubahan lokasi.','pin')
 }catch{el.textContent='Riwayat belum termuat. Periksa koneksi lalu coba lagi.'}
}
function transactionZone(v){
 if(!detailed(v))return '';
 const rows=zoneList(v),incoming=ui.kind==='IN';
 if(incoming&&loose(v)===0)rows.unshift(['',0]);
 const value=ui.zones[v.id]??(rows.length===1?rows[0][0]:null);
 const options=rows.map(([z,q])=>`<option value="${esc(z)}" ${z===value?'selected':''}>${esc(zoneName(z))} · ${N(q)} unit</option>`).join('');
 return `<label>${incoming?'Lokasi tujuan':'Lokasi asal'}<select data-zone="${v.id}"><option disabled ${rows.some(([z])=>z===value)?'':'selected'}>Pilih lokasi</option>${options}</select></label>`
}
function prepareItem(id,n){
 const v=find(id),item={variant_id:id,qty:+n,kind:ui.kind};
 if(detailed(v)){
  const sel=$('[data-zone="'+id+'"]');
  if(sel?.selectedIndex>0){item.zone=sel.value;item.rev=v.sf_rev}
 }
 return item
}

function detail(v){
 if(v?.sf_waiting&&!v.archived_at)return first16(v);
 if(!v||v.archived_at||isBucket27(v))return toast('SKU tidak aktif. Perbarui katalog.');
 sheet('Detail stok',`<div class="who"><small>${esc(v.sku)}</small><h2>${esc(title(v))}</h2>${esc(v.label)}</div>
 <div class="row balance"><strong>${N(v.stock)} unit</strong><b class="${critical27(v)?'red':tone(v)}">${critical27(v)?'Stok kritis':status(v)}</b></div>
 ${canReopen16(v)?menu('count','Tandai belum dihitung','data-reopen16="'+esc(v.id)+'"'):''}
 ${avail28(v,true)}${forecastHint27(v)}
 <div class="pair"><button class="soft" data-in="${v.id}">${ico('IN')} Masuk</button><button class="primary" data-out="${v.id}">${ico('OUT')} Keluar</button></div>
 <div class="actions24 shortcuts27"><button class="soft" data-star="${v.id}" aria-pressed="${stars27().has(v.id)}">${ico('star')} ${stars27().has(v.id)?'Difavoritkan':'Favorit'}</button><button class="soft" data-log="${v.id}">${ico('history')} Riwayat SKU</button></div>
 <button class="menu holdLink27" data-hold="${v.id}">${ico('batch')}<span>Retur & rusak<small>${N(holdCount27(v,'R'))} retur · ${N(holdCount27(v,'D'))} rusak</small></span>${ico('right')}</button>
 <div class="actions24"><button class="soft" data-barcode="${v.id}">${ico('code')} Barcode</button>${leader()?`<button class="soft" data-edit="${v.id}">${ico('edit')} Edit produk</button>`:''}</div>
 ${leader()?`<button class="menu" data-relocate2915="${esc(v.id)}">${ico('moves')}<span>Pindahkan varian<small>Ganti produk induk, SKU tetap sama</small></span>${ico('right')}</button>`:''}
 ${locationBlock(v)}
 ${[['Kategori',v.category||'—'],['Stok minimum',N(v.minimum_stock)],['Opname terakhir',dt(v.last_verified_at)]].map(([a,b])=>`<div class="row line"><small>${a}</small><b>${esc(b)}</b></div>`).join('')}
 <button class="text wide" data-count="${v.id}">Hitung stok fisik</button>`)
}
function pick(kind){
 sheet(kind==='count'?'Pilih varian':'Tambah ke transaksi',search('Cari produk, SKU, atau lokasi','','lookup')+'<div id="choices"></div>');
 const update=()=>{
  const a=filterBy($('#lookup').value);if(!$('#lookup').value.trim())a.sort((x,y)=>Number(stars27().has(y.id))-Number(stars27().has(x.id)));
  $('#choices').innerHTML=a.slice(0,50).map(v=>stockRow(v,kind==='count'?'data-count':'data-pick',kind!=='count'&&v.id in ui.cart?ico('check'):'')).join('')||empty('Varian tidak ditemukan.');
  if(a.length>50)$('#choices').innerHTML+='<p class="meta">Persempit pencarian untuk melihat hasil lain.</p>'
 };
 $('#lookup').oninput=update;update();$('#lookup').focus()
}
const entries=()=>Object.entries(ui.cart).filter(([id])=>find(id));
function movesPage(){
 const lines=entries();
 return head('Transaksi',`<button class="text" data-paste>Tempel SKU</button>`)+
 `<button class="launch272" data-scan29><span class="tile blue">${ico('scan')}</span><span class="grow"><b>Scan faktur</b><small>${ui.scan29?.pages.length?ui.scan29.pages.length+' lembar di antrean':'Barang keluar · Kamera atau galeri'}</small></span>${ico('right')}</button>
 <button class="prompt holdLink27" data-holds>${ico('batch')}<span class="grow">Retur & rusak</span>${N(vs.reduce((n,v)=>n+held27(v),0))} unit ${ico('right')}</button>
 <section class="panel">${tabs('kind',[['IN',ico('IN')+' Barang masuk'],['OUT',ico('OUT')+' Barang keluar']],ui.kind)}
 <div class="row group"><h2>Daftar barang</h2><small>${lines.length} / 100 SKU</small></div>
 ${lines.map(([id,q])=>{
  const v=find(id);
  return `<div class="cart"><div class="row"><div class="grow"><b>${esc(v.name)}</b><small>${join(v.label,v.sku)}</small></div><button class="icon" data-remove="${id}" aria-label="Hapus dari transaksi">${ico('close')}</button></div>
  <div class="row"><small>Stok ${v.sf_waiting?stage16(v):N(v.stock)+' unit'}</small><div class="step"><button data-dec="${id}" aria-label="Kurangi">${ico('minus')}</button><input aria-label="Jumlah ${esc(v.sku)}" type="number" min="1" max="999999999" inputmode="numeric" data-qty="${id}" value="${esc(q)}"><button data-inc="${id}" aria-label="Tambah">${ico('plus')}</button></div></div>${transactionZone(v)}${line28(v)}</div>`
 }).join('')}
 <div id="extras28">${extras28()}</div><button class="soft wide" data-picker>${ico('plus')} Pilih barang</button>
 <p class="meta">Pilih beberapa varian untuk transaksi massal.</p>
 <label for="note">Catatan <small>Opsional</small></label><input id="note" maxlength="250" placeholder="Contoh, rekap shift sore" value="${esc(ui.note)}">
 <button class="primary wide" id="review" ${lines.length?'':'disabled'}>Tinjau transaksi ${ico('arrow')}</button></section>`
}
function addCart(id){
 if(!(id in ui.cart)&&entries().length>=100)return toast('Maksimal 100 SKU.');
 if(!(id in ui.cart))ui.cart[id]=1;
 closeSheet();render();
 const input=$('[data-qty="'+id+'"]');if(input){input.focus();input.select()}
}
function pasteList(){
 sheet('Tempel SKU',`<form id="pasteForm"><label for="lines">Satu SKU dan jumlah per baris</label><textarea id="lines" rows="6" required placeholder="STF-000001, 12&#10;STF-000002, 5"></textarea><button class="primary wide">Tambah ke daftar</button></form>`);
 $('#pasteForm').onsubmit=e=>{
  e.preventDefault();const next={...ui.cart};
  for(const line of $('#lines').value.trim().split(/\r?\n/).filter(x=>x.trim())){
   const m=line.trim().match(/^([^,;\s]+)[,;\s]+\s*(\d{1,9})$/);
   const v=m&&vs.find(v=>v.sku.toUpperCase()===m[1].toUpperCase());
   if(!v||!Number(m[2])||v.id in next)return toast('Cek format, jumlah, atau SKU ganda di '+line);
   next[v.id]=+m[2]
  }
  if(Object.keys(next).length>100)return toast('Maksimal 100 SKU.');
  ui.cart=next;closeSheet();render()
 }
}
const pendingKey=()=> 'sf22:'+user.id+':'+new URL(window.STOCKFLOW_CONFIG.url).host;
function getPending(){try{return JSON.parse(localStorage.getItem(pendingKey()))}catch{return null}}
function showPending(){
 const item=getPending(),legacy=sessionStorage.getItem('stockflow_pending_bulk');
 $('#pending').hidden=!item&&!legacy;
 $('#pending').innerHTML=item?'<button class="prompt" data-retry>Transaksi belum terkonfirmasi · Tinjau ulang '+ico('right')+'</button>':legacy?'<button class="prompt" data-legacy>Tinjau transaksi tertunda versi lama '+ico('right')+'</button>':'';
}
function review(retry=null){
 if(retry?.action27)return review27(retry,true);
 if(!retry&&/^\[SF2[78]:/i.test(ui.note.trim()))return toast('Awalan catatan ini khusus untuk sistem.');
 const pending=getPending();
 if(!retry&&(pending||sessionStorage.getItem('stockflow_pending_bulk')))return toast('Tinjau transaksi tertunda lebih dulu.');
 let plan;
 if(!retry){
  if(Object.keys(ui.cart).length!==entries().length)return toast('Ada SKU tidak aktif. Muat ulang sebelum melanjutkan.');
  try{plan=plan28()}catch(e){return toast(e.message)}
 }
 const rows=retry?.items||plan.items;
 if(!rows.length||rows.length>100)return toast('Pilih 1 sampai 100 varian.');
 const data=retry||{items:rows,id:crypto.randomUUID(),note:plan.paired?('[SF28:'+crypto.randomUUID().slice(0,8)+'] '+ui.note.trim()).slice(0,250):ui.note.trim(),bulk:rows.length>1};
 for(const r of rows){
  const v=find(r.variant_id);
  if(!retry&&v?.sf_waiting)return toast('Hitung stok awal SKU ini dulu.');
  if(!retry&&(v?.archived_at||isBucket27(v)))return toast('Hapus SKU arsip dari daftar sebelum melanjutkan.');
  if(!v||!Number.isSafeInteger(r.qty)||r.qty<=0||r.qty>999999999||!['IN','OUT'].includes(r.kind))return toast('Cek varian dan jumlah unit.');
  if(!retry&&detailed(v)){
   if(r.zone===undefined)return toast('Pilih satu lokasi untuk '+v.sku+'.');
   if(r.kind==='OUT'&&r.qty>(r.zone?(v.sf_bins[r.zone]||0):loose(v)))return toast('Stok '+v.sku+' di '+zoneName(r.zone)+' tidak cukup. Pisahkan transaksi per lokasi.')
  }
  if(!retry&&r.kind==='OUT'&&r.qty>v.stock)return toast('Stok '+v.sku+' hanya '+N(v.stock)+' unit.')
 }
 sheet(retry?'Transaksi tertunda':'Tinjau transaksi',`<p>${rows[0].kind==='IN'?'Barang masuk':'Barang keluar'} · ${rows.length} SKU</p>
 ${rows.map(r=>{const v=find(r.variant_id);return `<div class="row line"><div class="grow"><b>${esc(v.name)}</b><small>${join(v.label,v.sku,r.zone!==undefined?zoneName(r.zone):'')}</small></div><b>${N(r.qty)} unit</b></div>`}).join('')}
 <p>${esc(data.note)}</p>${data.note?.startsWith('[SF28:')?'<small>Total unit termasuk komponen. Semua SKU disimpan bersamaan.</small>':''}
 ${data.legacy?'<p>Pastikan transaksi lama ini milik akun kamu sebelum mencoba lagi.</p>':''}
 ${retry?'<p>Kirim ulang memakai ID yang sama untuk mencegah pencatatan ganda.</p>':''}
 <button class="primary wide" id="commit">${retry?'Coba lagi':'Simpan'} · ${N(rows.reduce((n,r)=>n+r.qty,0))} unit</button>`);
 $('#commit').onclick=()=>run(async()=>{
  const id=pendingKey(),r=rows[0],before=getPending();
  if(before&&before.id!==data.id)throw Error('Masih ada transaksi lain yang tertunda.');
  if(!retry)localStorage.setItem(id,JSON.stringify(data));
  try{
   if(rows.some(x=>x.zone!==undefined))await rpc('sf23_stock',{p_items:rows,p_request_id:data.id,p_note:data.note});
   else if(data.bulk)await rpc('bulk_move_stock',{p_items:rows,p_request_id:data.id,p_note:data.note});
   else await rpc('move_stock',{p_variant_id:r.variant_id,p_kind:r.kind,p_qty:r.qty,p_note:data.note,p_request_id:data.id});
  }catch(e){
   if(e.code==='P0001'||e.code==='23514'){
    if(data.legacy)sessionStorage.removeItem('stockflow_pending_bulk');else localStorage.removeItem(id);
    showPending();closeSheet();throw e
   }
   showPending();closeSheet();throw Error('Status transaksi belum pasti. Tinjau transaksi tertunda.')
  }
  if(data.legacy)sessionStorage.removeItem('stockflow_pending_bulk');else localStorage.removeItem(id);
  ui.cart={};ui.zones={};ui.cap28={};ui.note='';showPending();go('history');await saved('Transaksi tersimpan.')
 })
}
const states={pending:'Menunggu',approved:'Disetujui',rejected:'Ditolak',stale:'Hitung ulang'};
// Keep a stable snapshot per filled line while staff move between shelves.
const draftRows=()=>Object.values(ui.physical);
const pendingCount=id=>counts.some(c=>c.variant_id===id&&c.status==='pending');
function bulkRows(){
 const list=filterBy(ui.bulkQuery),ids=new Set(list.map(v=>v.id));
 const rows=list.slice(0,ui.bulkLimit).map(v=>{
  const row=ui.physical[v.id],pending=pendingCount(v.id);
  return `<div class="item line24"><div class="grow"><b>${esc(v.name)}</b><small>${join(v.label,places(v))}</small>
  <small>${esc(v.sku)} · Sistem ${N(row?.stock??v.stock)}</small>
  <small id="diff-${v.id}" class="difference">${row?'Selisih '+signed(Number(row.qty)-row.stock):''}</small></div>
  ${pending&&!row?'<small class="amber">Menunggu</small>':`<input aria-label="Jumlah fisik ${esc(v.sku)}" data-physical="${v.id}" placeholder="Fisik" value="${esc(row?.qty??'')}" type="text" inputmode="numeric" maxlength="9" autocomplete="off">`}</div>`
 }).join('');
 return `<div class="list">${rows||empty('Tidak ada varian yang cocok.')}</div>${ids.size>ui.bulkLimit?'<button class="soft wide" data-bulk-more>Tampilkan lagi</button>':''}`
}
function bulkPage(){
 return head('Opname massal','<button class="text" data-end-bulk>Kembali</button>')+
 `<p>Isi jumlah fisik seluruh lokasi per SKU. Isi 0 jika habis. Kolom kosong dilewati.</p>
 ${search('Cari nama, SKU, atau lokasi',ui.bulkQuery,'bulkQuery')}
 <div id="bulkResults">${bulkRows()}</div>
 <div class="bulkFoot"><button class="text" data-clear-bulk>Reset</button>
 <button class="primary" id="checkCounts" data-check-bulk>Tinjau · ${draftRows().length}/100 SKU</button></div>`
}
function updatePhysical(t){
 const id=t.dataset.physical,v=find(id);
 if(!v||v.archived_at){t.value='';return toast('SKU ini sudah tidak aktif. Perbarui daftar.')}
 const prev=ui.physical[id];
 if(!/^\d{0,9}$/.test(t.value)||(!prev&&t.value&&draftRows().length>=100)){
  t.value=prev?.qty??'';return toast('Isi angka saja, maksimal 100 SKU per pengajuan.')
 }
 if(!t.value)delete ui.physical[id];
 else ui.physical[id]={...(prev||{id,stock:Number(v.stock),rev:v.sf_rev}),qty:t.value};
 $('#diff-'+id).textContent=t.value?'Selisih '+signed(Number(t.value)-ui.physical[id].stock):'';
 $('#checkCounts').textContent='Tinjau · '+draftRows().length+'/100 SKU';
 ui.batchRequest=null
}
function reviewBulk(){
 const rows=draftRows();
 if(!rows.length)return toast('Isi minimal satu jumlah fisik.');
 const outdated=r=>{const v=find(r.id);return !v||v.archived_at||v.sf_rev!==r.rev||pendingCount(r.id)};
 const blocked=rows.some(outdated);
 const n=rows.filter(r=>Number(r.qty)!==r.stock).length;
 sheet('Tinjau opname',`<div class="name24 row"><b>${rows.length} SKU</b><span>${n} berselisih</span></div>
 ${rows.map(r=>{const v=find(r.id);return `<div class="row line"><div class="grow"><b>${join(v?.name,v?.label)||'SKU tidak aktif'}</b><small>${esc(v?.sku)} · ${N(r.stock)} → ${N(r.qty)} unit</small>${outdated(r)?'<small class="red">Berubah atau menunggu. Hapus dan cek ulang.</small>':''}</div>
 <b>${signed(Number(r.qty)-r.stock)}</b><button aria-label="Hapus dari pengajuan" class="icon" data-omit="${r.id}">${ico('close')}</button></div>`}).join('')}
 <label>Catatan bersama<input id="bulkNote" maxlength="250" placeholder="Contoh, hitung shift pagi" value="${esc(ui.bulkNote)}"></label>
 <p>Stok berubah setelah Leader menyetujui tiap SKU.</p>
 <button id="submitBatch" class="primary wide" ${blocked?'disabled':''}>Ajukan ${rows.length} SKU</button>`);
 $('#bulkNote').oninput=e=>{ui.bulkNote=e.target.value;ui.batchRequest=null};
 $('#submitBatch').onclick=()=>run(async()=>{
  if(!ui.batchRequest)ui.batchRequest=crypto.randomUUID();
  try{
   await rpc('sf24_counts',{p_rows:rows.map(r=>({...r,qty:Number(r.qty)})),p_request:ui.batchRequest,p_note:ui.bulkNote.trim()})
  }catch(e){
   if(e.code==='P0001'){
    await load().catch(()=>{});reviewBulk();throw e
   }
   throw Error('Status pengajuan belum pasti. Coba ajukan ulang tanpa mengubah isian atau periksa daftar Menunggu.')
  }
  resetPhysical();ui.bulk=false;ui.countFilter='pending';await saved(rows.length+' SKU diajukan untuk ditinjau.')
 })
}
function resetPhysical(){ui.physical={};ui.bulkQuery='';ui.bulkLimit=35;ui.bulkNote='';ui.batchRequest=null}

function countPage(){
 if(ui.bulk)return bulkPage();
 const a=counts.filter(c=>ui.countFilter==='pending'?c.status==='pending':c.status!=='pending');
 return head('Stock opname')+launch16()+launch272()+`<div class="actions24 count24"><button class="soft" data-start>${ico('plus')} Satuan</button><button class="primary" data-bulk>${ico('batch')} ${draftRows().length?'Lanjut · '+draftRows().length:'Massal'}</button></div>
 ${tabs('counts',[['pending','Menunggu · '+counts.filter(c=>c.status==='pending').length],['done','Ditinjau']],ui.countFilter)}
 <div class="list">${a.map(c=>{const v=find(c.variant_id);
 return `<div class="record"><div class="row"><div class="grow"><b>${esc(title(v))}</b><small>${join(v?.label,v?.sku)}</small></div><span class="pill ${c.status==='approved'?'green':'amber'}">${states[c.status]}</span></div>
 ${c.sf_open?`<div class="line">Hitung awal · <b>${N(c.counted_qty)} unit</b></div>`:`<div class="triplet">${[['Sistem',c.snapshot_qty],['Fisik',c.counted_qty],['Selisih',signed(c.counted_qty-c.snapshot_qty)]].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>`}
 <small>${join(c.sf_batch_id?'Massal':'',who(c.counted_by),dt(c.counted_at))}</small>${c.note?`<p class="note">${esc(c.note)}</p>`:''}
 ${leader()&&c.status==='pending'?`<div class="pair"><button class="soft" data-no="${c.id}">Tolak</button><button class="primary" data-yes="${c.id}">Setujui</button></div>`:''}</div>`}).join('')||empty('Tidak ada pengajuan di sini.','count')}</div>`
}
function countForm(v){
 sheet('Hitung stok fisik',`<div class="who"><b>${esc(v.name)}</b><small>${join(v.label,v.sku)}</small></div><form id="countForm">
 <label>Jumlah fisik<input name="qty" type="number" inputmode="numeric" min="0" max="999999999" required></label>
 <p id="delta">Stok tercatat ${N(v.stock)} unit</p>
 <label>Catatan<input name="note" maxlength="250" placeholder="Keterangan hasil hitung"></label>
 <p>Stok berubah setelah Leader menyetujui hasil hitung.</p><button class="primary wide">Ajukan opname</button></form>`);
 const form=$('#countForm');form.elements.qty.oninput=e=>$('#delta').textContent='Selisih '+signed(+e.target.value-v.stock)+' unit';
 form.onsubmit=e=>{e.preventDefault();run(async()=>{
   await rpc('submit_count',{p_variant_id:v.id,p_count:+form.elements.qty.value,p_note:form.elements.note.value.trim()});
   go('count');ui.countFilter='pending';await saved('Opname diajukan.')
 })};
}
function decide(id,yes){
 const c=counts.find(c=>c.id===id),v=find(c.variant_id);
 if(c.sf_open&&yes)return approve16(c,v);
 const reset=yes&&detailed(v)&&Number(c.counted_qty)<v.stock-loose(v);
 sheet(yes?'Setujui opname?':'Tolak opname?',`<b>${join(v.name,v.label,v.sku)}</b><p>${yes?'Stok tercatat akan berubah dari '+N(c.snapshot_qty)+' ke '+N(c.counted_qty)+' unit.':'Stok tercatat tetap sama.'}</p>${reset?'<p class="amber">Hasil hitung lebih kecil dari jumlah yang sudah ditempatkan. Semua unit akan ditandai belum ditempatkan. Rincian sebelumnya tersimpan di riwayat lokasi.</p>':''}<div class="pair"><button class="soft" data-close>Batal</button><button class="primary" id="decide">${yes?'Setujui':'Tolak'}</button></div>`);
 $('#decide').onclick=()=>run(async()=>{
  const res=await rpc('review_count',{p_count_id:id,p_approve:yes});
  ui.countFilter='done';await saved(res==='stale'?'Stok berubah. Hitung ulang barang ini.':'Opname '+states[res].toLowerCase()+'.')
 })
}
const norm=s=>String(s??'').trim().toLowerCase();
// Stok awal 2.7.2. One per-account draft, never posted on blur, refresh or file selection.
const cols272=['Produk','Varian','Lokasi','Stok awal','Minimum','Kategori'];
const fields272=['name','label','location','qty','min','category'];
const clean272=s=>String(s??'').trim().replace(/\s+/g,' ');
const key272=s=>clean272(s).toLowerCase();
const pair272=key28;
const sum272=rows=>rows.reduce((n,r)=>n+Number(r.qty),0);
const local272=()=>`sf272:${new URL(window.STOCKFLOW_CONFIG.url).hostname}:${user.id}`;
const blank272=()=>({id:crypto.randomUUID(),rows:[],form:{},edit:-1});
function draft272(){
 if(!ui.d272){
  try{const raw=localStorage.getItem(local272());if(raw)ui.d272=JSON.parse(raw)}catch{}
  if(!Array.isArray(ui.d272?.rows))ui.d272=blank272()
 }
 return ui.d272
}
function store272(changed=false){
 const d=draft272();
 if(changed)d.id=crypto.randomUUID();
 try{localStorage.setItem(local272(),JSON.stringify(d));ui.volatile272=false}
 catch{ui.volatile272=true}
 if($('#local272'))$('#local272').textContent=retention272();
 if($('#launch272'))$('#launch272').innerHTML=summary272()
}
const retention272=()=>ui.volatile272?'Draf hanya di tab ini. Jangan tutup sebelum dikirim.':'Draf tersimpan di browser ini sampai dikirim.';
function summary272(){
 const d=draft272(),p=ui.pending272;
 return `<span class="tile blue">${ico('batch')}</span><span class="grow"><b>Stok awal</b><small>${p?N(p)+' daftar menunggu'+(leader()?' persetujuan':''):d.rows.length?N(d.rows.length)+' varian di draf · '+N(sum272(d.rows))+' unit':'Hitung cepat per varian dan lokasi'}</small></span>${ico('right')}`
}
function launch272(){return `<button class="launch272" id="launch272" data-open272="${ui.pending272?'team':'fast'}">${summary272()}</button>`}
async function signal272(){
 const state=ui;if(!user||state.read272)return;
 state.read272=true;
 try{
  const r=await db.from('sf272_batches').select('id',{count:'exact'}).eq('status','pending').limit(1);
  if(state!==ui)return;
  if(r.error){
   if(missing272(r.error)){state.active272=false;if($('#setup272'))$('#setup272').hidden=false}
   return
  }
  state.active272=true;state.pending272=r.count||0;
  if($('#launch272')){$('#launch272').innerHTML=summary272();$('#launch272').dataset.open272=r.count?'team':'fast'}
  else if(r.count&&ui.page==='home'&&$('.jump25'))$('.jump25').insertAdjacentHTML('beforebegin',launch272())
  if($('#setup272'))$('#setup272').hidden=true
 }catch{}finally{state.read272=false}
}
function normal272(x){
 const row=Object.fromEntries(fields272.map(k=>[k,clean272(x[k])]));
 if(!row.name||!row.label||row.name.length>120||row.label.length>120||/^\[sf27:/i.test(row.label))throw Error('Isi produk dan varian yang valid. Tanpa varian bisa diisi Reguler.');
 if(row.location.length>80||row.category.length>80)throw Error('Lokasi dan kategori maksimal 80 karakter.');
 if(!/^\d{1,9}$/.test(row.qty)||!/^(\d{1,9})?$/.test(row.min))throw Error('Jumlah dan minimum harus angka bulat 0–999999999.');
 row.qty=+row.qty;row.min=+row.min;return row
}
function check272(rows){
 if(!rows.length||rows.length>1000)throw Error('Isi 1–1.000 varian per daftar.');
 const catalog=new Set([...byId.values()].map(pair272)),seen=new Map(),cats=new Map();
 rows.forEach((x,i)=>{
  validate28(x);const r=normal272(x),k=pair272(r),p=key272(r.name),cat=key272(r.category);
  if(catalog.has(k))throw Error(`${r.name} / ${r.label} sudah ada di katalog atau arsip. Gunakan Opname untuk SKU lama.`);
  if(seen.has(k))throw Error(`${r.name} / ${r.label} sudah di baris ${seen.get(k)}. Edit baris itu dan isi total semua lokasi.`);
  if(cat&&cats.has(p)&&cats.get(p)!==cat)throw Error('Samakan kategori untuk '+r.name+'.');
  if(cat)cats.set(p,cat);seen.set(k,i+1)
 })
}
function panel272(tab,html,msg=''){
 const d=draft272();
 sheet('Stok awal',`<div id="panel272">${tabs('open272',[['fast','Hitung'],['draft','Draf · '+N(d.rows.length)],['team',leader()?'Tim'+(ui.pending272?' · '+N(ui.pending272):''):'Kiriman']],tab)}
 ${msg?`<div class="ok272" role="status">${ico('check')}${esc(msg)}</div>`:''}
 <button id="setup272" class="setup272" data-enable272 ${ui.active272===true?'hidden':''}>${ico('warn')} ${leader()?'Aktifkan stok awal di Supabase':'Minta leader mengaktifkan stok awal'} ${ico('right')}</button>${html}</div>`)
}
function open272(tab='fast',msg=''){
 if(tab==='team')return team272(msg);
 if(tab==='draft')return preview272(msg);
 quick272(msg)
}
function quick272(msg=''){
 const d=draft272(),editing=d.edit>=0,p28=read28(d.form.label),f={...d.form,label:p28.label};
 if('size28' in f)Object.assign(p28,{size:/^[1-9]\d{0,8}$/.test(f.size28)?+f.size28:0,unit:f.unit28,outer:/^[1-9]\d{0,8}$/.test(f.outer28)?+f.outer28:0});
 const opts=list=>[...new Set(list.filter(Boolean))].slice(0,1000).map(s=>`<option value="${esc(s)}"></option>`).join('');
 const field=(k,title,ph,attr='')=>`<label>${title}<input id="f272${k}" name="${k}" autocomplete="off" maxlength="${['location','category'].includes(k)?80:k==='min'?9:120}" placeholder="${ph}" value="${esc(f[k])}" ${attr}></label>`;
 panel272('fast',`${!editing?'<button class="text wide" data-map28>Isi dari peta varian '+ico('right')+'</button>':''}<form id="quick272">
 ${field('location','Lokasi','Rak A1 atau Lantai 2','list="loc272"')}
 <datalist id="loc272">${opts([...d.rows.map(x=>x.location),...vs.map(x=>x.location)])}</datalist>
 ${field('name','Produk','Contoh, Toples Cupang 5L','list="prod272" required')}
 <datalist id="prod272">${opts([...d.rows.map(x=>x.name),...products.map(p=>p.name)])}</datalist>
 <div class="row"><label for="f272label">Varian</label><button type="button" class="text" id="reg272">Tanpa varian</button></div>
 <input id="f272label" name="label" autocomplete="off" maxlength="120" placeholder="Contoh, Pakai tutup" value="${esc(f.label)}" required>
 ${packFields28(p28)}<div class="row qtyTitle272"><label for="f272qty">Jumlah fisik</label><button type="button" class="text" id="togglePack272" aria-expanded="false">${ico('box')} Hitung dus</button></div>
 <div class="pack272" hidden>
 <div class="grid272"><label><span id="packName28">Jumlah dus</span><input id="packs272" placeholder="0" maxlength="9" inputmode="numeric"></label><label><span id="packSize28">Isi per dus</span><input id="size272" placeholder="0" maxlength="9" inputmode="numeric"></label></div>
 <div class="row"><b id="answer272">0 unit</b><button type="button" class="text" disabled id="apply272">Tambahkan ${ico('plus')}</button></div>
 </div>
 <div class="qty272"><button type="button" data-step272="-1" aria-label="Kurangi satu">${ico('minus')}</button>
 <input id="f272qty" inputmode="numeric" autocomplete="off" name="qty" maxlength="9" placeholder="0" value="${esc(f.qty)}" required>
 <button type="button" data-step272="1" aria-label="Tambah satu">${ico('plus')}</button></div>
 <div class="chips272">${[5,10,12,50].map(x=>`<button type="button" data-step272="${x}">+${x}</button>`).join('')}</div>
 <details ${editing?'open':''}><summary>Kategori &amp; stok minimum</summary><div class="grid272">${field('category','Kategori','Opsional')}${field('min','Minimum','0','inputmode="numeric"')}</div></details>
 ${leader()&&!editing?'<button class="soft wide" type="button" id="later272">Simpan tanpa stok</button>':''}
 <button class="primary wide" id="save272">${ico(editing?'check':'plus')} ${editing?'Simpan perubahan':'Tambah & lanjut'}</button>
 </form>
 ${editing?'<button class="text wide" id="cancel272">Batal edit</button>':`<button class="soft wide" data-open272="draft">Tinjau draf · ${N(d.rows.length)} varian ${ico('arrow')}</button>`}
 <small id="local272">${retention272()}</small>
 ${leader()?menu('upload','Impor katalog tanpa stok','data-import')+menu('upload','Impor beserta stok awal','data-import272'):''}
 <small>Untuk varian baru. Nama produk dan lokasi dipertahankan saat lanjut. Hitung total satu varian sekali saja.</small>`,msg);
 const form=$('#quick272');
 const later=$('#later272');
 const hasQty=()=>!!(form.elements.qty.value.trim()||$('#packs272').value.trim());
 const refreshLater=()=>{if(later)later.hidden=hasQty()};
 const sync=()=>{d.form=Object.fromEntries(new FormData(form));store272();refreshLater()};
 form.oninput=sync;
 if(later){
  refreshLater();
  later.onclick=()=>{
   if(busy||hasQty()||d.edit>=0||!leader())return;
   sync();
   const snapshot=d.form;
   try{
    const row=quickLabel28(snapshot);
    saveVariants([row],()=>{if(d.form===snapshot&&d.edit<0){d.form={};store272()}})
   }catch(e){toast(e.message)}
  }
 }
 const pack=$('.pack272'),toggle=$('#togglePack272'),apply=$('#apply272');
 toggle.onclick=()=>{pack.hidden=!pack.hidden;toggle.setAttribute('aria-expanded',String(!pack.hidden));if(!pack.hidden)$('#packs272').focus()};
 const calc=()=>{
  const a=$('#packs272').value,b=$('#size272').value;
  return /^\d{1,9}$/.test(a)&&/^\d{1,9}$/.test(b)?+a*+b:0
 };
 pack.oninput=()=>{
  const n=calc();apply.disabled=!n||n>999999999;
  $('#answer272').textContent=n>999999999?'Terlalu banyak':N(n)+' unit'
 };
 apply.onclick=()=>{
  const q=$('#f272qty'),n=calc();
  if(!n||!/^\d{0,9}$/.test(q.value)||n+(+q.value)>999999999)return toast('Cek jumlah unit.');
  q.value=n+(+q.value);$('#packs272').value='';sync();pack.oninput();toggle.click();$('#warning').textContent=''
 };
 hook28(form);
 $('#reg272').onclick=()=>{$('#f272label').value='Reguler';sync();$('#f272qty').focus()};
 for(const btn of form.querySelectorAll('[data-step272]'))btn.onclick=()=>{
  const el=$('#f272qty');
  if(!/^\d{0,9}$/.test(el.value))return toast('Isi jumlah dengan angka.');
  const n=Math.max(0,+el.value+Number(btn.dataset.step272));if(n>999999999)return toast('Jumlah terlalu besar.');
  el.value=n;sync()
 };
 if(editing)$('#cancel272').onclick=()=>{d.form={};d.edit=-1;store272();preview272()};
 form.onsubmit=e=>{
  e.preventDefault();if(busy)return;if(!pack.hidden&&$('#packs272').value)return toast('Tekan Tambahkan untuk memasukkan isi dus, atau tutup Hitung dus.');sync();
  try{
   const row=normal272(quickLabel28(d.form)),rows=d.rows.slice();
   if(editing)rows[d.edit]=row;else rows.push(row);
   check272(rows);d.rows=rows;d.edit=-1;
   d.form=editing?{}:{name:row.name,location:row.location,category:row.category,min:row.min||''};
   store272(true);
   if(editing)return preview272('Perubahan disimpan di draf.');
   quick272(`${row.label} · ${N(row.qty)} unit masuk draf`);$('#f272label').focus()
  }catch(err){toast(err.message)}
 }
}
function setup272(){
 const admin=leader();
 sheet('Aktivasi stok awal',`<button class="text" data-open272="fast">‹ Kembali</button>
 <p>Draf bisa diisi sekarang. Untuk mengirim dan menyetujui hitungan, ${admin?'jalankan SQL satu kali di proyek Supabase gudang.':'minta leader menjalankan aktivasi sekali.'}</p>
 ${admin?`<div class="step271"><b>1. Salin kode stok awal</b><p>Kode ini menambah antrean hitungan. Katalog, stok, dan akun tim tetap ada.</p><button class="soft wide" id="sql272">Salin SQL 2.7.2</button></div>
 <div class="step271"><b>2. Jalankan di SQL Editor</b><p>Tempel di kueri baru, lalu tekan Run. Kembali ke sini setelah berhasil.</p>
 <a class="soft wide" href="https://supabase.com/dashboard/project/${new URL(window.STOCKFLOW_CONFIG.url).hostname.split('.')[0]}/sql/new" target="_blank" rel="noopener noreferrer">SQL Editor ${ico('arrow')}</a></div>`:''}
 <button class="primary wide" id="verify272">${ico('refresh')} Cek aktivasi</button>`);
 if(admin)$('#sql272').onclick=async()=>{
  const s="-- StockFlow 2.7.2 | Stok awal. Jalankan di SQL Editor proyek StockFlow 2.7.1.\n-- Tidak mereset katalog, stok, akses tim, atau riwayat.\nbegin;\nset local lock_timeout='5s';\ncreate table if not exists public.sf272_batches(\n id uuid primary key,\n actor uuid not null references public.profiles(user_id),\n created_at timestamptz not null default now(),\n status text not null check(status in ('pending','approved','returned')),\n items jsonb not null,\n n integer not null,\n units bigint not null,\n reviewer uuid references public.profiles(user_id),\n reviewed_at timestamptz,\n reason text not null default ''\n);\nalter table public.sf272_batches enable row level security;\nrevoke all on public.sf272_batches from anon,authenticated,public;\ngrant select on public.sf272_batches to authenticated;\ndrop policy if exists sf272_view on public.sf272_batches;\ncreate policy sf272_view on public.sf272_batches for select to authenticated\n using ((select public.my_role())='leader' or (actor=(select auth.uid()) and (select public.my_role())='staff'));\ncreate index if not exists sf272_queue on public.sf272_batches(status,created_at);\ncreate or replace function public.sf272_key(s text) returns text\n language sql immutable strict set search_path='' as $$\n select lower(btrim(regexp_replace(s,'[[:space:]]+',' ','g')))\n$$;\nrevoke all on function public.sf272_key(text) from public, anon, authenticated;\n\ncreate or replace function public.sf272_open(p_action text,p_id uuid,p_items jsonb default null,p_reason text default '')\nreturns text language plpgsql security definer set search_path='' as $$\ndeclare\n me uuid:=auth.uid(); r text; b public.sf272_batches%rowtype; x jsonb;\n data_rows jsonb; conflict_name text; total bigint; cnt int; written int;\nbegin\n if me is null or p_id is null or coalesce(p_action,'') not in ('submit','commit','approve','return') then raise exception 'Permintaan tidak valid.'; end if;\n perform pg_advisory_xact_lock(272,772);\n select role into r from public.profiles where user_id=me and sf_active for share;\n if coalesce(r,'') not in ('leader','staff') or (p_action<>'submit' and r<>'leader') then raise exception 'Akses ditolak.'; end if;\n select * into b from public.sf272_batches where id=p_id for update;\n if p_action in ('submit','commit') then\n   if found then\n     if b.actor<>me or b.items is distinct from p_items then raise exception 'ID sudah terpakai. Cek daftar tim.'; end if;\n     return b.status;\n   end if;\n   data_rows:=p_items;\n else\n   if not found then raise exception 'Pengajuan tidak ditemukan.'; end if;\n   if b.status<>'pending' then return b.status; end if;\n   if p_action='return' then\n     if coalesce(length(btrim(p_reason)),0) not between 1 and 180 then raise exception 'Isi alasan pengembalian.'; end if;\n     update public.sf272_batches set status='returned',reviewer=me,reviewed_at=now(),reason=btrim(p_reason) where id=p_id;\n     return 'returned';\n   end if;\n   data_rows:=b.items;\n end if;\n if jsonb_typeof(data_rows) is distinct from 'array' or jsonb_array_length(data_rows) not between 1 and 1000 or octet_length(data_rows::text)>2000000 then\n    raise exception 'Kirim 1 sampai 1.000 varian.'; end if;\n cnt:=jsonb_array_length(data_rows);\n for x in select value from jsonb_array_elements(data_rows) loop\n   if jsonb_typeof(x) is distinct from 'object' or\n      not (x ?& array['name','label','category','location','qty','min']) or\n      x-array['name','label','category','location','qty','min']::text[] <> '{}'::jsonb or\n      jsonb_typeof(x->'name')<>'string' or jsonb_typeof(x->'label')<>'string' or\n      jsonb_typeof(x->'category')<>'string' or jsonb_typeof(x->'location')<>'string' or\n      jsonb_typeof(x->'qty')<>'number' or jsonb_typeof(x->'min')<>'number' or\n      length(x->>'name')>120 or length(x->>'label')>120 or length(x->>'category')>80 or length(x->>'location')>80 or\n      public.sf272_key(x->>'name')='' or public.sf272_key(x->>'label')='' or public.sf272_key(x->>'label') like '[sf27:%' or\n      concat(x->>'name',x->>'label',x->>'category',x->>'location') ~ '[[:cntrl:]]' or\n      (x->>'qty') !~ '^[0-9]{1,9}$' or (x->>'min') !~ '^[0-9]{1,9}$'\n      then raise exception 'Periksa produk, varian dan jumlah stok awal.'; end if;\n end loop;\n select sum((e->>'qty')::bigint) into total from jsonb_array_elements(data_rows) e;\n if exists(select 1 from jsonb_array_elements(data_rows) e group by public.sf272_key(e->>'name'), public.sf272_key(e->>'label') having count(*)>1)\n then raise exception 'Produk dan varian ganda dalam daftar.'; end if;\n if exists(select 1 from jsonb_array_elements(data_rows) e group by public.sf272_key(e->>'name') having count(distinct nullif(public.sf272_key(e->>'category'),''))>1)\n then raise exception 'Gunakan satu kategori untuk produk yang sama.'; end if;\n -- Serialize catalog writes from earlier app versions during validation and creation.\n lock table public.products,public.variants in share row exclusive mode;\n with incoming as (select public.sf272_key(e->>'name') nm,public.sf272_key(e->>'label') lbl from jsonb_array_elements(data_rows) e),\n used as (\n  select public.sf272_key(p.name) nm,public.sf272_key(v.label) lbl from public.products p join public.variants v on v.product_id=p.id\n  union all\n  select public.sf272_key(z->>'name'),public.sf272_key(z->>'label') from public.sf272_batches t\n  cross join lateral jsonb_array_elements(t.items) z where t.status='pending' and t.id<>p_id\n )\n select i.nm||' / '||i.lbl into conflict_name from incoming i join used u using(nm,lbl) limit 1;\n if found then raise exception '% sudah ada di katalog, arsip, atau antrean tim. Cek sebelum mengirim lagi.',conflict_name; end if;\n if exists(select 1 from public.products p join (select distinct public.sf272_key(e->>'name') nm from jsonb_array_elements(data_rows) e) k\n   on public.sf272_key(p.name)=k.nm group by k.nm having count(*)>1)\n then raise exception 'Ada nama produk ganda di katalog. Rapikan lebih dulu.'; end if;\n if p_action in ('submit','commit') then\n   insert into public.sf272_batches(id,actor,status,items,n,units) values(p_id,me,'pending',data_rows,cnt,total) returning * into b;\n   if p_action='submit' then return 'pending'; end if;\n end if;\n with incoming as (\n   select public.sf272_key(e->>'name') nm,min(btrim(e->>'name')) product_name,max(btrim(e->>'category')) cat\n   from jsonb_array_elements(data_rows) e group by 1\n )\n insert into public.products(name,category)\n select product_name,cat from incoming i where not exists(select 1 from public.products p where public.sf272_key(p.name)=i.nm);\n with inputs as (\n   select p.id pid, e, nrow from jsonb_array_elements(data_rows) with ordinality as a(e,nrow)\n   join public.products p on public.sf272_key(p.name)=public.sf272_key(e->>'name') order by nrow\n ), serials as (\n   select *, nextval('public.stockflow_sku_seq')::text sn from inputs order by nrow\n ), created as (\n   insert into public.variants(product_id,sku,label,location,stock,minimum_stock,last_verified_at)\n   select pid,'STF-'||lpad(sn,greatest(6,length(sn)),'0'),btrim(e->>'label'),btrim(e->>'location'),\n     (e->>'qty')::bigint,(e->>'min')::bigint,now() from serials\n   returning id,stock\n ), movements as (\n   insert into public.stock_movements(variant_id,kind,delta,balance_after,actor_id,note,request_id)\n   select id,'OPENING',stock,stock,b.actor,'Hitung awal · '||p_id::text,gen_random_uuid() from created where stock>0\n )\n select count(*) into written from created;\n if written<>cnt then raise exception 'Data katalog berubah. Muat ulang dan periksa lagi.'; end if;\n update public.sf272_batches set status='approved',reviewer=me,reviewed_at=now() where id=p_id;\n return 'approved';\nend $$;\nrevoke all on function public.sf272_open(text,uuid,jsonb,text) from public,anon,authenticated;\ngrant execute on function public.sf272_open(text,uuid,jsonb,text) to authenticated;\nnotify pgrst,'reload schema';\ncommit;\n";
  try{await navigator.clipboard.writeText(s);if($('#sql272'))$('#sql272').textContent='Tersalin ✓'}
  catch{if(!$('#sql272'))return;const t=document.createElement('textarea');t.value=s;t.readOnly=true;$('#sql272').after(t);t.select();toast('Tekan lama teks, pilih semua, lalu salin.')}
 };
 $('#verify272').onclick=()=>run(async()=>{
  const r=await db.from('sf272_batches').select('id').limit(1);
  if(r.error)throw Error(missing272(r.error)?'Belum aktif. Pastikan SQL 2.7.2 berhasil dijalankan.':'Gagal memeriksa koneksi. Coba lagi.');
  ui.active272=true;quick272('Stok awal sudah aktif.')
 })
}
const missing272=e=>['PGRST202','PGRST205','42P01','42883'].includes(e.code);
function export272(rows,name='stok-awal'){
 csv(name,[cols272,...rows.map(x=>fields272.map(k=>x[k]))])
}
function import272(){
 if(!leader())return;
 sheet('Impor stok awal',`<button class="text" data-open272="fast">‹ Kembali</button>
 <button class="soft wide" data-import>Impor katalog tanpa stok</button>
 <p>Excel (.xlsx) atau CSV · hingga 1.000 varian baru per draf. Gunakan lembar pertama. Produk, Varian dan Stok awal wajib diisi. Contoh Excel ada di lembar kedua. Jika memakai CSV, hapus baris contoh.</p>
 <button class="soft wide" id="template272">${ico('down')} Unduh template Excel</button>
 <button class="text wide" id="csv272">Unduh contoh CSV</button>
 <label>Pilih file<input type="file" accept=".xlsx,.csv" id="file272"></label>
 <small>Baris baru ditambahkan ke draf untuk ditinjau. Data stok belum berubah.</small><div id="pre272"></div>`);
 $('#csv272').onclick=()=>csv('contoh-stok-awal',[cols272,['Toples','Tutup','Rak A',20,4,'Wadah']]);
 $('#template272').onclick=template272;
 $('#file272').onchange=async e=>{
  const file=e.target.files[0],box=$('#pre272'),d=draft272();box.innerHTML='';$('#warning').textContent='';
  if(!file)return;
  try{
   if(file.size>3000000)throw Error('Ukuran maksimal 3 MB.');
   const [header,...lines]=await readTable(file);
   if(!box.isConnected||e.target.files[0]!==file)return;
   const labels=header.map(key272),col=cols272.map(h=>labels.indexOf(key272(h)));
   if([0,1,3].some(i=>col[i]===-1)||col.some((i,n)=>i>=0&&labels.lastIndexOf(key272(cols272[n]))!==i))throw Error('Cek judul kolom. Gunakan template stok awal.');
   const rows=[];
   for(const [i,line] of lines.entries()){
    if(!line.some(key272))continue;
    try{rows.push(normal272(Object.fromEntries(fields272.map((k,n)=>[k,line[col[n]]]))))}
    catch(err){throw Error('Baris '+(i+2)+' · '+err.message)}
   }
   if(!rows.length)throw Error('File belum berisi data.');
   check272([...d.rows,...rows]);
   box.innerHTML=`<div class="who"><b>${N(rows.length)} varian · ${N(sum272(rows))} unit</b><small>${join(rows[0].name,rows[0].label)}${rows.length>1?' dan '+N(rows.length-1)+' lainnya':''}</small></div><button class="primary wide">Tambahkan ke draf</button>`;
   box.querySelector('button').onclick=()=>{d.rows.push(...rows);store272(true);preview272('File masuk draf. Cek sebelum menyimpan stok.')}
  }catch(err){if(box.isConnected&&e.target.files[0]===file)toast(err.message)}
 }
}
function mini272(rows){
 return `<div class="tot272"><div><small>Varian baru</small><strong>${N(rows.length)}</strong></div><div><small>Jumlah fisik</small><strong>${N(sum272(rows))} <em>unit</em></strong></div></div>`
}
function list272(rows,edit=false){
 const field=$('#find272'),target=$('#rows272'),catalog=new Set([...byId.values()].map(pair272));
 let cap=30;
 function refresh(){
  let found=0,out='';
  for(let i=rows.length-1;i>=0;i--){
   const x=rows[i];
   if(!matches([x.name,x.label,x.location,x.category].join(' '),field.value))continue;
   if(++found>cap)continue;
   out+=`<div class="row line272"><span class="grow"><b>${esc(x.name)}</b><small>${join(x.label,x.location)}</small><small>${join(x.category,'Min. '+N(x.min))}</small>${catalog.has(pair272(x))&&edit?'<small class="red">Sudah terdaftar</small>':''}</span><b>${N(x.qty)} <em>unit</em></b>
   ${edit?`<button class="icon" data-fix272="${i}" aria-label="Edit baris ${i+1}">${ico('edit')}</button><button class="icon red" data-del272="${i}" aria-label="Hapus baris ${i+1}">${ico('close')}</button>`:''}</div>`
  }
  target.innerHTML=(out||empty('Tidak ditemukan.'))+(found>cap?'<button class="text wide" id="more272">Lihat lagi</button>':'');
  if($('#more272'))$('#more272').onclick=()=>{cap+=50;refresh()}
 }
 field.oninput=()=>{cap=30;refresh()};refresh()
}
const results272=()=>search('Cari produk, varian atau lokasi','','find272')+'<div id="rows272"></div>';
function preview272(msg=''){
 const d=draft272(),rows=d.rows;
 if(!rows.length)return panel272('draft',empty('Belum ada varian di draf.','count')+'<button class="primary wide" data-open272="fast">Mulai hitung</button>'+(leader()?menu('upload','Impor katalog tanpa stok','data-import')+menu('upload','Impor beserta stok awal','data-import272'):''),msg);
 panel272('draft',mini272(rows)+`<div class="row"><small id="local272">${retention272()}</small><button class="text" id="dl272">${ico('down')} CSV</button></div>
 ${d.form.label||String(d.form.qty??'')||d.edit>=0?'<button class="text red" data-open272="fast">Selesaikan isian di Hitung dulu ›</button>':''}
 ${results272()}<div class="foot272"><button class="soft" data-open272="fast">${ico('plus')} Lagi</button><button class="primary" id="confirm272">${leader()?'Tinjau stok':'Tinjau kiriman'} ${ico('arrow')}</button></div>`,msg);
 list272(rows,true);
 $('#dl272').onclick=()=>export272(rows);
 $('#confirm272').onclick=()=>{
  if(d.edit>=0||d.form.label||String(d.form.qty??''))return toast('Selesaikan atau kosongkan isian Varian dan Jumlah di Hitung.');
  if(ui.active272===false)return setup272();
  try{check272(rows)}catch(err){return toast(err.message)}
  confirm272(leader()?'commit':'submit',d.id,rows)
 }
}
function change272(i,remove){
 const d=draft272(),x=d.rows[i];
 if(!x)return;
 if(remove){
  sheet('Hapus dari draf?',`<p>${join(x.name,x.label,N(x.qty)+' unit')}</p><div class="pair"><button class="soft" data-open272="draft">Batal</button><button class="soft red" id="drop272">Hapus</button></div>`);
  $('#drop272').onclick=()=>{
   d.rows.splice(i,1);
   if(d.edit===i){d.edit=-1;d.form={}}else if(d.edit>i)d.edit--;
   store272(true);preview272()
  };return
 }
 if(d.edit!==i&&(d.edit>=0||d.form.label||String(d.form.qty??'')))return toast('Selesaikan isian di Hitung sebelum mengedit baris lain.');
 d.edit=i;d.form={...x};store272();quick272()
}
const status272={approved:'Tersimpan',pending:'Menunggu',returned:'Dikembalikan'};
async function team272(msg=''){
 panel272('team',`<div class="row"><b>${leader()?'Hitungan tim':'Kiriman saya'}</b><button class="text" data-open272="team">${ico('refresh')} Perbarui</button></div><div id="queue272">Memuat daftar…</div>`,msg);
 const el=$('#queue272');
 try{
  const cols='id,actor,created_at,n,units,status,reviewer,reviewed_at,reason';
  const [a,b]=await Promise.all([db.from('sf272_batches').select(cols).eq('status','pending').order('created_at',{ascending:false}).limit(100),db.from('sf272_batches').select(cols).neq('status','pending').order('created_at',{ascending:false}).limit(50)]);
  if(!el.isConnected)return;
  if(a.error||b.error)throw a.error||b.error;
  ui.active272=true;ui.pending272=a.data.length;$('#setup272').hidden=true;
  const item=x=>`<button class="item" data-peek272="${esc(x.id)}"><span class="tile ${x.status==='approved'?'green':x.status==='pending'?'blue':'amber'}">${ico(x.status==='approved'?'check':'batch')}</span><span class="grow"><b>${esc(who(x.actor))} · ${N(x.n)} varian</b><small>${dt(x.created_at)}</small><small>${esc(status272[x.status])} · ${N(x.units)} unit</small></span>${ico('right')}</button>`;
  el.innerHTML=(a.data.length?'<div class="list">'+a.data.map(item).join('')+'</div>':empty('Tidak ada hitungan menunggu.','check'))+(b.data.length?'<p>Daftar terakhir</p><div class="list">'+b.data.map(item).join('')+'</div>':'')
 }catch(err){
  if(!el.isConnected)return;
  if(missing272(err)){ui.active272=false;return setup272()}
  el.textContent='Daftar belum termuat. Periksa jaringan, lalu ketuk Perbarui.'
 }
}
function peek272(id){
 run(async()=>{
  const {data:x,error}=await db.from('sf272_batches').select('*').eq('id',id).maybeSingle();
  if(error||!x)throw Error('Kiriman tidak dapat dibuka. Muat ulang daftar.');
  const act=leader()&&x.status==='pending',canCopy=x.actor===user.id&&x.status==='returned';
  let problem='';
  if(act)try{check272(x.items)}catch(e){problem=e.message}
  sheet('Rincian hitungan',`<button class="text" data-open272="team">‹ Daftar tim</button>
  <div class="row"><b>${esc(who(x.actor))}</b><small>${esc(status272[x.status])}</small></div>
  <small>${dt(x.created_at)}</small>${x.reviewer?`<p>Ditinjau ${join(who(x.reviewer),dt(x.reviewed_at))}</p>`:''}
  ${x.reason?`<p>Catatan · ${esc(x.reason)}</p>`:''}
  ${mini272(x.items)}${problem?`<p class="red">${esc(problem)}</p>`:''}${results272()}
  ${act?`<div class="foot272"><button class="soft" id="back272">Kembalikan</button><button class="primary" id="ok272" ${problem?'disabled':''}>Setujui ${ico('check')}</button></div>`:''}
  ${canCopy?'<button class="soft wide" id="restore272">Salin ke draf kosong</button>':''}`);
  list272(x.items);
  if(act){
   $('#ok272').onclick=()=>confirm272('approve',id,x.items);
   $('#back272').onclick=()=>confirm272('return',id,x.items)
  }
  if(canCopy)$('#restore272').onclick=()=>{
   const d=draft272();if(d.rows.length||d.form.label||String(d.form.qty??''))return toast('Selesaikan draf saat ini lebih dulu.');
   d.rows=x.items;store272(true);preview272('Periksa catatan dan edit sebelum mengirim ulang.')
  }
 })
}
function confirm272(action,id,rows){
 const own=['commit','submit'].includes(action),back=action==='return';
 const title={submit:'Kirim ke leader',commit:'Simpan stok awal',approve:'Setujui stok awal',return:'Kembalikan ke petugas'}[action];
 sheet(title+'?',mini272(rows)+`<p>${back?'Stok belum berubah. Petugas bisa memperbaiki daftar ini.':action==='submit'?'Leader akan memeriksa daftar ini. Stok belum berubah sampai disetujui.':'SKU dibuat otomatis. Jumlah dicatat sebagai saldo awal dan tidak menambah laporan barang masuk. Sesudah disimpan, koreksi lewat Opname.'}</p>
 ${back?'<label>Alasan<textarea id="why272" rows="2" maxlength="180" placeholder="Misalnya, hitung ulang rak B2"></textarea></label>':''}
 <button class="primary wide" id="send272">${title}</button><button class="text wide" ${own?'data-open272="draft"':`data-peek272="${esc(id)}"`}>Kembali</button>`);
 $('#send272').onclick=()=>run(async()=>{
  const reason=$('#why272')?.value.trim()||'';
  if(back&&!reason)throw Error('Isi alasan pengembalian.');
  if(own&&id!==draft272().id)throw Error('Draf berubah. Tinjau ulang.');
  const state=ui;
  try{
   const btn=$('#send272');
   btn.textContent='Memproses…';
   const result=await rpc('sf272_open',{p_action:action,p_id:id,p_items:own?rows:null,p_reason:reason});
   if(state!==ui||!user)return;
   if(!Object.prototype.hasOwnProperty.call(status272,result))throw Error('Respons tidak dikenali.');
   if(own&&draft272().id===id){
    ui.d272=blank272();store272()
   }
   await load().catch(()=>{});
   if(state!==ui||!user)return;
   team272(result==='approved'?N(rows.length)+' varian tersimpan sebagai stok awal.':result==='pending'?'Dikirim. Tunggu persetujuan leader.':'Daftar dikembalikan. Stok belum berubah.')
  }catch(err){
   if(state!==ui)return;
   if($('#send272'))$('#send272').textContent=title;
   if(missing272(err)){ui.active272=false;return setup272()}
   throw Error(err.code==='P0001'?err.message:'Belum terkonfirmasi. Cek daftar tim sebelum mencoba lagi.')
  }
 })
}
// Small uncompressed XLSX for Excel and the built-in importer, no network or spreadsheet service.
function template272(){
 const xml='http://schemas.openxmlformats.org/',ss=xml+'spreadsheetml/2006/main',rel=xml+'officeDocument/2006/relationships',pkg=xml+'package/2006/relationships';
 const links=rows=>`<Relationships xmlns="${pkg}">${rows.map(([t,p],i)=>`<Relationship Id="rId${i+1}" Type="${rel}/${t}" Target="${p}"/>`).join('')}</Relationships>`;
 function table(rows){
  const cells=rows.map((r,i)=>`<row r="${i+1}" ht="24" customHeight="1">${r.map((x,j)=>`<c r="${'ABCDEF'[j]}${i+1}" s="${i?0:1}" ${typeof x==='number'?`t="n"><v>${x}</v>`:`t="inlineStr"><is><t>${esc(x)}</t></is>`}</c>`).join('')}</row>`).join('');
  return `<worksheet xmlns="${ss}"><sheetViews><sheetView workbookViewId="0" showGridLines="1"><pane ySplit="1" topLeftCell="A2" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="20"/><cols>${[30,26,22,16,16,22].map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')}</cols><sheetData>${cells}</sheetData><dataValidations count="1"><dataValidation type="whole" operator="between" allowBlank="1" showErrorMessage="1" error="Isi angka bulat 0 hingga 999999999" sqref="D2:E1001"><formula1>0</formula1><formula2>999999999</formula2></dataValidation></dataValidations></worksheet>`
 }
 const files={
 '[Content_Types].xml':`<Types xmlns="${xml}package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/>${[['workbook','sheet.main'],['styles','styles'],['worksheets/sheet1','worksheet'],['worksheets/sheet2','worksheet']].map(([f,t])=>`<Override PartName="/xl/${f}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.${t}+xml"/>`).join('')}</Types>`,
 '_rels/.rels':links([['officeDocument','xl/workbook.xml']]),
 'xl/workbook.xml':`<workbook xmlns="${ss}" xmlns:r="${rel}"><sheets><sheet name="Stok awal" sheetId="1" r:id="rId1"/><sheet name="Contoh" sheetId="2" r:id="rId2"/></sheets></workbook>`,
 'xl/_rels/workbook.xml.rels':links([['worksheet','worksheets/sheet1.xml'],['worksheet','worksheets/sheet2.xml'],['styles','styles.xml']]),
 'xl/worksheets/sheet1.xml':table([cols272]),
 'xl/worksheets/sheet2.xml':table([cols272,['Toples Cupang','5L tutup','Lantai 2',100,10,'Wadah'],['Toples Cupang','5L polos','Rak A1',0,5,'Wadah']]),
 'xl/styles.xml':`<styleSheet xmlns="${ss}"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF235CE6"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFill="1" applyFont="1" applyAlignment="1"><alignment vertical="center" horizontal="center"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
 };
 const enc=new TextEncoder(),u16=v=>[v&255,(v>>>8)&255],u32=v=>[...u16(v),...u16(v>>>16)],body=[],index=[];
 for(const [path,text] of Object.entries(files)){
  const data=enc.encode(text),name=enc.encode(path);let crc=-1;
  for(const byte of data){crc^=byte;for(let b=0;b<8;b++)crc=crc&1?(crc>>>1)^0xedb88320:crc>>>1}
  const sizes=[...u16(20),0,0,0,0,0,0,33,0,...u32(~crc),...u32(data.length),...u32(data.length),...u16(name.length),0,0];
  index.push(80,75,1,2,20,0,...sizes,...new Array(10).fill(0),...u32(body.length),...name);
  body.push(80,75,3,4,...sizes,...name,...data)
 }
 const count=u16(Object.keys(files).length);
 const file=new Blob([Uint8Array.from([...body,...index,80,75,5,6,0,0,0,0,...count,...count,...u32(index.length),...u32(body.length),0,0])],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
 const a=document.createElement('a');a.href=URL.createObjectURL(file);a.download='StockFlow-stok-awal.xlsx';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
}

function add(){
 sheet('Tambah katalog',menu('batch','Peta varian','data-map28')+menu('batch','Hitung stok awal','data-open272="fast"')+menu('box','Produk baru','data-new')+(products.length?menu('batch','Varian produk','data-variants'):'')+menu('upload','Impor katalog tanpa stok','data-import')+menu('upload','Impor beserta stok awal','data-import272'))
}

// The category field travels with empty products too. Only custom settings
// need the compact suffix. Never silently truncate a category or an attribute.
const defaults281=['Warna','Ukuran'];
const cable281=n=>/\bkabel\s*(tie[s]?|tis|ty[s]?)\b|\bcable\s*ties?\b/i.test(n);
function product281(p){
 const raw=p.category||'',m=raw.match(/^(.*?)\s*⟦([^⟦⟧@]+?)(?:@(STF-\d+))?⟧$/);
 return {...p,raw281:raw,category:m?m[1]:raw,attrs281:m?m[2].split('|'):defaults281.slice(),part281:m?.[3]||''}
}
function fixed281(n){
 return /^(?:botol\b|kale\b|(?:toples )?cupang$|tutup (?:botol|cupang|toples cupang)$)/i.test(clean272(n))
}
function settings281(p={}){
 const attrs=p.attrs281||defaults281;
 const options=vs.filter(x=>!info28(x).body&&!x.part281&&x.product_id!==p.product_id);
 const has=options.some(x=>x.sku===p.part281);
 return `<div class="settings281">
 <div class="row"><b>Atribut varian</b><button type="button" id="more281" class="text">${ico('plus')} Atribut</button></div>
 <div id="attrs281">${attrs.map(attr281).join('')}</div>
 <small>Ubah nama atau urutan sebelum menambah varian. Maksimal 4 atribut.</small>
 <details id="part281" ${p.part281?'open':''}><summary>Komponen tambahan</summary>
 <label>Potong 1 pcs tiap barang keluar<select name="part281"><option value="">Tanpa komponen</option>
 ${p.part281&&!has?`<option value="${esc(p.part281)}" selected>${esc(p.part281)} · Tidak aktif</option>`:''}
 ${options.map(x=>`<option value="${esc(x.sku)}" ${x.sku===p.part281?'selected':''}>${join(x.name,x.label,x.sku)}</option>`).join('')}</select></label>
 <small>Untuk semua varian produk ini. Pilih SKU yang sudah terdaftar.</small></details>
 </div>`
}
function attr281(s){
 return `<div class="row"><input name="attr281" aria-label="Nama atribut" maxlength="20" value="${esc(s)}" placeholder="Misalnya bahan"><button class="icon" type="button" aria-label="Hapus atribut" data-drop281>${ico('close')}</button></div>`
}
function mount281(form){
 const a=$('#attrs281'),more=$('#more281'),n=form.querySelector('[name=title],[name=product]');
 function sync(){
  more.disabled=a.childElementCount>=4;
  for(const b of a.querySelectorAll('button'))b.disabled=a.childElementCount===1;
  $('#part281').hidden=fixed281(n.value)
 }
 more.onclick=()=>{if(a.childElementCount<4){a.insertAdjacentHTML('beforeend',attr281(''));sync();a.lastElementChild.querySelector('input').focus()}};
 a.onclick=e=>{const b=e.target.closest('[data-drop281]');if(b&&a.childElementCount>1){b.parentElement.remove();sync()}};
 n.addEventListener('input',sync);sync()
}
function packCategory281(f,name,p){
 const cat=clean272(f.get('category')),attrs=f.getAll('attr281').map(clean272),sku=fixed281(name)?'':f.get('part281')||'';
 if(!attrs.length||attrs.length>4||attrs.some(s=>!s||/[⟦⟧|@]/.test(s))||new Set(attrs.map(key272)).size!==attrs.length)throw Error('Isi nama atribut yang berbeda. Hindari tanda @, | dan kurung ganda.');
 if(/[⟦⟧]/.test(cat))throw Error('Hapus tanda ⟦ atau ⟧ dari kategori.');
 if(sku){
  const x=vs.find(v=>v.sku===sku);
  if(!x||x.product_id===p?.product_id||x.part281||info28(x).body||!/^STF-\d+$/.test(sku))throw Error('Pilih komponen aktif dari produk lain.');
  const used=new Set(vs.map(w=>w.part281));
  if(p&&vs.some(v=>v.product_id===p.product_id&&used.has(v.sku)))throw Error('Produk ini sudah dipakai sebagai komponen.');
 }
 const text=attrs.join('|')===defaults281.join('|')&&!sku?cat:(cat+' ⟦'+attrs.join('|')+(sku?'@'+sku:'')+'⟧').trim();
 if(text.length>80)throw Error('Singkat kategori atau atribut sebanyak '+(text.length-80)+' karakter agar dapat disimpan.');
 return text
}
function productForm(){
 sheet('Produk baru',`<form id="product">
 <label>Nama produk<input name="title" required maxlength="120" placeholder="Contoh, Kabel Ties"></label>
 <label>Kategori<input name="category" maxlength="80" placeholder="Opsional"></label>
 ${settings281()}
 <button class="primary wide">Simpan produk</button>
 <small>Produk langsung muncul di Peta varian. Kamu bisa menambahkan ukuran dan warna kapan saja.</small></form>`);
 const form=$('#product');mount281(form);
 form.onsubmit=e=>{e.preventDefault();const f=new FormData(form);run(async()=>{
  const name=clean272(f.get('title'));
  if(!name||products.some(p=>key272(p.name)===key272(name)))throw Error('Nama produk kosong atau sudah terdaftar.');
  const id=await rpc('create_product',{p_name:name,p_category:packCategory281(f,name)});
  await saved('Produk tersimpan.');if(products.some(p=>p.id===id))map28(name)
 })}
}
// A comma between digits is part of a decimal. For a list of numbers use
// semicolons or a new line, so 4,8 never turns into two dimensions.
function parts281(s){
 let buf='',parts=[];
 for(let i=0;i<s.length;i++){
  const c=s[i];
  if(/[;\r\n]/.test(c)||(c===','&&!(/\d/.test(s[i-1])&&/\d/.test(s[i+1])))){parts.push(buf);buf=''}
  else buf+=c
 }
 parts.push(buf);
 const set=new Map();
 for(const x of parts){
  let value=clean272(x);
  if(!value)continue;
  value=value.replace(/^(\d+(?:[.,]\d+)?)\s*(?:mm)?\s*[xX×*]\s*(\d+(?:[.,]\d+)?)\s*(?:mm)?$/i,
   (full,a,b)=>/mm/i.test(full)?measure281(a,b):full);
  if(!set.has(key272(value)))set.set(key272(value),value)
 }
 return [...set.values()]
}
function measure281(a,b){
 function mm(x){
  const s=x.trim().replace(',','.');
  if(!/^\d{1,6}(?:\.\d{1,5})?$/.test(s)||!(+s>0))throw Error('Gunakan ukuran positif dalam mm, misalnya 4,8 dan 300.');
  return String(+s).replace('.',',')+' mm'
 }
 return mm(a)+' × '+mm(b)
}
function variantForm(id=''){
 const canSave=leader();
 sheet('Buat varian',`<form id="variant"><label>Produk<select name="prod" required><option value="">Pilih produk</option>${products.map(p=>`<option value="${esc(p.id)}" ${id===p.id?'selected':''}>${esc(p.name)}</option>`).join('')}</select></label>
 <div id="fields281"></div>
 <small>Pisahkan pilihan dengan titik koma atau baris baru. Koma desimal tetap utuh.</small>
 <div id="combos"></div>
 <details class="prefs28"><summary>Lokasi dan stok minimum</summary>
 <div class="grid272"><label>Lokasi<input maxlength="80" name="loc" placeholder="A-01"></label><label>Minimum<input name="min" type="number" inputmode="numeric" required min="0" max="999999999" value="0"></label></div></details>
 ${canSave?'<button type="button" class="primary wide" id="later281" disabled>Simpan tanpa stok</button>':''}
 <button class="${canSave?'soft':'primary'} wide" id="next281" style="margin-top:8px" disabled>Lanjut ke hitung</button>
 <small>${canSave?'Simpan tanpa stok untuk menandai varian sebagai Belum dihitung. ':''}Pilih Lanjut ke hitung kalau sudah tahu jumlah fisik. Isi 0 hanya jika barang benar-benar habis.</small>
 </form>`);
 const form=$('#variant'),pick=form.elements.prod,fields=$('#fields281'),box=$('#combos'),next=$('#next281'),later=$('#later281');
 let p,attrs,excluded=new Set(),taken;
 function draw(){
  p=products.find(x=>x.id===pick.value);attrs=p?.attrs281||defaults281;
  excluded.clear();
  const used=[...byId.values(),...draft272().rows];
  taken=new Set(used.map(key28));
  const own=used.filter(x=>p&&key272(x.name)===key272(p.name)&&!x.archived_at&&!isBucket27(x));
  fields.innerHTML=attrs.map((a,i)=>{
   const size=/ukuran|dimensi|size/i.test(a),tie=size&&cable281(p?.name||'');
   const existing=[...new Set(own.map(v=>read28(v.label).label.split(' / ')).filter(parts=>parts.length===attrs.length).map(parts=>parts[i]))].slice(0,15);
   return `<section class="field281"><label for="val281-${i}">${esc(a)}${i?' <small>Opsional</small>':''}</label>
   ${tie?`<div class="measure281">
   <div class="grid272"><label>Lebar (mm)<input data-w281 inputmode="decimal" placeholder="4,8" maxlength="12"></label>
   <label>Panjang (mm)<input data-h281 inputmode="decimal" placeholder="300" maxlength="12"></label></div>
   <button type="button" class="soft wide" data-mm281="${i}">${ico('plus')} Tambah ukuran</button></div>`:''}
   <textarea class="entry281" rows="1" name="${['labels','size','option3','option4'][i]}" id="val281-${i}" maxlength="3000" placeholder="${tie?'4,8 mm × 300 mm':size?'S; M; L':/warna/i.test(a)?'Hitam; Putih':'Masukkan pilihan'}"></textarea>
   ${existing.length?`<div class="pick281">${existing.map(tag=>`<button type="button" data-use281="${i}">${esc(tag)}</button>`).join('')}</div>`:''}</section>`
  }).join('');
  preview()
 }
 function values(){
  const groups=[...fields.querySelectorAll('.entry281')].map(el=>{
   const vals=parts281(el.value);
   if(el.parentElement.querySelector('.measure281'))return [...new Set(vals.map(x=>x.replace(/^(\d+(?:[.,]\d+)?)\s*[xX×*]\s*(\d+(?:[.,]\d+)?)$/,(all,a,b)=>measure281(a,b))))];
   return vals
  }).filter(a=>a.length);
  if(!p||!groups.length)return [];
  if(groups.reduce((n,g)=>n*g.length,1)>100)throw Error('Maksimal 100 kombinasi sekaligus.');
  return groups.reduce((rows,g)=>rows.flatMap(r=>g.map(x=>r?r+' / '+x:x)),[''])
 }
 function refresh(){
  const n=box.querySelectorAll('[name=combo]:checked:not(:disabled)').length;
  next.disabled=!n;if(later)later.disabled=!n;
  next.textContent=n?'Lanjut ke hitung · '+n:'Lanjut ke hitung'
 }
 function preview(){
  try{
   const rows=values(),seen=new Set();
   box.innerHTML=rows.length?`<div class="row"><b>Pilih kombinasi</b><button type="button" class="text" id="toggle281">Pilih / hapus semua</button></div>`+rows.map(label=>{
    const v={name:p.name,label},key=key28(v);
    let why=taken.has(key)||seen.has(key)?'Sudah ada, di draf atau arsip':label.length>120?'Terlalu panjang':'';
    seen.add(key);
    try{validate28(v)}catch(e){why=e.message}
    return `<label class="option"><input type="checkbox" name="combo" ${why?'disabled':excluded.has(label)?'':'checked'} value="${esc(label)}"><span>${esc(label)}${why?'<small>'+esc(why)+'</small>':''}</span></label>`
   }).join(''):'';
  }catch(e){box.innerHTML='<p class="red">'+esc(e.message)+'</p>'}
  refresh()
 }
 function append(i,text){
  const el=$('#val281-'+i);
  el.value=parts281([el.value,text].join(';')).join('; ');el.style.height='auto';el.style.height=el.scrollHeight+3+'px';preview()
 }
 function addSize(b){
  const block=b.closest('.measure281'),w=block.querySelector('[data-w281]'),h=block.querySelector('[data-h281]');
  const text=measure281(w.value,h.value);append(b.dataset.mm281,text);
  w.value='';h.value='';b.textContent='+ Tambah ukuran';$('#warning').textContent=''
 }
 fields.onclick=e=>{
  const b=e.target.closest('button');if(!b)return;
  try{if(b.dataset.mm281)addSize(b);else if(b.dataset.use281)append(b.dataset.use281,b.textContent)}
  catch(err){toast(err.message)}
 };
 form.oninput=e=>{
  const el=e.target;
  if(el===pick)draw();
  else if(el.classList.contains('entry281')){el.style.height='auto';el.style.height=el.scrollHeight+3+'px';preview()}
  else if(el.name==='combo'){if(el.checked)excluded.delete(el.value);else excluded.add(el.value);refresh()}
  else if(el.closest('.measure281')){
   const box=el.closest('.measure281'),button=box.querySelector('button');
   try{button.textContent='+ '+measure281(box.querySelector('[data-w281]').value,box.querySelector('[data-h281]').value)}catch{button.textContent='+ Tambah ukuran'}
  }
 };
 pick.onchange=()=>{if(pick.value!==(p?.id||''))draw()};
 box.onclick=e=>{
  if(e.target.id!=='toggle281')return;
  const check=!box.querySelector('[name=combo]:checked');
  for(const el of box.querySelectorAll('[name=combo]:not(:disabled)')){el.checked=check;if(check)excluded.delete(el.value);else excluded.add(el.value)}
  refresh()
 };
 function submit(z){
  if(!form.reportValidity()||!p)return;
  for(const block of fields.querySelectorAll('.measure281')){
   if([...block.querySelectorAll('input')].some(el=>el.value)){
    try{addSize(block);toast('Ukuran ditambahkan. Cek pilihan lalu lanjutkan.')}catch(err){toast(err.message)}
    return
   }
  }
  const f=new FormData(form),names=f.getAll('combo');if(!names.length)return toast('Pilih kombinasi dulu.');
  const rows=names.map(label=>({p,label,loc:clean272(f.get('loc')),min:+f.get('min')}));
  if(z)return saveVariants(rows.map(x=>({name:x.p.name,label:x.label,location:x.loc,min:x.min,category:x.p.category})));
  const d=draft272();
  if(d.edit>=0||d.form?.label||String(d.form?.qty??''))return quick272('Selesaikan isian sebelumnya dulu.');
  const base=rows.map(x=>({name:p.name,label:x.label,location:x.loc,min:x.min,category:p.category}));
  if(base.length===1){d.form=base[0];store272();quick272();$('#f272qty').focus();return}
  count281(base)
 }
 form.onsubmit=e=>{e.preventDefault();submit(false)};
 if(later)later.onclick=()=>submit(true);
 draw()
}
function count281(items){
 const d=draft272();
 sheet('Hitung per varian',`<div class="who"><b>${esc(items[0].name)}</b><small>Isi 0 jika habis. Lewati yang belum dihitung dengan mengosongkan kolom.</small></div>
 <form id="batch281">${items.map((x,i)=>`<label class="row line qty281"><span>${esc(x.label)}</span><input name="q${i}" inputmode="numeric" placeholder="pcs" maxlength="9"></label>`).join('')}
 <button class="primary wide">Tambahkan ke draf</button></form>`);
 $('#batch281').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target);
  try{
   const fresh=items.map((x,i)=>({...x,qty:f.get('q'+i).trim()})).filter(x=>x.qty!=='').map(normal272);
   if(!fresh.length)throw Error('Isi minimal satu jumlah fisik.');
   const next=d.rows.concat(fresh);check272(next);d.rows=next;store272(true);preview272(fresh.length+' varian ditambahkan.')
  }catch(err){toast(err.message)}
 }
}


function all281(){
 const map=new Map();
 for(const n of [...products.map(p=>p.name),...draft272().rows.map(x=>x.name),...Object.keys(types28)]){
  if(n&&!map.has(key272(n)))map.set(key272(n),n)
 }
 return [...map.values()]
}
function noVariant281(){
 if(ui.favOnly||ui.filter!=='Semua')return '';
 const active=new Set([...byId.values()].filter(v=>!isBucket27(v)).map(v=>v.product_id));
 const empty=products.filter(p=>!active.has(p.id)&&matches(p.name+' '+p.category,ui.q));
 if(!empty.length)return '';
 return `<div class="list empty281">${empty.slice(0,ui.limit).map(p=>`<button class="item" data-map28="${esc(p.name)}"><span class="tile blue">${ico('box')}</span><span class="grow"><b>${esc(p.name)}</b><small>Belum ada SKU · ${join(...p.attrs281)}</small></span>${ico('right')}</button>`).join('')}</div>`
}
function linked281(v){
 if(!v.part281)return;
 return vs.find(x=>x.sku===v.part281&&v.product_id!==x.product_id&&!x.part281&&!info28(x).body)
}
function available281(v,detail){
 const c=linked281(v),text=c?'Siap jual · '+N(Math.min(+v.stock,+c.stock))+' set':'Komponen tidak aktif';
 if(!detail)return `<small class="availability28">${text}</small>`;
 return `<div class="stock28"><b>${text}</b>${c?`<button class="row line" data-detail="${c.id}"><span>${join(c.name,info28(c).label)}</span><b>${N(c.stock)} pcs</b></button><small>Otomatis keluar 1 pcs per unit. Stok komponen dipakai bersama.</small>`:'<small>Periksa komponen di Edit produk sebelum transaksi keluar.</small>'}</div>`
}


function saveVariants(items,afterSave){
 if(busy||!leader()||!items.length)return;
 const session=epoch;
 return run(async()=>{
  const {rows,skips}=parse16([cols272,...items.map(r=>[r.name,r.label,r.location,'',r.min,r.category])]);
  if(skips.length)throw Error('Varian sudah ada di katalog, arsip atau draf. Periksa '+skips[0].row.label+'.');
  let n;
  try{n=await rpc('sf2916_import',{p_batch:crypto.randomUUID(),p_items:rows})}
  catch(e){
   if(session!==epoch)return;
   if(missing272(e))throw Error('Aktifkan dulu lewat Produk → Tambah → Impor katalog tanpa stok.');
   if(!e.code)throw Error('Koneksi terputus. Sinkronkan dan cek katalog sebelum mengulang.');
   throw e
  }
  if(session!==epoch)return;
  if(n!==rows.length)throw Error('Sinkronkan dan cek katalog sebelum mengulang.');
  afterSave?.();
  ui.q='';ui.filter='Semua';ui.favOnly=false;ui.limit=40;
  await saved(N(n)+' varian tersimpan · Belum dihitung.');
  if(session===epoch&&!dialog.open&&active16().some(v=>key28(v)===key28(rows[0])))map28(rows[0].name)
 })
}
function repairTarget16(v){
 return !!v&&/^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/i.test(v.id)&&/^STF-\d{6,}$/.test(v.sku)
  &&[v.sf_rev,v.sf_catalog_rev].every(n=>Number.isSafeInteger(n)&&n>=0)
}
function canReopen16(v){
 return leader()&&repairTarget16(v)&&v.sf_waiting===false&&v.sf_import===null&&v.stock===0&&!v.archived_at
  &&!v.last_verified_at&&v.sf_bins===null&&!isBucket27(v)&&!held27(v)&&!bucket27(v.label)
  &&!counts.some(c=>c.variant_id===v.id)&&!moves.some(m=>m.variant_id===v.id)
}
function repairSQL16(v){
 if(!repairTarget16(v))throw Error('Perbarui SKU dulu.');
 return `-- StockFlow · Kembalikan satu varian yang belum pernah dihitung ke antrean.
begin;
set local lock_timeout='5s';
do $fix$
declare target_id uuid := '${v.id}';
begin
 perform 1 from public.variants where id=target_id for update;
 update public.variants v set sf_waiting=true,sf_import=gen_random_uuid(),sf_catalog_rev=v.sf_catalog_rev+1
 where v.id=target_id and v.sku='${v.sku}' and v.sf_rev=${v.sf_rev} and v.sf_catalog_rev=${v.sf_catalog_rev}
  and v.stock=0 and v.archived_at is null and v.last_verified_at is null and v.sf_bins is null
  and v.sf_import is null and not v.sf_waiting and v.label not ilike '[SF27:%'
  and not exists(select 1 from public.stock_movements m where m.variant_id=v.id)
  and not exists(select 1 from public.stock_counts c where c.variant_id=v.id)
  and not exists(select 1 from public.variants x where x.label in ('[SF27:R:'||v.sku||']','[SF27:D:'||v.sku||']') and x.stock>0);
 if not found then raise exception 'SKU berubah, sudah diproses, atau punya riwayat. Tidak ada perubahan.'; end if;
end $fix$;
commit;`
}
function reopen16(v){
 if(!canReopen16(v))return toast('Periksa riwayat dan sinkronkan katalog.');
 const project=new URL(window.STOCKFLOW_CONFIG.url).hostname.split('.')[0],session=epoch;
 sheet('Tandai belum dihitung',`<div class="who"><small>${esc(v.sku)}</small><h2>${esc(v.name)}</h2>${esc(v.label)}</div>
 <p>Khusus varian lama yang tersimpan 0 sebelum dihitung. Kalau barang memang habis, biarkan statusnya. SKU dan lokasi tetap sama.</p>
 <div class="step271"><b>1. Salin koreksi untuk ${esc(v.sku)}</b>
 <button class="soft wide" id="copyFix16">Salin SQL koreksi</button></div>
 <div class="step271"><b>2. Jalankan sekali di Supabase</b><p>Tempel di kueri baru proyek gudang dan tekan Run. Koreksi dibatalkan jika sudah ada transaksi atau opname.</p>
 <a class="soft wide" target="_blank" rel="noopener noreferrer" href="https://supabase.com/dashboard/project/${project}/sql/new">Buka SQL Editor ${ico('arrow')}</a></div>
 <button class="primary wide" id="checkFix16">Cek status</button>
 <button class="text wide" data-detail="${v.id}">Kembali ke detail</button>`);
 const copy=$('#copyFix16');
 copy.onclick=async()=>{
  if(session!==epoch||!canReopen16(v))return;
  const sql=repairSQL16(v);
  try{await navigator.clipboard.writeText(sql);copy.textContent='SQL tersalin ✓'}
  catch{let area=$('#rawFix16');if(!area){area=document.createElement('textarea');area.id='rawFix16';area.readOnly=true;area.value=sql;copy.after(area)}area.select();toast('Tekan lama, pilih semua, lalu salin kode.')}
 };
 $('#checkFix16').onclick=()=>run(async()=>{
  await load();if(session!==epoch)return;
  const next=find(v.id);
  if(next?.sf_waiting&&!next.archived_at)return first16(next);
  if(!canReopen16(next)){closeSheet();return toast('Status SKU berubah. Periksa katalog dan riwayat.')}
  toast('Masih tercatat 0. Cek hasil kueri di Supabase.')
 })
}
// 2.9.16. byId includes uncounted and archived SKUs. vs remains operational stock only.
const sql2916="-- StockFlow 2.9.16 | Katalog tanpa stok. Untuk proyek tim dengan StockFlow 2.7.1 atau lebih baru.\n-- Aktivasi tidak mengimpor data. Semua SKU yang sudah ada tetap seperti sebelumnya.\nbegin;\nset local lock_timeout='5s';\nalter table public.variants\n add column if not exists sf_import uuid,\n add column if not exists sf_waiting boolean not null default false;\nalter table public.stock_counts add column if not exists sf_open boolean not null default false;\ncreate index if not exists sf2916_batch on public.variants(sf_import) where sf_import is not null;\ncreate or replace function public.sf2915_key(product_name text, variant_label text)\nreturns text language plpgsql immutable strict set search_path='' as $$\ndeclare\n n text:=lower(btrim(regexp_replace(product_name,'[[:space:]]+',' ','g')));\n l text:=lower(btrim(regexp_replace(variant_label,'[[:space:]]+',' ','g')));\nbegin\n l:=regexp_replace(l,' · [1-9][0-9]{0,8} pcs/(dus|plastik|kantong|kemasan)( · [1-9][0-9]{0,8} kantong/dus)?$','');\n if n ~ '\\mkabel *(ties?|tis|tys?)\\M|\\mcable *ties?\\M' then\n  l:=regexp_replace(l,'([0-9])[,.]([0-9])','\\1.\\2','g');\n  l:=regexp_replace(l,' *mm *[x×*] *','mm×','g');\n  l:=regexp_replace(regexp_replace(l,' *mm\\M','mm','g'),' */ *','/','g');\n end if;\n if n='ks' then n:='kabel spiral'; end if;\n if n='cupang' then n:='toples cupang'; end if;\n if n='toples cupang' then l:=regexp_replace(l,' (pakai|tanpa) tutup$',''); end if;\n if n='pot lulur' and l='bening' then l:='kecil natural'; end if;\n if n='kale' or n like 'botol %' then l:=regexp_replace(n,'^botol ','')||' '||l; n:='botol'; end if;\n if n='botol' then l:=regexp_replace(l,' transparan',''); end if;\n return jsonb_build_array(n,regexp_replace(l,'([0-9]) +(ml|l)\\M','\\1\\2','g'))::text;\nend $$;\nrevoke all on function public.sf2915_key(text,text) from public,anon,authenticated;\n\n\ncreate or replace function public.sf2916_import(p_batch uuid,p_items jsonb)\nreturns integer language plpgsql security definer set search_path='' as $$\ndeclare\n x jsonb; n integer; written integer; a text; b text; used text; keys16 text[];\nbegin\n if public.my_role() is distinct from 'leader' then raise exception 'Hanya Leader yang bisa mengimpor katalog.'; end if;\n if p_batch is null and p_items is null then return 0; end if;\n if p_batch is null or jsonb_typeof(p_items) is distinct from 'array' or jsonb_array_length(p_items) not between 1 and 1000 or octet_length(p_items::text)>2000000 then\n  raise exception 'Pilih 1 sampai 1.000 varian.'; end if;\n n:=jsonb_array_length(p_items);\n for x in select value from jsonb_array_elements(p_items) loop\n  if jsonb_typeof(x)<>'object' or not (x ?& array['name','label','category','location','min']) or\n   x-array['name','label','category','location','min']::text[]<>'{}'::jsonb or\n   jsonb_typeof(x->'name')<>'string' or jsonb_typeof(x->'label')<>'string' or\n   jsonb_typeof(x->'category')<>'string' or jsonb_typeof(x->'location')<>'string' or\n   jsonb_typeof(x->'min')<>'number' or (x->>'min') !~ '^[0-9]{1,9}$' or\n   length(btrim(x->>'name')) not between 1 and 120 or length(btrim(x->>'label')) not between 1 and 120 or\n   length(x->>'category')>80 or length(x->>'location')>80 or (x->>'category') ~ '[⟦⟧]' or\n   concat(x->>'name',x->>'label',x->>'category',x->>'location') ~ '[[:cntrl:]]'\n   then raise exception 'Cek nama, varian, lokasi, kategori dan minimum.'; end if;\n  a:=lower(btrim(regexp_replace(x->>'name','[[:space:]]+',' ','g')));\n  b:=lower(btrim(regexp_replace(x->>'label','[[:space:]]+',' ','g')));\n  if a='' or b='' or b like '[sf27:%' or\n    (a in ('toples cupang','cupang') and b like '%tutup%') or\n    (a='pot lulur' and b like '%glossy%' and split_part(b,' · ',1)<>'glossy putih') or\n    (a in ('tutup cupang','tutup toples cupang') and split_part(b,' · ',1)<>'datar merah') or\n    (a='tutup botol' and split_part(b,' · ',1) !~ '^(besar (hitam|putih)|kecil (hitam|putih|merah|biru tua|biru muda|hijau|kuning))$')\n   then raise exception 'Cek varian % / %.',a,b; end if;\n end loop;\n if exists(select 1 from jsonb_array_elements(p_items) e group by lower(btrim(regexp_replace(e->>'name','[[:space:]]+',' ','g')))\n   having count(distinct nullif(lower(btrim(e->>'category')),''))>1) then raise exception 'Samakan kategori per produk.'; end if;\n select array_agg(public.sf2915_key(e->>'name',e->>'label')) into keys16 from jsonb_array_elements(p_items) e;\n if (select count(distinct z) from unnest(keys16) z)<>n then raise exception 'Ada varian ganda dalam file.'; end if;\n perform pg_advisory_xact_lock(272,772);\n lock table public.products,public.variants in share row exclusive mode;\n if exists(select 1 from public.variants where sf_import=p_batch) then raise exception 'Impor sudah tersimpan. Perbarui katalog.'; end if;\n select v.sku into used from public.variants v join public.products p on p.id=v.product_id\n   where public.sf2915_key(p.name,v.label) in (select unnest(keys16)) limit 1;\n if found then raise exception 'SKU % sudah ada. Perbarui katalog lalu pilih file lagi.',used; end if;\n if to_regclass('public.sf272_batches') is not null then if exists(select 1 from public.sf272_batches t cross join lateral jsonb_array_elements(t.items) e\n   where t.status='pending' and public.sf2915_key(e->>'name',e->>'label') in (select unnest(keys16))) then\n  raise exception 'Ada varian di antrean stok awal. Tinjau kiriman tim dulu.'; end if; end if;\n if exists(select 1 from public.products p where lower(btrim(regexp_replace(p.name,'[[:space:]]+',' ','g'))) in\n   (select lower(btrim(regexp_replace(e->>'name','[[:space:]]+',' ','g'))) from jsonb_array_elements(p_items) e)\n   group by lower(btrim(regexp_replace(p.name,'[[:space:]]+',' ','g'))) having count(*)>1)\n  then raise exception 'Ada nama produk ganda. Rapikan katalog dulu.'; end if;\n with incoming as (\n  select lower(btrim(regexp_replace(e->>'name','[[:space:]]+',' ','g'))) nm,min(btrim(e->>'name')) product_name,max(btrim(e->>'category')) cat\n   from jsonb_array_elements(p_items) e group by 1\n )\n insert into public.products(name,category) select product_name,cat from incoming i\n where not exists(select 1 from public.products p where lower(btrim(regexp_replace(p.name,'[[:space:]]+',' ','g')))=i.nm);\n with inputs as (\n   select p.id pid,e,pos from jsonb_array_elements(p_items) with ordinality as x(e,pos)\n    join public.products p on lower(btrim(regexp_replace(p.name,'[[:space:]]+',' ','g')))=lower(btrim(regexp_replace(e->>'name','[[:space:]]+',' ','g')))\n ), serials as (select *, nextval('public.stockflow_sku_seq')::text sn from inputs order by pos)\n insert into public.variants(product_id,sku,label,location,minimum_stock,sf_import,sf_waiting)\n select pid,'STF-'||lpad(sn,greatest(6,length(sn)),'0'),btrim(e->>'label'),btrim(e->>'location'),(e->>'min')::bigint,p_batch,true from serials;\n get diagnostics written=row_count;\n if written<>n then raise exception 'Katalog berubah. Periksa lagi.'; end if;\n return written;\nend $$;\n\n-- Prevent ordinary stock transactions and counts from using uncounted SKUs, even on older clients.\ncreate or replace function public.sf2916_guard() returns trigger language plpgsql security definer set search_path='' as $$\nbegin\n if tg_table_name='stock_counts' then\n   if (select sf_waiting from public.variants where id=new.variant_id for update) is distinct from new.sf_open then\n    raise exception 'Status berubah. Buka Hitung katalog untuk SKU yang belum dihitung.'; end if;\n elsif old.sf_waiting and new.sf_waiting then\n   if new.stock<>0 or new.last_verified_at is not null or new.sf_bins is not null then\n    raise exception 'Hitung stok awal SKU ini terlebih dahulu.'; end if;\n   if exists(select 1 from public.stock_counts where variant_id=old.id and status='pending') then\n    raise exception 'Tinjau hitungan tim sebelum mengubah varian.'; end if;\n end if;\n return new;\nend $$;\nrevoke all on function public.sf2916_guard() from public,anon,authenticated;\ncreate or replace trigger sf2916_hold before update on public.variants for each row execute function public.sf2916_guard();\ncreate or replace trigger sf2916_hold_count before insert on public.stock_counts for each row execute function public.sf2916_guard();\n\n-- Save a leader's physical count directly. Staff use the existing review queue.\ncreate or replace function public.sf2916_count(p_id uuid,p_rev bigint,p_name text,p_qty bigint,p_review uuid default null)\nreturns text language plpgsql security definer set search_path='' as $$\ndeclare\n v public.variants%rowtype; c public.stock_counts%rowtype; r text:=public.my_role(); me uuid:=auth.uid();\nbegin\n if coalesce(r,'') not in ('leader','staff') or (p_review is not null and r<>'leader') then raise exception 'Akses ditolak.'; end if;\n if p_qty is null or p_qty not between 0 and 999999999 then raise exception 'Periksa jumlah fisik.'; end if;\n if p_review is not null then\n  select * into c from public.stock_counts where id=p_review and variant_id=p_id and sf_open and status='pending' for update;\n  if not found or c.counted_qty<>p_qty then raise exception 'Hitungan sudah ditinjau atau berubah. Perbarui daftar.'; end if;\n end if;\n select * into v from public.variants where id=p_id for update;\n if not found or not v.sf_waiting or v.archived_at is not null or v.stock<>0 or v.sf_catalog_rev is distinct from p_rev or\n    p_name is distinct from (select name from public.products where id=v.product_id)\n then raise exception 'SKU sudah dihitung atau berubah. Perbarui daftar.'; end if;\n if p_review is null then\n  insert into public.stock_counts(variant_id,counted_qty,snapshot_qty,counted_by,note,sf_open)\n   values(v.id,p_qty,0,me,'Hitung awal katalog',true) returning * into c;\n  if r='staff' then return 'pending'; end if;\n end if;\n update public.variants set stock=p_qty,sf_waiting=false,last_verified_at=now(),sf_catalog_rev=sf_catalog_rev+1 where id=v.id;\n if p_qty>0 then\n  insert into public.stock_movements(variant_id,kind,delta,balance_after,actor_id,note,request_id)\n    values(v.id,'OPENING',p_qty,p_qty,c.counted_by,'Hitung awal katalog',c.id);\n end if;\n update public.stock_counts set status='approved',reviewed_by=me,reviewed_at=now() where id=c.id;\n return 'approved';\nend $$;\nrevoke all on function public.sf2916_import(uuid,jsonb),public.sf2916_count(uuid,bigint,text,bigint,uuid) from public,anon,authenticated;\ngrant execute on function public.sf2916_import(uuid,jsonb),public.sf2916_count(uuid,bigint,text,bigint,uuid) to authenticated;\nnotify pgrst,'reload schema';\ncommit;\n";
const active16=()=>[...byId.values()].filter(v=>!v.archived_at&&!isBucket27(v));
const imported16=()=>active16().filter(v=>v.sf_import);
const pending16=v=>counts.find(c=>c.variant_id===v.id&&c.status==='pending'&&c.sf_open);
function stage16(v){return !v.sf_waiting?'Selesai':pending16(v)?'Menunggu':'Belum dihitung'}
function meter16(rows){
 const total=rows.length,done=rows.filter(v=>!v.sf_waiting).length,wait=rows.filter(v=>v.sf_waiting&&pending16(v)).length;
 const pc=total?Math.min(done===total?100:99.9,Math.round(1000*done/total)/10):0;
 return {done,wait,left:total-done-wait,total,pc,bar:'<span class="meter16"><i style="width:'+pc+'%"></i></span>'}
}
function launch16(homeOnly=false){
 const m=meter16(imported16());
 if(!m.total||homeOnly&&m.done===m.total)return '';
 return `<button class="launch272 progress16" data-progress16><span class="tile blue">${ico('count')}</span>
 <span class="grow"><span class="row"><b>Hitung katalog</b><b class="blue">${N(m.pc)}%</b></span>${m.bar}
 <small>${N(m.done)} dari ${N(m.total)} selesai${m.wait?' · '+N(m.wait)+' menunggu':''}</small></span>${ico('right')}</button>`
}
function activate16(){
 if(!leader())return;
 const project=new URL(window.STOCKFLOW_CONFIG.url).hostname.split('.')[0];
 sheet('Aktifkan impor katalog',`<p>Cukup sekali untuk seluruh tim. Aktivasi ini tidak mengubah stok atau memasukkan produk.</p>
 <div class="step271"><b>1. Salin kode aktivasi</b><button id="copy16" class="soft wide">${ico('batch')} Salin SQL 2.9.16</button></div>
 <div class="step271"><b>2. Jalankan di Supabase</b><p>Tempel di kueri baru proyek gudang lalu tekan Run. Kembali ke sini setelah berhasil.</p>
 <a class="soft wide" target="_blank" rel="noopener noreferrer" href="https://supabase.com/dashboard/project/${project}/sql/new">Buka SQL Editor ${ico('arrow')}</a></div>
 <button class="primary wide" id="verify16">Cek aktivasi</button>
 <button class="text wide" data-import272>Impor beserta stok awal</button>`);
 const copy=$('#copy16');
 copy.onclick=async()=>{
  try{await navigator.clipboard.writeText(sql2916);copy.textContent='SQL tersalin ✓'}
  catch{let area=$('#raw16');if(!area){area=document.createElement('textarea');area.id='raw16';area.readOnly=true;area.value=sql2916;copy.after(area)}area.select();toast('Tekan lama, pilih semua, lalu salin kode.')}
 };
 $('#verify16').onclick=()=>importForm(true)
}
function importForm(check=false){
 if(!leader())return;
 if(ui.ready16)return file16();
 const session=epoch;
 run(async()=>{
  try{
   const result=await rpc('sf2916_import',{p_batch:null,p_items:null});
   if(session!==epoch||!leader())return;
   if(result!==0)throw Error('Cek kode aktivasi katalog di Supabase.');
   ui.ready16=true;file16()
  }catch(e){
   if(session!==epoch)return;
   if(!missing272(e))throw e;
   if(check)return toast('Fitur belum aktif. Cek hasil Run dan coba lagi sebentar lagi.');
   activate16()
  }
 })
}
function parse16([header=[],...data]){
 const cols=Array.from(header,key272),seen=new Map(),cats=new Map(),rows=[],skips=[],errors=[];
 for(const name of cols272){
  if(['produk','varian'].includes(key272(name))&&!cols.includes(key272(name)))throw Error('Lembar pertama wajib punya kolom Produk dan Varian.');
  if(cols.indexOf(key272(name))!==cols.lastIndexOf(key272(name)))throw Error('Judul kolom '+name+' ganda.')
 }
 const old=new Map([...byId.values()].map(v=>[key28(v),v.archived_at?'Arsip':v.sku]));
 for(const d of draft272().rows)if(!old.has(key28(d)))old.set(key28(d),'Draf stok awal di HP ini');
 let ignored=0;
 for(const [i,line] of data.entries()){
  if(!line.some(norm))continue;
  const get=k=>clean272(line[cols.indexOf(k)]),idx=i+2;
  if(get('stok awal')||get('stok')||get('qty'))ignored++;
  try{
   const row={name:get('produk'),label:get('varian'),category:get('kategori'),location:get('lokasi'),min:get('minimum')};
   if(!row.name||!row.label||row.name.length>120||row.label.length>120||row.location.length>80||row.category.length>80||/[⟦⟧]/.test(row.category)||/^\[sf27:/i.test(row.label)||!/^([0-9]{1,9})?$/.test(row.min))throw Error('Cek produk, varian, lokasi, kategori atau minimum.');
   row.min=Number(row.min);validate28(row);
   const key=key28(row),name=key272(row.name),cat=key272(row.category);
   if(old.has(key)||seen.has(key)){skips.push({row,idx,why:old.get(key)||'Sama dengan baris '+seen.get(key)});continue}
   if(cat&&cats.has(name)&&cat!==cats.get(name))throw Error('Samakan kategori untuk '+row.name+'.');
   if(cat)cats.set(name,cat);
   seen.set(key,idx);rows.push(row)
  }catch(e){errors.push('Baris '+idx+' · '+e.message)}
 }
 if(errors.length)throw Error(errors.length+' baris perlu diperbaiki. '+errors.slice(0,4).join(' '));
 if(!rows.length&&!skips.length)throw Error('Tidak ada baris produk.');
 if(rows.length>1000)throw Error('Maksimal 1.000 varian baru. Pisahkan file dulu.');
 return {rows,skips,ignored}
}
function file16(){
 sheet('Impor tanpa stok',`<p>Gunakan lembar pertama Excel atau CSV. Wajib ada kolom <b>Produk</b> dan <b>Varian</b>. Kategori, Lokasi dan Minimum opsional.</p>
 <div class="step271"><b>Hitung nanti bersama tim</b><p>Semua SKU baru berstatus Belum dihitung. Angka di kolom stok, termasuk 0, akan diabaikan. SKU lama tetap sama.</p></div>
 <label>File Excel atau CSV<input id="file" type="file" accept=".xlsx,.csv"></label>
 <small>Hingga 1.000 varian baru · maks. 3 MB</small>
 <div id="preview"></div>
 <button class="text wide" data-template>${ico('down')} Unduh contoh CSV</button>
 <button class="soft wide" data-import272>Impor beserta stok awal</button>`);
 const field=$('#file'),box=$('#preview');
 field.onchange=async()=>{
  const file=field.files[0];box.innerHTML='';$('#warning').textContent='';
  if(!file)return;
  try{
   if(file.size>3000000)throw Error('Ukuran maksimal 3 MB.');
   box.textContent='Membaca katalog…';
   const grid=await readTable(file);
   if(!box.isConnected||file!==field.files[0])return;
   preview16(parse16(grid),file.name)
  }catch(e){if(box.isConnected&&field.files[0]===file){box.textContent='';toast(e.message)}}
 }
}
function preview16({rows,skips,ignored},filename){
 const chosen=new Set(rows),batch=crypto.randomUUID(),session=epoch;
 sheet('Tinjau katalog',`<small>${esc(filename)}</small>
 <div class="step271"><b id="total16"></b><p>${N(skips.length)} duplikat dilewati. ${ignored?N(ignored)+' isian stok diabaikan. ':''}SKU dibuat otomatis.</p>
 <small>Semua pilihan masuk sebagai Belum dihitung. Produk lama tetap memakai kategori semula.</small></div>
 ${skips.length?`<details class="step271"><summary>Lihat yang dilewati · ${skips.length}</summary>${skips.map(({row,idx,why})=>`<div class="line">${join(row.name,row.label)}<small>Baris ${idx} · ${esc(why)}</small></div>`).join('')}</details>`:''}
 ${rows.length?`<button class="primary wide" id="save16"></button>
 ${search('Cari produk, varian, kategori','','search16')}
 <div class="row"><small id="matches16"></small><button class="text" id="toggle16"></button></div>
 <div class="list" id="pick16"></div>`:'<p>Tidak ada varian baru. Katalog tidak berubah.</p>'}
 <button class="text wide" data-import>Pilih file lain</button>`);
 if(!rows.length)return;
 const input=$('#search16'),box=$('#pick16'),toggle=$('#toggle16'),save=$('#save16');
 let list=[];
 function totals(){
  $('#total16').textContent=N(new Set([...chosen].map(r=>key272(r.name))).size)+' produk · '+N(chosen.size)+' varian dipilih';
  save.textContent='Impor '+N(chosen.size)+' varian tanpa stok';save.disabled=!chosen.size;
  toggle.textContent=list.every(r=>chosen.has(r))?'Batal pilih hasil':'Pilih semua hasil';
  toggle.disabled=!list.length;
  $('#matches16').textContent=N(list.length)+' hasil'
 }
 function draw(){
  list=rows.filter(r=>matches([r.name,r.label,r.category,r.location].join(' '),input.value));
  box.innerHTML=list.map((r,i)=>`<label class="choose16"><input type="checkbox" value="${i}" ${chosen.has(r)?'checked':''}><span class="grow"><b>${esc(r.name)}</b><small>${join(r.label,r.category,r.location)}</small></span></label>`).join('')||empty('Tidak ada hasil.');
  totals()
 }
 box.onchange=e=>{const row=list[+e.target.value];if(row){if(e.target.checked)chosen.add(row);else chosen.delete(row);totals()}};
 input.oninput=draw;toggle.onclick=()=>{const action=list.every(r=>chosen.has(r))?'delete':'add';for(const r of list)chosen[action](r);draw()};draw();
 save.onclick=()=>run(async()=>{
  if(!leader()||session!==epoch||!chosen.size)return;
  const selected=rows.filter(r=>chosen.has(r));
  let n;
  try{n=await rpc('sf2916_import',{p_batch:batch,p_items:selected})}
  catch(e){if(session!==epoch)return;if(!e.code)throw Error('Koneksi terputus. Sinkronkan dan cek katalog sebelum mengulang.');throw e}
  if(session!==epoch)return;
  if(n!==selected.length)throw Error('Periksa hasil impor dengan menyinkronkan katalog.');
  ui.q='';ui.favOnly=false;ui.filter='Semua';ui.limit=40;
  await saved(N(n)+' varian diimpor. Stok belum dihitung.');
  if(session===epoch&&imported16().some(v=>v.sf_import===batch))queue16('todo','',N(n)+' varian berhasil diimpor.')
 })
}
function queue16(mode='',q='',msg=''){
 const rows=imported16(),m=meter16(rows);
 mode=mode||(m.left?'todo':m.wait?'wait':'done');
 const tabs16=[['todo','Belum',m.left],['wait','Menunggu',m.wait],['done','Selesai',m.done]];
 sheet('Hitung katalog',`<div id="queue16">
 ${msg?`<div class="ok272" role="status">${ico('check')}${esc(msg)}</div>`:''}
 <div class="hero28"><small>Progres tim · Katalog aktif</small><div class="row"><h2>${N(m.done)} dari ${N(m.total)} SKU</h2><b>${N(m.pc)}%</b></div>${m.bar}<small>${m.left?'Sisa '+N(m.left)+' belum dihitung':m.wait?'Tinggal menunggu persetujuan':'Semua SKU sudah dihitung'}</small></div>
 <div class="tabs">${tabs16.map(([k,label,n])=>`<button data-stage16="${k}" aria-pressed="${mode===k}">${label} · ${N(n)}</button>`).join('')}</div>
 ${search('Cari nama, varian, rak atau SKU',q,'query16')}
 <div class="row"><small id="n16"></small><button class="text" id="sync16">${ico('refresh')} Perbarui</button></div>
 <div id="rows16"></div></div>`);
 const field=$('#query16'),box=$('#rows16');
 let limit=40;
 function draw(){
  const list=search27(field.value,rows.filter(v=>(!v.sf_waiting?'done':pending16(v)?'wait':'todo')===mode));
  $('#n16').textContent=N(list.length)+' varian';
  box.innerHTML='<div class="list">'+(list.slice(0,limit).map(v=>{
   const c=pending16(v);
   return `<button class="item" data-first16="${v.id}"><span class="grow"><b>${esc(v.name)}</b><small>${esc(v.label)}</small><small>${join(v.sku,places(v),c&&who(c.counted_by))}</small></span><span class="end"><b class="${c?'amber':'blue'}">${c?N(c.counted_qty)+' unit':v.sf_waiting?'Hitung':N(v.stock)+' unit'}</b>${c?'<small>Menunggu</small>':v.sf_waiting?'':'<small>Stok kini</small>'}</span>${ico('right')}</button>`
  }).join('')||empty(field.value?'Tidak ada yang cocok.':mode==='todo'?'Tidak ada SKU yang perlu dihitung.':mode==='wait'?'Belum ada kiriman tim.':'Belum ada hitungan yang disahkan.','count'))+'</div>'+(list.length>limit?'<button class="soft wide" id="more16">Tampilkan lagi</button>':'');
  if($('#more16'))$('#more16').onclick=()=>{limit+=40;draw()}
 }
 draw();field.oninput=()=>{limit=40;draw()};
 for(const b of document.querySelectorAll('[data-stage16]'))b.onclick=()=>queue16(b.dataset.stage16,field.value);
 box.onclick=e=>{const b=e.target.closest('[data-first16]');if(!b||busy)return;const v=find(b.dataset.first16);if(v?.sf_waiting)first16(v,mode,field.value);else detail(v)};
 $('#sync16').onclick=()=>run(async()=>{await load();if(box.isConnected)queue16(mode,field.value)})
}
function first16(v,mode='',q=''){
 const c=pending16(v),session=epoch,pack=info28(v);
 const back=()=>queue16(mode,q);
 const intro=`<button class="text" id="back16">‹ Hitung katalog</button><div class="who"><small>${join(v.sku,places(v))}</small><h2>${esc(v.name)}</h2>${esc(v.label)}</div>`;
 sheet(c?'Menunggu persetujuan':'Belum dihitung',intro+(c?`
 <div class="step271"><small>${join(who(c.counted_by),dt(c.counted_at))}</small><h2>${N(c.counted_qty)} unit</h2><p>Stok belum berubah.</p></div>
 ${leader()?`<div class="pair"><button class="soft" data-no="${c.id}">Tolak</button><button class="primary" data-yes="${c.id}">Setujui</button></div>`:''}`:`
 <form id="count16"><label>Jumlah fisik semua lokasi<input name="qty" type="text" inputmode="numeric" maxlength="9" required pattern="[0-9]{1,9}" placeholder="Masukkan jumlah unit"></label>
 ${pack.size?`<details class="prefs28"><summary>Hitung per ${pack.outer?'dus atau ':''}${pack.unit}</summary>
 <div class="grid272">${pack.outer?`<label>Dus<input id="case16" inputmode="numeric" maxlength="9" placeholder="0"></label>`:''}
 <label>Jumlah ${pack.unit}<input id="pack16" inputmode="numeric" maxlength="9" placeholder="0"></label>
 <label>Pcs lepas<input id="loose16" inputmode="numeric" maxlength="9" placeholder="0"></label></div>
 <button class="soft wide" type="button" disabled id="applyPack16">Gunakan total</button></details>`:''}
 <p>Isi 0 hanya kalau barang benar-benar habis. ${leader()?'Setelah disimpan, SKU bisa dipakai untuk transaksi.':'Hasil hitung dikirim ke Leader untuk disetujui.'}</p>
 <button class="primary wide">Tinjau hitungan</button></form>
 ${leader()?`<button class="menu" data-edit="${v.id}">${ico('edit')}<span>Edit produk</span>${ico('right')}</button>
 <button class="menu" data-relocate2915="${v.id}">${ico('moves')}<span>Pindahkan varian</span>${ico('right')}</button>`:''}`)+`<button class="text wide" data-barcode="${v.id}">${ico('code')} Barcode</button>`);
 $('#back16').onclick=back;
 if(c)return;
 const form=$('#count16');
 if(pack.size){
  const btn=$('#applyPack16'),inputs=Array.from(form.querySelectorAll('details input'));
  const calc=()=>{
   const total=((+($('#case16')?.value||0))*(pack.outer||0)+Number($('#pack16').value))*pack.size+Number($('#loose16').value);
   btn.disabled=!inputs.some(x=>x.value)||inputs.some(x=>!/^[0-9]*$/.test(x.value))||!Number.isSafeInteger(total)||total>999999999;
   btn.textContent=btn.disabled?'Masukkan jumlah kemasan':'Gunakan '+N(total)+' pcs';
   return total
  };
  inputs.forEach(x=>x.oninput=()=>{form.elements.qty.value='';calc()});
  btn.onclick=()=>{const total=calc();if(!btn.disabled){form.elements.qty.value=total;form.querySelector('details').open=false}};
 }
 form.onsubmit=e=>{
  e.preventDefault();
  const s=form.elements.qty.value;if(!/^\d{1,9}$/.test(s))return toast('Masukkan jumlah unit.');
  const qty=Number(s);
  sheet('Tinjau hitungan',intro+`<div class="step271"><small>Jumlah fisik</small><h2>${N(qty)} unit</h2>
  <p>${qty===0?'Stok akan berstatus Habis. ':''}${leader()?'Stok awal akan disimpan untuk tim.':'Stok berubah setelah Leader menyetujui.'}</p></div>
  <button id="commit16" class="primary wide">${leader()?'Simpan stok awal':'Ajukan ke Leader'}</button>
  <button id="change16" class="text wide">Ubah jumlah</button>`);
  $('#back16').onclick=back;
  $('#change16').onclick=()=>{first16(v,mode,q);$('#count16').elements.qty.value=s};
  $('#commit16').onclick=()=>run(async()=>{
   const result=await rpc('sf2916_count',args16(v,qty));
   if(session!==epoch)return;
   if(!['pending','approved'].includes(result))throw Error('Cek ulang status di Hitung katalog.');
   await saved('Hitungan tersimpan.');
   if(session===epoch&&find(v.id)&&(!find(v.id).sf_waiting||pending16(v)))queue16('',q,result==='pending'?'Terkirim ke Leader.':v.sku+' · '+N(qty)+' unit tersimpan.')
  })
 }
}
const args16=(v,qty,review=null)=>({p_id:v.id,p_rev:v.sf_catalog_rev,p_name:v.name,p_qty:qty,p_review:review});
function approve16(c,v){
 const session=epoch;
 sheet('Setujui stok awal?',`<div class="who"><small>${join(v.sku,who(c.counted_by))}</small><h2>${esc(v.name)}</h2>${esc(v.label)}</div>
 <p>Stok awal akan disimpan sebanyak <b>${N(c.counted_qty)} unit</b>. ${!+c.counted_qty?'SKU akan berstatus Habis.':''}</p>
 <div class="pair"><button class="soft" data-close>Batal</button><button class="primary" id="approve16">Setujui</button></div>`);
 $('#approve16').onclick=()=>run(async()=>{
  if(await rpc('sf2916_count',args16(v,+c.counted_qty,c.id))!=='approved')throw Error('Perbarui daftar dan cek status persetujuan.');
  if(session===epoch)await saved('Stok awal disetujui.')
 })
}

function csv(name,rows){
 const cell=v=>{let s=String(v??'');if(typeof v==='string'&&/^\s*[=+@-]/.test(s))s="'"+s;return '"'+s.replace(/"/g,'""')+'"'};
 const url=URL.createObjectURL(new Blob(['\uFEFF'+rows.map(r=>r.map(cell).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}));
 const a=document.createElement('a');a.href=url;a.download=name+'.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function exportStock(){csv('StockFlow-'+new Date().toISOString().slice(0,10),[['SKU','Produk','Varian','Kategori','Lokasi','Stok','Minimum','Terakhir dicek','Status'],...active16().map(v=>[v.sku,v.name,v.label,v.category,detailed(v)?zoneList(v).map(([z,q])=>zoneName(z)+' ('+q+')').join(' / '):v.location,v.sf_waiting?'':v.stock,v.minimum_stock,v.last_verified_at,status(v)])])}
// StockFlow 2.5. Alerts use the complete active catalog, independent of the history list.
let lastRisk25=null;
const flagged25=()=>vs.filter(v=>status(v)!=='Tersedia'||critical27(v)).sort((a,b)=>(!!a.stock-!!b.stock)||(Number(critical27(b))-Number(critical27(a)))||(estimate27(a)-estimate27(b))||a.stock-b.stock);
const pref25=()=> 'sf25-alerts-'+new URL(window.STOCKFLOW_CONFIG.url).host+'-'+user.id;
function notifyEnabled25(){try{return localStorage.getItem(pref25())==='1'&&window.Notification?.permission==='granted'}catch{return false}}
function syncBell25(silent=false){
 const list=flagged25(),badge=$('#alertNum');
 badge.hidden=!list.length;badge.textContent=list.length>99?'99+':list.length;
 $('#bell').setAttribute('aria-label','Peringatan stok, '+N(list.length)+' SKU');
 const raised=list.filter(v=>lastRisk25&&(!lastRisk25.has(v.id)||(!+v.stock&&lastRisk25.get(v.id)>0)));
 lastRisk25=new Map(list.map(v=>[v.id,Number(v.stock)]));
 if(silent||!raised.length)return;
 const msg=raised.length===1?raised[0].sku+' · '+(critical27(raised[0])?'Kritis':status(raised[0]))+' · '+N(raised[0].stock)+' unit':N(raised.length)+' SKU perlu dicek';
 if(!dialog.open&&!busy)toast(msg);
 if(notifyEnabled25()&&navigator.serviceWorker)navigator.serviceWorker.getRegistration('./').then(r=>r?.showNotification('StockFlow · Peringatan stok',{body:msg,icon:'icon192.png',tag:'stockflow-risk'})).catch(()=>{})
}
function alerts25(){
 const list=flagged25();
 const supported='Notification' in window&&'serviceWorker' in navigator;
 sheet('Peringatan stok',`<div id="riskInfo27">${riskText27()}</div>
 <button class="soft wide" data-report="supply">${ico('supply')} Lihat saran restock ${ico('right')}</button>
 ${supported?`<button class="text wide" id="deviceNotice">${ico('bell')} ${notifyEnabled25()?'Matikan':'Aktifkan'} notifikasi perangkat</button><small>Untuk perubahan status saat aplikasi terbuka dan aktif di perangkat ini.</small>`:''}
 ${list.length>8?search('Cari SKU, produk, atau rak','','riskQuery'):''}<div id="riskList"></div>`);
 let cap=40;
 const draw=()=>{
  $('#riskInfo27').innerHTML=riskText27();const rows=search27($('#riskQuery')?.value||'',flagged25());
  $('#riskList').innerHTML=rows.slice(0,cap).map(v=>stockRow(v,'data-detail',`<span class="end"><b>${N(v.stock)} <em>unit</em></b><small class="${critical27(v)?'red':tone(v)}">${critical27(v)?'Kritis · '+estimate27(v)+' hari':status(v)}</small></span>`)).join('')||empty(flagged25().length?'Tidak ada yang cocok.':'Semua stok di atas batas minimum.','check');
  if(rows.length>cap){$('#riskList').innerHTML+='<button class="soft wide" id="riskNext">Tampilkan lagi</button>';$('#riskNext').onclick=()=>{cap+=40;draw()}}
 };
 ui.drawRisk27=draw;if($('#riskQuery'))$('#riskQuery').oninput=()=>{cap=40;draw()};draw();
 if(supported)$('#deviceNotice').onclick=async()=>{
  const key=pref25(),on=notifyEnabled25(),target=$('#deviceNotice');
  try{
   if(!on){
    if(await Notification.requestPermission()!=='granted')return toast('Izin belum aktif. Peringatan di aplikasi tetap tersedia.');
    if(!(await navigator.serviceWorker.getRegistration('./'))?.active)return toast('Muat ulang untuk mengaktifkan notifikasi perangkat.')
   }
   if(!target.isConnected)return;
   localStorage.setItem(key,on?'0':'1');alerts25();toast(on?'Notifikasi perangkat dimatikan.':'Notifikasi perangkat aktif.')
  }catch{toast('Gunakan lonceng di aplikasi pada perangkat ini.')}
 }
}
const wib25=()=>new Date(Date.now()+7*3600000).toISOString().slice(0,10);
const iso25=d=>d.toISOString().slice(0,10);
const day25=d=>new Date(d+'T00:00:00Z');
const format25=(d,monthly)=>day25(d).toLocaleDateString('id-ID',{day:monthly?undefined:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
const current25=r=>r.monthly?wib25().slice(0,7)===r.day.slice(0,7):wib25()===r.day;
function newReport25(view){
 return {view,day:wib25(),monthly:false,horizon:14,fast:30,rate:'all',slot:null,query:'',cap:35,data:null,error:false,loading:false,seq:0}
}
// Select full variant rows to support warehouses before and after activation. Paginate by key, not by
// offset or the last 200 mutations on the history screen.
async function readReport25(r,seq){
 const {view,monthly,day}=r;
 const active=()=>r.seq===seq&&ui.report===r&&ui.page==='report'&&user;
 const as_of=new Date().toISOString(),today=wib25(),first_day=monthly?day.slice(0,7)+'-01':day;
 const end=shift25({day:first_day,monthly},1);
 const days=(day25(end)-day25(first_day))/86400000;
 const midnight=d=>new Date(d+'T00:00:00+07:00').toISOString();
 const t0=midnight(first_day),t1=midnight(end),usageStart=midnight(iso25(new Date(+day25(today)-29*86400000)));
 const base={days,as_of,today,first_day,items:[],series:[],team:[]};
 async function walk(table,cols,scope,consume,pk='id'){
  let after=null;
  for(;;){
   if(!active())throw Error('Batal');
   let q=scope(db.from(table).select(cols)).order(pk).limit(500);
   if(after!==null)q=q.gt(pk,after);
   const {data,error}=await q;
   if(error)throw error;
   for(const row of data)consume(row);
   if(data.length<500)return;
   const last=data[data.length-1][pk];
   if(!last||last===after)throw Error('Halaman data tidak valid');
   after=last
  }
 }
 const period=col=>q=>q.gte(col,t0).lt(col,t1);
 if(view==='team'){
  const team=new Map();
  await walk('profiles','user_id,display_name',q=>q,p=>team.set(p.user_id,{id:p.user_id,name:p.display_name,last_at:null,receipts:0,issues:0,incoming:0,outgoing:0,counts:0,reviews:0,transfers:0,placements:0}),'user_id');
  function hit(id,time,k){
   const a=team.get(id);if(!a)return;
   a[k]++;if(!a.last_at||Date.parse(time)>Date.parse(a.last_at))a.last_at=time;
   return a
  }
  await Promise.all([
   walk('stock_movements','id,kind,delta,actor_id,created_at,note',q=>period('created_at')(q).in('kind',['IN','OUT']),m=>{
    if(event27(m))return;
    const entry=m.kind==='IN',a=hit(m.actor_id,m.created_at,entry?'receipts':'issues');
    if(a)a[entry?'incoming':'outgoing']+=Math.abs(m.delta)
   }),
   walk('stock_counts','id,counted_by,counted_at',period('counted_at'),c=>hit(c.counted_by,c.counted_at,'counts')),
   walk('stock_counts','id,reviewed_by,reviewed_at',period('reviewed_at'),c=>hit(c.reviewed_by,c.reviewed_at,'reviews')),
   walk('sf_location_log','id,actor_id,created_at,action',q=>period('created_at')(q).in('action',['transfer','set']),l=>hit(l.actor_id,l.created_at,l.action==='set'?'placements':'transfers'))
  ]);
  base.team=[...team.values()].sort((a,b)=>(Date.parse(b.last_at)||0)-(Date.parse(a.last_at)||0));
  return base
 }
 for(let attempt=0;attempt<2;attempt++){
  const products25=new Map(),variants25=new Map(),series=new Map(),reserved=new Set();
  await Promise.all([
   walk('products','id,name',q=>q,p=>products25.set(p.id,p.name)),
   walk('variants','*',q=>q,v=>{
    if(bucket27(v.label)||v.sf_waiting)reserved.add(v.id);
    variants25.set(v.id,{id:v.id,sku:v.sku,label:v.label,product:v.product_id,waiting:!!v.sf_waiting,archived:!!v.archived_at,rev:v.sf_rev,
     stock:Number(v.stock),minimum:Number(v.minimum_stock),used:0,start_qty:Number(v.stock),end_qty:Number(v.stock),events:0,incoming:0,outgoing:0,initial:0,correction:0})
   })
  ]);
  let changed=false;
  if(view==='supply'||view==='speed'){
   const meter=usage27();
   await walk('stock_movements','id,variant_id,kind,delta,note',q=>q.gte('created_at',usageStart).lt('created_at',midnight(shift25({day:today,monthly:false},1))).in('kind',['IN','OUT']),m=>{
    if(!variants25.has(m.variant_id)){changed=true;return}
    if(!reserved.has(m.variant_id))meter.add(m)
   });
   for(const [id,n] of meter.totals())variants25.get(id).used=n
  }else{
   // Rewind the current balance through later mutations for historical periods.
   await walk('stock_movements','id,variant_id,kind,delta,created_at,note',q=>q.gte('created_at',t0),m=>{
    const a=variants25.get(m.variant_id);if(!a){changed=true;return}
    const time=Date.parse(m.created_at),delta=Number(m.delta);
    a.start_qty-=delta;
    if(time>=Date.parse(t1)){a.end_qty-=delta;return}
    a.events++;
    if(m.kind==='OPENING'){a.initial+=delta;return}
    if(m.kind==='ADJUSTMENT'||event27(m)){a.correction+=delta;return}
    const key=m.kind==='IN'?'incoming':'outgoing';
    const local=new Date(time+7*3600000),bucket=monthly?local.getUTCDate()-1:Math.floor(local.getUTCHours()/2);
    if(!series.has(bucket))series.set(bucket,{bucket,incoming:0,outgoing:0});
    series.get(bucket)[key]+=Math.abs(delta);a[key]+=Math.abs(delta)
   })
  }
  // Retry once if another person's work changed the snapshot during pagination.
  let size=0;
  await walk('variants','*',q=>q,v=>{
   size++;const a=variants25.get(v.id);
   if(!a||a.rev!==v.sf_rev||a.stock!==Number(v.stock)||a.archived!==!!v.archived_at||a.waiting!==!!v.sf_waiting)changed=true
  });
  if(changed||size!==variants25.size)continue;
  base.items=[...variants25.values()].filter(a=>!reserved.has(a.id)&&(!a.archived||a.events||a.end_qty)).sort((a,b)=>a.sku.localeCompare(b.sku));
  for(const a of base.items)a.name=products25.get(a.product)||'Produk';
  base.series=[...series.values()];
  return base
 }
 throw Error('Data berubah saat laporan dimuat.')
}

async function fetch25(){
 const r=ui.report,seq=++r.seq;
 r.loading=true;r.error=false;r.slot=null;r.data=null;r.query='';r.cap=35;render();
 try{
  const data=await readReport25(r,seq);
  if(!Array.isArray(data?.items)||!Array.isArray(data?.series)||!Array.isArray(data?.team))throw Error();
  if(seq===r.seq)r.data=data
 }catch{if(seq===r.seq)r.error=true}
 finally{
  if(seq===r.seq){r.loading=false;if(ui.report===r&&ui.page==='report')render()}
 }
}
function open25(view){
 closeSheet();ui.bulk=false;ui.page='report';ui.report=newReport25(view);window.scrollTo(0,0);fetch25()
}
function shift25(r,step){
 const d=day25(r.day);
 if(r.monthly)d.setUTCMonth(d.getUTCMonth()+step,1);else d.setUTCDate(d.getUTCDate()+step);
 return iso25(d)
}
function changeDate25(d){
 if(!d)return;
 const r=ui.report;
 if(r.monthly)d=d.slice(0,7)+'-01';
 if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||d>wib25()||d<'2000-01-01'){toast('Pilih periode yang sudah berjalan.');render();return}
 r.day=d;fetch25()
}
function period25(r){
 const key=r.monthly?7:10;
 return `<div class="range25">
 <select aria-label="Periode laporan" id="granularity"><option value="day" ${r.monthly?'':'selected'}>Harian</option><option value="month" ${r.monthly?'selected':''}>Bulanan</option></select>
 <div class="calendar25"><button class="icon" aria-label="Periode sebelumnya" data-shift="-1" ${r.day==='2000-01-01'?'disabled':''}>${ico('right')}</button>
 <label>${esc(format25(r.day,r.monthly))}<input id="anchor25" aria-label="Pilih periode" type="${r.monthly?'month':'date'}" min="${'2000-01-01'.slice(0,key)}" value="${r.day.slice(0,key)}" max="${wib25().slice(0,key)}"></label>
 <button class="icon" aria-label="Periode berikutnya" data-shift="1" ${current25(r)?'disabled':''}>${ico('right')}</button></div></div>`
}
function reportPage25(){
 const r=ui.report,d=r.data;
 return `<div class="row reportHead"><button class="icon" data-go="home" aria-label="Kembali ke beranda">${ico('right')}</button><h1 class="grow">Laporan</h1><button class="text share26" aria-label="Bagikan lewat WhatsApp" data-share-report ${d?'':'disabled'}>${ico('share')} WA</button><button class="text" data-download-report ${d?'':'disabled'}>${ico('down')} CSV</button></div>`+
 tabs('report-tab',[['balance','Stok'],['team','Tim'],['supply','Restock'],['speed','Laju']],r.view)+
 (r.view==='supply'?`<div class="row rangePlan"><b>Siapkan stok untuk</b><select aria-label="Cakupan restock" id="horizon25">${[7,14,30].map(n=>`<option value="${n}" ${n===r.horizon?'selected':''}>${n} hari</option>`).join('')}</select></div>`:r.view==='speed'?'':period25(r))+
 (r.error?'<div class="panel"><p>Laporan belum termuat. Periksa koneksi dan coba lagi.</p><button class="soft wide" data-reload-report>Muat ulang</button></div>':!d?empty('Memuat laporan…','refresh'):
 (r.view==='balance'?balance25(r):r.view==='team'?team25(r):r.view==='speed'?speed26(r):supply25(r))+
 `<p class="foot25">Data per ${dt(d.as_of)} · <button class="text" data-reload-report>Perbarui</button></p>`)
}
function totals25(items){
 const sums={start_qty:0,incoming:0,outgoing:0,correction:0,initial:0,end_qty:0,events:0};
 for(const x of items)for(const k of Object.keys(sums))sums[k]+=Number(x[k]);
 return sums
}
function points25(r){
 const points=Array.from({length:r.monthly?r.data.days:12},(_,i)=>({incoming:0,outgoing:0,i}));
 for(const v of r.data.series)if(points[v.bucket])Object.assign(points[v.bucket],v);
 return points
}
const hour25=n=>String(n).padStart(2,'0');
function bucketName25(r,i){return r.monthly?format25(r.day.slice(0,8)+hour25(i+1),false):hour25(i*2)+'.00–'+hour25(i*2+1)+'.59 WIB'}
function graph25(r){
 const ps=points25(r),peak=Math.max(1,...ps.flatMap(x=>[x.incoming,x.outgoing]));
 const last=ps.filter(p=>p.incoming||p.outgoing).pop(),slot=r.slot??last?.i,sel=ps[slot];
 const step=peak>5?Math.ceil(peak/4)*4:peak;
 const bar=n=>n?Math.max(2,Math.round(n*100/step)):0;
 return `<section class="panel chart25"><div class="row"><h2>Arus barang</h2><small>${r.monthly?'Per tanggal':'Per 2 jam'} · WIB</small></div>
 <div class="legend25"><span>Masuk</span><span>Keluar</span><small>unit</small></div>
 ${last?`<div class="plot25"><div class="axis25"><small>${N(step)}</small><small>${N(step/2)}</small><small>0</small></div><div class="bars25 ${r.monthly?'months25':''}">${ps.map((p,i)=>{
 const label=r.monthly?i===0||(i+1)%5===0?i+1:'':i%2===0?hour25(i*2):'';
 return `<button data-slot="${i}" aria-pressed="${slot===i}" aria-label="${bucketName25(r,i)}, masuk ${p.incoming}, keluar ${p.outgoing}"><i style="height:${bar(p.incoming)}%"></i><i style="height:${bar(p.outgoing)}%"></i><small>${label}</small></button>`
 }).join('')}</div></div>
 <div class="row focus25"><b>${bucketName25(r,slot)}</b><span class="green">↙ ${N(sel.incoming)}</span><span class="amber">↗ ${N(sel.outgoing)}</span></div>`:empty('Belum ada barang masuk atau keluar pada periode ini.','graph')}
 </section>`
}
function balance25(r){
 const s=totals25(r.data.items);
 return `<div class="stats25">${[['IN','Masuk',s.incoming,'green'],['OUT','Keluar',s.outgoing,'amber']].map(([i,t,n,c])=>`<div class="panel"><div class="row"><span class="tile ${c}">${ico(i)}</span><b>${t}</b></div><strong>${N(n)} <em>unit</em></strong></div>`).join('')}</div>
 <div id="plotPanel">${graph25(r)}</div>
 <section class="panel ledger25"><div class="row"><h2>Saldo stok</h2><small>${N(s.events)} mutasi</small></div><small>Masuk dan keluar mencakup transaksi asli. Pembatalan, opname, dan perubahan stok siap jual dari karantina dicatat sebagai koreksi.</small>
 ${[['Awal periode',N(s.start_qty)],...(s.initial?[['Stok awal dicatat',signed(s.initial)]]:[]),['Selisih masuk dan keluar',signed(s.incoming-s.outgoing)],['Koreksi & karantina',signed(s.correction)],[r.data.first_day.slice(0,r.monthly?7:10)===r.data.today.slice(0,r.monthly?7:10)?'Saldo saat ini':'Akhir periode',N(s.end_qty)]].map(([t,n])=>`<div class="row line"><span>${t}</span><b>${n} unit</b></div>`).join('')}</section>
 <h2 class="sub25">Rincian per SKU</h2>${reportList25(r)}`
}
function team25(r){
 return `<p>Aktivitas per anggota dalam periode ini. Transaksi massal dihitung per SKU. Koreksi dan karantina di luar hitungan masuk dan keluar.</p>${r.data.team.map(a=>`<section class="panel member25">
 <div class="row"><span class="tile blue">${esc(a.name.trim().slice(0,1).toUpperCase())}</span><div class="grow"><b>${esc(a.name)}</b><small>${a.last_at?'Terakhir '+dt(a.last_at):'Belum ada aktivitas tercatat'}</small></div></div>
 ${a.last_at?`<div class="facts25">${[['Masuk',N(a.incoming)+' unit',N(a.receipts)+' mutasi'],['Keluar',N(a.outgoing)+' unit',N(a.issues)+' mutasi'],['Opname',N(a.counts)+' hitung',N(a.reviews)+' ditinjau'],['Lokasi',N(a.transfers)+' pindah',N(a.placements)+' pengaturan']].map(([k,x,y])=>`<div><small>${k}</small><b>${x}</b><small>${y}</small></div>`).join('')}</div>`:''}
 </section>`).join('')||empty('Belum ada aktivitas tim.','history')}`
}
function suggested25(r){
 return r.data.items.filter(a=>!a.archived).map(a=>{
  const target=Number(a.minimum)+Math.ceil(a.used*r.horizon/30);
  return {...a,target,need:Math.max(0,target-a.stock)}
 }).filter(a=>a.need>0||a.stock<=a.minimum).sort((a,b)=>(a.stock>0)-(b.stock>0)||b.need-a.need||a.sku.localeCompare(b.sku))
}
function supply25(r){
 const rows=suggested25(r),n=rows.filter(a=>a.need).length;
 return `<button class="prompt wide request26" data-order>${ico("count")}<span class="grow">Pengajuan ke admin</span><span>${draft26().size} SKU</span>${ico("right")}</button><section class="plan25"><small>Usulan restock · ${N(n)} SKU</small><strong>${N(rows.reduce((s,x)=>s+x.need,0))} <em>unit</em></strong><p>Target = stok minimum + pemakaian ${r.horizon} hari. Estimasi dari barang keluar 30 hari terakhir termasuk hari ini, dibulatkan ke atas.</p></section>
 <p class="explain25">Tanpa riwayat keluar, saran hanya mengacu ke stok minimum. Stok tidak berubah otomatis.</p>${reportList25(r)}`
}
function reportList25(r){
 return search('Cari produk, varian, atau SKU',r.query,'query25')+`<div id="list25">${reportRows25(r)}</div>`
}
function reportRows25(r){
 if(r.view==='speed')return rateRows26(r);
 const plan=r.view==='supply';
 const rows=(plan?suggested25(r):r.data.items.slice().sort((a,b)=>b.outgoing-a.outgoing||b.events-a.events)).filter(x=>matches([x.sku,x.name,x.label].join(' '),r.query));
 return `<div class="list">${rows.slice(0,r.cap).map(a=>`<button class="item" data-sku-report="${a.id}"><span class="grow"><b>${esc(a.name)}</b><small>${join(a.label,a.sku,a.archived?'Arsip':'')}</small>
 <small>${plan?`Stok ${N(a.stock)} · Min. ${N(a.minimum)} · Keluar 30 hari ${N(a.used)}`:`<span class="green">+${N(a.incoming)} masuk</span> · <span class="amber">${N(a.outgoing)} keluar</span>`}</small></span>
 <span class="end"><b class="${plan?'blue':''}">${plan?a.need?'+'+N(a.need):'Cek':N(a.end_qty)}</b><small>${plan?'Restock':'Saldo'}</small></span></button>`).join('')||empty(r.query?'Tidak ada yang cocok.':plan?'Belum ada SKU yang perlu restock.':'Belum ada SKU.','box')}</div>${rows.length>r.cap?'<button class="soft wide" data-more-report>Tampilkan lagi</button>':''}`
}
function skuReport25(id){
 const r=ui.report,plan=r.view==='supply',a=(plan?suggested25(r):r.data.items).find(x=>x.id===id);
 if(!a)return;
 const rows=plan?[['Stok saat ini',a.stock],['Stok minimum',a.minimum],['Keluar 30 hari',a.used],['Target '+r.horizon+' hari + minimum',a.target],['Saran restock',a.need]]:
 [['Saldo awal',a.start_qty],['Stok awal dicatat',a.initial],['Masuk',a.incoming],['Keluar',a.outgoing],['Koreksi & karantina',signed(a.correction)],['Saldo akhir',a.end_qty]];
 sheet(plan?'Saran restock':'Rincian stok',`<div class="who"><b>${esc(a.name)}</b><small>${join(a.label,a.sku)}</small></div>
 ${rows.map(([k,n])=>`<div class="row line"><span>${k}</span><b>${typeof n==='string'?n:N(n)} unit</b></div>`).join('')}
 ${plan?`<button class="primary wide" data-request="${a.id}">${ico('count')} ${draft26().has(a.id)?'Lihat pengajuan':'Tambah ke pengajuan'}</button>`:''}
 ${plan&&!a.need?'<p>Stok mencapai target. Cek batas minimum dan pemakaian sebelum memesan.</p>':''}
 ${find(id)&&!find(id).archived_at?`<button class="soft wide" data-detail="${id}">Lihat produk ${ico('right')}</button>`:''}`)
}
function download25(r){
 if(!r?.data)return;
 const d=r.data,tag=r.day.slice(0,r.monthly?7:10);
 if(r.view==='speed')return speedCSV26(r);
 if(r.view==='supply')return csv('Restock-'+d.today+'-'+r.horizon+'hari',[['Per WIB','SKU','Produk','Varian','Stok','Minimum','Keluar 30 hari','Cakupan hari','Target','Saran unit'],...suggested25(r).map(a=>[dt(d.as_of),a.sku,a.name,a.label,a.stock,a.minimum,a.used,r.horizon,a.target,a.need])]);
 if(r.view==='team')return csv('Tim-'+tag,[['Periode WIB','Anggota','Mutasi masuk','Unit masuk','Mutasi keluar','Unit keluar','Hitung','Tinjau','Pindah','Atur lokasi','Terakhir WIB'],...d.team.map(a=>[tag,a.name,a.receipts,a.incoming,a.issues,a.outgoing,a.counts,a.reviews,a.transfers,a.placements,a.last_at?dt(a.last_at):''])]);
 const fields=['start_qty','initial','incoming','outgoing','correction','end_qty','events'],t=totals25(d.items);
 csv('Laporan-'+tag,[['Periode WIB','SKU','Produk','Varian','Saldo awal','Stok awal dicatat','Masuk','Keluar','Koreksi','Saldo akhir','Mutasi'],...d.items.map(a=>[tag,a.sku,a.name,a.label,...fields.map(f=>a[f])]),[tag,'TOTAL','','',...fields.map(f=>t[f])]])
}
$('#content').addEventListener('change',e=>{
 if(ui.page!=='report')return;
 const t=e.target,r=ui.report;
 if(t.id==='fast26'){r.fast=Number(t.value);r.cap=35;render()}
 if(t.id==='granularity'){
  r.monthly=t.value==='month';changeDate25(!r.monthly&&currentMonth25(r)?wib25():r.day)
 }
 if(t.id==='anchor25')changeDate25(t.value);
 if(t.id==='horizon25'){r.horizon=Number(t.value);r.query='';r.cap=35;render()}
});
const currentMonth25=r=>r.day.slice(0,7)===wib25().slice(0,7);
function reportTab25(view){
 const r=ui.report;r.view=view;r.query='';r.cap=35;
 fetch25()
}

// 2.6 · Keep grouped totals scoped to the current catalog search and stock filter.
function catalogRows26(){
 return search27(ui.q,active16()).filter(v=>(!ui.favOnly||stars27().has(v.id))&&(ui.filter==='Semua'||status(v)===ui.filter||(ui.filter==='Perhatian'&&!v.sf_waiting&&status(v)!=='Tersedia')))
}
function groups26(rows){
 const groups=new Map();
 for(const v of rows){
  if(!groups.has(v.product_id))groups.set(v.product_id,[]);
  groups.get(v.product_id).push(v)
 }
 const list=[...groups.values()].sort((a,b)=>a[0].name.localeCompare(b[0].name,'id'));
 const units=a=>N(a.reduce((s,v)=>s+Number(v.stock),0));
 return `<div class="row sku24"><small>${N(list.length)} produk · ${N(rows.length)} SKU · ${rows.length&&rows.every(v=>v.sf_waiting)?'Belum dihitung':units(rows)+' unit'}</small>${leader()?`<span class="catalogLinks17"><button class="text" data-manage17>${ico('edit')} Kelola</button><button class="text" data-archives>${ico('archive')} Arsip</button></span>`:''}</div>
 ${ui.q||ui.filter!=='Semua'?'<small class="note26">Total hanya mencakup varian yang sesuai filter.</small>':''}
 <div class="groups26">${list.slice(0,ui.limit).map(a=>{
  const v=a[0],low=a.filter(x=>!x.sf_waiting&&status(x)!=='Tersedia').length,waiting=a.filter(x=>x.sf_waiting).length;
  return `<details class="list" data-family="${esc(v.product_id)}"><summary class="item"><span class="tile blue">${ico('batch')}</span><span class="grow"><b>${esc(v.name)}</b><small>${a.length} varian${waiting?' · '+waiting+' belum selesai':''}${low?` · <span class="amber">${low} perlu dicek</span>`:''}</small></span><b>${waiting===a.length?'—':units(a)+' <em>unit</em>'}</b>${ico('right')}</summary><div></div></details>`
 }).join('')||(noVariant281()?'':empty('Tidak ada produk yang cocok.'))}</div>`+more(list)
}
$('#content').addEventListener('toggle',e=>{
 const el=e.target;
 if(!el.open||!el.dataset.family)return;
 el.lastElementChild.innerHTML=catalogRows26().filter(v=>v.product_id===el.dataset.family).map(v=>stockRow({...v,name:v.label,label:''})).join('')
},true);
function refreshGroups26(){
 const opened=[...document.querySelectorAll('[data-family][open]')].map(e=>e.dataset.family);
 $('#results').innerHTML=results();
 for(const g of document.querySelectorAll('[data-family]'))if(opened.includes(g.dataset.family))g.open=true
}
// The velocity and supply reports use the same 30 WIB calendar days of OUT events.
const rates26={fast:'Fast moving',slow:'Slow moving',idle:'Belum keluar'};
const rate26=(a,r)=>!a.used?'idle':a.used>=r.fast?'fast':'slow';
const rateList26=r=>r.data.items.filter(a=>!a.archived&&(r.rate==='all'||rate26(a,r)===r.rate)&&matches([a.name,a.label,a.sku].join(' '),r.query)).sort((a,b)=>b.used-a.used||a.sku.localeCompare(b.sku));
function speed26(r){
 const rows=r.data.items.filter(a=>!a.archived);
 return `<div class="row rangePlan"><b>Fast mulai dari</b><select aria-label="Ambang fast moving" id="fast26">${[10,30,60,100].map(n=>`<option value="${n}" ${r.fast===n?'selected':''}>${n} unit</option>`).join('')}</select></div>
 <div class="rate26">${Object.entries(rates26).map(([k,name],i)=>`<button data-rate="${k}" class="${['green','amber','violet'][i]}" aria-pressed="${r.rate===k}"><b>${N(rows.filter(a=>rate26(a,r)===k).length)} <em>SKU</em></b>${name}</button>`).join('')}</div>
 <p class="explain25">Unit keluar selama 30 hari sampai ${esc(format25(r.data.today,false))} WIB. Slow moving berarti 1–${r.fast-1} unit. Produk baru bisa terlihat lambat karena riwayatnya masih pendek.</p>
 <div class="row"><h2>${rates26[r.rate]||'Semua SKU aktif'}</h2><button class="text" data-rate="all" ${r.rate==='all'?'disabled':''}>Lihat semua</button></div>
 ${reportList25(r)}`
}
function rateRows26(r){
 const list=rateList26(r),top=list[0]?.used||1;
 return `<div class="list">${list.slice(0,r.cap).map(a=>{
  const rate=rate26(a,r);
  return `<button class="item" data-speed-detail="${a.id}"><span class="grow"><b>${esc(a.name)}</b><small>${join(a.label,a.sku)}</small><small>Stok ${N(a.stock)} unit</small><span class="bar26"><i style="width:${100*a.used/top}%"></i></span></span>
  <span class="end"><b>${N(a.used)} <em>keluar</em></b><small class="${{fast:'green',slow:'amber',idle:'violet'}[rate]}">${rates26[rate]}</small></span></button>`
 }).join('')||empty('Tidak ada SKU yang cocok.')}</div>`+(list.length>r.cap?'<button class="soft wide" data-more-report>Tampilkan lagi</button>':'')
}
function speedCSV26(r){
 csv('Laju-'+r.data.today,[['Per WIB','SKU','Produk','Varian','Stok','Keluar 30 hari','Ambang fast','Laju'],...rateList26(r).map(a=>[dt(r.data.as_of),a.sku,a.name,a.label,a.stock,a.used,r.fast,rates26[rate26(a,r)]])])
}
// Only SKU IDs and requested quantities are stored on this device. No stock mutations.
const qtyOK26=n=>Number.isSafeInteger(n)&&n>0&&n<=999999999;
const key26=()=>pref25().replace('sf25-alerts-','sf26-order-');
function draft26(){
 if(!ui.order26){
  ui.order26=new Map();
  try{
   const data=JSON.parse(localStorage.getItem(key26())||'[]');
   for(const [id,n] of data)if(typeof id==='string'&&qtyOK26(n))ui.order26.set(id,n)
  }catch{ui.temp26=true}
 }
 return ui.order26
}
function save26(){
 const draft=draft26();
 try{
  if(draft.size)localStorage.setItem(key26(),JSON.stringify([...draft]));else localStorage.removeItem(key26());
  ui.temp26=false
 }catch{ui.temp26=true}
 if($('.request26 span+span'))$('.request26 span+span').textContent=N(draft.size)+' SKU'
}
function addOrder26(id){
 const r=ui.report,draft=draft26();
 if(!draft.has(id)){
  const n=suggested25(r).find(x=>x.id===id)?.need||1;
  draft.set(id,n);save26()
 }
 order26(id)
}
const name26=a=>[a.name,a.label].filter(Boolean).join(' · ');
function order26(focus){
 const r=ui.report,items=r.data.items.filter(x=>!x.archived),map=new Map(items.map(a=>[a.id,a])),draft=draft26(),suggest=suggested25(r).filter(a=>a.need);
 const pending=suggest.filter(a=>!draft.has(a.id));
 sheet('Pengajuan restock',`<div class="row order26"><div><small>${N(draft.size)} SKU · draf</small><h2 id="sum26"></h2></div><button class="primary small" id="send26">${ico('share')} WhatsApp</button></div>
 <small class="note26" id="local26"></small>
 <div class="pair controls26"><button class="soft" id="suggest26" ${pending.length?'':'disabled'}>${ico('batch')} Tambah saran (${pending.length})</button><button class="soft" id="add26">${ico('plus')} Pilih SKU</button></div>
 <small>Saran untuk ${r.horizon} hari. Jumlah bisa kamu ubah sebelum dikirim.</small>
 <div id="lines26">${[...draft].map(([id,n],i)=>{
  const a=map.get(id);
  return `<div class="row line"><div class="grow">${a?`<b>${i+1}. ${esc(a.name)}</b><small>${esc(a.label)}</small><small>${esc(a.sku)}</small><small>Stok ${N(a.stock)} · Min. ${N(a.minimum)}</small>`:'<b class="red">SKU tidak aktif</b><small>Hapus sebelum dibagikan.</small>'}</div>
  ${a?`<label class="ask261">Minta (unit)<input aria-label="Ajukan ${esc(a.sku)}" type="number" min="1" max="999999999" inputmode="numeric" data-units="${esc(id)}" value="${n}"></label>`:''}
  <button class="icon" aria-label="Hapus dari daftar" data-drop="${esc(id)}">${ico('close')}</button></div>`
 }).join('')||empty('Pilih SKU atau tambahkan saran restock.','count')}</div>
 ${draft.size?'<div class="row"><button id="clear26" class="text red">Kosongkan draf</button><button class="text" id="csv26">Unduh CSV</button></div>':''}`);
 const values=()=>[...draft].map(([id,n])=>({...map.get(id),n}));
 const total=()=>[...draft.values()].reduce((s,v)=>s+v,0);
 function update(){
  const invalid=$('#lines26 input:invalid')||$('#lines26 .red');
  $('#sum26').textContent=invalid?'Cek jumlah dan SKU':N(total())+' unit';
  $('#local26').textContent=(ui.temp26?'Penyimpanan diblokir. Draf hanya ada selama sesi ini.':'Draf tersimpan di perangkat ini untuk akunmu.')+' Stok tidak berubah.';
  $('#send26').disabled=!!invalid||!draft.size;
  if($('#csv26'))$('#csv26').disabled=!!invalid
 }
 $('#lines26').oninput=e=>{
  const t=e.target,n=t.valueAsNumber;
  if(qtyOK26(n)){draft.set(t.dataset.units,n);save26()}
  update()
 };
 for(const input of document.querySelectorAll('[data-units]')){
  input.required=true;
  input.onblur=()=>{if(!input.validity.valid){input.value=draft.get(input.dataset.units);update();toast('Masukkan jumlah bulat minimal 1. Jumlah sebelumnya dipertahankan.')}}
 }
 for(const b of document.querySelectorAll('[data-drop]'))b.onclick=()=>{draft.delete(b.dataset.drop);save26();order26()};
 $('#add26').onclick=()=>{
  sheet('Pilih SKU',`<button class="text" data-order>‹ Kembali ke pengajuan</button>${search('Cari produk, varian, atau SKU','','choose26')}<div id="matches26"></div>`);
  const show=()=>{
   const list=search27($('#choose26').value,items.filter(a=>!draft.has(a.id)).map(a=>({...a,index:name26(a)+' '+a.sku})));
   $('#matches26').innerHTML=list.slice(0,60).map(a=>`<button class="item" data-request="${a.id}"><span class="grow"><b>${esc(a.name)}</b><small>${join(a.label,a.sku)}</small><small>Stok ${N(a.stock)} unit</small></span>${ico('plus')}</button>`).join('')+(list.length>60?'<small>Ketik lebih spesifik untuk melihat SKU lainnya.</small>':'')||empty('Tidak ada SKU lain yang cocok.')
  };$('#choose26').oninput=show;show()
 };
 $('#suggest26').onclick=()=>{for(const a of pending)draft.set(a.id,a.need);save26();order26()};
 if($('#clear26'))$('#clear26').onclick=()=>{
  sheet('Kosongkan draf?',`<p>${draft.size} SKU akan dihapus dari daftar pengajuan. Stok tetap sama.</p><div class="pair"><button class="soft" data-order>Batal</button><button class="primary" id="confirm26">Kosongkan</button></div>`);
  $('#confirm26').onclick=()=>{draft.clear();save26();order26()}
 };
 if($('#csv26'))$('#csv26').onclick=()=>csv('Pengajuan-'+r.data.today,[['Pengaju','Stok per WIB','SKU','Produk','Varian','Stok','Jumlah diajukan'],...values().map(a=>[role.display_name,dt(r.data.as_of),a.sku,a.name,a.label,a.stock,a.n])]);
 $('#send26').onclick=()=>restockPreview261(values(),{order:true,sender:role.display_name,time:r.data.as_of});
 update();
 if(focus)for(const el of document.querySelectorAll('[data-units]'))if(el.dataset.units===focus)el.scrollIntoView({block:'center'})
}
// Build the WhatsApp text and the on-screen preview from the same fields.
// One SKU is indivisible, even for messages spanning multiple links.
const field261=x=>String(x??'').replace(/\s+/g,' ').trim();
const waLink261='https://wa.me/?text=';
function restockText261(rows,meta){
 const order=!!meta.order,title=order?'Pengajuan restock':'Saran restock';
 const info=[order?'Diajukan oleh '+field261(meta.sender):'Cakupan '+meta.horizon+' hari',
  'Stok per '+dt(meta.time)];
 if(!order&&field261(meta.query))info.push('Pencarian “'+field261(meta.query)+'”');
 const sum=a=>N(a.length)+' SKU · '+N(a.reduce((s,v)=>s+v.n,0))+' unit';
 const total='Total '+sum(rows);
 const items=rows.map((a,i)=>{
  const name=(i+1)+'. '+field261(a.name);
  const variant=field261(a.label),sku='SKU '+field261(a.sku);
  const stock='Stok '+N(a.stock)+' unit';
  const qty=(order?'Diminta ': 'Disarankan ')+N(a.n)+' unit';
  const block=['*'+name+'*',variant,sku,stock,'*'+qty+'*'].filter(Boolean).join('\n');
  return {name,variant,sku,stock,qty,block,n:a.n}
 });
 function format(list,part=''){
  const lines=['*'+title+'*',...info,'*'+total+'*'];
  if(part)lines.push(part);
  if(!list.length)lines.push('Tidak ada SKU yang cocok.');
  return lines.join('\n')+(list.length?'\n\n'+list.map(v=>v.block).join('\n\n'):'')
 }
 const full=format(items),fits=t=>waLink261.length+encodeURIComponent(t).length<=1800;
 const parts=[];
 if(fits(full))parts.push(items);
 else{
  let page=[];
  // Reserve enough room for both page numbers before the final count is known.
  const marker='Bagian '+items.length+'/'+items.length;
  for(const item of items){
   const next=page.concat(item);
   if(page.length&&!fits(format(next,marker))){parts.push(page);page=[]}
   page.push(item)
  }
  if(page.length||!parts.length)parts.push(page)
 }
 const pages=parts.map((list,i)=>{
  const part=parts.length>1?'Bagian '+(i+1)+'/'+parts.length:'';
  const text=format(list,part);
  return {list,part,text,link:fits(text)?waLink261+encodeURIComponent(text):''}
 });
 return {title,info,total,full,pages}
}
function restockPreview261(rows,meta){
 const {title,info,total,full,pages}=restockText261(rows,meta);
 const multi=pages.length>1;
 let index=0;
 sheet('Pratinjau WhatsApp',`<div class="row previewTop261">
 <button class="text" ${meta.order?'data-order':'data-close'}>‹ ${meta.order?'Edit pengajuan':'Kembali ke laporan'}</button>
 <small>${N(rows.length)} SKU</small></div>
 <div id="bubble261" tabindex="0" role="region" aria-label="Pratinjau pesan"></div>
 ${multi?'<div class="row pager261"><button class="text" id="prev26">‹ Sebelumnya</button><small id="page26" aria-live="polite"></small><button class="text" id="next26">Lanjut ›</button></div>':''}
 <small id="help261"></small>
 <div class="actions261"><button class="soft" id="copy26">Salin semua</button><button class="primary" id="wa26">${ico('share')} WhatsApp</button></div>
 <div id="status261" role="status"></div>`);
 const preview=$('#bubble261'),send=$('#wa26'),status=$('#status261');
 function draw(){
  const p=pages[index];
  preview.innerHTML=`<div class="summary261"><b>${esc(title)}</b>${info.map(x=>`<div>${esc(x)}</div>`).join('')}
   <strong>${esc(total)}</strong>${p.part?`<div>${esc(p.part)}</div>`:''}</div>`+
   (p.list.map(a=>`<div class="item261"><b>${esc(a.name)}</b>${a.variant?`<div>${esc(a.variant)}</div>`:''}<div>${esc(a.sku)}</div><div>${esc(a.stock)}</div><strong>${esc(a.qty)}</strong></div>`).join('')||'<div class="item261">Tidak ada SKU yang cocok.</div>');
  preview.scrollTop=0;status.textContent='';
  if(multi){
   $('#page26').textContent=p.part;$('#prev26').disabled=index===0;$('#next26').disabled=index===pages.length-1
  }
  $('#help261').textContent=p.link?(multi?'Kirim tiap bagian secara terpisah atau salin semua sekaligus. Total mencakup seluruh bagian.':'Pilih penerima dan tekan kirim di WhatsApp.'):'Teks terlalu panjang untuk tautan. Salin semua lalu tempel di WhatsApp.';
  send.disabled=!p.link||!p.list.length;
  send.onclick=()=>{if(p.link&&p.list.length)window.open(p.link,'_blank','noopener,noreferrer')}
 }
 if(multi){$('#prev26').onclick=()=>{index--;draw()};$('#next26').onclick=()=>{index++;draw()}}
 $('#copy26').disabled=!rows.length;
 $('#copy26').onclick=async()=>{
  try{await navigator.clipboard.writeText(full);status.textContent='Seluruh teks disalin.'}
  catch{
   if(!status.isConnected)return;
   status.innerHTML='<p>Tekan lama pada teks dan pilih Salin.</p><textarea id="message26" aria-label="Salin seluruh pesan" readonly></textarea>';
   $('#message26').value=full;$('#message26').select()
  }
 };
 draw()
}

function shareReport26(r){
 const d=r.data,when=format25(r.day,r.monthly)+' WIB',asof='Data per '+dt(d.as_of)+(r.query.trim()?' · hasil pencarian “'+Array.from(r.query.trim()).slice(0,90).join('')+'”':'')+(r.view==='speed'&&r.rate!=='all'?' · '+rates26[r.rate]:'');
 if(r.view==='team')return share26('Aktivitas tim',[when,asof,...d.team.map(a=>`• ${a.name} — masuk ${N(a.incoming)}, keluar ${N(a.outgoing)}, hitung ${a.counts}, tinjau ${a.reviews}, pindah ${a.transfers}, atur lokasi ${a.placements}`)]);
 if(r.view==='speed'){
  const rows=rateList26(r);
  return share26('Laju barang',[asof,'Keluar 30 hari · fast mulai '+r.fast+' unit · '+rows.length+' SKU',...rows.map(a=>`• ${name26(a)} (${a.sku}) — ${N(a.used)} keluar · ${rates26[rate26(a,r)]}`)])
 }
 const list=(r.view==='supply'?suggested25(r):d.items).filter(a=>matches(name26(a)+' '+a.sku,r.query));
 if(r.view==='supply')return restockPreview261(list.map(a=>({...a,n:a.need})),{time:d.as_of,horizon:r.horizon,query:r.query});
 const t=totals25(list);
 share26('Laporan stok',[when,asof,`${list.length} SKU · masuk ${N(t.incoming)} · keluar ${N(t.outgoing)} · koreksi ${signed(t.correction)} · saldo akhir ${N(t.end_qty)}`,...list.map(a=>`• ${name26(a)} (${a.sku}) — masuk ${N(a.incoming)}, keluar ${N(a.outgoing)}, koreksi ${signed(a.correction)}, saldo ${N(a.end_qty)}`)])
}
// Bound the encoded WhatsApp link length. Keep whole lines whenever possible.
function chunks26(lines){
 const pages=[];let part='';
 for(const line of lines){
  if(encodeURIComponent(part+'\n'+line).length>1580&&part){pages.push(part);part=''}
  if(encodeURIComponent(line).length>1580){
   let size=0;
   for(const ch of line){
    const n=encodeURIComponent(ch).length;
    if(size+n>1580){pages.push(part);part='';size=0}
    part+=ch;size+=n
   }
  }else part+=(part?'\n':'')+line
 }
 if(part)pages.push(part);
 return pages
}
function share26(title,lines){
 const pages=chunks26(lines),header='*StockFlow · '+title+'*';
 const summary=pages.length>1&&title!=='Aktivitas tim';
 let page=0;
 sheet('Bagikan laporan',`<p>Periksa isi pesan. Pilih penerima dan tekan kirim di WhatsApp.${pages.length>1?' Kirim tiap bagian secara terpisah atau salin semuanya.':''}</p>
 ${summary?'<div class="tabs"><button id="brief26" aria-pressed="false">Ringkasan</button><button id="full26" aria-pressed="true">Per SKU</button></div>':''}
 <textarea readonly aria-label="Pratinjau pesan"  id="message26"></textarea>
 ${pages.length>1?'<div class="row"><button class="text" id="prev26">‹ Sebelumnya</button><small id="page26"></small><button class="text" id="next26">Lanjut ›</button></div>':''}
 <button class="primary wide" id="wa26">${ico('share')} Buka WhatsApp</button><button class="text wide" id="copy26">Salin semua teks</button>`);
 const show=()=>{
  $('#message26').value=header+(pages.length>1?' ('+(page+1)+'/'+pages.length+')':'')+'\n'+pages[page];
  $('#message26').scrollTop=0;
  if(pages.length>1){
   $('#prev26').disabled=!page;$('#next26').disabled=page===pages.length-1;
   $('#page26').textContent=(page+1)+' / '+pages.length
  }
 };
 if(pages.length>1){$('#prev26').onclick=()=>{page--;show()};$('#next26').onclick=()=>{page++;show()}}
 if(summary){
  const toggle=brief=>{
   $('#brief26').setAttribute('aria-pressed',String(brief));
   $('#full26').setAttribute('aria-pressed',String(!brief));
   $('#page26').parentElement.hidden=brief;
   if(brief)$('#message26').value=header+'\n'+lines.slice(0,title==='Laporan stok'?3:2).join('\n');
   else show()
  };
  $('#brief26').onclick=()=>toggle(true);$('#full26').onclick=()=>toggle(false)
 }
 $('#wa26').onclick=()=>window.open('https://wa.me/?text='+encodeURIComponent($('#message26').value),'_blank','noopener,noreferrer');
 $('#copy26').onclick=async e=>{
  const b=e.currentTarget,text=header+'\n'+lines.join('\n');
  try{await navigator.clipboard.writeText(text);b.textContent='Teks disalin ✓'}
  catch{
   if(!b.isConnected)return;
   sheet('Salin teks','<p>Tekan lama pada teks lalu pilih Salin.</p><textarea id="message26" readonly></textarea>');
   $('#message26').value=text;$('#message26').select()
  }
 };
 show()
}
// Print from an isolated page region and keep the existing single-label flow intact.
function cleanPrint26(){
 document.documentElement.classList.remove('printing26');
 $('#paper26')?.remove();$('#size26')?.remove()
}
window.addEventListener('afterprint',cleanPrint26);
dialog.addEventListener('close',cleanPrint26);
function labels26(selected=new Map(),query='',size='a4'){
 const rows=catalogRows26();
 let cap=40;
 sheet('Cetak barcode',`<div class="row"><small>${N(rows.length)} SKU sesuai filter Produk</small><select id="paperType26" aria-label="Ukuran kertas"><option value="a4">A4 · 3 kolom</option><option value="roll">50 × 30 mm</option></select></div>
 <div class="sticky26"><button class="primary wide" id="preview26"></button>${search('Cari SKU atau varian',query,'codes26')}</div>
 <div class="row"><button class="text" id="select26"></button><button class="text" id="reset26">Hapus pilihan</button></div>
 <small id="limit26">Maksimal 216 label sekali cetak.</small><div id="pick26"></div>`);
 $('#paperType26').value=size;
 const filtered=()=>search27(query,rows);
 function update(){
  const n=[...selected.values()].reduce((s,v)=>s+v,0),ok=n>0&&n<=216&&[...selected.values()].every(qtyOK26);
  $('#preview26').disabled=!ok;
  $('#preview26').innerHTML=ico('print')+' Pratinjau · '+(Number.isFinite(n)?N(n):'—')+' label';
  $('#limit26').textContent=n>216?'Kurangi pilihan hingga maksimal 216 label.':selected.size&&!ok?'Isi jumlah bulat minimal 1 untuk setiap SKU.':'Maksimal 216 label sekali cetak.';
  $('#limit26').classList.toggle('red',!!selected.size&&!ok)
 }
 function draw(){
  const list=filtered();
  $('#select26').textContent='Pilih semua ('+N(list.length)+')';
  $('#pick26').innerHTML=list.slice(0,cap).map(a=>`<div class="row line"><label class="grow"><input type="checkbox" data-pick-label="${a.id}" ${selected.has(a.id)?'checked':''}><span class="grow"><b>${esc(a.name)}</b><small>${join(a.label,a.sku)}</small></span></label><input type="number" min="1" max="216" inputmode="numeric" data-copies="${a.id}" aria-label="Jumlah label ${a.sku}" ${selected.has(a.id)?'':'disabled'} value="${selected.get(a.id)??1}"></div>`).join('')||empty('Tidak ada SKU yang cocok.');
  if(list.length>cap){
   $('#pick26').insertAdjacentHTML('beforeend','<button id="extra26" class="soft wide">Tampilkan lagi</button>');
   $('#extra26').onclick=()=>{cap+=40;draw()}
  }
  update()
 }
 $('#codes26').oninput=e=>{query=e.target.value;cap=40;draw()};
 $('#pick26').oninput=e=>{
  const t=e.target,id=t.dataset.pickLabel;
  if(id){
   const qty=t.closest('.row').querySelector('[data-copies]');
   qty.disabled=!t.checked;
   if(t.checked)selected.set(id,qty.valueAsNumber);else selected.delete(id)
  }else if(t.dataset.copies)selected.set(t.dataset.copies,t.valueAsNumber);
  update()
 };
 $('#select26').onclick=()=>{
  const add=filtered().filter(a=>!selected.has(a.id));
  if(add.length+selected.size>216){$('#limit26').textContent='Pilihan melebihi 216 SKU. Persempit pencarian dulu.';$('#limit26').classList.add('red');return}
  for(const a of add)selected.set(a.id,1);
  draw()
 };
 $('#reset26').onclick=()=>{selected.clear();draw()};
 $('#preview26').onclick=()=>{
  const format=$('#paperType26').value,labels=[];
  try{
   for(const [id,n] of selected){
    const a=find(id),canvas=document.createElement('canvas');
    if(!a||a.archived_at)return toast('Pilihan berubah. Tutup dan pilih SKU aktif.');
    JsBarcode(canvas,a.sku,{format:'CODE128',width:4,height:155,margin:48,marginTop:10,marginBottom:8,font:'monospace',fontSize:40,textMargin:12,background:'#fff',lineColor:'#000'});
    const img=canvas.toDataURL();
    for(let i=0;i<n;i++)labels.push({a,img})
   }
  }catch{return toast('Barcode tidak dapat dibuat. Cek SKU dan muat ulang aplikasi.')}
  const card=({a,img})=>`<div class="sticker26"><b>${esc(a.name)}</b><span>${esc(a.label)}</span><img src="${img}" alt="${esc(a.sku)}"></div>`;
  sheet('Pratinjau barcode',`<div class="row"><button class="text" id="back26">‹ Ubah pilihan</button><small>${selected.size} SKU · ${labels.length} label</small></div>
  <button class="primary wide" id="print26">${ico('print')} Cetak · ${format==='a4'?'A4':'50 × 30 mm'}</button><p>Pilih ukuran kertas yang sama di printer. Gunakan skala 100% dan matikan header serta footer. Nama panjang bisa terpotong.</p>
  <div id="previewList26">${[...new Set(labels.map(x=>x.a))].map(a=>`<small>${selected.get(a.id)} ×</small>`+card(labels.find(l=>l.a===a))).join('')}</div>`);
  $('#back26').onclick=()=>labels26(selected,query,format);
  $('#print26').onclick=()=>{
   cleanPrint26();
   const area=document.createElement('section'),style=document.createElement('style'),roll=format==='roll';
   area.id='paper26';area.className=format;
   style.id='size26';style.textContent=roll?'@page {size:50mm 30mm;margin:0}':'@page {size:A4 portrait;margin:9mm}';
   const count=roll?1:24;
   for(let i=0;i<labels.length;i+=count){
    const page=document.createElement('div');page.innerHTML=labels.slice(i,i+count).map(card).join('');area.append(page)
   }
   document.head.append(style);document.body.append(area);document.documentElement.classList.add('printing26');
   try{window.print()}catch{cleanPrint26();toast('Cetak belum didukung. Coba buka di Chrome.')}
  }
 };
 draw()
}

// 2.7 · Exact identifiers take priority. Approximate matches apply only to words.
const fold27=s=>String(s||'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
function typo27(a,b){
 if(a.length<4||Math.abs(a.length-b.length)>1||/\d/.test(a+b))return false;
 if(a.length>b.length)[a,b]=[b,a];
 let i=0;
 while(i<a.length&&a[i]===b[i])i++;
 if(a.length!==b.length)return a.slice(i)===b.slice(i+1);
 return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
function rank27(v,q){
 const a=v.search27||(v.search27=(()=>{
  const words=fold27([v.name,v.label,v.category,places(v)].join(' ')).split(' ');
  return {sku:fold27(v.sku).replace(/ /g,''),words,short:words.map(w=>w.replace(/[aiueo]/g,'')),initials:fold27(v.name).split(' ').map(w=>w[0]).join(''),all:fold27(v.index)}
 })());
 if(q.flat===a.sku)return 0;
 if(/^stf\d+$/.test(q.flat))return a.sku.startsWith(q.flat)?1:Infinity;
 if(a.all.includes(q.text))return 1;
 let score=2;
 for(const part of q.parts){
  if(a.all.includes(part))continue;
  if(/\d/.test(part))return Infinity;
  if((part.length>=2&&a.initials.startsWith(part))||(part.length>=3&&a.short.some(w=>w.startsWith(part))))score+=2;
  else if(a.words.some(w=>typo27(part,w)))score+=4;
  else return Infinity
 }
 return score
}
function search27(q,rows=vs){
 const text=fold27(q);
 if(!text)return String(q||'').trim()?rows.filter(v=>matches(v.index,q)):rows.slice();
 const query={text,flat:text.replace(/ /g,''),parts:text.split(' ')};
 return rows.map(v=>[v,rank27(v,query)]).filter(([,n])=>Number.isFinite(n)).sort((a,b)=>a[1]-b[1]).map(([v])=>v)
}
function stars27(){
 if(!ui.stars27){
  try{ui.stars27=new Set(JSON.parse(localStorage.getItem(pref25()+'-stars')||'[]'))}catch{ui.stars27=new Set()}
 }
 return ui.stars27
}
const favorites27=()=>vs.filter(v=>stars27().has(v.id));
function star27(id){
 const stars=stars27();
 if(stars.has(id))stars.delete(id);else stars.add(id);
 let temp=false;
 try{localStorage.setItem(pref25()+'-stars',JSON.stringify([...stars]))}catch{temp=true}
 if(ui.page==='box'||ui.page==='home')render();
 detail(find(id));toast(temp?'Favorit hanya tersimpan selama sesi ini.':stars.has(id)?'Disimpan di favorit akun ini pada perangkat ini.':'Dihapus dari favorit.')
}
function quickStars27(){
 const a=favorites27();
 if(!a.length)return '';
 return `<section class="stars27"><div class="row"><h2>Favorit</h2><button class="text" data-fav-list>Semua (${a.length}) ${ico('right')}</button></div><div>${a.slice(0,10).map(v=>`<button data-detail="${v.id}"><b>${esc(v.name)}</b><small>${esc(v.label)}</small><strong class="${tone(v)}">${N(v.stock)} unit</strong></button>`).join('')}</div></section>`
}
// Quantity forecasts count normal outbound lines only. A reversal removes its original line.
function usage27(){
 const cancelled=new Set(),out=[];
 return {
  add(m){
   const tag=event27(m);
   if(tag?.op==='VOID')cancelled.add(tag.ref);
   else if(!tag&&m.kind==='OUT')out.push([m.id,m.variant_id,Math.abs(m.delta)])
  },
  totals(){
   const totals=new Map();
   for(const [key,id,n] of out)if(!cancelled.has(key))totals.set(id,(totals.get(id)||0)+n);
   return totals
  }
 }
}
function estimate27(v){
 if(!+v.stock||ui.forecastDay!==wib25())return 0;
 const used=ui.usage27?.get(v.id);
 return used?Math.ceil(30*Number(v.stock)/used):0
}
function critical27(v){const days=estimate27(v);return days>0&&days<=3}
function forecastHint27(v){
 const d=estimate27(v);
 return d?`<small class="${d<=3?'red':''}">${d<=3?'Kritis · ':''}Estimasi habis ${N(d)} hari lagi</small>`:''
}
async function forecast27(){
 const state=ui,today=wib25(),key=today+'-'+(moves[0]?.id||'')+'-'+(moves[0]?.created_at||'');
 if(state.fetching27||state.forecastKey===key&&Date.now()-state.forecastAt<300000)return;
 state.fetching27=true;
 const totals=usage27();
 try{
  const from=iso25(new Date(+day25(today)-29*86400000))+'T00:00:00+07:00',until=shift25({day:today,monthly:false},1)+'T00:00:00+07:00';
  let cursor;
  for(;;){
   let query=db.from('stock_movements').select('id,variant_id,kind,delta,note').gte('created_at',from).lt('created_at',until).in('kind',['IN','OUT']).order('id').limit(500);
   if(cursor)query=query.gt('id',cursor);
   const {data,error}=await query;
   if(ui!==state||!user)return;
   if(error)throw error;
   for(const m of data)totals.add(m);
   if(data.length<500)break;
   const last=data[data.length-1].id;if(!last||last===cursor)throw Error();
   cursor=last
  }
  const first=!state.forecastDay;state.usage27=totals.totals();state.forecastDay=today;state.forecastKey=key;state.forecastAt=Date.now();state.forecastError=false;
  syncBell25(first);
  if(ui.page==='box'&&!dialog.open&&$('#results'))refreshGroups26()
 }catch{state.forecastError=true;state.usage27=null;state.forecastDay=null;if(ui===state&&user)syncBell25()}
 finally{
  state.fetching27=false;
  if(ui===state&&user){
   if($('#critical27'))$('#critical27').innerHTML=criticalBanner27();
   if($('#riskList')&&state.drawRisk27)state.drawRisk27()
  }
 }
}
function criticalBanner27(){
 const list=vs.filter(critical27);
 if(!list.length)return '';
 return `<button class="prompt urgent27" data-alerts>${ico('warn')}<span class="grow">${N(list.length)} SKU diperkirakan habis dalam 3 hari</span>${ico('right')}</button>`
}
function riskText27(){
 const zeros=vs.filter(v=>!Number(v.stock)).length,critical=vs.filter(critical27).length,low=vs.filter(v=>status(v)==='Menipis'&&!critical27(v)).length;
 return `<div class="risk27">${[[zeros,'Habis','red'],[critical,'Kritis','amber'],[low,'Menipis','blue']].map(([n,t,c])=>`<div class="${c}"><b>${N(n)}</b>${t}</div>`).join('')}</div>
 <p>${ui.forecastError?'Estimasi belum termuat. Tekan sinkronisasi untuk mencoba lagi.':ui.forecastDay?'Kritis jika stok diperkirakan habis dalam 3 hari berdasarkan rata-rata keluar 30 hari terakhir (WIB).':'Menghitung estimasi 30 hari…'} Menipis jika stok mencapai batas minimum. Setiap SKU dihitung satu kali.</p>`
}
// The two non-saleable balances use existing warehouse variants. Only the original
// SKU is visible in the saleable catalog. Both sides commit in a single sf23_stock call.
const bucket27=x=>/^\[SF27:(R|D):(STF-\d+)\]$/.exec(x||'');
const marker27=(v,k)=>'[SF27:'+k+':'+v.sku+']';
const ops27={
 RETURN:['Terima retur','Luar gudang','Retur','in','R'],
 DAMAGE:['Barang rusak','Siap jual','Rusak','S','D'],
 FAIL:['Retur rusak','Retur','Rusak','R','D'],
 PASS:['Retur layak jual','Retur','Siap jual','R','S'],
 REPAIR:['Selesai diperbaiki','Rusak','Siap jual','D','S'],
 REMOVE:['Keluarkan barang rusak','Rusak','Luar gudang','D','out'],
 SEND:['Kembalikan retur','Retur','Luar gudang','R','out']
};
function event27(m){
 const t=/^\[SF27:(RETURN|DAMAGE|FAIL|PASS|REPAIR|REMOVE|SEND|VOID):([a-z0-9-]+)\]\s*/i.exec(m.note||'');
 if(!t||t[1]!==t[1].toUpperCase())return null;
 return {op:t[1],ref:t[2],note:m.note.slice(t[0].length)}
}
const isBucket27=v=>!!v?.bucket27;
function inventory27(rows){
 const originals=new Map(rows.map(v=>[v.sku,v]));
 for(const v of rows){
  const key=bucket27(v.label),parent=key&&originals.get(key[2]);
  if(!parent||parent.product_id!==v.product_id||parent===v)continue;
  v.bucket27=key[1];v.parent27=parent.id;
  v.index=parent.index+' '+(key[1]==='R'?'Retur':'Rusak');
  if(!parent.hold27)parent.hold27={};
  parent.hold27[key[1]]=v
 }
}
const ready27=v=>v?.hold27?.R&&v?.hold27?.D;
const holdCount27=(v,k)=>Number(v?.hold27?.[k]?.stock||0);
const held27=v=>holdCount27(v,'R')+holdCount27(v,'D');
const owner27=m=>{const v=find(m.variant_id);return isBucket27(v)?find(v.parent27):v};
const eventName27=m=>{
 const t=event27(m);
 return !t?typeName[m.kind]:t.op==='VOID'?'Pembatalan '+(m.kind==='IN'?'keluar':'masuk'):ops27[t.op][0]
};
function visible27(m){
 const t=event27(m),v=find(m.variant_id);
 if(!t||t.op==='VOID'||!isBucket27(v))return true;
 const [,,,src,dst]=ops27[t.op];
 return src!=='S'&&dst!=='S'&&(src==='in'||src===v.bucket27)
}
function historyLine27(m,full){
 const v=owner27(m),raw=find(m.variant_id),tag=event27(m),bin=raw?.bucket27;
 const desc=tag&&ops27[tag.op],t=tag?'violet':m.kind==='IN'?'green':m.kind==='OUT'?'amber':'blue';
 const bucket=bin==='R'?'Retur':bin==='D'?'Rusak':'Saldo';
 const extra=tag?tag.note:m.note,voided=ui.voids27?.has(m.id);
 return `<button class="item movement27" data-movement="${esc(m.id)}"><span class="tile ${t}">${ico(tag?'moves':paths[m.kind]?m.kind:'count')}</span><span class="grow"><b>${esc(title(v))}</b>
 <small>${join(eventName27(m),v?.label)}</small>${desc?`<small>${desc[1]} → ${desc[2]}</small>`:''}<small>${dt(m.created_at)}</small>${full?`<small>${join(v?.sku,who(m.actor_id))}</small>${extra?`<small class="remark27">${esc(extra)}</small>`:''}`:''}
 ${voided?'<small class="red">Sudah dibatalkan</small>':''}</span><span class="end"><b class="${t}">${signed(m.delta)}</b>${m.balance_after!=null?`<small>${bucket} ${N(m.balance_after)}</small>`:''}${ico('right')}</span></button>`
}
function remember27(rows){
 if(!ui.voids27)ui.voids27=new Set();
 for(const m of rows){const tag=event27(m);if(tag?.op==='VOID')ui.voids27.add(tag.ref)}
}
async function timeline27(v){
 if(!v)return;
 sheet('Riwayat SKU',placeTitle(v)+`<div class="row"><small>Mutasi terbaru dulu</small><button class="text" data-place-history="${v.id}">${ico('pin')} Lokasi ${ico('right')}</button></div><div id="events27"></div><button id="nextEvents27" class="soft wide">Muat lagi</button>`);
 const target=$('#events27'),next=$('#nextEvents27'),ids=[v.id,...Object.values(v.hold27||{}).map(x=>x.id)];
 const seen=new Set();ui.log27=new Map();
 let cursor=0;
 async function more(){
  next.disabled=true;next.textContent='Memuat…';
  try{
   const {data,error}=await db.from('stock_movements').select('*').in('variant_id',ids).order('created_at',{ascending:false}).order('id',{ascending:false}).range(cursor,cursor+49);
   if(!target.isConnected)return;
   if(error)throw error;
   remember27(data);
   cursor+=data.length;
   for(const m of data)if(visible27(m)&&!seen.has(m.id)){
    seen.add(m.id);ui.log27.set(m.id,m);target.insertAdjacentHTML('beforeend',historyLine27(m,true))
   }
   next.hidden=data.length<50;
   if(!seen.size&&next.hidden)target.innerHTML=empty('Belum ada mutasi untuk SKU ini.','history')
  }catch{if(target.isConnected)toast('Riwayat belum termuat. Coba lagi.')}
  finally{next.disabled=false;next.textContent='Muat lagi'}
 }
 next.onclick=more;await more()
}
const undoReason27=(m,v)=>{
 if((m.note||'').startsWith('[SF29]'))return 'Faktur sudah tercatat. Koreksi stok dan komponen lewat opname.';
 if((m.note||'').startsWith('[SF28:'))return 'Transaksi berpasangan. Koreksi semua SKU terkait lewat opname agar stok dan komponen tetap sesuai.';
 if(!leader())return 'Pembatalan di aplikasi tersedia untuk leader.';
 if(!v||v.archived_at)return 'Pulihkan SKU dari arsip lebih dulu.';
 if(!m.id||event27(m)||isBucket27(v)||!['IN','OUT'].includes(m.kind))return 'Hanya transaksi masuk atau keluar biasa yang bisa dibatalkan.';
 if(ui.voids27?.has(m.id))return 'Transaksi ini sudah dibatalkan.';
 if(pendingCount(v.id))return 'Selesaikan opname yang tertunda dulu.';
 if(v.last_verified_at&&+new Date(v.last_verified_at)>=+new Date(m.created_at))return 'Sudah ada opname setelah transaksi ini. Cek stok fisik sebelum mengoreksi.';
 if(!qtyOK26(Math.abs(m.delta)))return 'Jumlah di luar batas transaksi.';
 if(Number(m.delta)>Number(v.stock))return 'Stok tidak cukup untuk membalik transaksi masuk ini.';
 return ''
};
async function movement27(m){
 if(!m)return toast('Perbarui riwayat dulu.');
 const v=owner27(m),tag=event27(m),raw=find(m.variant_id);
 if(!v)return toast('Perbarui katalog dulu.');
 const desc=tag&&ops27[tag.op],note=tag?tag.note:m.note;
 const label=raw.bucket27==='R'?'Retur':raw.bucket27==='D'?'Rusak':'Siap jual';
 sheet('Detail mutasi',placeTitle(v)+`<div class="line"><b>${eventName27(m)} · ${N(Math.abs(m.delta))} unit</b><small>${join(dt(m.created_at),who(m.actor_id))}</small></div>
 ${desc?`<div class="line">${desc[1]} → ${desc[2]}</div>`:''}
 ${m.balance_after!=null?`<div class="line">${label} saat transaksi · ${N(m.balance_after-m.delta)} → ${N(m.balance_after)} unit</div>`:''}
 ${note?`<p>${esc(note)}</p>`:''}
 ${tag?.op==='VOID'?`<small>Referensi mutasi ${esc(tag.ref)}</small>`:`<small>ID mutasi ${esc(m.id)}</small>`}
 <button class="soft wide" data-log="${v.id}">${ico('history')} Semua mutasi SKU</button><div id="undo27"></div>`);
 const panel=$('#undo27');
 if(tag||!['IN','OUT'].includes(m.kind)||isBucket27(raw))return;
 panel.innerHTML='<p>Memeriksa status…</p>';
 try{
  const {data,error}=await db.from('stock_batches').select('request_id').eq('request_id',m.id).limit(1);
  if(!panel.isConnected)return;
  if(error)throw error;
  if(data.length)ui.voids27.add(m.id);
  const blocked=ui.voids27.has(m.id)?'Transaksi ini sudah dibatalkan.':undoReason27(m,v);
  if(blocked){panel.innerHTML=`<p>${esc(blocked)}</p>`;return}
  panel.innerHTML='<button class="text wide danger24" id="reverse27">Batalkan transaksi SKU ini</button>';
  $('#reverse27').onclick=()=>special27(v,'VOID',m)
 }catch{panel.innerHTML='<p>Status pembatalan belum termuat. Buka kembali mutasi ini.</p>'}
}
function holds27(){
 const sum=k=>N(vs.reduce((s,v)=>s+holdCount27(v,k),0));
 sheet('Retur & rusak',`<div class="totals27"><div><small>Retur menunggu cek</small><b>${sum('R')} unit</b></div><div><small>Barang rusak</small><b>${sum('D')} unit</b></div></div>
 <p>Di luar stok siap jual. Pilih barang untuk mencatat retur, kerusakan, atau hasil pemeriksaan.</p>
 ${search('Cari nama, varian, atau SKU','','holdQuery27')}<div id="queue27"></div>`);
 let cap=40;
 function draw(){
  const list=search27($('#holdQuery27').value);
  if(!$('#holdQuery27').value.trim())list.sort((a,b)=>held27(b)-held27(a));
  $('#queue27').innerHTML=list.slice(0,cap).map(v=>stockRow(v,'data-hold',`<span class="end"><b>${N(holdCount27(v,'R'))} retur</b><small class="amber">${N(holdCount27(v,'D'))} rusak</small></span>`)).join('')||empty('SKU tidak ditemukan.');
  if(list.length>cap){$('#queue27').insertAdjacentHTML('beforeend','<button class="soft wide" id="moreHold27">Tampilkan lagi</button>');$('#moreHold27').onclick=()=>{cap+=40;draw()}}
 }
 $('#holdQuery27').oninput=()=>{cap=40;draw()};draw()
}
function hold27(v){
 if(!v||v.archived_at||isBucket27(v))return;
 const ready=ready27(v);
 sheet('Retur & rusak',placeTitle(v)+`<div class="totals27"><div><small>Retur menunggu cek</small><b>${N(holdCount27(v,'R'))} unit</b></div><div><small>Barang rusak</small><b>${N(holdCount27(v,'D'))} unit</b></div></div>`+
 (ready?`<p>Retur dari pelanggan masuk ke karantina sampai diperiksa. Barang rusak dari rak langsung mengurangi stok siap jual.</p>${Object.entries(ops27).filter(([,a])=>a[3]==='in'||(a[3]==='S'?v.stock:holdCount27(v,a[3]))>0).map(([code,a])=>`<button class="menu" data-op27="${code}" data-target="${v.id}">${ico(code==='DAMAGE'?'warn':'moves')}<span>${a[0]}<small>${a[1]} → ${a[2]}</small></span>${ico('right')}</button>`).join('')}`:
 `<p>Aktifkan sekali untuk varian ini. StockFlow membuat dua SKU internal di database tim untuk memisahkan retur dan barang rusak. Stok siap jual tetap sama.</p>
 <p>Gunakan StockFlow 2.7 atau lebih baru di semua perangkat agar SKU internal tidak tampil sebagai stok jual.</p>
 ${leader()?'<button class="primary wide" id="enable27">Aktifkan karantina</button>':'<p>Minta leader mengaktifkan karantina untuk SKU ini.</p>'}`)+
 `<button class="text wide" data-log="${v.id}">Riwayat SKU</button>`);
 if($('#enable27'))$('#enable27').onclick=()=>run(async()=>{
  if(!leader()||!/^STF-\d+$/.test(v.sku))throw Error('Cek SKU dan hak akses leader.');
  const actor=user.id;
  try{
   for(const k of ['R','D'])if(!v.hold27?.[k]&&user?.id===actor){
    await rpc('create_variant',{p_product_id:v.product_id,p_label:marker27(v,k),p_location:k==='R'?'Karantina retur':'Barang rusak',p_minimum:0})
   }
  }finally{if(user?.id===actor){await load();hold27(find(v.id))}}
 })
}
// Reuse the original movement UUID as the unique batch key. The existing stock
// RPC locks that key, checks the actor and plan, then updates both balances atomically.
function special27(v,op,m){
 const reverse=op==='VOID';
 if(reverse&&undoReason27(m,v))return toast(undoReason27(m,v));
 const [heading,from,to,src,dst]=reverse?['Batalkan '+typeName[m.kind].toLowerCase(),m.delta>0?'Siap jual':'Pembalik',m.delta>0?'Pembalik':'Siap jual',m.delta>0?'S':'in',m.delta>0?'out':'S']:ops27[op];
 const buckets={R:v.hold27?.R,D:v.hold27?.D,S:v},sale=src==='S'||dst==='S',incoming=dst==='S';
 if(!reverse&&!ready27(v))return;
 const zones=zoneList(v);
 if(incoming&&loose(v)===0)zones.unshift(['',0]);
 const hasZones=sale&&detailed(v);
 const fixed=reverse?Math.abs(m.delta):null;
 sheet(heading,placeTitle(v)+`<p>${reverse?`Hanya baris SKU ini yang dibalik. Mutasi asli ${dt(m.created_at)} dan alasannya tetap di riwayat.${hasZones?' Pilih rak fisik yang akan dikoreksi.':''}`:`${from} → ${to}`}</p>
 <form id="special27">
 <label>Jumlah unit<input name="n" type="number" min="1" max="999999999" required inputmode="numeric" value="${fixed||1}" ${reverse?'readonly':''}></label>
 ${hasZones?`<label>Lokasi ${incoming?'tujuan':'asal'}<select name="zone"><option disabled ${zones.length!==1?'selected':''} value="-">Pilih lokasi</option>${optionsFor(zones)}</select></label>`:''}
 <label>${reverse?'Alasan pembatalan':'Catatan'}<input name="reason" maxlength="168" required placeholder="${reverse?'Contoh, salah input jumlah':'Alasan atau nomor referensi'}"></label>
 <div id="impact27" class="impact27"></div><button class="primary wide">Tinjau ${reverse?'pembatalan':'perubahan'}</button></form>`);
 const f=$('#special27'),qty=()=>fixed||f.elements.n.valueAsNumber;
 function summary(){
  const n=qty();
  if(!qtyOK26(n))return 'Masukkan jumlah unit yang valid.';
  const line=(name,b,sign)=>`<div class="row"><span>${name}</span><b>${N(b.stock)} → ${N(Number(b.stock)+sign*n)}</b></div>`;
  return (buckets[src]?line(from,buckets[src],-1):'')+(buckets[dst]?line(to,buckets[dst],1):'')+(!sale?'<small>Stok siap jual tetap sama.</small>':'')
 }
 f.oninput=()=>{$('#impact27').innerHTML=summary()};f.oninput();
 f.onsubmit=e=>{
  e.preventDefault();
  const n=qty(),reason=f.elements.reason.value.trim();
  if(!reason||!qtyOK26(n))return toast('Cek jumlah dan isi catatan.');
  if(buckets[src]&&n>buckets[src].stock)return toast('Stok '+from.toLowerCase()+' tidak cukup.');
  if(hasZones&&f.elements.zone.selectedIndex<1)return toast('Pilih lokasi dulu.');
  const items=[];
  for(const [key,kind] of [[src,'OUT'],[dst,'IN']]){
   const b=buckets[key];if(!b)continue;
   const item={variant_id:b.id,qty:n,kind};
   if(key==='S'&&hasZones){
    item.zone=f.elements.zone.value;item.rev=v.sf_rev;
    if(!incoming&&n>(item.zone?v.sf_bins[item.zone]:loose(v)))return toast('Unit di lokasi ini tidak cukup. Cek posisi barang dulu.')
   }
   items.push(item)
  }
  const zone=hasZones?zoneName(f.elements.zone.value):'';
  const note=`[SF27:${op}:${reverse?m.id:v.id}] ${reason}`;
  const payload={action27:op,sku:v.sku,at:m?.created_at,items,note,id:reverse?m.id:crypto.randomUUID(),heading,zone};
  review27(payload,false,summary())
 }
}
function review27(data,retry=false,impact=''){
 if(!data)return;
 const k=data.action27,tag=event27(data),v=vs.find(v=>v.sku===data.sku);
 if(k==='VOID'&&!leader())return toast('Pembatalan hanya tersedia untuk leader.');
 if(!retry&&(getPending()||sessionStorage.getItem('stockflow_pending_bulk')))return toast('Selesaikan transaksi tertunda dulu.');
 sheet(retry?'Transaksi tertunda':'Konfirmasi',`<div class="who"><b>${esc(data.heading)} · ${N(data.items[0].qty)} unit</b><small>${join(v?.name,v?.label,data.sku,data.zone)}</small></div>
 ${impact?`<div class="impact27">${impact}</div>`:data.items.map(i=>`<div class="line">${esc(({R:'Retur',D:'Rusak'})[find(i.variant_id)?.bucket27]||'Siap jual')} ${signed(i.kind==='IN'?i.qty:-i.qty)} unit</div>`).join('')}
 <p>${esc(tag?.note||data.note)}</p>${retry?'<small>Gunakan ID transaksi yang sama agar stok tidak berubah dua kali.</small>':''}
 <button class="primary wide" id="apply27">${retry?'Coba lagi':k==='VOID'?'Konfirmasi pembatalan':'Simpan perubahan'}</button><button class="text wide" data-close>Tutup</button>`);
 $('#apply27').onclick=()=>run(async()=>{
  const key=pendingKey(),actor=user.id;
  if(!retry&&getPending())throw Error('Selesaikan transaksi tertunda dulu.');
  if(!retry){
   // A sheet can stay open while another teammate changes the same SKU.
   const ids=[...new Set([v.id,...data.items.map(i=>i.variant_id)])];
   const {data:latest,error}=await db.from('variants').select('id,stock,sf_rev,last_verified_at,archived_at').in('id',ids);
   if(error)throw error;
   let stale=latest.length!==ids.length||latest.some(a=>{
    const old=find(a.id);
    return !old||a.archived_at||a.stock!==old.stock||a.sf_rev!==old.sf_rev||a.last_verified_at!==old.last_verified_at
   });
   if(k==='VOID'){
    const check=await db.from('stock_counts').select('id').eq('variant_id',v.id).eq('status','pending').limit(1);
    if(check.error)throw check.error;
    if(check.data.length)stale=true
   }
   if(user?.id!==actor)return;
   if(stale){closeSheet();await load();throw Error('Stok, lokasi, atau opname berubah. Tinjau ulang SKU ini.')}
   if(getPending())throw Error('Selesaikan transaksi tertunda dulu.');
   localStorage.setItem(key,JSON.stringify(data))
  }
  try{
   await rpc('sf23_stock',{p_items:data.items,p_request_id:data.id,p_note:data.note})
  }catch(err){
   if(user?.id!==actor)return;
   if(err.code==='P0001'||err.code==='23514'||err.code==='23505'){
    localStorage.removeItem(key);showPending();closeSheet();await load().catch(()=>{});
    if(k==='VOID'&&/ID transaksi|Request ID/.test(err.message))throw Error('Transaksi sudah dibatalkan. Periksa riwayat.');
    throw err
   }
   showPending();closeSheet();throw Error('Hasil belum pasti. Tinjau transaksi tertunda sebelum melanjutkan.')
  }
  if(user?.id!==actor)return;
  if(getPending()?.id===data.id)localStorage.removeItem(key);
  showPending();go('history');await saved(k==='VOID'?'Pembatalan tercatat. Transaksi asli tetap ada.':'Perubahan karantina tersimpan.')
 })
}

function render(){
 document.querySelector("#content").classList.toggle('dashboard',ui.page==='home');
 document.querySelectorAll('#nav button').forEach(b=>b.setAttribute('aria-current',ui.page===b.dataset.go||(ui.page==='report'&&b.dataset.go==='history')?'page':'false'));
 $('#content').innerHTML=({home,report:reportPage25,box:catalog,moves:movesPage,count:countPage,history:()=>head('Riwayat',`<button class="text" data-report="balance">${ico('graph')} Laporan</button>`)+`<button class="launch272" data-history29>${ico('scan')}<span class="grow">Cek nomor faktur</span>${ico('right')}</button>`+search('Cari SKU, petugas, atau catatan',ui.q)+tabs('filter',['Semua','Masuk','Keluar','Koreksi'].map(x=>[x,x]),ui.filter)+'<div id="results">'+results()+'</div>'})[ui.page]();
}
function go(page){
 if(page==='box'&&ui.grouped===undefined)ui.grouped=active16().some(x=>info28(x).body||info28(x).cap);
 closeSheet();ui.bulk=false;ui.page=page==='risk'?'box':page;ui.filter=page==='risk'?'Perhatian':'Semua';
 ui.q='';ui.favOnly=false;ui.limit=40;ui.countFilter='pending';render();window.scrollTo(0,0)
}
$('#content').oninput=e=>{
 const t=e.target;
 if(t.id==='query25'){ui.report.query=t.value;ui.report.cap=35;$('#list25').innerHTML=reportRows25(ui.report)}
 if(t.dataset.physical)updatePhysical(t);
 if(t.id==='bulkQuery'){ui.bulkQuery=t.value;ui.bulkLimit=35;$('#bulkResults').innerHTML=bulkRows()}
 if(t.id==='query'){ui.q=t.value;ui.limit=40;$('#results').innerHTML=results()}
 if(t.id==='note')ui.note=t.value;
 if(t.dataset.zone)ui.zones[t.dataset.zone]=t.value;
 if(t.dataset.qty)ui.cart[t.dataset.qty]=t.value
};
document.addEventListener('click',e=>{
 const b=e.target.closest('button');if(!b||busy||!role)return;
 const d=b.dataset,k=Object.keys(d)[0],v=d[k];
 switch(k){
 case 'scan29':scanHome29();break;
 case 'history29':history29();break;
 case 'go':go(v);break;
 case 'open272':open272(v);break;
 case 'import272':import272();break;
 case 'enable272':setup272();break;
 case 'fix272':change272(+v,false);break;
 case 'del272':change272(+v,true);break;
 case 'peek272':peek272(v);break;
 case 'team271':team271();break;
 case 'setup271':teamSetup271();break;
 case 'pass271':password271();break;
 case 'device271':shortcut271();break;
 case 'member271':member271(v);break;
 case 'switch271':status271(v);break;
 case 'edit271':profileForm271(v);break;
 case 'create271':profileForm271();break;
  case 'star':star27(v);break;
 case 'favList':go('box');ui.favOnly=true;render();break;
 case 'favorites':ui.favOnly=!ui.favOnly;ui.limit=40;render();break;
 case 'log':timeline27(find(v));break;
 case 'movement':movement27(ui.log27?.get(v)||moves.find(m=>m.id===v));break;
 case 'holds':holds27();break;
 case 'hold':hold27(find(v));break;
 case 'op27':special27(find(d.target),v);break;
 case 'grouped':ui.grouped=!ui.grouped;ui.limit=40;render();break;
 case 'rate':ui.report.rate=v;ui.report.cap=35;render();break;
 case 'speedDetail':{
  const r=ui.report,a=r.data.items.find(a=>a.id===v);
  if(a)sheet(rates26[rate26(a,r)],`<div class="who"><b>${esc(a.name)}</b><small>${join(a.label,a.sku)}</small></div>${[['Keluar 30 hari',N(a.used)+' unit'],['Rata-rata',N(Math.round(a.used/30*100)/100)+' unit/hari'],['Stok',N(a.stock)+' unit']].map(([k,x])=>`<div class="row line"><span>${k}</span><b>${x}</b></div>`).join('')}<button class="soft wide" data-detail="${v}">Lihat produk</button>`);
  break
 }
 case 'shareReport':shareReport26(ui.report);break;
 case 'order':order26();break;
 case 'request':addOrder26(v);break;
 case 'labels':labels26();break;

 case 'alerts':alerts25();break;
 case 'report':open25(v);break;
 case 'reportTab':reportTab25(v);break;
 case 'reloadReport':fetch25();break;
 case 'downloadReport':download25(ui.report);break;
 case 'skuReport':skuReport25(v);break;
 case 'shift':changeDate25(shift25(ui.report,Number(v)));break;
 case 'slot':ui.report.slot=Number(v);$('#plotPanel').innerHTML=graph25(ui.report);break;
 case 'moreReport':ui.report.cap+=35;$('#list25').innerHTML=reportRows25(ui.report);break;
 case 'close':closeSheet();break;
 case 'themeSwitch':{const theme=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=theme;localStorage.setItem('sf-theme',theme);account();break}
 case 'install':if(installPrompt){closeSheet();installPrompt.prompt();installPrompt=null}else sheet('Pasang di Android','<p>Buka StockFlow di Chrome, ketuk menu ⋮ lalu pilih Tambahkan ke layar utama. Pilih Instal jika tersedia.</p>');break;
 case 'export':exportStock();closeSheet();break;
 case 'template':csv('contoh-katalog',[['Produk','Varian','Kategori','Lokasi','Minimum'],['Toples','Biru / 5L','Wadah','A-01',5]]);break;
 case 'logout':run(async()=>{const {error}=await db.auth.signOut({scope:'local'});if(error)throw error;signedOut()});break;
 case 'lookup':go('box');$('#query').focus();break;
 case 'quick':if(v==='count'){go('count');pick('count')}else{if(entries().length&&v!=='batch'&&ui.kind!==v){go('moves');toast('Selesaikan transaksi sebelumnya lebih dulu.');break}if(!entries().length)ui.kind=v==='batch'?'OUT':v;go('moves');pick('moves')}break;
 case 'stock':go('box');ui.filter=v;render();break;
 case 'filter':ui.filter=v;ui.limit=40;render();break;
 case 'more':ui.limit+=40;if(ui.grouped&&ui.page==='box')refreshGroups26();else $('#results').innerHTML=results();break;
 case 'barcode':showBarcode(find(v));break;
 case 'scan':scan24();break;
 case 'manage17':open17();break;
 case 'delete17':open17(()=>fetchPlan17('delete',[v],()=>{const x=find(v);if(x&&!x.archived_at)editItem(x);else manage17()}));break;
 case 'archives':if(leader())showArchive();break;
 case 'archive':if(leader())archiveItem(find(v));break;
 case 'relocate2915':if(leader())open2915(find(v));break;
 case 'edit':if(leader())editItem(find(v));break;
 case 'bulk':ui.bulk=true;render();window.scrollTo(0,0);break;
 case 'endBulk':ui.bulk=false;render();window.scrollTo(0,0);break;
 case 'bulkMore':ui.bulkLimit+=35;$('#bulkResults').innerHTML=bulkRows();break;
 case 'clearBulk':if(draftRows().length){
  sheet('Kosongkan draf?',`<p>${draftRows().length} hasil hitung yang belum diajukan akan dihapus dari draf ini.</p><div class="pair"><button class="soft" data-close>Batal</button><button class="primary" id="clearPhysical">Reset</button></div>`);
  $('#clearPhysical').onclick=()=>{resetPhysical();closeSheet();render()}
 }else{resetPhysical();render()}break;
 case 'checkBulk':reviewBulk();break;
 case 'omit':delete ui.physical[v];ui.batchRequest=null;render();if(draftRows().length)reviewBulk();else closeSheet();break;
 case 'locate':locationEditor(find(v));break;
 case 'transfer':transferForm(find(v));break;
 case 'placeHistory':locationHistory(find(v));break;
 case 'reopen16':reopen16(find(v));break;
 case 'detail':detail(find(v));break;
 case 'in':case 'out':{
  const dest=k.toUpperCase();
  if(entries().length&&ui.kind!==dest)return toast('Selesaikan transaksi sebelumnya di menu Transaksi.');
  ui.kind=dest;go('moves');addCart(v);break}
 case 'map28':map28(v);break;
 case 'pack28':convert28(find(v));break;
 case 'kind':if(ui.kind!==v){ui.zones={};ui.cap28={}}ui.kind=v;render();break;
 case 'paste':pasteList();break;
 case 'picker':pick('moves');break;
 case 'pick':addCart(v);break;
 case 'remove':delete ui.cap28[v];delete ui.zones[v];delete ui.cart[v];render();break;
 case 'dec':case 'inc':ui.cart[v]=Math.min(999999999,Math.max(1,(Number(ui.cart[v])||0)+(k==='inc'?1:-1)));render();break;
 case 'retry':review(getPending());break;
 case 'legacy':{try{const a=JSON.parse(sessionStorage.getItem('stockflow_pending_bulk'));review({items:a.p_items,bulk:true,legacy:true,note:a.p_note,id:a.p_request_id})}catch{toast('Cek riwayat batch lama.')}break}
 case 'start':pick('count');break;
 case 'count':countForm(find(v));break;
 case 'counts':ui.countFilter=v;render();break;
 case 'yes':case 'no':if(leader())decide(v,k==='yes');break;
 case 'add':if(leader())add();break;
 case 'new':if(leader())productForm();break;
 case 'variants':if(leader())variantForm();break;
 case 'progress16':queue16();break;
 case 'import':if(leader())importForm();break;
 }
 if(b.id==='review')review();
 if(b.id==='account')account();
 if(b.id==='refresh'){void checkAccess271();if(ui.page==='report')fetch25();load().catch(()=>toast('Gagal memperbarui stok.'))}
});
async function rpc(name,args){const r=await db.rpc(name,args);if(r.error)throw r.error;return r.data}
async function run(fn){
 if(busy)return;busy=true;$('#warning').textContent='';document.body.classList.add('busy');
 try{await fn()}catch(e){toast(e.message||'Gagal menyimpan. Cek riwayat sebelum mengulang.')}
 finally{busy=false;document.body.classList.remove('busy')}
}
async function saved(msg){
 closeSheet();
 try{await load();toast(msg)}catch{toast(msg+' Muat ulang untuk memperbarui tampilan.')}
}
async function listAll(table,key,status){
 let rows=[];
 for(;;){
  let query=db.from(table).select('*');if(status)query=query.eq('status',status);
  const {data,error}=await query.order(key).range(rows.length,rows.length+499);
  if(error)throw error;rows.push(...data);if(data.length<500)return rows
 }
}
async function load(auto=false){
 if(!user||!role)return;
 const n=++request;$('#refresh').classList.add('spin');
 try{
  const [p,v,m,c,t,pending]=await Promise.all([listAll('products','id'),listAll('variants','sku'),db.from('stock_movements').select('*').order('created_at',{ascending:false}).limit(200),db.from('stock_counts').select('*').neq('status','pending').order('counted_at',{ascending:false}).limit(200),db.from('profiles').select('user_id,display_name'),listAll('stock_counts','id','pending')]);
  if(n!==request||(auto&&(ui.bulk||dialog.open)))return;
  for(const result of [m,c,t])if(result.error)throw result.error;
  products=p.map(product281).sort((a,b)=>a.name.localeCompare(b.name,'id'));const map=new Map(products.map(a=>[a.id,a]));
  vs=v.map(a=>{const product=map.get(a.product_id);return {...a,attrs281:product?.attrs281,part281:product?.part281,raw281:product?.raw281,name:product?.name||'Produk',category:product?.category||'',index:[a.sku,a.label,places(a),product?.name,product?.category].join(' ')}});
  inventory27(vs);byId=new Map(vs.map(a=>[a.id,a]));vs=vs.filter(a=>!a.sf_waiting&&!a.archived_at&&!isBucket27(a));remember27(m.data);moves=m.data.filter(visible27);counts=pending.sort((a,b)=>b.counted_at.localeCompare(a.counted_at)).concat(c.data);names=new Map(t.data.map(a=>[a.user_id,a.display_name]));
  stamp=new Date().toLocaleTimeString('id-ID',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit'})+' WIB';
  $('#network').hidden=true;syncBell25();void forecast27();void signal272();
  if(auto&&ui.page==='report')return;
  if(auto&&(dialog.open||ui.bulk))return;
  if(auto&&ui.page==='box'&&ui.grouped&&$('#results'))refreshGroups26();
  else if(auto&&$('#results'))$('#results').innerHTML=results();
  else if(!auto||ui.page!=='moves')render()
 }catch(e){if(n===request){$('#network').hidden=false;$('#network').textContent='Stok belum diperbarui. Periksa jaringan dan tekan tombol sinkronisasi.'}throw e}
 finally{if(n===request)$('#refresh').classList.remove('spin')}
}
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
    label.classList.toggle('good', settings.external.email !== false);label.textContent = settings.external.email === false
      ? 'Login email dinonaktifkan oleh pengelola proyek.'
      : 'Layanan login terhubung';
  } catch {
    label.textContent = 'Koneksi belum terverifikasi. Coba masuk atau muat ulang.';
  } finally { clearTimeout(timer); }
}
// StockFlow 2.7.1. Passwords are passed to Supabase only. Login by email remains available.
const username271=s=>/^[a-z0-9][a-z0-9._-]{2,23}$/.test(s);
const norm271=x=>String(x||'').trim().toLowerCase();
const aliasKey271=()=> 'sf271-device-'+new URL(window.STOCKFLOW_CONFIG.url).hostname;
function device271(){
 try{return JSON.parse(localStorage.getItem(aliasKey271())||'null')}catch{return null}
}
const messages271={
 login:'Username atau kata sandi salah, akun tidak aktif, atau terlalu banyak percobaan. Coba lagi dalam 5 menit.',
 access:'Akses leader diperlukan. Muat ulang halaman.',
 duplicate:'Username sudah dipakai. Pilih yang lain.',
 invalid:'Periksa data yang diisi.',password:'Pilih kata sandi yang lebih kuat, minimal 10 karakter dan maksimal 72 byte.',
 conflict:'Data atau akses berubah. Buka ulang daftar anggota.',
 limit:'Terlalu banyak percobaan. Coba lagi nanti.',
 schema:'Manajemen tim belum aktif. Gunakan email lama atau hubungi leader.',
 create:'Akun belum bisa dibuat. Periksa aturan kata sandi Supabase.',
 save:'Status belum terkonfirmasi. Periksa daftar tim sebelum mengulang.',
 network:'Koneksi layanan tim bermasalah. Periksa jaringan atau masuk dengan email lama.'
};
function error271(k){return Object.assign(Error(messages271[k]||messages271.network),{sf271:true,code271:k})}
async function teamCall271(body){
 const cfg=window.STOCKFLOW_CONFIG,headers={'Content-Type':'application/json',apikey:cfg.anonKey.trim()};
 if(body.action==='create'||body.action==='edit'){
  if(!leader())throw error271('access');
  const {data,error}=await db.auth.getSession();
  if(error||!data.session?.access_token||user?.id!==data.session.user.id)throw error271('access');
  headers.Authorization='Bearer '+data.session.access_token
 }
 const token=new AbortController(),timer=setTimeout(()=>token.abort(),body.action==='ping'?7000:25000);
 try{
  const res=await fetch(projectOrigin(cfg.url)+'/functions/v1/stockflow-team',{method:'POST',headers,body:JSON.stringify(body),credentials:'omit',redirect:'error',cache:'no-store',signal:token.signal});
  let data={};try{data=await res.json()}catch{}
  if(res.status===404||res.status===401&&data.error!=='login')throw error271('schema');
  if(res.status===429)throw error271('limit');
  if(!res.ok||data.error)throw error271(Object.prototype.hasOwnProperty.call(messages271,data.error)?data.error:'network');
  return data
 }catch(e){if(e.sf271)throw e;throw error271(body.action==='create'||body.action==='edit'?'save':'network')}
 finally{clearTimeout(timer)}
}
async function login271(raw,password){
 const key=raw.trim(),username=norm271(key);
 const direct=email=>db.auth.signInWithPassword({email,password});
 if(key.includes('@'))return direct(key);
 if(!username271(username))throw Object.assign(Error('Masukkan username 3–24 karakter atau email akun lama.'),{sf271:true});
 const remembered=device271();
 if(remembered?.username===username&&remembered.email){
  // A device shortcut never takes precedence over the project's username service.
  try{
   if(!(await teamCall271({action:'ping'})).ready)return direct(remembered.email)
  }catch(e){if(e.code271==='schema'||e.code271==='network')return direct(remembered.email);throw e}
 }
 const result=await teamCall271({action:'login',username,password});
 if(!result.access_token||!result.refresh_token)throw error271('schema');
 return db.auth.setSession({access_token:result.access_token,refresh_token:result.refresh_token})
}
const nameInput271=(v='')=>`<label>Username<input name="handle" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="contoh.andi" value="${esc(v||'')}" maxlength="24" required></label><small>3–24 karakter. Awali dengan huruf atau angka. Boleh pakai titik, garis bawah, atau tanda hubung.</small>`;
function shortcut271(){
 if(!user?.email||role.sf_username)return;
 const item=device271(),mine=item?.email===user.email;
 sheet('Username di HP ini',`<p>Selama login tim belum aktif, gunakan nama pendek untuk masuk ke akun email lama di browser ini.</p>
 <form id="device271">${nameInput271(mine?item.username:'')}
 <p>Browser menyimpan username dan email akunmu di perangkat ini. Kata sandi tetap harus diketik. Gunakan hanya di HP pribadi.</p>
 ${item&&!mine?'<p>Jika disimpan, pintasan akun lain di browser ini akan diganti.</p>':''}
 <button class="primary wide">Simpan di HP ini</button></form>
 ${mine?'<button class="text wide" id="forget271">Hapus pintasan</button>':''}`);
 $('#device271').onsubmit=e=>{
  e.preventDefault();const username=norm271(e.target.elements.handle.value);
  if(!username271(username))return toast('Cek format username.');
  try{localStorage.setItem(aliasKey271(),JSON.stringify({email:user.email,username}));closeSheet();toast('Pintasan login tersimpan di perangkat ini.')}catch{toast('Penyimpanan browser tidak tersedia.')}
 };
 if($('#forget271'))$('#forget271').onclick=()=>{localStorage.removeItem(aliasKey271());account()}
}
function teamSetup271(){
 if(!leader())return;
 const root='https://supabase.com/dashboard/project/'+new URL(window.STOCKFLOW_CONFIG.url).hostname.split('.')[0];
 const step=(i,title,desc,url,file,button)=>`<section class="step271"><b>${i}. ${title}</b><p>${desc}</p><div class="pair"><button class="soft" data-code271="${file}">Salin kode</button><a class="soft" href="${root+url}" target="_blank" rel="noopener noreferrer">${button} ${ico('arrow')}</a></div></section>`;
 sheet('Aktifkan tim',`<button class="text" data-team271>‹ Daftar anggota</button>
 <p>Satu kali untuk proyek Supabase gudang. Masuk dengan akun pemilik proyek. Jangan tempel kunci admin di aplikasi.</p>
 ${step(1,'Siapkan database','Tempel SQL di kueri baru, lalu tekan Run. Akun lama tetap aktif.','/sql/new','stockflow-2.7.1.sql','SQL Editor')}
 ${step(2,'Pasang layanan akun','Pilih Deploy a new function → Via Editor. Beri nama <strong>stockflow-team</strong>, ganti isi index.ts dengan kode ini, lalu deploy.','/functions','stockflow-team.ts','Functions')}
 <div class="step271"><b>3. Periksa login</b><p>Di pengaturan fungsi <strong>stockflow-team</strong> saja, pastikan “Verify JWT with legacy secret” nonaktif agar halaman masuk bisa menghubunginya. Kode fungsi memeriksa sesi dan peran leader untuk perubahan akun.</p></div>
 <button class="primary wide" data-team271>${ico('refresh')} Cek aktivasi</button>`);
 for(const b of document.querySelectorAll('[data-code271]'))b.onclick=async()=>{
  b.disabled=true;
  try{
   const response=await fetch('./'+b.dataset.code271+'?v=271',{cache:'no-store'}),text=await response.text();
   if(!response.ok||!(/^(--|\/\/) StockFlow 2\.7\.1 \|/.test(text)))throw Error();
   if(!b.isConnected)return;
   try{await navigator.clipboard.writeText(text);b.textContent='Tersalin ✓'}
   catch{sheet('Salin kode',`<p>Tekan lama teks, pilih semua, lalu salin.</p><textarea id="code271" rows="8" readonly></textarea><button class="soft wide" data-setup271>Kembali</button>`);$('#code271').value=text;$('#code271').select()}
  }catch{toast('Kode belum termuat. Muat ulang dan coba lagi.')}
  finally{b.disabled=false}
 }
}
async function team271(message=''){
 if(!leader())return;
 sheet('Manajemen tim','<div id="list271"><p>Memuat anggota…</p></div>');
 const el=$('#list271');
 try{
  const resp=await db.from('profiles').select('*').order('display_name');
  if(!el.isConnected)return;
  if(resp.error)throw resp.error;
  const rows=resp.data,self=rows.find(p=>p.user_id===user?.id);
  if(!self||self.role!=='leader'||self.sf_active===false){closeSheet();await checkAccess271();return}
  const schema='sf_version' in self;
  let ready=false;
  if(schema)try{ready=!!(await teamCall271({action:'ping'})).ready}catch{}
  if(!el.isConnected||!leader())return;
  ui.people271=rows;ui.ready271=ready;
  role=self;initials271();if(ui.page==='home')render();
  const active=rows.filter(p=>p.sf_active!==false);
  el.innerHTML=`${message?`<p class="success271">${esc(message)}</p>`:''}
  <div class="hero271"><div><small>Anggota aktif</small><strong>${active.length} <em>dari ${rows.length}</em></strong></div>${ready?`<button class="primary small" data-create271>${ico('plus')} Anggota</button>`:'<button class="primary small" data-setup271>Aktifkan tim</button>'}</div>
  ${!ready?`<p>${schema?'Database siap. Layanan akun belum terhubung.':'Selesaikan aktivasi Supabase untuk membuat akun dan mengatur akses.'} Login email lama tetap bisa dipakai.</p>`:!self.sf_username?'<p>Ketuk namamu untuk membuat username akun lama. Email lama tetap bisa dipakai.</p>':''}
  <div class="roster271">${rows.map(x=>`<button data-member271="${esc(x.user_id)}" class="item"><span class="tile ${x.role==='leader'?'blue':'violet'}">${esc(x.display_name.slice(0,1).toUpperCase())}</span><span class="grow"><b>${esc(x.display_name)}${x.user_id===user.id?' (kamu)':''}</b><small>${join(x.role==='leader'?'Leader':'Staff',x.sf_username?'@'+x.sf_username:'Login email')}</small></span><small class="${x.sf_active===false?'red':'green'}">${x.sf_active===false?'Nonaktif':'Aktif'}</small>${ico('right')}</button>`).join('')}</div>
  <button class="soft wide" data-report="team">${ico('graph')} Aktivitas tim</button>
  <button class="text wide" data-team271>${ico('refresh')} Perbarui daftar</button>`
 }catch{if(el.isConnected)el.innerHTML='<p>Daftar belum termuat.</p><button class="soft wide" data-team271>Coba lagi</button>'}
}
function member271(id){
 if(!leader())return;
 const p=ui.people271?.find(p=>p.user_id===id);if(!p)return;
 const self=id===user.id,active=p.sf_active!==false;
 sheet('Detail anggota',`<button class="text" data-team271>‹ Semua anggota</button>
 <div class="who"><h2>${esc(p.display_name)}</h2><small>${join(p.sf_username?'@'+p.sf_username:'Login email',p.role==='leader'?'Leader':'Staff',active?'Aktif':'Nonaktif')}</small></div>
 ${ui.ready271?`<button class="soft wide" data-edit271="${id}">${ico('edit')} ${self?'Nama & username':'Profil & hak akses'}</button>`:'<button class="text" data-setup271>Aktifkan pengelolaan akun</button>'}
 <h2 class="sub25">Mutasi terakhir</h2><div id="last271"><p>Memuat…</p></div>
 <button class="text wide" data-report="team">Laporan aktivitas tim ${ico('right')}</button>
 ${!self&&ui.ready271?`<button class="soft wide ${active?'disable271':''}" data-switch271="${id}">${active?'Nonaktifkan akses':'Aktifkan kembali'}</button>`:''}`);
 const el=$('#last271');
 db.from('stock_movements').select('*').eq('actor_id',id).order('created_at',{ascending:false}).limit(20).then(({data,error})=>{
  if(!el.isConnected)return;
  if(error){el.textContent='Aktivitas belum termuat.';return}
  const rows=data.filter(visible27).slice(0,5);ui.log27=new Map(rows.map(m=>[m.id,m]));
  el.innerHTML=activity(rows,true)
 }).catch(()=>{el.textContent='Aktivitas belum termuat.'})
}
function saveMember271(body){
 run(async()=>{
  const {saved}=await teamCall271(body);
  if(!saved)throw error271('save');
  if(!user||!leader())return;
  await load().catch(()=>{});
  await team271(body.action==='create'?'Akun staff berhasil dibuat.':body.active?'Perubahan anggota tersimpan.':'Akses dinonaktifkan. Riwayat tetap tersimpan.')
 })
}
function profileForm271(id){
 if(!leader()||!ui.ready271)return;
 const p=id?ui.people271.find(m=>m.user_id===id):null;
 if(id&&!p)return;
 const self=id===user.id;
 sheet(p?'Edit anggota':'Tambah anggota',`<button class="text" data-team271>‹ Daftar anggota</button>
 <form id="profile271" autocomplete="off">
 <label>Nama anggota<input name="member" placeholder="Nama panggilan" maxlength="60" value="${esc(p?.display_name)}" required></label>
 ${nameInput271(p?.sf_username)}
 ${p?self?'<p>Akses akunmu tetap Leader.</p>':`<label>Hak akses<select name="access"><option value="staff" ${p.role==='staff'?'selected':''}>Staff</option><option value="leader" ${p.role==='leader'?'selected':''}>Leader</option></select></label><small>Leader dapat mengatur anggota, produk dan persetujuan opname.</small>`:
 `<label>Kata sandi awal<input name="initial" type="password" minlength="10" maxlength="72" autocomplete="new-password" required></label>
 <small>Minimal 10 karakter. Berikan secara pribadi dan minta anggota menggantinya setelah masuk.</small>
 <label>Ulangi kata sandi<input type="password" name="again" autocomplete="new-password" required></label>
 <div class="who"><b>Akses Staff</b><small>Bisa mencatat transaksi dan mengajukan opname. Hanya leader yang bisa mengelola tim.</small></div>`}
 <button class="primary wide">${p?'Simpan perubahan':'Buat akun staff'}</button></form>`);
 $('#profile271').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target),username=norm271(f.get('handle')),name=f.get('member').trim();
  if(!username271(username)||!name)return toast('Periksa nama dan format username.');
  if(ui.people271.some(x=>x.sf_username===username&&x.user_id!==id))return toast(messages271.duplicate);
  if(!p){
   const password=f.get('initial');
   if(password!==f.get('again'))return toast('Kata sandi belum sama.');
   if(password.length<10||new TextEncoder().encode(password).length>72||!password.trim())return toast(messages271.password);
   return saveMember271({action:'create',name,username,password})
  }
  const next=self?'leader':f.get('access');
  const body={action:'edit',id,version:p.sf_version,name,username,active:p.sf_active,role:next};
  if(next!==p.role)return confirmAccess271(p,body,`Ubah akses ${p.display_name} menjadi ${next==='leader'?'Leader':'Staff'}?`,next==='leader'?'Akun ini akan bisa mengatur tim, mengelola produk, dan menyetujui opname.':'Hak pengelolaan tim, katalog, dan persetujuan opname akan dicabut.');
  saveMember271(body)
 }
}
function confirmAccess271(p,body,title,desc){
 if(!leader()||!ui.ready271||p.user_id===user.id)return;
 sheet('Konfirmasi akses',`<div class="who"><b>${esc(title)}</b><p>${esc(desc)}</p></div><div class="pair"><button class="soft" data-member271="${p.user_id}">Batal</button><button class="primary" id="confirm271">Konfirmasi</button></div>`);
 $('#confirm271').onclick=()=>saveMember271(body)
}
function status271(id){
 const p=ui.people271?.find(x=>x.user_id===id);if(!p||!leader()||p.user_id===user.id)return;
 const body={action:'edit',id,version:p.sf_version,username:p.sf_username,name:p.display_name,role:p.role,active:!p.sf_active};
 confirmAccess271(p,body,`${p.sf_active?'Nonaktifkan':'Aktifkan kembali'} akses ${p.display_name}?`,p.sf_active?'Akses data gudang dihentikan. Riwayat transaksi tetap ada.':'Anggota ini bisa kembali memakai akun dengan peran sebelumnya.')
}
function password271(){
 sheet('Ganti kata sandi',`<form id="change271"><label>Kata sandi sekarang<input type="password" name="current" autocomplete="current-password" required></label>
 <label>Kata sandi baru<input type="password" name="next" minlength="10" maxlength="72" autocomplete="new-password" required></label><small>Gunakan minimal 10 karakter.</small>
 <label>Ulangi kata sandi baru<input type="password" name="again" autocomplete="new-password" required></label>
 <button class="primary wide">Ganti kata sandi</button></form>`);
 $('#change271').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target),password=f.get('next');
  if(password!==f.get('again'))return toast('Kata sandi baru belum sama.');
  if(password===f.get('current'))return toast('Gunakan kata sandi yang berbeda.');
  if(password.length<10||new TextEncoder().encode(password).length>72||!password.trim())return toast(messages271.password);
  run(async()=>{
   const id=user.id,email=user.email;
   const verify=await db.auth.signInWithPassword({email,password:f.get('current')});
   if(verify.error||verify.data.user?.id!==id||user?.id!==id)throw Error('Periksa kata sandi saat ini atau masuk kembali.');
   const updated=await db.auth.updateUser({password});
   if(updated.error)throw Error('Belum berhasil. Coba kata sandi yang lebih kuat atau masuk kembali.');
   closeSheet();toast('Kata sandi berhasil diubah.')
  })
 }
}
function initials271(){
 $('#account').textContent=role.display_name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase()
}
async function checkAccess271(){
 if(!user||busy||document.hidden||ui.check271)return;
 const state=ui,actor=user.id;
 state.check271=true;
 try{
  const {data,error}=await db.from('profiles').select('*').eq('user_id',actor).maybeSingle();
  if(error||state!==ui||user?.id!==actor||busy)return;
  if(!data||data.sf_active===false){
   signedOut();await db.auth.signOut({scope:'local'}).catch(()=>{});toast('Akses gudang tidak aktif. Hubungi leader.');return
  }
  if(role.role!==data.role||role.sf_version!==data.sf_version){
   const changed=role.role!==data.role;
   role=data;initials271();closeSheet();render();toast(changed?'Hak akses akun diperbarui.':'Profil akun diperbarui.')
  }
 }catch{}finally{state.check271=false}
}

function loginError(error) {
  const reason = String(error?.message || '');
  if(error?.sf271)return reason;
  if (/invalid login credentials/i.test(reason)) return 'Username, email, atau kata sandi kurang tepat.';
  if (/failed to fetch|networkerror|load failed/i.test(reason)) return 'Koneksi ke server gagal. Cek jaringan dan coba lagi.';
  if (/JSON|unexpected token/i.test(reason)) return 'Respons server login tidak sesuai. Periksa URL proyek Supabase.';
  if (/email not confirmed/i.test(reason)) return 'Email akun belum dikonfirmasi.';
  if (/rate limit/i.test(reason)) return 'Terlalu banyak percobaan. Tunggu sebentar sebelum masuk lagi.';
  return 'Gagal memuat akun. Coba lagi atau hubungi Leader.';
}
function signedOut(){
 $('#pending').textContent='';$('#pending').hidden=true;
 $('#login').reset();$('#pass').type='password';$('#eye').innerHTML=ico('eye');
 cleanPrint26();
 epoch++;request++;lastRisk25=null;$('#alertNum').hidden=true;closeSheet();user=null;role=null;ui=state();products=[];vs=[];counts=[];moves=[];names.clear();byId.clear();
 $('#account').textContent='';$('#content').textContent='';$('#app').hidden=true;$('#auth').hidden=false;$('#splash').hidden=true
}
async function startSession(s){
 if(!s){signedOut();return}
 const id=++epoch;
 const r=await db.from('profiles').select('*').eq('user_id',s.user.id).maybeSingle();
 if(id!==epoch)return;
 if(r.error)throw r.error;
 if(!r.data||r.data.sf_active===false){await db.auth.signOut({scope:'local'});signedOut();toast('Akun belum terdaftar atau akses dinonaktifkan. Hubungi leader.');return}
 user=s.user;role=r.data;
 restore296();void photos296().catch(()=>{});
 $('#account').textContent=role.display_name.trim().split(/\s+/).slice(0,2).map(x=>x[0]).join('').toUpperCase();
 $('#auth').hidden=true;$('#app').hidden=false;$('#splash').hidden=true;
 $('#content').innerHTML=empty('Memuat stok…','refresh');showPending();
 await load().catch(()=>{});void reconcile296(id)
}
async function init(){
 const config=window.STOCKFLOW_CONFIG;
 let origin,key;
 try{
  origin=projectOrigin(config.url);key=config.anonKey.trim();
  if(!key.startsWith('sb_publishable_')&&!key.startsWith('eyJ'))throw Error();
  db=window.supabase.createClient(origin,key)
 }catch{$('#setup').hidden=false;$('#splash').hidden=true;return}
 const form=$('#login'),button=form.querySelector('[type=submit]');
 $('#eye').onclick=()=>{
  const reveal=$('#pass').type==='password';$('#pass').type=reveal?'text':'password';
  $('#eye').innerHTML=ico(reveal?'hide':'eye');$('#eye').setAttribute('aria-label',reveal?'Sembunyikan kata sandi':'Tampilkan kata sandi')
 };
 form.onsubmit=async e=>{
  e.preventDefault();if(button.disabled)return;button.disabled=true;button.querySelector('span').textContent='Memeriksa akun…';
  const f=new FormData(form);
  try{const {data,error}=await login271(f.get('email'),f.get('password'));if(error)throw error;form.reset();$('#pass').type='password';$('#eye').innerHTML=ico('eye');await startSession(data.session)}
  catch(error){toast(loginError(error))}
  finally{button.disabled=false;button.querySelector('span').textContent='Masuk'}
 };
 button.disabled=false;
 try{const {data,error}=await db.auth.getSession();if(error)throw error;await startSession(data.session)}
 catch(e){signedOut();toast(loginError(e))}
 void checkAuthService(origin,key);
 db.auth.onAuthStateChange((event,s)=>{
  if(event==='SIGNED_OUT'||(user&&s?.user?.id!==user.id))signedOut()
 });
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)void checkAccess271()});
 setInterval(checkAccess271,30000);
 setInterval(()=>{if(user&&!busy&&!ui.bulk&&!dialog.open&&!document.hidden)load(true).catch(()=>{})},30000)
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();installPrompt=e});

// StockFlow 2.8. Standard product names and readable pack sizes travel with
// the existing SKU, including through opening batches, exports and approvals.
const packs28=['dus','plastik','kantong','kemasan'];
const colors28={Besar:['Hitam','Putih'],Kecil:['Hitam','Putih','Merah','Biru tua','Biru muda','Hijau','Kuning']};
const cap28=Object.entries(colors28).flatMap(([size,colors])=>colors.map(c=>size+' '+c));
const types28={
 'Botol':['Kale 250 ml mulut lebar','Kale 1 L mulut lebar','Belimbing 1 L','AMDK 330','Kotak 250 ml tipis'],
 'Tutup Botol':cap28,
 'Toples Cupang':['2,5 L','4 L','5 L'],
 'Tutup Cupang':['Datar merah'],
 'Pot Lulur':['Kecil putih','Kecil natural','Kecil hitam','Glossy putih'],
 'Kabel Spiral':['5 Hitam','5 Putih','8 Hitam','8 Putih'],
 'Ember Cor':['Kecil merah','Besar merah','Super orange'],
 'Fisher':['S5','S8','Gypsum']
};
function read28(s){
 const m=clean272(s).match(/^(.+?) · ([1-9]\d{0,8}) pcs\/(dus|plastik|kantong|kemasan)(?: · ([1-9]\d{0,8}) kantong\/dus)?$/i);
 return m?{label:m[1],size:+m[2],unit:norm(m[3]),outer:+m[4]||0}:{label:clean272(s)}
}
function write28(label,size,unit,outer){
 if(!size)return label;
 if(!/^[1-9]\d{0,8}$/.test(size)||!packs28.includes(unit)||outer&&!/^[1-9]\d{0,8}$/.test(outer))throw Error('Isi kemasan harus bilangan bulat positif.');
 return label+' · '+size+' pcs/'+unit+(unit==='kantong'&&outer?' · '+outer+' kantong/dus':'')
}
function info28(v){
 const name=key272(v.name),p=read28(v.label),label=key272(p.label),s=name+' '+label;
 if(name==='tutup cupang'||name==='tutup toples cupang')return {...p,cap:label==='datar merah'?'cup':''};
 if(name==='tutup botol')return {...p,cap:cap28.some(t=>norm(t)===label)?label.split(' ')[0]:''};
 if(['toples cupang','cupang'].includes(name))return {...p,body:'cup',kit:/\b5\s*l(?:iter)?\b/i.test(s.replace(/(\d)[,.](\d)/g,'$1_$2'))};
 if(/^(botol|kale)\b/.test(name))return {...p,body:/mulut\s+lebar/.test(s)?'besar':'kecil'};
 return p
}
function key28(v){
 let n=key272(v.name),l=key272(read28(v.label).label);
 if(cable281(n))l=l.replace(/(\d)[,.](\d)/g,'$1.$2').replace(/\s*mm\s*[x×*]\s*/gi,'mm×').replace(/\s*mm\b/g,'mm').replace(/\s*\/\s*/g,'/');
 if(n==='ks')n='kabel spiral';
 if(n==='cupang')n='toples cupang';
 if(n==='toples cupang')l=l.replace(/ (?:pakai|tanpa) tutup$/,'');
 if(n==='pot lulur'&&l==='bening')l='kecil natural';
 if(n==='kale'||/^botol /.test(n)){l=n.replace(/^botol /,'')+' '+l;n='botol'}
 if(n==='botol')l=l.replace(' transparan','');
 return JSON.stringify([n,l.replace(/(\d)\s+(ml|l)\b/g,'$1$2')])
}
function validate28(x){
 const n=key272(x.name),l=key272(read28(x.label).label);
 if(!l)throw Error('Isi nama varian.');
 if(n==='toples cupang'&&/tutup/.test(l))throw Error('Isi ukuran toples saja. Hitung tutup terpisah.');
 if(n==='tutup botol'&&!cap28.some(c=>norm(c)===l))throw Error('Pilih ukuran dan warna dari Peta varian.');
 if(n==='tutup cupang'&&l!=='datar merah')throw Error('Gunakan varian Datar merah.');
 if(n==='pot lulur'&&l.includes('glossy')&&l!=='glossy putih')throw Error('Pot lulur glossy hanya tersedia dalam warna putih.');
}
let indexed28,bySize28;
function lids28(type){
 if(indexed28!==vs){
  indexed28=vs;bySize28=new Map();
  for(const v of vs){
   const k=info28(v).cap;
   if(!k)continue;
   if(!bySize28.has(k))bySize28.set(k,[]);
   bySize28.get(k).push(v)
  }
 }
 return bySize28.get(type)||[]
}
const desc28=t=>t==='cup'?'datar merah':t;
function avail28(v,detail=false){
 if(v.part281)return available281(v,detail);const p=info28(v);if(!p.body)return '';
 const lids=lids28(p.body),num=lids.reduce((a,c)=>a+Number(c.stock),0),cup=p.body==='cup';
 const title=cup?'Dengan tutup':'Siap jual';
 const brief=lids.length?title+' · '+N(Math.min(num,v.stock))+' set':'Tutup '+desc28(p.body)+' belum dihitung';
 if(!detail)return `<small class="availability28">${brief}</small>`;
 return `<div class="stock28"><div class="row"><b>${brief}</b>${ico('batch')}</div>
 <small>${cup?'Badan bisa dijual sendiri.':'Wajib tutup '+p.body+'.'} ${N(num)} tutup tercatat, dipakai bersama antarvarian.${p.kit?' Dari pabrik, setiap badan masuk bersama satu tutup.':''}</small>
 ${lids.map(x=>`<button class="row line" data-detail="${x.id}"><span>${esc(info28(x).label)}</span><b>${N(x.stock)} pcs ${ico('right')}</b></button>`).join('')}
 <button class="text" data-map28="${cup?'Tutup Cupang':'Tutup Botol'}">Cek semua tutup ${ico('right')}</button></div>`
}
function chosen28(v){
 const p=info28(v);
 if(ui.kind==='IN')return p.kit?lids28('cup')[0]?.id||'':'none';
 if(!p.body)return 'none';
 return ui.cap28?.[v.id]||''
}
function line28(v){
 const p=info28(v),choice=chosen28(v),cup=p.body==='cup';
 let html=p.size?`<button class="text packBtn28" data-pack28="${v.id}">${ico('box')} Hitung ${p.unit} · ${N(p.size)} pcs</button>`:'';
 if(v.part281&&ui.kind==='OUT'){
  const c=linked281(v);
  return html+'<small class="availability28">'+(c?'Termasuk 1 × '+join(c.name,info28(c).label)+' per unit':'Komponen tidak aktif')+'</small>'
 }
 if(!p.body||ui.kind==='IN'&&!p.kit)return html;
 const stock=lids28(p.body);
 if(ui.kind==='IN')html+='<div class="stock28"><b>Termasuk tutup datar merah</b><small>Otomatis masuk 1 tutup per toples dari pabrik.</small></div>';
 else html+=`<label>${cup?'Pilihan tutup':'Tutup '+p.body+' · wajib'}<select data-cap28="${v.id}"><option value="">Pilih tutup</option>${cup?'<option value="none" '+(choice==='none'?'selected':'')+'>Tanpa tutup</option>':''}${stock.map(x=>`<option value="${x.id}" ${x.id===choice?'selected':''} ${+x.stock===0?'disabled':''}>${esc(info28(x).label)} · ${N(x.stock)} pcs</option>`).join('')}</select></label>`;
 if(!stock.length)html+=`<button class="text" data-map28="${cup?'Tutup Cupang':'Tutup Botol'}">Hitung tutup ${desc28(p.body)} dulu ${ico('right')}</button>`;
 return html
}
function links28(strict){
 const linked=new Map();
 for(const [id,n] of entries()){
  const x=find(id),c=chosen28(x),p=info28(x);
  if(x.part281&&ui.kind==='OUT'){
   const part=linked281(x);
   if(!part||!qtyOK26(+n)){if(strict)throw Error('Periksa jumlah dan komponen untuk '+x.sku+'.');continue}
   linked.set(part.id,(linked.get(part.id)||0)+Number(n));continue
  }
  if(c==='none'&&!(p.body&&ui.kind==='OUT'&&p.body!=='cup'))continue;
  if(!c||!find(c)||!p.body||!vs.some(a=>a.id===c)||info28(find(c)).cap!==p.body){
   if(strict)throw Error('Pilih atau hitung tutup '+desc28(p.body)+' untuk '+x.sku+'.');continue
  }
  if(strict&&!qtyOK26(+n))throw Error('Cek jumlah '+x.sku+'.');
  linked.set(c,(linked.get(c)||0)+Number(n))
 }
 return linked
}
function extras28(){
 const a=[...links28(false)];
 if(!a.length)return '';
 return `<div class="stock28"><b>${ui.kind==='IN'?'Komponen ikut masuk':'Komponen ikut keluar'}</b><small>Jumlah ini ditambahkan otomatis.</small>${a.map(([id,n])=>{
  const v=find(id),other=+ui.cart[id]||0;
  return `<div class="row line"><span>${join(v.name,info28(v).label)}<small>${other?N(n)+' set + '+N(other)+' terpisah':'Stok '+N(v.stock)+' pcs'}</small></span><b class="${ui.kind==='OUT'&&v.stock<n+other?'red':''}">${N(n+other)} pcs</b></div>${other?'':transactionZone(v)}`
 }).join('')}</div>`
}
function plan28(){
 const links=links28(true),rows=new Map(entries());
 for(const [k,q] of links){
  if(rows.has(k)&&!qtyOK26(+rows.get(k)))throw Error('Cek jumlah komponen yang dipesan terpisah.');
  rows.set(k,+(rows.get(k)||0)+q);
  if(ui.kind==='OUT'&&rows.get(k)>find(k).stock)throw Error(find(k).name+' '+info28(find(k)).label+' dibutuhkan '+N(rows.get(k))+' pcs. Tersedia '+N(find(k).stock)+' pcs.')
 }
 return {items:[...rows].map(([id,n])=>prepareItem(id,n)),paired:links.size>0}
}
function convert28(v){
 const p=info28(v);
 sheet('Hitung kemasan',`<div class="who"><b>${join(v.name,p.label)}</b><small>1 ${p.unit} = ${N(p.size)} pcs${p.outer?' · 1 dus = '+N(p.outer)+' kantong':''}</small></div>
 <form id="convert28">${p.outer?'<label>Dus utuh<input name="outer" inputmode="numeric" placeholder="0" maxlength="9"></label>':''}
 <div class="pair"><label>Jumlah ${p.unit}<input name="pack" inputmode="numeric" placeholder="0" maxlength="9"></label><label>Pcs lepas<input name="extra" inputmode="numeric" placeholder="0" maxlength="9"></label></div><button class="primary wide" disabled>Gunakan jumlah</button></form>`);
 const form=$('#convert28'),btn=form.querySelector('button');
 function total(){
  const f=new FormData(form),n=k=>/^\d{0,9}$/.test(f.get(k)||'')?Number(f.get(k)||0):NaN;
  return (n('outer')*(p.outer||0)+n('pack'))*p.size+n('extra')
 }
 form.oninput=()=>{const q=total();btn.disabled=!qtyOK26(q);btn.textContent=btn.disabled?'Isi jumlah yang valid':'Gunakan '+N(q)+' pcs'};
 form.onsubmit=e=>{e.preventDefault();const q=total();if(qtyOK26(q)){ui.cart[v.id]=q;closeSheet();render()}}
}


function shape28(name){
 const preset=Object.keys(types28).find(t=>key272(t)===key272(name));
 const list=preset?types28[preset]:[],index=new Map(),draft=new Map();
 for(const x of active16())index.set(key28(x),x);
 for(const x of draft272().rows)draft.set(key28(x),x);
 const seen=new Set();
 const rows=list.map(label=>{
  const key=key28({name,label});seen.add(key);
  return {label,live:index.get(key),draft:draft.get(key)}
 });
 for(const [key,x] of [...index,...draft])if(!seen.has(key)&&key272(x.name)===key272(name)){
  seen.add(key);rows.push({label:info28(x).label,live:index.get(key),draft:draft.get(key)})
 }
 return rows
}
function map28(name=''){
 const all=all281();
 name=all.find(n=>key272(n)===key272(name||ui.lastParent281))||all.find(n=>key272(n)==='botol')||all[0];
 ui.lastParent281=name;
 const parent=products.find(p=>key272(p.name)===key272(name)),preset=Object.keys(types28).find(n=>key272(n)===key272(name));
 const extras=!!parent&&!['Tutup Botol','Tutup Cupang','Pot Lulur','Botol','Toples Cupang'].includes(preset);

 const rows=shape28(name),done=rows.filter(x=>x.live).length;
 const hints={'Botol':'Mulut lebar memakai tutup besar. Botol lainnya wajib memakai tutup kecil.','Toples Cupang':'Hitung badan saja. Catat semua tutup merah secara terpisah, termasuk yang terpasang.','Tutup Cupang':'Hitung tutup terpasang dan lepas satu kali saja.','Tutup Botol':'Hitung per ukuran dan warna. Tutup juga bisa dijual satuan.','Pot Lulur':'Hitung beserta tutup. Glossy hanya tersedia dalam warna putih.'};
 sheet('Peta varian',`${all.length>12?search('Cari produk induk','','findParent281'):''}<div class="hero28"><small>${rows.length?done+" dari "+rows.length+" varian tercatat":"Produk induk · Belum ada SKU"}</small>
 <select aria-label="Produk induk" id="parent28">${all.map(x=>`<option ${x===name?'selected':''}>${esc(x)}</option>`).join('')}</select>
 <div class="meter28"><i style="width:${100*done/(rows.length||1)}%"></i></div><small>${hints[preset]||(parent?join(...parent.attrs281):'Pilih varian yang ada di gudang, lalu isi jumlah fisiknya.')}</small></div>
 ${extras?`<button class="primary wide" id="build281">${ico('plus')} Tambah varian</button>`:''}
 ${!rows.length?'<div class="no281"><b>Produk sudah tersimpan</b><small>Tambahkan varian sekarang atau nanti. Stok belum berubah.</small></div>':''}
 <div class="choices28">${rows.map(({label,live,draft},i)=>`<button class="row line" data-row28="${i}"><span class="grow"><b>${esc(label)}</b><small class="${live?tone(live):draft?'blue':''}">${live?join(live.sku,status(live)):draft?'Draf di HP ini':'Belum dihitung'}</small></span>${live?.sf_waiting?'':live||draft?'<b>'+N(live?live.stock:draft.qty)+' pcs</b>':'<span class="add28">'+ico('plus')+'</span>'}${ico('right')}</button>`).join('')}</div>
 ${!extras&&!['Tutup Botol','Tutup Cupang','Pot Lulur'].includes(preset)?'<button class="soft wide" id="custom28">+ Varian lain</button>':''}
 <button class="text wide" data-open272="draft">Tinjau draf · ${draft272().rows.length} varian</button>
 <small>Daftar ini berisi pilihan varian. Yang belum dihitung tidak masuk stok atau laporan. Cek kiriman tim sebelum menghitung ulang.</small>`);
 if($('#build281'))$('#build281').onclick=()=>variantForm(parent.id);
 $('#parent28').onchange=e=>map28(e.target.value);
 if($('#findParent281')){
  const input=$('#findParent281');
  input.parentElement.insertAdjacentHTML('afterend','<div id="found281"></div>');
  input.oninput=()=>{
   const q=input.value.trim(),found=$('#found281');
   if(!q){found.innerHTML='';return}
   const list=all.filter(n=>matches(n,q));
   found.innerHTML=list.slice(0,8).map(n=>`<button class="row line" style="width:100%;text-align:left" data-map28="${esc(n)}"><span>${esc(n)}</span>${ico('right')}</button>`).join('')||'<small>Produk tidak ditemukan.</small>'
  }
 }
 const start=(label,draft)=>{
  const d=draft272();
  if(d.edit>=0||d.form?.label||String(d.form?.qty??''))return quick272('Selesaikan isian sebelumnya atau kosongkan varian dan jumlah dulu.');
  d.edit=draft?d.rows.indexOf(draft):-1;
  d.form=draft?{...draft}:{name,label,location:d.form?.location||''};
  store272();quick272();
  if(label)$('#f272qty').focus();else $('#f272label').focus()
 };
 for(const b of document.querySelectorAll('[data-row28]'))b.onclick=()=>{
  const x=rows[+b.dataset.row28];if(x.live)return detail(x.live);start(x.label,x.draft)
 };
 if($('#custom28'))$('#custom28').onclick=()=>preset?build28(preset,start):start('')
}
function packFields28(p){
 return `<details class="prefs28" ${p.size?'open':''}><summary>Kemasan per varian ${p.size?'· '+N(p.size)+' pcs':''}</summary>
 <div class="pair"><label>Satuan<select name="unit28">${packs28.map(u=>`<option ${p.unit===u?'selected':''}>${u}</option>`).join('')}</select></label>
 <label>Isi (pcs)<input name="size28" inputmode="numeric" maxlength="9" placeholder="Opsional" value="${p.size||''}"></label></div>
 <label ${p.unit==='kantong'?'':'hidden'}>Kantong per dus<input name="outer28" maxlength="9" inputmode="numeric" placeholder="Opsional" value="${p.outer||''}"></label>
 <small>Satuan disimpan bersama nama varian. Kosongkan isi untuk hitung satuan.</small></details>`
}
function hook28(form){
 const unit=form.elements.unit28,outer=form.elements.outer28,size=form.elements.size28;
 function set(){
  outer.parentElement.hidden=unit.value!=='kantong';
  if(form.id==='quick272'){
   const pack=$('#size272');
   if(size.value||pack.readOnly)pack.value=size.value;
   pack.readOnly=!!size.value;
   $('#togglePack272').innerHTML=ico('box')+' Hitung '+unit.value;
   $('#packName28').textContent='Jumlah '+unit.value;
   $('#packSize28').textContent='Isi per '+unit.value;
   $('.pack272').oninput()
  }
 }
 unit.onchange=set;size.oninput=set;set()
}
function storeLabel28(label,f){
 const p=read28(label),size=f.get('size28'),unit=f.get('unit28');
 if(!size&&unit==='kantong'&&f.get('outer28'))throw Error('Isi jumlah pcs per kantong.');
 const s=write28(p.label,size,unit,f.get('outer28'));
 if(s.length>120)throw Error('Perpendek nama varian beserta kemasan menjadi maksimal 120 karakter.');
 return s
}
function quickLabel28(d){
 return {...d,label:storeLabel28(d.label,new FormData($('#quick272')))}
}
function bindCart28(){
 const root=$('#content');
 root.addEventListener('change',e=>{
  if(e.target.dataset.cap28){
   $('#toast').textContent='';
   const id=e.target.dataset.cap28;
   if(!ui.cap28)ui.cap28={};ui.cap28[id]=e.target.value;
   $('#extras28').innerHTML=extras28()
  }
 });
 root.addEventListener('input',e=>{
  if(e.target.dataset.qty&&$('#extras28'))$('#extras28').innerHTML=extras28()
 })
}
bindCart28();


function build28(name,start){
 const bot=name==='Botol',cup=name==='Toples Cupang';
 const attrs={'Kabel Spiral':['Ukuran','Warna'],'Ember Cor':['Model','Warna'],'Fisher':['Tipe','Ukuran']};
 const [first,second]=attrs[name]||['Jenis','Model'];
 sheet('Varian baru',`<form id="new28"><div class="who"><b>${esc(name)}</b><small>${bot?'Pilih ukuran mulut untuk mencocokkan tutup.':'Buat satu kombinasi yang tersedia di gudang.'}</small></div>
 ${cup?'':`<label>${first}<input name="type" required maxlength="48" placeholder="${bot?'Misalnya Belimbing':first}"></label>`}
 ${bot||cup?`<div class="pair"><label>Kapasitas<input name="amount" inputmode="decimal" placeholder="2,5" required maxlength="8"></label><label>Satuan<select name="volume"><option>${cup?'L':'ml'}</option><option>${cup?'ml':'L'}</option></select></label></div>`:`<label>${second} (opsional)<input name="variant" maxlength="45"></label>`}
 ${bot?'<label>Mulut botol<select name="mouth" required><option value="">Pilih ukuran</option><option value="lebar">Lebar · tutup besar</option><option value="biasa">Biasa · tutup kecil</option></select></label>':''}
 <button class="primary wide">Lanjut ke hitung</button><button type="button" class="text wide" data-map28="${esc(name)}">Kembali</button></form>`);
 $('#new28').onsubmit=e=>{
  e.preventDefault();const f=new FormData(e.target),t=clean272(f.get('type')),amt=clean272(f.get('amount')).replace('.',',');
  if(!cup&&!t)return toast('Isi jenis atau ukuran.');
  if(bot&&/mulut/i.test(t))return toast('Isi jenis tanpa ukuran mulut.');
  if((cup||bot)&&(!/^\d+(,\d+)?$/.test(amt)||+amt.replace(',','.')<=0))return toast('Periksa kapasitas.');
  const x=+amt.replace(',','.')*(f.get('volume')==='L'?1000:1),vol=x>=1000?String(Number((x/1000).toFixed(6))).replace('.',',')+' L':String(Number(x.toFixed(6))).replace('.',',')+' ml';
  if((cup||bot)&&(!Number.isFinite(x)||x<0.001||x>999999999))return toast('Periksa kapasitas.');
  const label=[t,bot||cup?vol:f.get('variant'),f.get('mouth')==='lebar'?'mulut lebar':''].filter(Boolean).join(' ');
  const key=key28({name,label});
  if(shape28(name).some(r=>r.live&&key28(r.live)===key||r.draft&&key28(r.draft)===key))return toast('Varian sudah terdaftar. Lihat Peta varian.');
  start(label)
 }
}



function zoom29(c,sx=c.scale,sy=sx,trim=false){
 const {width:w,height:h,data:v}=c;
 let l=0,r=w,u=0,b=h;
 if(trim){
  let x1=w,x2=0,y1=h,y2=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(v[y*w+x]<105){
   x1=Math.min(x1,x);x2=Math.max(x2,x);y1=Math.min(y1,y);y2=Math.max(y2,y)
  }
  if(x2>x1&&y2>y1){l=x1;r=x2+1;u=y1;b=y2+1}
 }
 const width=Math.round((r-l)*sx)+32,height=Math.round((b-u)*sy)+32,data=new Uint8Array(width*height).fill(255);
 const p=(x,y)=>x<0||y<0||x>=w||y>=h?255:v[y*w+x];
 for(let j=16;j<height-16;j++)for(let i=16;i<width-16;i++){
  const a=l+(i-15.5)/sx-.5,d=u+(j-15.5)/sy-.5,x=Math.floor(a),y=Math.floor(d),m=a-x,n=d-y;
  data[j*width+i]=Math.round((p(x,y)*(1-m)+p(x+1,y)*m)*(1-n)+(p(x,y+1)*(1-m)+p(x+1,y+1)*m)*n)
 }
 return {data,width,height}
}

function form29({width:W,height:H,data}){
 const r=new Uint8Array(W*H),round=Math.round;
 for(let i=0;i<r.length;i++)r[i]=data[4*i];
 const step=Math.max(1,round(W/500)),k=Math.max(3,round(W*.003)),xs=[];
 for(let x=round(W*.06);x<W*.94;x+=step){
  const ys=[];
  for(let y=Math.max(k,round(H*.09));y<H*.86&&y<H-k;y++){
   const a=x+y*W;
   if((r[a-W*k]+r[a+W*k])/2-r[a]>27)ys.push(y)
  }
  xs.push({x,ys})
 }
 let best=0,line=null;
 for(let j=-Math.floor(W*.225);j<=W*.225;j++){
  const slope=j/W,bands=new Uint16Array(H);
  for(const {x,ys} of xs){const d=round((x-W/2)*slope);for(const y of ys)if(y>=d&&y-d<H)bands[y-d]++}
  const hits=[];
  for(let y=1;y<H-1;y++)if(bands[y]>xs.length*.24&&bands[y]>bands[y-1]&&bands[y]>=bands[y+1])hits.push(y);
  for(const a of hits)for(const b of hits){
   if(b-a>W*.027)break;
   if(b-a<W*.009||a>H*.7)continue;
   let score=bands[a]+bands[b]-(a/H)*xs.length*.16;
   if(score>best){best=score;line={a,b,slope,bands}}
  }
 }
 if(!line)throw Error('Garis tabel belum terbaca. Foto ulang dengan posisi lurus atau isi manual.');
 const {a,b,slope,bands}=line,offset=x=>round((x-W/2)*slope),edges=[];
 for(const {x,ys} of xs)if(ys.some(y=>Math.min(Math.abs(y-a-offset(x)),Math.abs(y-b-offset(x)))<=k))edges.push(x);
 let left=edges[0],end=edges[0],L=left,R=end;
 for(const x of edges){if(x-end>W*.024)left=x;end=x;if(end-left>R-L){L=left;R=end}}
 const w=R-L;
 if(w<W*.4||w>W*.94||Math.abs((b-a)/w-.023)>.01)throw Error('Posisikan seluruh lembar di tengah lalu foto ulang.');
 let bottom=b+round(w*.32);
 for(let y=b+round(w*.016);y<Math.min(H,bottom);y++)if(bands[y]>w/step*.36){bottom=y;break}
 return extract293({r,W,H,k,L,R,a,b,slope,bottom})
}
function extract293({r,W,H,k,L,R,a,b,slope,bottom,grid}){
 const round=Math.round,w=R-L,offset=x=>round((x-W/2)*slope);
 const px=(x,y)=>x<0||x>=W?255:(r[x+(y+offset(x))*W]??255),X=t=>round(L+w*t);
 const groups=[],from=grid?round((grid[3]??X(.485))+w*.006):X(.489),to=grid?round((grid[4]??X(.548))-w*.006):X(.54);
 for(let y=b+round(.0025*w);y<bottom-.002*w;y++){
  let ink=0;
  for(let x=from;x<to;x++)if(Math.max(px(x,y-k*2),px(x,y+k*2))-px(x,y)>(grid?23:34))ink++;
  if(ink<Math.max(2,w*.0026)||ink>w*.041)continue;
  const last=groups[groups.length-1];
  if(last&&y-last[1]<=Math.max(2,w*.0028))last[1]=y;else groups.push([y,y])
 }
 const rows=groups.filter(([s,e])=>e-s>w*.004&&e-s<w*.024).slice(0,20);
 function crop(x1,y1,x2,y2,cut=16,gain=6,local=false){
  const x=X(x1),cols=X(x2)-x,top=round(y1),h=Math.max(1,round(y2)-top);
  const v=new Uint8Array(cols*h),hist=new Uint32Array(256);
  for(let j=0;j<h;j++)for(let i=0;i<cols;i++){let n=px(x+i,top+j);v[j*cols+i]=n;hist[n]++}
  let bg=255,count=0;
  while(bg>0&&(count+=hist[bg])<v.length*.14)bg--;
  if(local){
   const base=new Uint8Array(cols);
   for(let i=0;i<cols;i++)for(let j=0;j<h;j++)base[i]=Math.max(base[i],v[j*cols+i]);
   for(let i=0;i<v.length;i++)v[i]=Math.max(0,Math.min(255,255-(base[i%cols]-v[i]-cut)*gain))
  }else for(let i=0;i<v.length;i++)v[i]=Math.max(0,Math.min(255,255-(bg-v[i]-cut)*gain));
  return {width:cols,height:h,data:v,scale:Math.max(2,Math.min(6,round(4000/w)))}
 }
 return {L,R,a,b,bottom,slope,rows,crop,w}
}

// A partial photo may miss the right edge, the bottom or both. Locate the
// five visible column dividers, then verify the printed labels with OCR.
function partial293({width:W,height:H,data},points){
 const round=Math.round,r=new Uint8Array(W*H),step=Math.max(1,round(W/380)),k=Math.max(3,round(W*.004));
 let peak=0;
 for(let i=0;i<r.length;i+=19)peak=Math.max(peak,data[4*i]);
 const gain=peak<155?Math.min(3,206/Math.max(1,peak)):1;
 for(let i=0;i<r.length;i++)r[i]=Math.min(255,data[4*i]*gain);
 const peaks=[],sample=[];
 if(!points){
  for(let x=k;x<W-k;x+=step){
   const ys=[];
   for(let y=k;y<H-k;y++){
    const i=x+y*W;
    if((r[i-W*k]+r[i+W*k])/2-r[i]>18)ys.push(y)
   }
   sample.push({x,ys})
  }
  const res=Math.min(W,560);
  for(let j=-round(.21*res);j<=round(.21*res);j++){
   const slope=j/res,h=new Uint16Array(H);
   for(const {x,ys} of sample){
    const d=round((x-W/2)*slope);
    for(const y of ys)if(y>=d&&y-d<H)h[y-d]++
   }
   const hits=[];
   for(let y=1;y<H-1;y++)if(h[y]>sample.length*.135&&h[y]>h[y-1]&&h[y]>=h[y+1])hits.push(y);
   if(hits.length>36)hits.sort((a,b)=>h[b]-h[a]).splice(36);
   for(const a of hits)for(const b of hits){
    if(b-a<Math.max(7,W*.006)||b-a>W*.054||b>H-W*.008)continue;
    const weight=(h[a]+h[b]+Math.min(h[a],h[b]));
    peaks.push({a,b,slope,weight})
   }
   if(peaks.length>256){peaks.sort((p,q)=>q.weight-p.weight);peaks.length=32}
  }
  peaks.sort((p,q)=>q.weight-p.weight)
 }else{
  // Two taps at the centers of No. and Qty in the header.
  const [p,q]=points,dx=q.x-p.x,slope=(q.y-p.y)/dx,w=dx/.496;
  if(w<240||w>W*2||Math.abs(slope)>.35)return;
  const y=p.y+(W/2-p.x)*slope;
  peaks.push({a:round(y-w*.0115),b:round(y+w*.0115),slope,weight:1,L:p.x-w*.019,w})
 }
 let best=0,match;
 for(const peak of peaks.slice(0,32)){
  let {a,b,slope,weight}=peak;
  const gap=b-a,offset=x=>round((x-W/2)*slope);
  const px=(x,y)=>x<0||x>=W?255:(r[x+(y+offset(x))*W]??255);
  const strength=new Float32Array(W),lines=[];
  for(let x=k;x<W-k;x++){
   let hits=0;
   for(let y=a+1;y<b+gap*1.45;y++){
    const v=(px(x-k,y)+px(x+k,y))/2-px(x,y);
    if(v>12)hits+=Math.min(1,v/31)
   }
   strength[x]=hits/(gap*2.45)
  }
  for(let x=k;x<W-k;x++)if(strength[x]>.18&&strength[x]>strength[x-1]&&strength[x]>=strength[x+1])lines.push(x);
  const nearest=(target,radius)=>{
   let value=0,pos;
   for(const x of lines){
    const dist=Math.abs(x-target);
    if(dist>radius)continue;
    const score=strength[x]*(1-.5*dist/radius);
    if(score>value){pos=x;value=score}
   }
   return pos
  };
  function consider(L,w){
   const grid=[0,.039,.262,.485,.548].map(t=>nearest(L+w*t,w*.016));
   const seen=grid.filter(x=>x!=null);
   if(!points&&(seen.length<4||grid[1]==null||grid[3]==null))return;
   const score=weight*(1+seen.length*.8+seen.reduce((v,x)=>v+strength[x],0))*(1-Math.min(.5,Math.abs(gap/w-.023)*21));
   if(score<=best)return;
   best=score;
   match={a,b,slope,L,w,grid}
  }
  if(points)consider(peak.L,peak.w);
  else for(const x of lines.slice(0,90))for(const q of lines.slice(0,90)){
   const w=(q-x)/.446;
   if(w<Math.max(270,.27*W)||w>1.91*W||gap/w<.014||gap/w>.033||q+w*.057>W)continue;
   consider(x-w*.039,w)
  }
 }
 if(!match)return;
 let {a,b,slope,L,w,grid}=match;
 const offset=x=>round((x-W/2)*slope);
 const score=y=>{
  let n=0;
  for(let x=round(Math.max(0,L));x<Math.min(W,L+w*.55);x+=step){
   const i=x+(y+offset(x))*W;
   if((r[i-k*W]+r[i+k*W])/2-r[i]>15)n++
  }
  return n*step/w
 };
 if(points){
  let high=.13,anchor=b;
  for(let y=b-round(.012*w);y<=b+.012*w;y++){
   const s=score(y);if(s>high){high=s;anchor=y}
  }
  a+=anchor-b;b=anchor
 }
 let bottom=Math.min(H-offset(round(L+w*.516)),b+round(w*.32));
 for(let y=b+round(w*.016);y<bottom;y++)if(score(y)>.18){bottom=y;break}
 const f=extract293({r,W,H,k,L,R:L+w,a,b,slope,bottom,grid});
 return {...f,partial:true,grid,manual:!!points,footerVisible:L+w*1.02<W&&a+w*.479+offset(round(L+w))<H}
}


// The bottom-right invoice number is printed before a vertical bar and "Hal".
// Find the actual text baseline and divider, allowing for a skewed sheet.
function footer291(f,cut,gain=6){
 const {crop,a,w}=f,top=a+w*.38,c=crop(.87,top,1.045,a+w*.479,cut);
 const span=Math.round(w*.012),ink=(x,y)=>255-c.data[y*c.width+x];
 let max=0,start=0;
 for(let y=0;y<c.height-span;y++){
  let score=0;
  for(let j=y;j<y+span;j++)for(let x=Math.round(.026*w);x<.076*w;x+=2)score+=Math.abs(ink(x,j)-ink(x+2,j));
  if(score>max){start=y;max=score}
 }
 const lo=top+start,hi=lo+span;
 let div=.954,best=0;
 for(let x=Math.round(.077*w);x<.103*w;x++){
  let score=0;
  for(let y=start;y<start+span;y++)score+=Math.min(150,ink(x,y));
  if(score>best){best=score;div=.87+x/w}
 }
 return [['foot',crop(div-.066,lo-.008*w,div-.003,hi+.008*w,cut,gain)],['page',crop(div+.029,lo-.005*w,div+.068,hi+.005*w,cut)]]
}

function fields29(f,cut=16){
 const {crop,a,b,w,rows,bottom}=f;
 if(f.partial){
  const edge=(idx,t)=>(f.grid[idx]==null?t:(f.grid[idx]-f.L)/w);
  return [
   ['number',crop(.50,a-w*.156,.604,a-w*.12,cut)],
   ...(f.footerVisible?footer291(f,cut):[['foot',null],['page',null]]),
   ...rows.flatMap(([y,t],i)=>{
    const start=Math.max(b+w*.003,y-w*.005),stop=Math.min(bottom-w*.003,y+w*.094,(rows[i+1]?.[0]||bottom)-w*.002);
    return [['qty',crop(edge(3,.485)+.009,Math.max(start,b+w*.0048),edge(4,.548)-.009,Math.min(t+w*.004,stop),cut)],
     ['name',crop(edge(1,.039)+.003,start,edge(2,.262)-.004,stop,cut,5,true)]]
   })
  ]
 }
 return [
  ['number',crop(.5,a-w*.156,.604,a-w*.12,cut)],
  ...footer291(f,cut),
  ...rows.flatMap(([y,t],i)=>{
   const start=Math.max(b+w*.002,y-w*.002),stop=Math.min(bottom-w*.002,(rows[i+1]?.[0]||bottom)-w*.002);
   return [['qty',crop(.489,start,.54,Math.min(t+w*.003,stop),cut)],['name',crop(.041,start,.259,stop,cut)]]
  })
 ]
}

function smooth29(z,sigma){
 const {width:w,height:h,data}=z, radius=Math.ceil(sigma*2.6);
 const tmp=new Uint8Array(data.length),weights=Array.from({length:radius*2+1},(_,i)=>Math.exp(-((i-radius)**2)/(2*sigma*sigma))),sum=weights.reduce((a,b)=>a+b);
 for(const stride of [1,w]){
  const src=stride===1?data:tmp,out=stride===1?tmp:data;
  for(let p=0;p<src.length;p++){
   let v=0;
   for(let j=-radius;j<=radius;j++)v+=(src[p+j*stride]??255)*weights[j+radius];
   out[p]=Math.round(v/sum)
  }
 }
 return z
}

// Read the printed label and number together, then compare against a
// separate, digits-only pass. Never search arbitrary text for a numeric key.
async function header294(f,read,header,footer){
 const {a,w,crop}=f,valid=n=>/^\d{4,15}$/.test(n);
 const bottom=valid(footer.value)&&footer.confidence>=35?footer.value:'';
 const tryNumber=async(center,dy,trim)=>{
  const row=crop(center-.184,a+w*(dy-.018),center+.083,a+w*(dy+.018),12,4,true);
  const s=Math.max(2,Math.min(6,Math.round(3150/w)));
  const label=await read(zoom29(row,s,s,trim),'7','');
  const no=/^No[.,]?\s*Faktur\s*[:.]?\s*(\d{4,15})$/i.exec(label.value)?.[1];
  if(!no||label.confidence<50||(bottom&&no!==bottom))return '';
  if(header.value===no&&header.confidence>=55)return no;
  const num=crop(center-.043,a+w*(dy-.015),center+.068,a+w*(dy+.015),12,4,true);
  const check=await read(zoom29(num,s,s,true),'7');
  return check.confidence>=60&&check.value===no?no:''
 };
 const first=await tryNumber(.542,-.144,true);
 if(first)return first;
 // A folded sheet can move the first row up/down by a few millimetres.
 const ink=crop(.504,a-.187*w,.592,a-.098*w,12,4,true);
 const heights=[];
 for(let y=0;y<ink.height;y++){
  let count=0;
  for(let x=0;x<ink.width;x++)if(ink.data[y*ink.width+x]<165)count++;
  if(count<Math.max(2,.003*w)||count>.066*w)continue;
  const last=heights[heights.length-1];
  if(last&&y-last[1]<=Math.max(2,.002*w))last[1]=y;else heights.push([y,y])
 }
 const centers=heights.filter(([s,e])=>e-s>.004*w&&e-s<.025*w).map(([s,e])=>(s+e)/2/w-.187).filter(v=>v<-.12&&v>-.17).sort((x,y)=>Math.abs(x+.14)-Math.abs(y+.14));
 const dy=centers[0]??-.139;
 return tryNumber(.542,dy,false)
}
function alternateName294(f,i){
 const {grid,w,crop,L,b,bottom,rows}=f;
 const l=grid?.[1]!=null?(grid[1]+Math.round(w*.0025)-L)/w:.041;
 const r=grid?.[2]!=null?(grid[2]-Math.round(w*.0035)-L)/w:.259;
 const top=Math.max(b+Math.round(w*.0025),rows[i][0]-Math.round(w*.0045));
 const end=Math.min(rows[i][0]+.094*w,rows[i+1]?.[0]||bottom)-Math.round(w*.0025);
 return crop(l,top,r,end,12,4,true)
}



// The visible grid can start at the No. column instead of Nama Barang.
// Check for a long vertical divider preceded by the empty gutter after the
// row index. A digit alone is never sufficient reason to crop a product.
function divider295({data,width:w,height:h}){
 if(w<50||h<8)return 0;
 const pad=Math.max(2,Math.round(w*.011));
 let best=.29,cut=0;
 for(let x=Math.round(.084*w);x<.224*w;x++){
  let hit=0,blank=0;
  for(let y=0;y<h;y++){
   const p=y*w+x;
   const d=(data[p-pad]+data[p+pad])*.5-Math.min(data[p],data[p+1]);
   if(d>19)hit+=Math.min(1,d/65);
   let clear=true;
   for(let j=Math.round(w*.022);j<Math.round(w*.072);j++)if(data[p-j]<182){clear=false;break}
   if(clear)blank++
  }
  if(blank/h>.82&&hit/h>best){best=hit/h;cut=x+Math.max(2,Math.round(pad*.75))}
 }
 return cut
}
function sub295(c,x,y,right,end){
 const width=right-x,height=end-y,data=new Uint8Array(width*height);
 for(let j=0;j<height;j++)data.set(c.data.subarray((y+j)*c.width+x,(y+j)*c.width+right),j*width);
 return {width,height,data,scale:c.scale}
}
function cleanCell295(c,left=0){
 const {data,width:w,height:h}=c;
 const right=Math.max(left+1,w-Math.max(1,Math.round(w*.009)));
 // Exclude table rules and fragments of the following item at cell edges.
 const bands=[];
 for(let y=0;y<h;y++){
  let ink=0;
  for(let x=left;x<w;x++)if(data[y*w+x]<166)ink++;
  if(ink<Math.max(2,(w-left)*.011)||ink>(w-left)*.69)continue;
  const last=bands[bands.length-1];
  if(last&&y-last[1]<=Math.max(1,Math.round(w*.0045)))last[1]=y;else bands.push([y,y])
 }
 const valid=bands.filter(([a,b])=>b-a+1>=Math.max(4,w*.022));
 if(!valid.length)return sub295(c,left,0,w,h);
 const top=Math.max(0,valid[0][0]-1),end=Math.min(h,valid[valid.length-1][1]+2);
 return sub295(c,left,top,right,end)
}
function cell295(f,i,c){
 const {rows,w,b,bottom,crop,grid,L}=f;
 const edge=(j,x)=>grid?.[j]!=null?(grid[j]-L)/w:x;
 const start=Math.max(b+w*.001,rows[i][0]-w*.006),end=Math.min(bottom,rows[i][0]+.094*w,rows[i+1]?.[0]||bottom);
 const l=edge(1,.039),r=edge(2,.262);
 const wide=crop(l,start,r,end,0,2);
 const shift=divider295(wide);
 if(shift){
  const x=l+shift/w;
  return {shift,image:cleanCell295(crop(x,start,r-.003,end,8,5,true))}
 }
 return {shift:0,image:cleanCell295(c)}
}
function cleanText295(text){
 let name=text.replace(/[＿_]+/g,' ').replace(/\s+/g,' ').trim();
 // Keep real product numbers, decimals and SKUs. Only drop an index
 // adjacent to a visible separator.
 name=name.replace(/^[|@¦]+\s*/,'').replace(/^(\d{1,3})\s*[|¦│]+\s*/, '')
  .replace(/\s*[|¦│]+\s*/g,' ').replace(/\s+/g,' ').trim();
 return name.replace(/(\d)\s*(LITER|LITRE|ML|GRAM|KG|MM|CM)\b/gi,'$1 $2')
}


function textLines295(c){
 const {width:w,height:h,data:d}=c;
 const bands=[];
 for(let y=0;y<h;y++){
  let ink=0;
  for(let x=0;x<w;x++)if(d[y*w+x]<159)ink++;
  if(ink<Math.max(2,.014*w)||ink>.68*w)continue;
  const last=bands[bands.length-1];
  if(last&&y-last[1]<=Math.max(1,w*.005))last[1]=y;else bands.push([y,y])
 }
 return bands.filter(([a,b])=>b-a>=Math.max(3,.021*w)).map(([a,b])=>{
  let left=w,right=0;
  for(let x=0;x<w;x++){
   let ink=0;
   for(let y=a;y<=b;y++)if(d[y*w+x]<170)ink++;
   if(ink>Math.max(1,(b-a)*.1)){left=Math.min(left,x);right=x}
  }
  if(left>=right)return null;
  return sub295(c,Math.max(0,left-1),Math.max(0,a-1),Math.min(w,right+2),Math.min(h,b+2))
 }).filter(Boolean)
}


// On a printed word ending in LITER, create whitespace at the ink gap
// immediately before the five letters, without redrawing the numeral.
function spaced295(line){
 const {width:w,height:h,data}=line,runs=[];
 for(let x=0;x<w;x++){
  let ink=0;
  for(let y=0;y<h;y++)if(data[y*w+x]<154)ink++;
  if(ink<Math.max(1,h*.08))continue;
  const last=runs[runs.length-1];
  if(last&&x===last[1]+1)last[1]=x;else runs.push([x,x])
 }
 if(runs.length<6)return line;
 const start=runs[runs.length-5][0],prev=runs[runs.length-6][1];
 if(w-start<1.7*h||w-start>3.95*h||start-prev>h*.33)return line;
 const pad=Math.round(h*.38),width=w+pad,gap=Math.round((prev+start)/2);
 const d=new Uint8Array(width*h).fill(255);
 for(let y=0;y<h;y++){
  d.set(data.subarray(y*w,y*w+gap),width*y);
  d.set(data.subarray(y*w+gap,y*w+w),width*y+gap+pad)
 }
 return {width,height:h,data:d}
}
const liter295=/(?:^|\s)(\d+(?:[.,]\d+)?|[iIl])\s*(?:liter|litre)\b/i;
async function name295(read,cell){
 const {image:c,shift}=cell;
 const lines=textLines295(c);
 const size=Math.min(6,Math.max(1,c.scale));
 const whole=await read(zoom29(c,size,size,true),'6','');
 let best=whole,ambiguous=false;
 const capacity=t=>liter295.exec(t)?.[1];
 const initial=capacity(whole.value);
 const noisy=/[|_¦=—@]|\b[il]liter\b/i.test(whole.value);
 const run=(l,h)=>read(zoom29(l,Math.min(7,h/l.height)),'7','');
 const votes=[];
 if(initial)votes.push(initial);
 if((shift||noisy||initial||whole.confidence<82)&&lines.length&&lines.length<=5){
  const strings=[];
  for(const line of lines){
   const lineText=await run(line,44);
   strings.push(lineText);
   const volume=capacity(lineText.value);
   if(volume)votes.push(volume);
   if(/(?:liter|litre)\s*$/i.test(lineText.value)||(initial&&line===lines[lines.length-1])){
    const split=await run(spaced295(line),56);
    const v=capacity(split.value);
    if(v)votes.push(v)
   }
  }
  const joined=strings.map(x=>x.value).join(' '),conf=strings.reduce((n,x)=>n+x.confidence,0)/strings.length;
  if(joined.length>=whole.value.length*.8&&(conf>whole.confidence||(/[|_¦=—@]/.test(whole.value)&&conf>=68)||shift&&conf>=75)&&(!initial||capacity(joined))){
   best={value:joined,confidence:conf}
  }
 }
 if(initial&&(!/^\d/.test(initial)||votes.length<2||new Set(votes).size>1)){
  const alt=await read(zoom29(c,Math.min(6,Math.max(1,Math.round(550/c.width))),undefined,true),'6','');
  const v=capacity(alt.value);
  if(v)votes.push(v)
 }
 const nums=votes.filter(n=>/^\d/.test(n));
 const counts=new Map();
 for(const n of nums)counts.set(n,(counts.get(n)||0)+1);
 const sorted=[...counts].sort((a,b)=>b[1]-a[1]);
 let value=best.value;
 if(capacity(value)){
  if(sorted[0]?.[1]>=2&&sorted[0][1]>(sorted[1]?.[1]||0)){
   value=value.replace(liter295,(full,digit)=>full.replace(digit,sorted[0][0]))
  }else ambiguous=true;
  if(sorted.length>1)ambiguous=true
 }
 const name=cleanText295(value);
 return {value:name.slice(0,160),confidence:best.confidence,ambiguous}
}


// Recover local ink contrast on faded carbon copies. Estimate paper white
// separately across small regions so a shadow does not hide an entire row.
function paper2910({width:W,height:H,data}){
 const step=Math.max(18,Math.round(W/34)),cols=Math.ceil(W/step),rows=Math.ceil(H/step);
 const white=new Float32Array(cols*rows),hist=new Uint32Array(256);
 for(let by=0;by<rows;by++)for(let bx=0;bx<cols;bx++){
  const x0=bx*step,y0=by*step,end=Math.min(H,y0+step),right=Math.min(W,x0+step);
  hist.fill(0);let n=0;
  for(let y=y0;y<end;y+=2)for(let x=x0;x<right;x+=2){hist[data[(y*W+x)*4]]++;n++}
  let v=255,t=0;
  while(v>0&&(t+=hist[v])<n*.12)v--;
  white[by*cols+bx]=v
 }
 const pixels=new Uint8ClampedArray(W*H*4);
 const bound=(v,n)=>Math.min(n-1,Math.max(0,v));
 for(let y=0;y<H;y++){
  const cy=(y+.5)/step-.5,j=Math.floor(cy),dy=cy-j,top=bound(j,rows)*cols,bot=bound(j+1,rows)*cols;
  for(let x=0;x<W;x++){
   const cx=(x+.5)/step-.5,i=Math.floor(cx),dx=cx-i,l=bound(i,cols),r=bound(i+1,cols);
   const bg=(1-dy)*((1-dx)*white[top+l]+dx*white[top+r])+dy*((1-dx)*white[bot+l]+dx*white[bot+r]);
   const p=4*(y*W+x);
   pixels[p]=pixels[p+1]=pixels[p+2]=255-3.5*Math.max(0,bg-data[p]-3);
   pixels[p+3]=255
  }
 }
 return {width:W,height:H,data:pixels}
}
function stretch2910(im){
 const d=im.data,h=new Uint32Array(256),len=d.length;
 for(let i=0;i<len;i+=32)h[d[i]]++;
 let low=0,high=255,count=0;
 while(low<254&&(count+=h[low])<len/32000)low++;
 count=0;while(high>0&&(count+=h[high])<len/3200)high--;
 if(high-low>=128||high-low<12)return im;
 const gain=Math.min(5,185/(high-low));
 const lookup=Uint8ClampedArray.from({length:256},(_,i)=>(i-low)*gain);
 for(let i=0;i<len;i+=4)d[i]=lookup[d[i]];
 return im
}
// Independently read the complete quantity column. Only compare matching
// line counts. A disagreement is deliberately left for a person to resolve.
async function verifyQty2910(f,rows,read){
 if(!rows.length||rows.length>20||f.bottom<=f.b||f.bottom-f.b>f.w*.34)return;
 const edge=(i,x)=>f.grid?.[i]!=null?(f.grid[i]-f.L)/f.w:x;
 const left=edge(3,.485)+.005,right=edge(4,.548)-.003;
 if(right-left<.025||right-left>.09)return;
 const size=Math.max(1.4,Math.min(6,3450/f.w));
 const test=async (margin,scale)=>{
  const cell=f.crop(left,f.b+margin*f.w,right,f.bottom-margin*f.w,0,1);
  const out=await read(zoom29(cell,scale,scale,false),'6','');
  const lines=out.lines||out.value.split(/\s+/);
  if(out.confidence<70||!lines.length||lines.some(s=>!/^\d{1,9}$/.test(s)||+s<1))return;
  return lines
 };
 const check=await test(.0025,size);
 if(!check)return;
 if(check.length!==rows.length)return check.length>rows.length?check.length:0;
 let alt;
 if(rows.some(r=>!r.qty))alt=await test(.0015,size*.82);
 rows.forEach((row,i)=>{
  if(row.qty&&row.qty!==check[i]){
   row.qty='';row.qtyConflict=true;row.uncertain=true;row.review=true
  }else if(!row.qty&&!row.qtyConflict&&alt?.length===rows.length&&alt[i]===check[i]){
   row.qty=check[i];row.uncertain=true;row.review=true
  }
 })
}
// Even when the grid is invisible, require two separate reads of the
// explicitly labelled invoice number. Never salvage a bare digit string.
function labelled2910(text){
 const hits=[...text.matchAll(/\bNo[.,]?\s*Faktur\s*[:.]?\s*([0-9]{4,15})(?![\w/.,-])/gi)];
 return hits.length===1?hits[0][1]:''
}
async function independent2910(canvas,worker,form){
 const W=canvas.width,H=canvas.height;
 const pass=async(x,y,w,h,scale,mode)=>{
  if(x<0||y<0||w<16||h<6||x+w>W+1||y+h>H+1)return '';
  const c=document.createElement('canvas');
  const k=Math.min(scale,1550/w,940/h);
  c.width=Math.round(w*k);c.height=Math.round(h*k);
  const ctx=c.getContext('2d');
  ctx.fillStyle='#fff';ctx.fillRect(0,0,c.width,c.height);
  ctx.imageSmoothingQuality='high';
  ctx.drawImage(canvas,Math.round(x),Math.round(y),Math.round(w),Math.round(h),0,0,c.width,c.height);
  await worker.setParameters({tessedit_pageseg_mode:mode,tessedit_char_whitelist:''});
  const {data}=await worker.recognize(c);
  return labelled2910(data.text)
 };
 // On a detected grid, confine the search to the first label and its value.
 // The Reference No. and date lines sit below this strip.
 if(form&&form.w>250&&Math.abs(form.slope)<.025){
  const {L,w,a}=form;
  const band=scale=>pass(L+.33*w,a-.175*w,.30*w,.085*w,scale,'6');
  const large=await band(2),medium=await band(1.5);
  if(large&&medium)return large===medium?large:'';
  if(!large&&!medium)return '';
  return await band(1)===(large||medium)?large||medium:''
 }
 // No usable table. A label can still be recovered from the top of the page.
 const whole=await pass(0,0,W,.65*H,1,'11');
 const center=await pass(.28*W,0,.46*W,.56*H,1.55,'6');
 if(whole&&center)return center===whole?whole:'';
 if(!whole&&!center)return '';
 const again=await pass(.24*W,0,.71*W,.56*H,1,'11');
 return again===(whole||center)?again:''
}

// The whitespace before the item table varies with the invoice header.
// Locate ink for the label and the value separately, then read them together.
function headerBands2911(f){
 const {a,w,crop}=f,top=Math.round(a-.244*w),end=Math.round(a-.099*w);
 const block=crop(.384,top,.606,end,4,3,true);
 const W=block.width,d=block.data,bands=[];
 for(let y=0;y<block.height;y++){
  let left=0,right=0;
  for(let x=0;x<W;x++)if(d[y*W+x]<186){
   if(x<W*.46)left++;
   if(x>W*.55)right++
  }
  if(left<Math.max(2,w*.0025)||right<Math.max(2,w*.002))continue;
  const prev=bands[bands.length-1];
  if(prev&&y-prev[1]<=Math.max(2,w*.004))prev[1]=y;else bands.push([y,y])
 }
 return bands.filter(([s,t])=>t-s>=w*.004&&t-s<=.024*w)
  .map(([s,t])=>top+(s+t)/2).filter(y=>y<=a-.115*w).slice(0,4)
}
async function findNumber2911(f,read){
 const {a,w,crop}=f;
 const centers=headerBands2911(f);
 for(const target of [.196,.143]){
  if(!centers.some(y=>Math.abs(y-(a-target*w))<.006*w))centers.push(a-target*w)
 }
 const scale=Math.max(1.5,Math.min(6,Math.round(3000/w)));
 for(const y of centers){
  if(y<.015*w)continue;
  const row=crop(.379,y-.015*w,.607,y+.015*w,3,3,true);
  const hit=await read(zoom29(row,scale,scale,false),'7','');
  const id=/^No[.,]?\s*Faktur\s*[:.=]?\s*([0-9]{4,15})$/i.exec(hit.value)?.[1];
  if(!id||hit.confidence<55)continue;
  const field=crop(.505,y-.014*w,.603,y+.014*w,6,4,true);
  const digits=await read(zoom29(field,Math.max(1.3,scale*.8),undefined,false),'7','0123456789');
  // Re-encoded previews can blur the thin strokes. Only retry weak
  // digits, and require the new digits to match the full labelled row.
  let match=digits.value===id&&digits.confidence>=65;
  if(!match&&digits.confidence<65){
   const soft=crop(.515,y-.015*w,.602,y+.015*w,1,2,true);
   const second=await read(zoom29(soft,scale,scale,false),'7','0123456789');
   match=second.confidence>=75&&second.value===id
  }
  if(match){
   f.numberY=y;
   return id
  }
 }
 return ''
}
// Repair common lookalikes only in an oil label. Never derive the grade
// from the brand, product family, quantity or catalogue.
const oilLabel2911=t=>/\bOL[I!1L](?=\s|$)|\bPIKOL[I!1L](?=\s|$)/i.test(t);
function oilText2911(input){
 const t=cleanText295(input).toUpperCase();
 if(!oilLabel2911(t))return '';
 let name=t.replace(/\b(OL|PIKOL)[!1L](?=\s|$)/g,'$1I')
  .replace(/\b(\d{1,2})\s*(VV|W)\s*[-/]?\s*(\d{2})\b/g,'$1W$3');
 if(/\b\d{1,2}W\d{2}\b/.test(name)){
  name=name.replace(/\b(S[A-Z])\s*(?:[I|1/]|\/I)\s*(C[A-Z])\b/g,'$1/$2')
 }
 return name
}
function oilKey2911(t){
 const grade=t.match(/\b\d{1,2}W\d{2}\b/g),size=t.match(/\b\d+(?:[.,]\d+)?\s*(?:ML|LITER|LITRE|L)\b/g);
 if(grade?.length!==1||size?.length!==1||!/^(0|5|10|15|20|25)W(12|16|20|30|40|50|60)$/.test(grade[0]))return '';
 return grade[0]+' '+size[0]
}
function softCell2911(f,i,cut,gain){
 const {a,b,crop,w,grid,L,bottom,rows}=f;
 const edge=(j,x)=>grid?.[j]!=null?(grid[j]-L)/w:x;
 const start=Math.max(b+.0025*w,rows[i][0]-.005*w);
 // Leave a little space below descenders on curved pages. Never cross
 // into the next product. Keep distance from the numbered gutter.
 const end=Math.min(bottom+.0028*w,rows[i][0]+.095*w,(rows[i+1]?.[0]??Infinity)-.002*w);
 const left=edge(1,.039),right=edge(2,.262);
 const pad=divider295(crop(left,start,right,end,0,2))/w;
 const c=crop(left+pad+.0027,start,right-.005,end,cut,gain,true);
 const stop=c.width-Math.round(.018*w);
 // Remove the rising edge of the table rule only where the name
 // actually ends before this margin.
 if(stop<3)return c;
 for(let j=1;j<c.height-2;j++){
  let ink=0;
  for(let x=stop;x<c.width;x++)if(c.data[j*c.width+x]<178)ink++;
  if(ink>=2)return c
 }
 return sub295(c,0,0,stop,c.height)
}
async function oilRead2911(f,i,base,read){
 if(!oilLabel2911(base.value))return base;
 const votes=[],add=(value,confidence)=>{
  const text=oilText2911(value),key=oilKey2911(text);
  if(key&&confidence>=40)votes.push({text,key,confidence})
 };
 add(base.value,base.confidence);
 const looksGraded=/\d\s*(?:W|VV)|[{}!]|\b(?:SAE|LITER|ML)\b/i.test(base.value);
 if(!looksGraded)return base;
 for(const [cut,gain,width] of [[1,2,1550],[1,2,2100],[5,4,1700],[5,4,1430]]){
  const k=Math.max(.65,Math.min(6,width/f.w));
  const c=softCell2911(f,i,cut,gain);
  const out=await read(zoom29(c,k,k,false),'6','');
  add(out.value,out.confidence);
  if(votes.length>=2&&votes.every(v=>v.text===votes[0].text))break
 }
 const distinct=new Set(votes.map(v=>v.key));
 const ranked=votes.map(v=>({...v,n:votes.filter(t=>t.text===v.text).length}))
  .sort((a,b)=>b.n-a.n||b.confidence-a.confidence);
 const chosen=ranked[0];
 if(distinct.size>1||!chosen||votes.length<2){
  const fallback=oilText2911(base.value)||base.value;
  const unresolved=distinct.size>1||/\dW\d/.test(fallback)&&!oilKey2911(fallback);
  return {...base,value:unresolved?fallback.replace(/\S*\dW\d\S*/g,'[cek SAE]'):fallback,review:true,ambiguous:true,oilCheck:true}
 }
 const agreed=chosen.n>=2;
 const changed=chosen.text!==base.value||base.ambiguous||!agreed;
 return {value:chosen.text,confidence:chosen.confidence,review:changed||base.review,ambiguous:!agreed,oilCheck:changed}
}

// Detect thin strokes such as a single printed 1 in the centre of Qty.
// Refine a partial grid only when the old rows are still represented.
function rows2912(f){
 if(!f?.partial||!f.grid||f.grid[3]==null||f.grid[4]==null)return f;
 const {w,b,bottom,L,grid,crop}=f;
 const left=(grid[3]-L)/w+.008,right=(grid[4]-L)/w-.008;
 if(right-left<.024||right-left>.079||bottom-b<.013*w)return f;
 const c=crop(left,b,right,bottom,3,5,true),groups=[];
 for(let j=1;j<c.height-1;j++){
  let n=0;
  for(let x=0;x<c.width;x++)if(c.data[j*c.width+x]<145)n++;
  if(n<Math.max(1,Math.round(.00125*w))||n>.77*c.width)continue;
  const prior=groups[groups.length-1];
  if(prior&&b+j-prior[1]<=Math.max(1,w*.0017))prior[1]=b+j;
  else groups.push([b+j,b+j])
 }
 const all=groups.filter(([y,z])=>z-y>=.006*w&&z-y<=.021*w&&y-b>.0015*w);
 if(!all.length||all.length>20||all.length<f.rows.length||
   !f.rows.every(([u,v])=>all.some(([y,z])=>v>=y&&u<=z))||
   all.some(([y,z],i)=>i&&(y+z-all[i-1][0]-all[i-1][1])<.030*w))return f;
 if(all.length===f.rows.length&&all.every(([y,z],i)=>z-y<=f.rows[i][1]-f.rows[i][0]+.003*w))return f;
 return {...f,rows:all,refined:true}
}
function bounds2912(f,i){
 const {w,b,bottom,L,grid,rows}=f,edge=(j,t)=>grid?.[j]!=null?(grid[j]-L)/w:t;
 const [y,z]=rows[i],before=rows[i-1],next=rows[i+1];
 const first=Math.max(b+.0016*w,y-.005*w,before?(before[1]+y)/2:0);
 const last=Math.min(bottom-.001*w,y+.094*w,next?next[0]-.005*w:Infinity);
 const mid=edge(2,.262),end=edge(3,.485),start=edge(1,.039);
 const guess=2*mid-end;
 return {first,last,start:Math.abs(guess-start)>.023&&Math.abs(guess-start)<.066?guess:start,mid,end}
}
// Suppress long, dark rules and empty margins before upscaling small type.
// Require ink on several successive scan lines. A blank cell stays blank.
function descCell2912(f,i){
 const {w,crop}=f,{mid,end,first,last}=bounds2912(f,i);
 if(last-first<3||end-mid<.09)return;
 const c=crop(mid+.0025,first,end-.004,last,3,3,true);
 const {width:W,height:H,data:d}=c;
 let y0=H,y1=-1,ink=0,count=0;
 for(let y=0;y<H;y++){
  let n=0;
  for(let x=0;x<W;x++)if(d[y*W+x]<171)n++;
  if(n>W*.55||(n>W*.25&&(y<.12*H||y>H*.88))){d.fill(255,y*W,(y+1)*W);continue}
  if(n<Math.max(2,w*.002))continue;
  ink+=n;count++;y0=Math.min(y0,y);y1=y
 }
 if(count<Math.max(3,w*.004)||ink<Math.max(10,w*w*.000036))return;
 let x0=W,x1=-1;
 for(let x=0;x<W;x++){
  let n=0;
  for(let y=y0;y<=y1;y++)if(d[y*W+x]<160)n++;
  if(n>=Math.max(2,w*.002)){x0=Math.min(x0,x);x1=x}
 }
 if(x1-x0<.006*w)return;
 const pad=Math.max(2,Math.round(w*.003));
 return sub295(c,Math.max(0,x0-pad),Math.max(0,y0-pad),Math.min(W,x1+pad+1),Math.min(H,y1+pad+1))
}
// Mend one-pixel gaps across many strokes in a row/column. Never join
// widely separated fragments or infer a digit from a product name.
function mend2912(c){
 const {width:W,height:H}=c,d=c.data.slice();
 let changes=0;
 for(const [n,m,a,b] of [[W,H,1,W],[H,W,W,1]]){
  for(let j=1;j<n-1;j++){
   let dark=0,gaps=0;
   for(let k=0;k<m;k++){
    const p=j*a+k*b,t=Math.max(d[p-a],d[p+a]);
    if(t>195)continue;
    dark++;
    if(d[p]-t>50)gaps++
   }
   if(gaps<Math.max(2,m*.025)||gaps<dark*.43)continue;
   for(let k=0;k<m;k++){
    const p=j*a+k*b,t=(d[p-a]+d[p+a])/2;
    if(d[p]>t+25){d[p]=Math.round(t);changes++}
   }
  }
 }
 return changes>Math.max(5,W*H*.005)?{...c,data:d}:null
}
async function dotQty2912(f,i,read){
 const {w,crop,grid,L,rows}=f;
 const {first,last,end}=bounds2912(f,i);
 const right=grid?.[4]!=null?(grid[4]-L)/w:.548;
 if(right-end<.037||right-end>.085)return;
 const raw=crop(end+.0115,first,right-.013,Math.min(last,rows[i][1]+.005*w),3,3,true);
 const c=mend2912(raw);
 if(!c)return;
 const check=async(scale,r)=>{
  const k=Math.min(6,scale/w);
  return read(smooth29(zoom29(c,k,k,false),r),'7','0123456789')
 };
 const a=await check(2200,1.2);
 if(!/^[1-9]\d{0,8}$/.test(a.value)||a.confidence<80)return;
 const b=await check(2600,.85);
 if(a.value===b.value&&b.confidence>=80)return a
}

async function description2912(f,i,read){
 const c=descCell2912(f,i);
 if(!c)return {desc:'',descCheck:false};
 const fixed=f.w>1100&&mend2912(c);
 const opts=[],mode=c.height>f.w*.031?'6':'7';
 for(const [target,blur] of [[2600,.85],[3200,1.1],[1950,.4]]){
  const s=Math.max(.8,Math.min(6,target/f.w));
  const hit=await read(smooth29(zoom29(fixed||c,s,s,false),blur),mode,'');
  const value=cleanText295(hit.value).toUpperCase().replace(/^[^A-Z0-9]+|[^A-Z0-9)]+$/g,'');
  if(hit.confidence>=35&&value&&value.length<=110&&/[A-Z0-9]/.test(value))opts.push({value,confidence:hit.confidence});
  if(opts.length>1&&opts[0].value===opts[1].value)break
 }
 const best=opts.sort((a,b)=>b.confidence-a.confidence).find(o=>opts.filter(v=>v.value===o.value).length>=2);
 return {desc:best?.value||'',descCheck:!best||best.confidence<75||opts.some(v=>v.value!==best.value)}
}
async function print2912(f,i,name,read){
 if(name.oilCheck||oilLabel2911(name.value)||liter295.test(name.value))return name;
 const noisy=/[!?{}|~]/.test(name.value);
 if(!noisy&&name.confidence>=84&&!f.refined)return name;
 const {first,last,start,mid}=bounds2912(f,i);
 if(mid-start<.10||last-first<4)return name;
 const c=f.crop(start+.0025,first,mid-.004,last,3,3,true);
 const mode=c.height>f.w*.031?'6':'7';
 const options=[];
 const fixed=f.w>1100&&mend2912(c);
 if(fixed&&mode==='7'&&!/[0-9.,/+%-]/.test(name.value)){
  const letters=async(width,blur)=>{
   const k=width/f.w;
   return read(smooth29(zoom29(fixed,k,k,false),blur),'7','ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 ')
  };
  const a=await letters(1450,.7),b=await letters(2200,1.2);
  if(a.value===b.value&&Math.max(a.confidence,b.confidence)>=60&&Math.min(a.confidence,b.confidence)>=42&&
     /^[A-Z][A-Z ]{3,}$/.test(a.value)&&a.value.length>=.78*name.value.length){
   return {...name,value:a.value,confidence:Math.min(a.confidence,b.confidence),review:true}
  }
 }
 // Uppercase product captions sometimes turn vertical stems into punctuation.
 const clean=t=>cleanText295(t).toUpperCase().replace(/\bMIN[!?](?=\s)/g,'MINI');
 for(const [target,blur] of [[1900,0],[2600,.85],[3200,1.1]]){
  const s=Math.max(.75,Math.min(6,target/f.w)),z=zoom29(c,s,s,false);
  const hit=await read(blur?smooth29(z,blur):z,mode,'');
  const text=clean(hit.value);
  if(hit.confidence>=60&&text.length>=Math.max(3,name.value.length*.72)&&!/^\d+\s+[A-Z]/.test(text)&&!/[!?{}|~]/.test(text))options.push({text,confidence:hit.confidence});
  if(options.length===2&&options[0].text===options[1].text)break
 }
 const win=options.sort((a,b)=>b.confidence-a.confidence).find(o=>options.filter(v=>v.text===o.text).length>=2);
 if(!win||win.text===name.value||(!noisy&&name.confidence>win.confidence)){
  return {...name,printOptions:options.map(v=>v.text)}
 }
 const changed=win.text.replace(/\D/g,'')!==name.value.replace(/\D/g,'');
 if(changed&&name.value)return {...name,ambiguous:true,review:true};
 return {...name,value:win.text,confidence:win.confidence,review:!!name.review||win.confidence<75||noisy}
}

// A dot printer can offset a whole horizontal pass. Measure jumps in
// vertical strokes across the row before joining either half of a glyph.
function seam2913(c,w){
 const {data:d,width:W,height:H}=c,r=Math.min(8,Math.max(2,Math.round(w*.0038)));
 let best;
 const ink=(x,y)=>Math.max(0,210-d[y*W+x]);
 for(let y=Math.max(3,Math.round(.003*w));y<=Math.min(H-3,.011*w);y++){
  let zero=0;
  for(let i=0;i<=2*r;i++){
   const dx=i%2?-(i+1)/2:i/2;
   let a=0,b=0,ab=0;
   for(let x=r;x<W-r;x++){
    const u=ink(x,y-2)+ink(x,y-1),v=ink(x-dx,y)+ink(x-dx,y+1);
    a+=u*u;b+=v*v;ab+=u*v
   }
   if(!a||!b)continue;
   const score=ab/Math.sqrt(a*b);
   if(!dx)zero=score;
   const gain=score-zero;
   if(Math.abs(dx)>=2&&score>.70&&gain>.085&&(!best||gain>best.gain))best={dx,y,gain,score}
  }
 }
 return best
}
function join2913(c,{dx,y}){
 const {width:w,height:h}=c,width=w+Math.abs(dx),data=new Uint8Array(width*h).fill(255);
 for(let j=0;j<h;j++){
  data.set(c.data.subarray(j*w,(j+1)*w),j*width+Math.max(0,j<y?-dx:dx))
 }
 return {...c,width,data}
}
// Only rescue weak text. Never change the numeric size, force a SKU,
// or take a single reading as evidence for a missing quantity.
async function broken2913(f,i,q,name,read){
 const {grid:g,w,b,rows,L,crop}=f;
 if(!g||g[3]==null||g[4]==null||w<720||w>3900)return;
 const damaged=/\d\s*(?:[UJIL]TER|LUTER)\b/i;
 if(q.value&&q.confidence>=55&&!damaged.test(name.value)&&name.confidence>=60)return;
 const [y,z]=rows[i],top=Math.max(b+Math.round(.0016*w),y-Math.round(.002*w));
 const bottom=Math.min(f.bottom-.002*w,z+Math.round(.004*w),rows[i+1]?.[0]||Infinity);
 const left=(g[3]-L+Math.round(.0118*w))/w,right=(g[4]-L-Math.round(.0118*w))/w;
 if(right-left<.025||right-left>.064||bottom-top<.009*w||bottom-top>.029*w)return;
 const raw=crop(left,top,right,bottom,1,3,true);
 const seam=seam2913(raw,w);
 if(!seam||seam.gain<.12&&(!damaged.test(name.value)||q.value&&q.confidence>=55))return;
 const sample=(c,target,mode)=>{
  const k=Math.round(4*target/w)/4;
  return read(smooth29(zoom29(join2913(c,seam),k,k,false),.45*k),mode,'')
 };
 let qty='';
 if(!q.value||q.confidence<55){
  const a=await sample(raw,2550,'7');
  if(a.confidence>=77&&/^[1-9]\d{0,6}$/.test(a.value)){
   const alt=crop(left,top,right,bottom,1,5,true);
   let check=await sample(alt,3280,'7');
   if(check.confidence<77&&(!check.value||check.value===a.value))check=await sample(raw,3800,'7');
   if(a.value===check.value&&check.confidence>=77&&(!q.value||q.value===a.value||q.confidence===0))qty=a.value
  }
 }
 if(!name.oilCheck&&!oilLabel2911(name.value)&&!liter295.test(name.value)&&
    (damaged.test(name.value)||name.confidence<75||/[(|!?{}]/.test(name.value))){
  const {start,mid,last}=bounds2912(f,i);
  if(mid-start>.1&&mid-start<.26&&last>bottom){
   const cell=crop(start+1/w,top,mid-.0047,Math.min(last,f.bottom-.0024*w),1,3,true);
   const normalize=t=>cleanText295(t).toUpperCase()
    .replace(/(\d)\s*(?:[UJIL]TER|LUTER)\b/g,'$1 LITER');

   for(const target of [2500,3180,1910,3820]){
    const v=await sample(cell,target,'6'),s=normalize(v.value);
    if(v.confidence<55||s.length<Math.max(4,.8*name.value.length)||/[()!?{}|]/.test(s)||
       s.replace(/[^0-9.,]/g,'')!==name.value.replace(/[^0-9.,]/g,''))continue;
    const compatible=[name.value,...(name.printOptions||[])].some(t=>normalize(t).replace(/(^|\s)\((?=[A-Z])/g,'$1I')===s);
    if(compatible){
     name={...name,value:s,review:true,confidence:Math.min(74,v.confidence)};
     break
    }
   }
  }
 }
 return {qty,name}
}

// Normalize paper brightness locally on the red plane. The red plane
// keeps a pink background bright while preserving blue/purple ink.
function ink2914(c,w,style=0){
 const {width:W,height:H,data:d}=c,data=new Uint8Array(d.length),radius=Math.max(5,Math.round(.009*w));
 const bright=new Uint8Array(d.length);
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){
  let b=0;
  for(let j=Math.max(0,x-radius);j<=Math.min(W-1,x+radius);j++)b=Math.max(b,d[y*W+j]);
  bright[y*W+x]=b
 }
 const hist=new Uint32Array(256);
 for(let x=0;x<W;x++)for(let y=0;y<H;y++){
  let b=0;
  for(let j=Math.max(0,y-radius);j<=Math.min(H-1,y+radius);j++)b=Math.max(b,bright[j*W+x]);
  const i=y*W+x;
  data[i]=b-d[i];hist[data[i]]++
 }
 let peak=255,n=0;
 while(peak>0&&(n+=hist[peak])<.019*d.length)peak--;
 const floor=Math.max(4,Math.round(peak*(style?.18:.11))),gain=Math.min(9,(style?270:216)/Math.max(1,peak-floor));
 for(let i=0;i<d.length;i++)data[i]=255-Math.max(0,Math.min(255,(data[i]-floor)*gain));
 const out={...c,data};
 return style?(mend2912(out)||out):out
}
function separated2914(c,count,gap,threshold=.20){
 const {width:W,height:H,data:d}=c;
 let l=W,r=-1,u=H,b=-1;
 const ink=new Float32Array(W);
 for(let j=0;j<H;j++)for(let i=0;i<W;i++){
  const a=d[j*W+i];ink[i]+=(255-a)/255;
  if(a<145){l=Math.min(i,l);r=Math.max(i,r);u=Math.min(j,u);b=Math.max(j,b)}
 }
 const h=b+1-u,pitch=(r+1-l)/count;
 if(count<4||count>15||h<8||pitch<.40*h||pitch>.93*h)return;
 const cuts=[];
 for(let i=1;i<count;i++){
  const mid=l+i*pitch;
  let best=Infinity,at=0;
  for(let j=Math.ceil(mid-.21*pitch);j<=mid+.21*pitch;j++){
   const cost=(ink[j]+ink[j-1])*.5+.48*Math.abs(mid-j);
   if(cost<best){best=cost;at=j}
  }
  if(at&&(ink[at]+ink[at-1])*.5>threshold*h)cuts.push(at)
 }
 if(!cuts.length)return;
 const width=W+gap*cuts.length,data=new Uint8Array(width*H).fill(255);
 for(let i=0,dx=0;i<W;i++){
  if(cuts.includes(i))dx+=gap;
  for(let j=0;j<H;j++)data[j*width+i+dx]=d[j*W+i]
 }
 return {width,height:H,data,cuts}
}
function withLabel2914(label,field,originalWidth){
 const skip=label.width-originalWidth,width=skip+field.width,height=field.height;
 const data=new Uint8Array(width*height);
 for(let y=0;y<height;y++){
  data.set(label.data.subarray(y*label.width,y*label.width+skip),y*width);
  data.set(field.data.subarray(y*field.width,(y+1)*field.width),y*width+skip)
 }
 return {width,height,data}
}
// Only a printed No. Faktur line establishes the location and count.
// Accept a proposed reading only when two isolated passes and the whole
// line agree. The operator still has to confirm it on the review screen.
async function number2914(f,read,footer){
 const {a,w,crop}=f;
 if(w<600||w>3900)return '';
 const centers=headerBands2911(f).slice(0,2);
 const size=Math.max(1,Math.round(6400/w)/2);
 for(const y of centers){
  if(y<.016*w||y>a-.115*w)continue;
  const top=y-.015*w,end=y+.015*w;
  const label=crop(.379,top,.604,end,4,3,true);
  const first=await read(zoom29(crop(.379,top,.607,end,3,3,true),Math.round(3000/w),Math.round(3000/w)),'7','');
  const match=/^No[.,]?\s*Faktur\s*[:.]?\s*([0-9]{4,15})$/i.exec(first.value);
  if(!match||first.confidence<60)continue;
  const initial=match[1],field=ink2914(crop(.505,top,.604,end,0,1),w);
  const spaced=separated2914(field,initial.length,Math.max(2,Math.round(.0047*w)));
  if(spaced&&spaced.cuts.length>1)return '';
  const zoom=(c,k)=>smooth29(zoom29(c,k,k),k*.4);
  const one=await read(zoom(spaced||field,size),'7');
  if(one.confidence<69||!/^\d{4,15}$/.test(one.value)||one.value.length!==initial.length)return '';
  const id=one.value;
  if(footer.confidence>=35&&/^\d{4,15}$/.test(footer.value)&&footer.value!==id)return '';
  if(id!==initial){
   if(!spaced)return '';
   // A new gap can only explain a discrepancy immediately next to it.
   let l=field.width,r=-1;
   for(let i=0;i<field.data.length;i++)if(field.data[i]<145){
    l=Math.min(l,i%field.width);r=Math.max(r,i%field.width)
   }
   const split=Math.round((spaced.cuts[0]-l)*id.length/(r+1-l));
   const diff=[...id].map((v,i)=>v===initial[i]?-1:i).filter(i=>i>=0);
   if(diff.length!==1||![split-1,split].includes(diff[0]))return ''
  }
  const second=await read(zoom(spaced||field,size*1.2),'7');
  if(second.value!==id||second.confidence<69)return '';
  if(spaced){
   const alt=separated2914(field,id.length,Math.max(1,Math.round(.003*w)));
   if(!alt)return '';
   const line=withLabel2914(label,alt,field.width),k=size*1.2;
   const check=await read(smooth29(zoom29(line,k,k*.8),k*.32),'7','');
   // The unmodified line above must already have read the exact label.
   if(check.confidence<72||!new RegExp('^[NM]o[.,]?\\s*Faktur\\s*[:.]?\\s*'+id+'$','i').test(check.value))return ''
  }
  f.numberY=y;
  return id
 }
 return ''
}

// Bridge only tiny, pale breaks inside a stroke. Keep a softer version
// independent of this pass so added ink alone cannot determine a field.
function link2914(c){
 const {width:W,height:H,data:d}=c,data=d.slice();
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){
  const p=y*W+x;
  if(d[p]>238)continue;
  const edge=Math.min(Math.max(d[p-1],d[p+1]),Math.max(d[p-W],d[p+W]));
  if(edge<137&&d[p]-edge>56)data[p]=Math.round((edge*2+d[p])/3)
 }
 return {...c,data}
}
async function pair2914(c,w,read,mode,min){
 if(!c||c.width<4||c.height<4||c.data.length>300000)return;
 const hits=[];
 for(const style of [0,1]){
  const plain=ink2914(c,w,style),cell=style?link2914(plain):plain;
  const k=Math.max(1,Math.min(5,(style?3100:2250)/w));
  const hit=await read(smooth29(zoom29(cell,k,k),style?.48*k:.30*k),mode,'');
  const value=cleanText295(hit.value).toUpperCase();
  if(!value||hit.confidence<min||hits.length&&hits[0]!==value)return;
  hits.push(value)
 }
 return hits[0]
}
// Extra reads are confined to weak cells. Never infer a missing colour,
// change an observed size, or reinstate a quantity after a conflict.
async function row2914(f,i,row,q,name,repair,read){
 const {w,crop,grid,L,rows}=f;
 const {start,mid,end,first,last}=bounds2912(f,i);
 const right=grid?.[4]!=null?(grid[4]-L)/w:.548;
 if(last-first<4||mid-start<.10||mid-start>.30||w<550||w>4100)return;
 const get=(l,r,stop=last)=>crop(l,first,r,stop,0,1);
 let changed=false;
 if(!row.qty&&!row.qtyConflict&&right-end>.035&&right-end<.083){
  const c=get(end+.005,right-.005,Math.min(last,rows[i][1]+.004*w));
  const seam=repair&&seam2913(ink2914(c,w),w);
  const val=await pair2914(seam?join2913(c,seam):c,w,read,'7',78);
  if(val&&/^[1-9]\d{0,7}$/.test(val)&&(!q.value||q.value===val||q.confidence<20)){
   row.qty=val;changed=true
  }
 }
 if(!row.oilCheck&&!row.checkSize&&(!row.name||name.confidence<60||/[|{}!?]/.test(row.name))){
  const c=cleanCell295(get(start+.0025,mid-.004));
  const val=await pair2914(c,w,read,c.height>w*.024?'6':'7',64);
  if(val&&val!==row.name&&val.length>=Math.max(3,row.name.length*.78)&&val.length<=160&&
     /^[A-Z][A-Z0-9 ,./+()%&-]+$/.test(val)&&!oilLabel2911(val)&&
     (!row.name||val.replace(/[^0-9.,]/g,'')===row.name.replace(/[^0-9.,]/g,''))){
   row.name=val;row.checkSize=liter295.test(val);changed=true
  }
 }
 if(row.descCheck&&!row.desc&&end-mid>.11&&end-mid<.30){
  const val=await pair2914(get(mid+.004,end-.005),w,read,'6',70);
  if(val&&/^[A-Z][A-Z0-9 ,./+()-]{1,109}$/.test(val)){row.desc=val;changed=true}
 }
 if(changed){row.uncertain=true;row.review=true}
 return changed
}

function reader295(worker){
 return async(z,mode,mask='0123456789')=>{
  const c=document.createElement('canvas');c.width=z.width;c.height=z.height;
  const ctx=c.getContext('2d'),im=ctx.createImageData(z.width,z.height);
  for(let i=0;i<z.data.length;i++){im.data.fill(z.data[i],4*i,4*i+3);im.data[4*i+3]=255}
  ctx.putImageData(im,0,0);
  await worker.setParameters({tessedit_pageseg_mode:mode,tessedit_char_whitelist:mask});
  const {data}=await worker.recognize(c);
  return {value:data.text.trim().replace(/\s+/g,' '),confidence:data.confidence,
   lines:data.text.trim().split(/\r?\n/).map(s=>s.trim()).filter(Boolean)}
 };
}
async function recognize29(worker,image,progress,f=form29(image)){
 const fields=fields29(f,8);
 const read=reader295(worker);
 // Never infer the key from Reference No, SO, date or a single readable field.
 const digits=async(c,scale=c.scale)=>read(zoom29(c,scale,scale,true),'7');
 let suggestion='';
 if(f.partial){
  const {a,b,crop,w}=f;
  const words=async c=>read(zoom29(c,c.scale,c.scale,true),'7','');
  if(!f.manual){
   const title=await words(crop(.043,a+.002*w,.24,b-.002*w,8));
   const column=await words(crop(.491,a+.002*w,.54,b-.002*w,8));
   if(!/nama|barang/i.test(title.value)&&!/qty/i.test(column.value))return null
  }
 }
 const header=await digits(fields[0][1]),top=header.value;
 let footer=fields[1][1]?await digits(fields[1][1]):{value:"",confidence:0};
 if(fields[1][1]&&header.confidence>=45&&/^\d{4,15}$/.test(top)&&footer.value!==top){
  // Fine print can bleed together. Recheck at lower contrast.
  const thin=footer291(f,28,2)[0][1];
  const alt=await digits(thin,thin.scale+2);
  if(alt.value===top&&alt.confidence>=35)footer=alt
 }
 const matched=header.confidence>=45&&footer.confidence>=35&&/^\d{4,15}$/.test(top)&&top===footer.value;

 if(!matched)suggestion=await header294(f,read,header,footer);
 if(!matched&&!suggestion)suggestion=await findNumber2911(f,read);
 const page=fields[2][1]&&(await read(zoom29(fields[2][1],fields[2][1].scale,fields[2][1].scale,true),'7','0123456789/')).value.match(/^(\d{1,2})\s*\/\s*(\d{1,2})$/);
 let broken=false,smart=false,improved=false,smartNumber=false;
 const rows=[];
 let extraCells=5;
 const active=()=>{
  if(!smart)progress('Smart Scan · Memperjelas tinta dan membandingkan hasil…');
  smart=true
 };
 for(let i=3;i<fields.length;i+=2){
  progress('Membaca barang '+(rows.length+1)+' dari '+f.rows.length);
  const c=fields[i][1],s=c.scale;
  let q=await read(zoom29(c,s,s,!f.partial),'7');
  if(q.confidence<70||!q.value){
   const size=Math.max(2,Math.round(s*.75));
   const alt=await read(zoom29(c,size,size,true),'7');
   if(alt.confidence>q.confidence)q=alt;
   if(q.confidence<65||!q.value){
    const soft=await read(smooth29(zoom29(c,size,size,true),Math.min(3,size)),'7');
    if(soft.confidence>q.confidence)q=soft
   }
  }
  if(q.confidence<60||!q.value){
   // A second pass without the digit mask can recover pale dot-matrix text.
   // Do not coerce letters, fractions, or dimensions into quantities.
   const plain=await read(zoom29(c,Math.max(3,s),Math.max(3,s),false),'7','');
   if(plain.confidence>=72&&/^[1-9]\d{0,8}$/.test(plain.value)&&(!q.value||q.confidence<35||plain.value===q.value))q=plain
  }
  if(!q.value||q.confidence<55){
   const dot=await dotQty2912(f,rows.length,read);
   if(dot&&(!q.value||q.value===dot.value))q=dot
  }
  let corroborated=false;
  if(q.confidence<55&&q.value){
   const cross=await read(zoom29(c,2,2,true),'7');
   if(cross.value===q.value&&cross.confidence>=25&&q.confidence>=35)corroborated=true
  }
  const idx=rows.length,cell=cell295(f,idx,fields[i+1][1]);
  let name=await name295(read,cell);
  if(!cell.shift&&!liter295.test(name.value)&&(!name.value||name.confidence<80)){
   const alt=alternateName294(f,idx),size=Math.max(2,Math.min(6,Math.round(2650/f.w)));
   const retry=await read(zoom29(alt,size,size,true),'6','');
   if(retry.confidence>name.confidence&&retry.value.length>=name.value.length*.75){
    name={...retry,value:cleanText295(retry.value),ambiguous:liter295.test(retry.value)}
   }
  }
  // Faint dot-matrix print can fuse words or join a unit to a digit.
  // For doubtful long names, compare another exposure and scale. Do not
  // let this pass change litre readings or silently remap an uncertain SKU.
  if(!cell.shift&&!f.partial&&name.confidence<80&&name.value.length>=12&&!liter295.test(name.value)){
   const y=f.rows[idx][0],end=Math.min(f.rows[idx+1]?.[0]||f.bottom,y+.094*f.w);
   const raw=f.crop(.041,Math.max(f.b+.002*f.w,y-.005*f.w),.26,end-.002*f.w,4,3,true);
   const size=Math.max(2,Math.min(6,Math.round(4300/f.w)));
   const retry=await read(zoom29(raw,size,size,true),'6','');
   const v=cleanText295(retry.value);
   const tokens=t=>t.toUpperCase().replace(/[^A-Z0-9]/g,'');
   const grams=t=>{const u=tokens(t);return new Set(Array.from(u.slice(1),(_,i)=>u.slice(i,i+2)))};
   const a=grams(name.value),b=tokens(v);
   const overlap=[...a].filter(pair=>b.includes(pair)).length/Math.max(1,a.size);
   if(retry.confidence>=name.confidence+3&&v.length>=name.value.length*.8&&overlap>=.65&&!liter295.test(v)){
    const changed=name.value.replace(/[^0-9]/g,'')!==v.replace(/[^0-9]/g,'');
    name={value:v,confidence:Math.min(79,retry.confidence),ambiguous:changed||name.ambiguous,review:true}
   }
  }
  name=await oilRead2911(f,idx,name,read);
  name=await print2912(f,idx,name,read);
  const repair=await broken2913(f,idx,q,name,read);
  if(repair){
   broken=true;
   name=repair.name;
   if(repair.qty){
    q={value:repair.qty,confidence:65};
    name={...name,review:true}
   }
  }
  const variant=await description2912(f,idx,read);
  rows.push({...variant,oilCheck:name.oilCheck,name:name.value.slice(0,160),qty:(q.confidence>=55||corroborated)&&/^[1-9]\d{0,8}$/.test(q.value)?q.value:'',uncertain:name.confidence<80||q.confidence<70||name.ambiguous,checkSize:!!name.ambiguous,review:!!name.review})
  const row=rows[idx];
  if(extraCells>0&&(!row.qty||!row.name||name.confidence<60||/[|{}!?]/.test(row.name)||row.descCheck&&!row.desc)){
   active();extraCells--;
   if(await row2914(f,idx,row,q,name,repair,read))improved=true
  }
 }
 const more=await verifyQty2910(f,rows,read);
 // A shifted print pass invalidates the unverified first guess.
 // Smart Scan proposals always require explicit human confirmation.
 if(broken&&!matched)suggestion='';
 if(!matched&&!suggestion){
  active();
  suggestion=await number2914(f,read,footer);
  smartNumber=!!suggestion
 }
 return {more,broken,smart,improved,smartNumber,disputed:!!(suggestion&&footer.confidence>=35&&/^\d{4,15}$/.test(footer.value)&&suggestion!==footer.value),footer:footer.confidence>=35&&/^\d{4,15}$/.test(footer.value)?footer.value:'',suggestion,no:matched?top:'',conflict:!matched,page:page?.[1]||'',total:page?.[2]||'',rows}
}
// One same-origin package, no third-party requests or network transfer of images.
const engineURL292=()=>new URL('sf-reader-292.js',document.baseURI).href;
function deadline292(promise,ms,onExpire){
 return new Promise((resolve,reject)=>{
  const t=setTimeout(()=>{onExpire?.();reject(Error('TIME'))},ms);
  promise.then(resolve,reject).finally(()=>clearTimeout(t))
 })
}
function ocrPort292(read,stop){
 let params={};
 return {
  setParameters(p){params={...p}},
  async recognize(canvas){
   const blob=await new Promise(ok=>canvas.toBlob(ok,'image/png'));
   if(!blob)throw Error('INPUT');
   return read({params,png:await blob.arrayBuffer()})
  },
  terminate:stop
 }
}
async function worker292(){
 const thread=new Worker(engineURL292());
 let pending;
 const send=message=>new Promise((resolve,reject)=>{
  pending={resolve,reject};
  thread.postMessage(message,message.png?[message.png]:[])
 });
 thread.onerror=e=>{e.preventDefault();pending?.reject(Error('LOAD'))};
 thread.onmessageerror=()=>pending?.reject(Error('READ'));
 thread.onmessage=({data})=>{
  if(data.error)pending?.reject(Error(data.error));
  else pending?.resolve(data)
 };
 try{
  await deadline292(send({init:true}),70000);
  return ocrPort292(send,()=>thread.terminate())
 }catch(e){thread.terminate();throw e}
}
async function inline292(){
 if(!window.loadStockflowReader292)await new Promise((resolve,reject)=>{
  const s=document.createElement('script');s.src=engineURL292();
  s.onload=resolve;s.onerror=()=>reject(Error('LOAD'));document.head.appendChild(s)
 });
 const api=await window.loadStockflowReader292();
 return ocrPort292(m=>({data:api.read(m)}),()=>api.stop())
}
async function localReader29(progress){
 progress('Memuat pembaca · sekitar 4 MB saat pertama kali…');
 try{return await worker292()}
 catch(e){
  if(e.message==='TIME'||e.message==='WASM')throw e;
  progress('Mencoba mode kompatibel…');
  if(e.message!=='ZIP'){
   try{return await deadline292(inline292(),42000)}catch(err){if(err.message==='WASM')throw err}
  }
  return deadline292(legacy292(progress),50000)
 }
}
function error292(e){
 if(!navigator.onLine)return 'HP sedang offline. Sambungkan internet lalu ketuk Baca ulang.';
 if(e?.message==='TIME'||e?.message==='Waktu baca habis')return 'Waktu baca habis. Ketuk Baca ulang saat sinyal stabil.';
 if(e?.message==='WASM'||e?.message==='WebAssembly')return 'Mesin baca tidak didukung browser ini. Buka di Chrome terbaru.';
 return 'Mesin scan belum berhasil dimuat. Ketuk Baca ulang atau Uji pemindai.'
}
function testCanvas292(){
 const c=document.createElement('canvas');c.width=420;c.height=110;
 const ctx=c.getContext('2d');ctx.fillStyle='white';ctx.fillRect(0,0,c.width,c.height);
 ctx.fillStyle='black';ctx.font='bold 62px Arial, sans-serif';ctx.textAlign='center';
 ctx.fillText('483725',210,77);
 return c
}
async function testReader292(output){
 let worker;
 const progress=t=>{output.textContent=t};
 try{
  worker=await localReader29(progress);
  progress('Menguji angka contoh…');
  await worker.setParameters({tessedit_pageseg_mode:'7',tessedit_char_whitelist:'0123456789'});
  const {data}=await deadline292(worker.recognize(testCanvas292()),20000);
  progress(data.text.trim()==='483725'?'Pembaca siap. Angka contoh 483725 terbaca dengan benar.':'Pembaca aktif, tetapi angka contoh belum cocok. Coba lagi.')
 }catch(e){progress(error292(e)+' Kode '+(['WASM','ZIP','TIME','LOAD','MODEL'].includes(e.message)?e.message:'OCR'))}
 finally{worker?.terminate()}
}
function showTest292(){
 const section=document.createElement('section');
 section.className='loginBox';section.innerHTML=`<div class="loginBody"><h1>Uji pemindai</h1><p>StockFlow ${appVersion} · Tes ini hanya membaca angka contoh di perangkat. Stok tidak berubah.</p><div id="example292"></div><button class="primary wide" id="start292">Uji pemindai</button><p role="status" id="out292"></p><a href="./">Kembali ke StockFlow</a></div>`;
 document.body.textContent='';document.body.appendChild(section);section.style.cssText='display:block;width:min(420px,94%);margin:8vh auto';
 const c=testCanvas292();c.style.width='100%';$('#example292').append(c);
 $('#start292').onclick=async e=>{const b=e.currentTarget;b.disabled=true;try{await testReader292($('#out292'))}finally{b.disabled=false}}
}

async function legacy292(progress){
 const url=s=>new URL(s,location.href).href;
 if(!window.Tesseract)await new Promise((resolve,reject)=>{
  const t=document.createElement('script');t.onload=resolve;t.onerror=reject;t.src=url('tesseract.min.js');document.head.appendChild(t)
 });
 // Older Android WebViews may lack WebAssembly integration for 64-bit integers.
 if(typeof WebAssembly==='undefined'||typeof WebAssembly.Global!=='function'||new WebAssembly.Global({value:'i64'},BigInt(0)).value!==BigInt(0))throw Error('WebAssembly');
 return new Promise((resolve,reject)=>window.Tesseract.createWorker('eng',1,{corePath:url('tesseract-core-lstm.js'),workerPath:url('worker.min.js'),workerBlobURL:false,langPath:url('./').replace(/\/$/,''),gzip:false,cacheMethod:'none',errorHandler:reject,logger:m=>{
  if(m.status==='loading language traineddata')progress('Menyiapkan pembaca di HP…')
 }}).then(resolve,reject))
}
function canvas29(img,turn){
 const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true});
 const w=img.naturalWidth,h=img.naturalHeight,scale=Math.min(1,2220/Math.max(w,h));
 c.width=Math.round((turn%2?h:w)*scale);c.height=Math.round((turn%2?w:h)*scale);
 ctx.translate(c.width/2,c.height/2);ctx.rotate(turn*Math.PI/2);ctx.drawImage(img,-w*scale/2,-h*scale/2,w*scale,h*scale);
 return c
}
function straight294(c,slope){
   const rotated=document.createElement('canvas'),theta=-Math.atan(slope);
   const ctx=rotated.getContext('2d',{willReadFrequently:true});
   rotated.width=Math.ceil(c.width*Math.cos(theta)+c.height*Math.abs(Math.sin(theta)));
   rotated.height=Math.ceil(c.height*Math.cos(theta)+c.width*Math.abs(Math.sin(theta)));
   ctx.translate(rotated.width/2,rotated.height/2);ctx.rotate(theta);ctx.drawImage(c,-c.width/2,-c.height/2);
   return rotated
}
// A capture session uses one direction. Only a per-page action can change it.
const angles299=[0,3,1];
const guides299=['HP mendatar. Tulisan FAKTUR tegak di atas.','HP tegak. Arahkan bagian atas faktur ke kanan.','HP tegak. Arahkan bagian atas faktur ke kiri.'];
function angle299(){
 try{
  const a=Number(localStorage.getItem(local272()+':angle299'));
  if(angles299.includes(a))return a
 }catch{}
 return 0
}
function choose299(a){
 if(!angles299.includes(a))return;
 try{localStorage.setItem(local272()+':angle299',String(a))}
 catch{toast('Pilihan hanya berlaku untuk sesi ini.')}
 ui.angle299=a;
 for(const el of document.querySelectorAll('[data-angle299]'))el.setAttribute('aria-pressed',String(+el.dataset.angle299===a));
 const guide=$('#guide299');if(guide)guide.textContent=guides299[angles299.indexOf(a)]
}
function direction299(){
 const angle=ui.angle299??angle299();
 return `<div class="direction299"><div class="label299">Orientasi tetap</div>
 <div class="modes299" role="group" aria-label="Arah bagian atas faktur">${angles299.map((a,i)=>`<button data-angle299="${a}" aria-pressed="${angle===a}"><span aria-hidden="true" class="paper299 paper${a}"></span>${['Mendatar','Tegak kanan','Tegak kiri'][i]}</button>`).join('')}</div>
 <div id="guide299">${guides299[angles299.indexOf(angle)]}</div></div>`
}
function prepare292(img,turn){
 const first=canvas29(img,turn);
 const pixels=c=>c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height);
 const adjust=c=>stretch2910(pixels(c));
 let form;
 try{form=form29(adjust(first))}catch{return {c:first}}
 // Small deskew only. Never flip the image to improve an OCR score.
 if(Math.abs(form.slope)>.012){
  const aligned=straight294(first,form.slope);
  try{
   const f=form29(adjust(aligned));
   if(f.rows.length&&Math.abs(f.slope)<Math.abs(form.slope)&&f.a+f.w*.36<aligned.height)return {c:aligned,form:f,aligned293:true}
  }catch{}
 }
 return {c:first,form}
}

// Keep the visual checks in memory only. They never become invoice data.
const snippets294=new WeakMap();
function clips294(f,p){
 const {a,w,crop,b,bottom,rows,grid,L}=f;
 function clip(x1,y1,x2,y2){
  const c=p.smart14?ink2914(crop(x1,y1,x2,y2,0,1),w):crop(x1,y1,x2,y2,0,2,true);
  if(!c.width||!c.height||c.height<3)return '';
  const canvas=document.createElement('canvas');canvas.width=c.width;canvas.height=c.height;
  const ctx=canvas.getContext('2d'),im=ctx.createImageData(c.width,c.height);
  for(let i=0;i<c.data.length;i++){
   im.data.fill(c.data[i],i*4,i*4+3);
   im.data[4*i+3]=255
  }
  ctx.putImageData(im,0,0);
  return canvas.toDataURL('image/png')
 }
 const center=f.numberY??(a-.145*w);
 snippets294.set(p,clip(.355,center-.020*w,.628,center+.020*w));
 const edge=(i,x)=>grid?.[i]!=null?(grid[i]-L)/w:x;
 rows.forEach(([y,t],i)=>{
  const top=Math.max(b+.001*w,y-.006*w),end=Math.min(bottom,y+.094*w,rows[i+1]?.[0]||bottom);
  if(p.rows[i])snippets294.set(p.rows[i],[
   clip(edge(1,.039)+divider295(crop(edge(1,.039),top,edge(2,.262),end,0,2))/w,top,edge(2,.262),end+(i===rows.length-1?.003*w:0)),
   clip(edge(3,.485),top,edge(4,.548),Math.min(end,t+.006*w)),
   (p.rows[i].desc||p.rows[i].descCheck)?clip(edge(2,.262)+.002,top,edge(3,.485)-.002,Math.min(end,rows[i+1]?.[0]-.004*w||end)):''
  ])
 })
}


async function scan29(files,original=null,rotate=0,points=null,cam=null){
 const fixed=cam?.angle??ui.angle299??angle299();
 const state=draft29(),session=epoch;
 if(!current297(state))return;
 if(!original&&files.length+state.pages.length>limit297)return toast('Maksimal '+limit297+' lembar di antrean.');
 if(busy)return;
 let worker=cam?.worker,loadError,first=original;
 if(cam)cam.worker=null;
 await run(async()=>{
  if(!cam)sheet('Scan faktur','<div class="hero29">'+ico('scan')+'<b id="read29">Menyiapkan foto…</b><small>Smart Scan memproses foto di HP. Tetap buka layar ini.</small></div>');
  const progress=s=>{
   const el=cam?(cam===camera297&&$('#last297')):$('#read29');
   if(el)el.textContent=s
  };
  try{
   for(const file of files){
    if(session!==epoch||!current297(state))return;
    const p=original||page29(),src=file?URL.createObjectURL(file):p.preview;
    if(!original){p.file=file;p.scanning296=true;state.pages.push(p);if(!first)first=p}
    p.checked=false;save296(state);
    let stage='photo';
    try{
     progress('Memeriksa posisi faktur…');
     const img=new Image();
     // Cached previews are already upright. Marked points always refer to that preview.
     img.src=points?p.preview:src;await img.decode();
     const prior=file&&original&&Number.isInteger(p.turn)?p.turn:0;
     // Camera apps sometimes deliver an upright landscape JPEG even in
     // portrait mode. Read as delivered if the aspect differs, without
     // trying a succession of quarter turns or discarding the frame.
     const mismatch=!original&&img.naturalHeight!==img.naturalWidth&&((img.naturalHeight>img.naturalWidth)!==!!fixed);
     let start=points?0:original?(prior+Number(rotate)+4)%4:mismatch?0:fixed;
     let {c,form,aligned293}=points?{c:canvas29(img,0)}:prepare292(img,start);
     // A sideways close-up can also have a landscape frame. Honour
     // the selected direction if no upright grid was found as delivered.
     if(!points&&mismatch&&fixed&&!form?.rows?.length){
      const pixels=stretch2910(c.getContext('2d',{willReadFrequently:true}).getImageData(0,0,c.width,c.height));
      if(!partial293(pixels)?.rows?.length){
       start=fixed;
       ({c,form,aligned293}=prepare292(img,start))
      }
     }
     if(!points){
      if(rotate){snippets294.delete(p);for(const r of p.rows)snippets294.delete(r)}
      p.turn=file?start:0;p.aligned293=!!aligned293;
      if(file||rotate||aligned293)p.preview=c.toDataURL('image/jpeg',.95)
     }
     if(!original&&session===epoch){
      await cache296(state,p);save296(state)
     }
     if(session!==epoch)return;
     const ensureReader=async()=>{
      stage='setup';
      if(loadError)throw loadError;
      if(!worker)worker=await localReader29(progress);
      if(session!==epoch)return;
      stage='read';
     };
     const read=async f=>{
      await ensureReader();
      if(session!==epoch)return;
      progress('Mencocokkan nomor faktur…');
      return deadline292(recognize29(worker,null,progress,f),Math.max(60000,f.rows.length*11500))
     };
     let result,source=form,sourceImage=c;
     if(form?.rows.length&&form.a+form.w*.36<c.height)result=await read(form);
     if(!result||!result.rows.length||result.rows.some(r=>!r.qty||!r.name)||(!result.no&&!result.suggestion)){
      progress('Mencari kolom Nama Barang dan Qty…');
      // A second attempt may refine the crop, never the orientation.
      const retryGrid=async()=>{
       if(session!==epoch)return;
       let candidate=points||!aligned293?c:canvas29(img,start),straightened=false;
       const pixels=stretch2910(candidate.getContext('2d',{willReadFrequently:true}).getImageData(0,0,candidate.width,candidate.height));
       const taps=points?.map(t=>({x:t.x*candidate.width,y:t.y*candidate.height}));
       let found=rows2912(partial293(pixels,taps));
       if(!found?.rows.length){
        const lifted=paper2910(pixels);
        const next=rows2912(partial293(lifted,taps));
        if(next?.rows.length){
         // On a narrow single digit the high contrast pass may recover
         // row positions but ruin letters. Keep the original pixels if both
         // grids describe the same columns and baseline.
         const same=found?.grid&&next.grid&&Math.abs(next.b-found.b)<found.w*.006&&
          Math.abs(next.slope-found.slope)<.007&&found.grid.every((x,i)=>x!=null&&next.grid[i]!=null&&Math.abs(x-next.grid[i])<found.w*.008);
         found=same?{...found,rows:next.rows}:next
        }
       }
       const rawForm=found;
       if(!points&&found&&Math.abs(found.slope)>.024){
        const corrected=straight294(candidate,found.slope);
        const adjusted=rows2912(partial293(stretch2910(corrected.getContext('2d',{willReadFrequently:true}).getImageData(0,0,corrected.width,corrected.height))));
        if(adjusted?.rows.length&&adjusted.rows.length>=found.rows.length&&Math.abs(adjusted.slope)<.024){
         candidate=corrected;found=adjusted;straightened=true
        }
       }
       if(!found?.rows.length)return;
       const alt=await read(found);
       if(straightened&&alt&&alt.suggestion){
        // Resampling can change a faint digit. Do not offer a single-source
        // number unless it is also visible in the original orientation.
        const raw=await read(rawForm);
        if((raw?.no||raw?.suggestion)!==alt.suggestion)alt.suggestion='';
        if(raw&&raw.rows.length===alt.rows.length){
         for(let i=0;i<alt.rows.length;i++){
          const row=alt.rows[i],prior=raw.rows[i];
          if(row.qty&&prior.qty&&row.qty!==prior.qty)row.qty='';
          row.uncertain=row.uncertain||!row.qty||row.name!==prior.name
         }
        }
       }
       if(result&&alt){
        // Keep the primary reading if a second alignment loses a valid row
        // or contradicts the ID. Never mix rows from different orientations.
        const score=x=>x.rows.reduce((v,r)=>v+(r.qty?3:0)+(r.name?1:0),0)+(x.no?6:x.suggestion?2:0);
        const id=x=>x.no||x.suggestion;
        if((result.no&&!alt.no)||(id(result)&&id(alt)&&id(result)!==id(alt))||alt.rows.length<result.rows.length||score(alt)<=score(result))return
       }
       if(alt?.rows.some(r=>r.qty||r.name)){
        if(result?.rows.length===alt.rows.length)result.rows.forEach((prev,i)=>{
         const next=alt.rows[i];
         if(prev.qtyConflict||prev.qty&&next.qty&&prev.qty!==next.qty){
          next.qty='';next.qtyConflict=true;next.review=true;next.uncertain=true
         }
        });
        result=alt;source=found;sourceImage=candidate;
        if(!points){p.aligned293=straightened;if(candidate!==c)p.preview=candidate.toDataURL('image/jpeg',.95)}
       }
      };
      await retryGrid()
     }
     if(!points&&!result?.broken&&!result?.no&&!result?.suggestion&&session===epoch){
      try{
       await ensureReader();
       if(session!==epoch)return;
       progress('Memeriksa tulisan No. Faktur…');
       const key=await deadline292(independent2910(sourceImage,worker,result?source:null),28000);
       // Two reads of the explicit label agree. A conflicting footer still
       // requires a human to verify this proposal against the pictured row.
       if(key){
        result=result||{no:'',page:'',total:'',conflict:true,rows:[]};
        result.disputed=!!result.footer&&key!==result.footer;
        result.suggestion=key
       }
      }catch(e){
       if(stage==='read'&&worker){worker.terminate();worker=null}
       if(!result)throw e
      }
     }
     img.src='';
     if(session!==epoch)return;
     if(!result||(!result.no&&!result.suggestion&&!result.rows.some(r=>r.qty||r.name))){
      p.message=mismatch?'Arah foto berbeda dari pilihan. Kalau tulisan miring, putar satu kali sampai tegak. Kalau sudah tegak, pilih Tandai tabel.':points?'Posisi kolom belum pas. Tandai ulang bagian tengah No. dan Qty di judul tabel atau isi manual.':'Tabel belum terbaca. Putar foto sampai tulisan tegak. Kalau sudah tegak, pilih Tandai tabel.';
      continue
     }
     const staleNumber=result.broken&&!result.no&&p.suggestion&&p.no===p.suggestion;
     if(original&&p.no&&!staleNumber&&!result.no&&!result.suggestion){
      result.no=p.no;result.suggestion=p.suggestion||'';result.keptNo=true
     }
     if(original&&(p.rows.filter(r=>r.name||r.qty||r.id).length>result.rows.length||
        p.rows.filter(r=>r.qty).length>result.rows.filter(r=>r.qty).length||
        p.rows.some((r,i)=>r.desc?.trim()&&alias29(r.desc)!==alias29(result.rows[i]?.desc||''))||
        (p.no&&!staleNumber&&canonical29(p.no)!==canonical29(result.no||result.suggestion||'')))){
      p.message='Bacaan baru kurang lengkap, nomor atau deskripsi berbeda. Isian sebelumnya dipertahankan. Periksa dengan foto.';
      continue
     }
     p.suggestion=result.suggestion;
     p.smart14=result.smart?(result.smartNumber&&result.suggestion?'number':result.improved?'items':'checked'):'';
     p.message=result.disputed?'Nomor atas dan bawah terbaca berbeda. Cek potongan No. Faktur di bawah. Konfirmasi hanya kalau cocok atau ketik nomor yang benar.':result.keptNo?'Nomor sebelumnya dipertahankan. Cocokkan lagi dengan foto.':result.suggestion?'Cocokkan No. Faktur dengan foto. Nomor bawah belum terverifikasi.':result.conflict?'Ketik No. Faktur dari baris teratas. Abaikan Reference No.':'No. Faktur atas dan bawah cocok.';
     if(result.broken){
      if(!p.no)p.message='Cetakan bergeser. Ketik No. Faktur dari foto dan cek angka yang mirip.';
      else if(!result.smartNumber)p.message+=' Cetakan bergeser.'
     }
     if(p.smart14==='number')p.message='Cocokkan usulan nomor dengan foto. Jika salah, ketik nomor yang benar.';
     p.message+=' Cek halaman dan semua baris barang.';
     if(!result.rows.length)p.message+=' Tabel belum terbaca. Pilih Tandai tabel untuk mengambil baris barang.';
     else if(result.rows.some(r=>!r.qty))p.message+=' Lengkapi Qty yang kosong.';
     if(result.rows.some(r=>r.descCheck))p.message+=' Cek deskripsi atau warna yang kurang jelas.';
     if(result.more)p.message+=' Kolom Qty mungkin berisi '+result.more+' baris. Periksa baris yang terlewat.';
     p.no=result.no||result.suggestion||'';p.page=result.page||(original?p.page:'');p.total=result.total||(original?p.total:'');
     p.rows=result.rows.length?result.rows.map(r=>{
      const item=row29(r.name,r.qty,r.desc||'');
      if(r.checkSize||r.review||r.descCheck){item.id='';item.remember=false;item.auto297=false}
      return {...item,desc:r.desc,descCheck:r.descCheck,oilCheck:r.oilCheck,uncertain:r.uncertain,checkSize:r.checkSize,qtyConflict:r.qtyConflict}
     }):[row29()];
     try{clips294(source,p)}catch{snippets294.delete(p)}
    }catch(e){
     if(stage==='setup')loadError=e;
     if(stage==='read'&&worker){worker.terminate();worker=null}
     p.message=stage==='photo'?'Foto gagal dibuka. Coba JPG atau PNG.':stage==='setup'||e?.message==='TIME'?error292(e):'Pembaca berhenti saat membaca foto. Coba Baca ulang.'
    }finally{
     if(file)URL.revokeObjectURL(src);
     if(session===epoch){
      delete p.scanning296;
      const task=cache296(state,p);
      save296(state);
      await task;save296(state);
      if(p.photo296&&!state.unsaved&&(cam||p!==first)){
       delete p.file;delete p.preview;snippets294.delete(p);for(const r of p.rows)snippets294.delete(r)
      }
     }
    }
   }
  }finally{
   if(cam&&camera297===cam)cam.worker=worker;
   else if(worker)worker.terminate()
  }
  if(session===epoch&&first&&!cam){render();edit29(first)}
  if(cam&&camera297!==cam&&session===epoch){render();if(dialog.open)scanHome29()}
 })
}


// Synchronous text checkpoint per browser, project and signed-in user. No posting on restore.
const storage296=()=>local272()+':invoice:1';
function status296(s){
 if(s.conflict297)return 'Draf berubah di tab lain. Muat ulang sebelum lanjut.';
 if(s.unsaved)return 'Draf belum tersimpan. Jangan refresh atau tutup tab ini.';
 if(s.pages.some(p=>p.pending296))return 'Pengiriman terputus. Cek nomor faktur di riwayat sebelum melanjutkan.';
 if(s.pages.some(p=>p.scanning296))return 'Scan terputus. Buka lembar, lalu baca ulang atau lengkapi isian.';
 if(s.pages.some(p=>p.noPhoto296))return 'Isian tersimpan. Ada foto yang tidak bisa dipulihkan setelah refresh.';
 return s.pages.length?'Draf tersimpan di browser ini · Bisa lanjut besok.':'Draf otomatis tersimpan di browser ini saat diisi.'
}
function note296(s){
 return `<small class="note29" id="save296" role="status">${status296(s)}</small>`
}
function save296(s=ui.scan29){
 if(!s||!user||!current297(s))return;
 try{
  const key=storage296();
  const keys=new Set(s.pages.filter(p=>canonical29(p.no)).map(p=>key29(p.no)));
  for(const k of s.zones.keys())if(!keys.has(k.slice(0,36)))s.zones.delete(k);
  for(const p of s.pages){
   if(!p.checked)delete p.lids296;
   if(p.scanning296&&p.rows.some(r=>r.name||r.id||r.qty))delete p.scanning296
  }
  if(!s.pages.length){localStorage.removeItem(key);s.base297=null;s.zones.clear()}
  else{
   const pages=s.pages.map(({file,preview,...p})=>p);
   const raw=JSON.stringify({pages,zones:[...s.zones]});
   if(raw!==s.base297)localStorage.setItem(key,raw);
   s.base297=raw
  }
  if(s.migrating297){
   sessionStorage.removeItem(key);s.migrating297=false
  }
  s.unsaved=false
 }catch{
  if(!s.unsaved)toast('Penyimpanan tidak tersedia. Jangan refresh dulu.');
  s.unsaved=true
 }
 const label=$('#save296');
 if(label){label.textContent=status296(s);label.style.color=s.unsaved?'var(--amber)':''}
}
for(const type of ['input','change'])document.addEventListener(type,e=>{
 if(e.target.matches?.('[data-num29],[data-name29],[data-desc29],[data-units29],[data-lid29],[data-save29],[data-bin29]'))save296()
});
function restore296(){
 let data,raw,legacy;
 try{
  raw=localStorage.getItem(storage296());
  legacy=sessionStorage.getItem(storage296());
  data=JSON.parse(raw||legacy||'null')
 }catch{toast('Draf faktur tidak bisa dibuka.');return}
 if(!data)return;
 try{
  const {pages,zones}=data;
  if(!Array.isArray(pages)||pages.length>limit297||!pages.every(p=>typeof p.no==='string'&&Array.isArray(p.rows)&&p.rows.every(r=>typeof r.name==='string'&&typeof r.qty==='string')))throw Error();
  ui.scan29={pages,zones:new Map(zones),base297:raw,migrating297:!!legacy};
  if(legacy&&raw&&raw!==legacy){
   // Include still-open 2.9.6 pages once when another tab has migrated first.
   const earlier=JSON.parse(legacy);
   const extra=earlier.pages.filter(old=>!pages.some(p=>JSON.stringify(old)===JSON.stringify(p)));
   if(pages.length+extra.length>limit297){
    ui.scan29.migrating297=false;
    toast('Draf lama masih ada di tab ini. Selesaikan antrean lalu muat ulang.')
   }else pages.push(...extra)
  }
  if(ui.scan29.migrating297)save296();
 }catch{toast('Draf tidak terbaca. Periksa faktur sebelum mengisi ulang.')}
}
async function reconcile296(session){
 const s=ui.scan29;
 if(!s||session!==epoch||!current297(s))return;
 const pending=s.pages.filter(p=>p.pending296&&canonical29(p.no)&&key29(p.no)===p.pending296);
 if(!pending.length)return;
 try{
  const seen=await existing29([...new Set(pending.map(p=>p.pending296))]);
  if(session!==epoch||ui.scan29!==s||dialog.open||!current297(s))return;
  const posted=pending.filter(p=>seen.some(r=>r.request_id===p.pending296&&r.actor_id===user.id));
  if(posted.length){
   s.pages=s.pages.filter(p=>!posted.includes(p));
   for(const p of posted)dropPhoto296(p);
   save296(s);render();toast('Faktur yang sudah tercatat dikeluarkan dari draf.')
  }
 }catch{} // Review and submit both recheck request IDs.
}

// Keep large image data out of the synchronous checkpoint. Retain linked photos across restarts.
// Sweep only unreferenced photos for the authenticated user.
let db296;
function photos296(){
 if(!db296)db296=new Promise((resolve,reject)=>{
  const owner=storage296();
  const req=indexedDB.open('sf-scan-cache-296',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('images').createIndex('time','time');
  req.onerror=req.onblocked=()=>reject(Error());
  req.onsuccess=()=>{
   const db=req.result;
   db.onversionchange=()=>{db.close();db296=null};
   const old=db.transaction('images','readwrite').objectStore('images').index('time').openKeyCursor(IDBKeyRange.upperBound(Date.now()-86400000));
   old.onsuccess=()=>{const cur=old.result;if(cur){try{
    const id=String(cur.primaryKey);
    if(id.startsWith(owner+':')){
     const saved=JSON.parse(localStorage.getItem(owner)||sessionStorage.getItem(owner)||'{"pages":[]}');
     if(!saved.pages.some(p=>p.photo296&&imageKey296(owner,p.photo296)===id))old.source.objectStore.delete(cur.primaryKey)
    }
   }catch{}cur.continue()}};
   resolve(db)
  }
 });
 return db296
}
async function imageStore296(op,key,value){
 const db=await photos296();
 return new Promise((resolve,reject)=>{
  const tx=db.transaction('images',op==='get'?'readonly':'readwrite'),store=tx.objectStore('images');
  const request=op==='put'?store.put(value,key):store[op](key);
  tx.oncomplete=()=>resolve(request.result);
  tx.onabort=()=>reject(Error())
 })
}
const key296=meta=>crypto.subtle.importKey('raw',new Uint8Array(meta.secret),'AES-GCM',false,['encrypt','decrypt']);
const imageKey296=(owner,meta)=>owner+':'+meta.id;
function dropPhoto296(p){
 if(!p.photo296)return;
 const id=imageKey296(storage296(),p.photo296);
 delete p.photo296;
 imageStore296('delete',id).catch(()=>{})
}
async function cache296(s,p){
 if(!p.preview||!current297(s))return;
 dropPhoto296(p);
 p.noPhoto296=true;
 const owner=storage296();
 try{
  const meta={id:Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-'),secret:Array.from(crypto.getRandomValues(new Uint8Array(32)))};
  const iv=crypto.getRandomValues(new Uint8Array(12)),id=imageKey296(owner,meta);
  const clips=p.rows.map((r,i)=>{r.clip296=i;return snippets294.get(r)});
  const raw=JSON.stringify([p.preview,snippets294.get(p),clips]);
  const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},await key296(meta),new TextEncoder().encode(raw));
  await imageStore296('put',id,{iv,bytes,time:Date.now()});
  if(s!==ui.scan29||!s.pages.includes(p)){await imageStore296('delete',id);return}
  p.photo296=meta;p.noPhoto296=false
 }catch{} // Retain all text even if the image quota is exhausted.
}
async function resume296(p){
 const s=ui.scan29;
 for(const other of s.pages)if(other!==p&&other.photo296&&other.preview&&!s.unsaved){
  delete other.file;delete other.preview;snippets294.delete(other);for(const r of other.rows)snippets294.delete(r)
 }
 if(p.scanning296){delete p.scanning296;p.message='Scan terputus. Baca ulang jika foto tersedia atau lengkapi secara manual.'}
 if(!p.photo296||p.preview)return edit29(p);
 const meta=p.photo296,key=imageKey296(storage296(),meta),trigger=$('#review29');
 try{
  const {iv,bytes}=await imageStore296('get',key);
  const raw=await crypto.subtle.decrypt({name:'AES-GCM',iv},await key296(meta),bytes);
  const [preview,number,clips]=JSON.parse(new TextDecoder().decode(raw));
  if(!/^data:image\/jpeg;base64,/.test(preview))throw Error();
  p.preview=preview;p.turn=0;p.aligned293=false;
  if(number)snippets294.set(p,number);
  for(const r of p.rows)if(Array.isArray(clips[r.clip296]))snippets294.set(r,clips[r.clip296])
 }catch{p.noPhoto296=true}
 if(s===ui.scan29&&s.pages.includes(p)&&dialog.open&&trigger===$('#review29'))edit29(p)
}


// v2.9.7 • unposted invoice drafts stay on this browser and belong to one account.
const limit297=60;
function current297(s){
 if(!user||s!==ui.scan29)return false;
 try{
  if((s.base297??null)===localStorage.getItem(storage296()))return true
 }catch{return true}
 s.conflict297=true;
 const label=$('#save296');
 if(label)label.textContent=status296(s);
 toast('Draf berubah di tab lain. Muat ulang untuk membuka versi tersimpan.');
 return false
}
window.addEventListener('storage',e=>{
 if(!user||e.key!==storage296())return;
 const s=ui.scan29;
 if(s&&(s.unsaved||busy||dialog.open)){current297(s);return}
 delete ui.scan29;restore296();
 if(!dialog.open&&!busy&&['home','moves'].includes(ui.page))render()
});
function clear297(s){
 if(!current297(s)||!confirm('Hapus semua '+s.pages.length+' lembar draf dari browser ini? Riwayat dan stok tetap sama.'))return;
 const old=s.pages;
 s.pages=[];save296(s);
 if(s.unsaved){s.pages=old;return}
 for(const p of old)dropPhoto296(p);
 s.seen297=new Set();render();scanHome29()
}
// Exact normalized aliases only. Retain numeric sizes, model codes and colors.
const normalized297=name=>compactUnit295(alias29(name).replace(/(\d),(\d)/g,'$1.$2').replace(/(\d)\s*(?:×|x)\s*(?=\d)/g,'$1x'));
// Keep legacy plain-name aliases for blank descriptions only. Variant
// aliases require both fields, including qualifiers like MUDA or TUA.
function variantKey2912(name,desc=''){
 return !name.trim()?'':desc.trim()?name.trim()+' ␟ '+desc.trim():name
}
const mappedKey2912=r=>variantKey2912(r.name,r.desc);
function learn297(pages){
 const map=aliases29(),changes=new Map();
 for(const p of pages)for(const r of p.rows){
  if(!r.name.trim()||r.descCheck||(!r.remember&&r.checkSize))continue;
  const k=normalized297(mappedKey2912(r)),id=r.remember?r.id:'';
  changes.set(k,changes.has(k)&&changes.get(k)!==id?'':id)
 }
 for(const k of [...map.keys()])if(changes.has(normalized297(k)))map.delete(k);
 for(const [k,id] of changes)if(id)map.set(k,id);
 localStorage.setItem(local272()+':alias29',JSON.stringify([...map].slice(-1500)))
}
function match297(name,known){
 if(!name.trim())return '';
 const k=normalized297(name),choices=new Set(),saved=known||aliases29();
 // If this item is known to have descriptions, a blank scan can no
 // longer safely use a remembered name-only SKU.
 const plain=!k.includes(' ␟ ');
 if(plain)for(const other of saved.keys()){
  if(typeof other==='string'&&other.includes(' ␟ ')&&normalized297(other).startsWith(k+' ␟ '))return ''
 }
 for(const p of ui.scan29?.pages||[])if(p.checked)for(const r of p.rows){
  if(plain&&r.desc?.trim()&&normalized297(r.name)===k)return '';
  if(!r.descCheck&&normalized297(mappedKey2912(r))===k)choices.add(r.remember?r.id:'')
 }
 if(!choices.size)for(const [other,id] of saved)if(typeof other==='string'&&normalized297(other)===k)choices.add(id);
 const [id]=choices;
 return choices.size===1&&vs.some(v=>v.id===id)?id:''
}
function rematch297(s){
 const known=aliases29();
 for(const p of s.pages)if(!p.checked)for(const r of p.rows){
  if(r.checkSize||r.descCheck||!r.remember||(!r.auto297&&r.id))continue;
  const id=match297(mappedKey2912(r),known);
  if(id!==r.id){r.id=id;r.cap=''}
  r.auto297=!!id
 }
}
const invoiceKey297=p=>canonical29(p.no)?key29(p.no):'';
function alert297(s,p){
 const k=invoiceKey297(p);
 if(!k)return '';
 if(s.seen297?.has(k))return 'Faktur sudah tercatat oleh tim. Cek riwayat sebelum lanjut.';
 const others=s.pages.filter(x=>x!==p&&invoiceKey297(x)===k);
 if(!others.length)return '';
 if(others.some(x=>+p.page&&+x.page===+p.page))return 'Duplikat di antrean · Halaman yang sama sudah ada.';
 if(others.some(x=>+p.total&&+x.total&&+p.total!==+x.total))return 'Total halaman berbeda untuk nomor ini.';
 if(others.some(x=>!+x.page||!+p.page))return 'Nomor sama di antrean. Cek halaman agar tidak dobel.';
 return ''
}
function warnings297(s){
 if(s!==ui.scan29)return;
 for(const el of document.querySelectorAll('[data-warn297]')){
  const p=s.pages[Number(el.dataset.warn297)];
  if(!p)continue;
  el.textContent=alert297(s,p);el.hidden=!el.textContent
 }
 const info=$('#dupes297');
 if(info){
  const n=$('#delete29')?0:s.pages.filter(p=>alert297(s,p)).length;
  info.textContent=[n?n+' lembar perlu dicek ulang.':'',s.offline297?'Riwayat belum terhubung. Cek ulang saat meninjau stok.':''].filter(Boolean).join(' ');
  info.hidden=!info.textContent
 }
}
let debounce297;
function check297(s,subset=s.pages,delay=0){
 warnings297(s);
 const keys=[...new Set(subset.map(invoiceKey297).filter(Boolean))];
 if(!keys.length)return;
 if(delay){clearTimeout(debounce297);debounce297=setTimeout(()=>{if(ui.scan29===s)check297(s,subset)},delay);return}
 const tick=s.check297=(s.check297||0)+1;
 (async()=>{
  try{
   const seen=await existing29(keys);
   if(ui.scan29!==s||tick!==s.check297)return;
   s.offline297=false;s.seen297=s.seen297||new Set();
   for(const key of keys)s.seen297.delete(key);
   for(const r of seen)s.seen297.add(r.request_id)
  }catch{if(tick===s.check297)s.offline297=true}
  warnings297(s)
 })()
}
function queue297(s){
 const numbers=new Set(s.pages.map(invoiceKey297).filter(Boolean));
 const lines=s.pages.flatMap(p=>p.rows.filter(r=>r.name||r.id||r.qty));
 const total=lines.reduce((sum,r)=>sum+(/^[1-9]\d{0,8}$/.test(r.qty)?Number(r.qty):0),0);
 const checked=s.pages.filter(p=>p.checked).length;
 return `<div class="stats297">${[['Faktur',numbers.size],['Baris barang',lines.length],['Pcs tertulis',total]].map(([l,v])=>`<div><b>${N(v)}</b><small>${l}</small></div>`).join('')}</div><small class="note29">${checked} dari ${s.pages.length} lembar dicek · Qty terisi sebelum cek duplikat dan komponen.</small>`
}
function totals297(groups){
 const ids=new Set();let units=0,missing=false;
 for(const g of groups)for(const v of g.lines.keys()){
  ids.add(v.id);
  const qty=count291(g,v);
  if(qty==null)missing=true;else units+=qty
 }
 $('#total297').innerHTML=`<div class="stats297"><div><b>${groups.length}</b>Faktur</div><div><b>${ids.size}</b>SKU</div><div><b>${missing?'—':N(units)}</b>Pcs keluar</div></div><small class="note29">${missing?'Pilih cara hitung tutup untuk melihat total.':'Total sudah termasuk komponen dan pilihan tutup.'}</small>`
}


let camera297;
function stop297(){
 const cam=camera297;
 if(!cam)return;
 camera297=null;
 if(cam.resize)window.removeEventListener('resize',cam.resize);
 cam.stream?.getTracks().forEach(t=>t.stop());
 cam.worker?.terminate()
}
document.addEventListener('visibilitychange',()=>{
 if(document.hidden&&camera297?.stream){
  stop297();
  if(!busy&&dialog.open)scanHome29()
 }
});
async function burst297(){
 const s=draft29();
 if(!current297(s))return;
 if(s.pages.length>=limit297)return toast('Antrean penuh. Periksa antrean.');
 const angle=ui.angle299??angle299();
 sheet('Scan beruntun',`<div class="row"><b id="count297"></b><button class="text" id="finish297">Lihat antrean ${ico('right')}</button></div>
 <div class="hint299">${guides299[angles299.indexOf(angle)]}</div>
 <div id="frame299"><video id="live297" autoplay muted playsinline></video><div id="outline299" aria-hidden="true" class="side${angle}"><span>FAKTUR</span></div></div>
 <div id="last297" class="card29" role="status"></div>
 <small id="dupes297" class="warn297" hidden></small>
 <button class="primary wide" id="snap297" disabled>${ico('scan')} Foto lembar</button>
 <input type="file" accept="image/*" capture="environment" id="native297" hidden>
 <button class="text wide" id="fallback297">Pakai kamera HP</button>
 ${note296(s)}`);
 const cam=camera297={angle},video=$('#live297'),snap=$('#snap297'),native=$('#native297'),last=$('#last297'),count=$('#count297');
 count.textContent=s.pages.length+' / '+limit297+' lembar';
 last.textContent='Menyiapkan kamera…';
 const ready=()=>{
  const full=s.pages.length>=limit297||!!s.conflict297;
  if(video.videoWidth&&!cam.native){
   const frame=$('#frame299'),ratio=video.videoWidth/video.videoHeight;
   const height=window.innerWidth>window.innerHeight&&window.innerHeight<=530?77:44;
   frame.style.width='min(100%, '+(ratio*height)+'vh)';
   frame.style.aspectRatio=String(ratio);
   video.style.height='auto'
  }
  const wrong=!cam.native&&video.videoWidth&&((video.videoWidth<video.videoHeight)!==!!angle);
  snap.disabled=!!(full||wrong||busy);
  if(full)snap.textContent='Periksa antrean';
  else if(wrong)snap.textContent=angle?'Tegakkan HP atau pakai kamera HP':'Putar HP mendatar atau pakai kamera HP';
  else snap.innerHTML=ico('scan')+(s.pages.length?' Foto berikutnya':' Foto lembar');
  $('#outline299').hidden=!!wrong
 };
 function fallback(){
  cam.stream?.getTracks().forEach(t=>t.stop());cam.stream=null;cam.native=true;
  $('#frame299').hidden=true;video.hidden=true;$('#fallback297').hidden=true;
  last.textContent='Ketuk Foto lembar untuk membuka kamera HP. Setiap hasil masuk ke draf.';
  ready()
 }
 async function read(file){
  if(!file||camera297!==cam||busy||!current297(s))return;
  snap.disabled=true;
  const n=s.pages.length;
  await scan29([file],null,false,null,cam);
  if(camera297!==cam)return;
  ready();
  if(n===s.pages.length){last.textContent='Lembar belum masuk. Coba lagi.';return}
  const p=s.pages[n];
  count.textContent=s.pages.length+' / '+limit297+' lembar';
  last.innerHTML=`<b>${p.no?(p.suggestion?'Cek No. Faktur ':'Faktur ')+esc(p.no):'Nomor belum terbaca'}</b><small class="note29">${p.rows.filter(r=>r.qty||r.name).length} baris terbaca · Periksa di antrean</small><small class="warn297" data-warn297="${n}" hidden></small>`;

  if(p.suggestion||!p.rows.some(r=>r.name||r.qty)||!p.no||p.rows.some(r=>!r.qty)){
   const fix=document.createElement('button');fix.className='text wide';
   fix.textContent='Periksa lembar ini';
   fix.onclick=()=>{if(!busy){scanHome29();void resume296(p)}};
   last.append(fix)
  }
  check297(s);render()
 }
 $('#finish297').onclick=()=>{if(!busy)scanHome29()};
 $('#fallback297').onclick=()=>{if(!busy)fallback()};
 native.onchange=()=>{const file=native.files[0];native.value='';void read(file)};
 snap.onclick=async()=>{
  if(busy||cam.capturing||snap.disabled||camera297!==cam||!current297(s))return;
  if(cam.native){native.click();return}
  cam.capturing=true;snap.disabled=true;
  try{
   const canvas=document.createElement('canvas');
   canvas.width=video.videoWidth;canvas.height=video.videoHeight;
   if(!canvas.width||!canvas.height)throw Error();
   canvas.getContext('2d').drawImage(video,0,0);
   // Prefer an actual still from the camera when its orientation and
   // resolution match the live guide. Keep the captured video frame as backup.
   let blob;
   try{
    const track=cam.stream?.getVideoTracks()[0];
    if(track&&typeof ImageCapture==='function'){
     const still=await deadline292(new ImageCapture(track).takePhoto(),4200);
     const url=URL.createObjectURL(still);
     try{
      const pic=new Image();pic.src=url;await pic.decode();
      if(pic.naturalWidth>=canvas.width&&pic.naturalHeight>=canvas.height&&
        (pic.naturalWidth<pic.naturalHeight)===!!angle)blob=still
     }finally{URL.revokeObjectURL(url)}
    }
   }catch{}
   if(!blob)blob=await new Promise(res=>canvas.toBlob(res,'image/jpeg',.98));
   if(!blob)throw Error();
   await read(blob)
  }catch{if(camera297===cam)fallback()}
  finally{cam.capturing=false}
 };
 try{
  const stream=await navigator.mediaDevices.getUserMedia({audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:2560},height:{ideal:1920}}});
  if(camera297!==cam||cam.native||document.hidden){stream.getTracks().forEach(t=>t.stop());if(camera297===cam)fallback();return}
  video.srcObject=cam.stream=stream;
  await video.play();
  if(camera297===cam&&!cam.native){
   video.onresize=cam.resize=()=>{if(camera297===cam&&!cam.native&&!busy&&!cam.capturing)ready()};
   window.addEventListener('resize',cam.resize);
   last.textContent=video.videoWidth&&Math.max(video.videoWidth,video.videoHeight)<1200?'Resolusi video rendah. Pilih Pakai kamera HP untuk cetakan kecil.':'Penuhi bingkai dengan satu faktur. Tunggu tulisan tajam sebelum memotret.';
   ready()
  }
 }catch{if(camera297===cam)fallback()}
}



// Drafts are local to this browser, project and account. No photos or OCR text in RPCs.
const draft29=()=>ui.scan29||(ui.scan29={pages:[],zones:new Map()});
const canonical29=n=>/^\d{1,15}$/.test(n)?String(n).replace(/^0+/,''):'';
// One warehouse-wide request ID per invoice across devices, reserved UUID v8 range.
function key29(n){
 const val=canonical29(n);
 if(!val)throw Error('Isi nomor faktur 1–15 digit sesuai kertas.');
 const x=val.padStart(15,'0');
 return 'f2900000-0000-8000-8'+x.slice(0,3)+'-'+x.slice(3)
}
function aliases29(){
 try{return new Map(JSON.parse(localStorage.getItem(local272()+':alias29')||'[]'))}catch{return new Map()}
}
const alias29=s=>s.trim().toLowerCase().replace(/\s+/g,' ');
const compactUnit295=key=>key.replace(/(\d) (liter|litre|ml|gram|kg|mm|cm)\b/g,'$1$2');
function row29(name='',qty='',desc=''){
 const id=match297(variantKey2912(name,desc));
 return {name,qty,desc,id,auto297:!!id,cap:'',remember:true}
}
const page29=()=>({no:'',page:'',total:'',rows:[row29()],checked:false});
function validatePage29(p){
 if(p.suggestion)throw Error('Cocokkan nomor dengan cetakan dan ketuk Konfirmasi No. Faktur.');
 key29(p.no);
 if(!/^[1-9]\d?$/.test(p.page)||!/^[1-9]\d?$/.test(p.total)||+p.page>+p.total)throw Error('Cek halaman dan total lembar sesuai cetakan.');
 const items=[];
 for(const r of p.rows){
  const v=vs.find(a=>a.id===r.id),n=+r.qty;
  if(!v)throw Error('Pilih SKU aktif di setiap baris.');
  if(!/^[1-9]\d*$/.test(r.qty)||!qtyOK26(n))throw Error('Isi jumlah unit yang benar untuk '+v.sku+'.');
  items.push([v,n]);
  const {body}=info28(v);
  if(v.part281){
   const part=linked281(v);if(!part)throw Error('Komponen '+v.sku+' tidak aktif.');
   items.push([part,n])
  }else if(body){
   if(body==='cup'&&r.cap==='none')continue;
   const cap=lids28(body).find(c=>c.id===r.cap);
   if(!cap)throw Error('Cek pilihan tutup '+v.sku+'.');
   items.push([cap,n,true])
  }
 }
 if(!items.length)throw Error('Tambahkan barang.');
 return items
}
function group29(pages){
 const groups=new Map();
 for(const p of pages){
  if(!p.checked)throw Error('Periksa setiap lembar dulu.');
  const entries=validatePage29(p),key=key29(p.no);
  if(!groups.has(key))groups.set(key,{key,no:p.no,total:+p.total,pages:[],lines:new Map(),included:new Map(),overlap:new Map()});
  const g=groups.get(key);
  if(g.pages.some(x=>+x.page===+p.page))throw Error('Faktur '+g.no+' halaman '+p.page+' ada dua kali.');
  if(g.total!==+p.total)throw Error('Total halaman faktur '+g.no+' berbeda.');
  g.pages.push(p);
  for(const [v,n,included] of entries){
   g.lines.set(v,(g.lines.get(v)||0)+n);
   if(included)g.included.set(v,(g.included.get(v)||0)+n)
  }
 }
 for(const g of groups.values()){
  if(g.pages.length!==g.total)throw Error('Faktur '+g.no+' baru '+g.pages.length+' dari '+g.total+' halaman.');
  // Printed lids can be either the bottle's component or a separate purchase.
  for(const [v,kit] of g.included){
   const printed=g.lines.get(v)-kit;
   if(printed>0)g.overlap.set(v,{kit,printed,mode:''})
  }
  if(g.lines.size>100)throw Error('Maksimal 100 SKU per faktur termasuk komponen.')
 }
 return [...groups.values()]
}
function count291(g,v){
 const match=g.overlap.get(v);
 if(!match||match.mode==='extra')return g.lines.get(v);
 if(match.mode==='shared')return Math.max(match.kit,match.printed);
 return null
}
function plans29(groups,zones){
 const used=new Map(),usedBins=new Map();
 return groups.map(g=>{
  const items=[];
  for(const v of g.lines.keys()){
   const n=count291(g,v);
   if(n==null)throw Error('Faktur '+g.no+' · Pilih cara menghitung tutup '+v.sku+'.');
   if(!qtyOK26(n))throw Error('Periksa jumlah '+v.sku);
   used.set(v,(used.get(v)||0)+n);
   if(used.get(v)>+v.stock)throw Error(v.sku+' perlu '+N(used.get(v))+' unit. Stok hanya '+N(v.stock)+'.');
   const item={variant_id:v.id,kind:'OUT',qty:n};
   if(detailed(v)){
    const z=zones.get(g.key+v.id),avail=zoneList(v).find(([s])=>s===z);
    if(!avail)throw Error('Pilih lokasi '+v.sku+' untuk faktur '+g.no+'.');
    const k=v.id+':'+z;
    usedBins.set(k,(usedBins.get(k)||0)+n);
    if(usedBins.get(k)>+avail[1])throw Error(v.sku+' di '+zoneName(z)+' tidak cukup. Pindahkan stok ke satu lokasi dulu.');
    item.zone=z;item.rev=v.sf_rev
   }
   items.push(item)
  }
  return {g,items}
 })
}
async function existing29(keys){
 if(keys.length>20){
  const found=[];
  for(let i=0;i<keys.length;i+=20)found.push(...await existing29(keys.slice(i,i+20)));
  return found
 }
 const {error,data}=await db.from('stock_batches').select('request_id,actor_id,created_at,sf_plan').in('request_id',keys);
 if(error)throw Error('Belum bisa cek faktur tim. Periksa koneksi dan pengaturan lokasi 2.3.');
 return data
}
function scanHome29(){
 const state=draft29(),pages=state.pages;
 save296(state);
 sheet('Scan faktur',`<div class="hero29"><span class="tile blue">${ico('scan')}</span><b>Smart Scan · Barang keluar</b><small>Foto seluruh faktur sampai nomor kanan bawah. Cetakan pudar akan dibaca ulang otomatis di HP.</small>
 ${direction299()}
 <input type="file" id="cam29" accept="image/*" capture="environment" hidden><input type="file" id="files29" accept="image/*" multiple hidden>
 <button class="primary wide" id="burst297">${ico('scan')} Scan beruntun</button>
 <div class="pair29"><button class="soft" id="take29">${ico('scan')} Kamera</button><button class="soft" id="pick29">${ico('upload')} Galeri</button></div></div>
 <div class="row"><button class="text" id="manual29">${ico('plus')} Isi manual</button><button class="text" data-history29>${ico('history')} Cek faktur</button></div>
 ${note296(state)}
 <div class="row group"><h2>Antrean</h2><small>${pages.length} / ${limit297} lembar</small></div>
 ${pages.length?queue297(state):''}
 <small class="warn297" role="status" id="dupes297" hidden></small>
 ${pages.map((p,i)=>`<button class="row item" data-edit29="${i}"><span class="tile ${p.checked?'green':'amber'}">${ico(p.checked?'check':'warn')}</span><span class="grow"><b>${p.no?'Faktur '+esc(p.no):'Lembar '+(i+1)}</b><small>Hal. ${esc(p.page)||'?'}/${esc(p.total)||'?'} · ${p.rows.length} baris · ${p.checked?'Dicek':'Perlu dicek'}</small><small class="warn297" data-warn297="${i}" hidden></small></span>${ico('right')}</button>`).join('')}
 ${pages.length?`<button class="primary wide" id="review29">Tinjau stok keluar ${ico('arrow')}</button>`:''}
 ${pages.length?'<button class="text wide red" id="clear297">Kosongkan draf</button>':''}
 <small class="note29">Draf dan foto tetap di browser ini untuk akunmu, termasuk setelah keluar akun. Hapus draf jika HP dipakai bersama. Stok berubah setelah konfirmasi akhir.</small>`);
 for(const el of document.querySelectorAll('[data-angle299]'))el.onclick=()=>choose299(+el.dataset.angle299);
 $('#burst297').onclick=burst297;
 if($('#clear297'))$('#clear297').onclick=()=>clear297(state);
 check297(state);
 for(const [btn,input] of [['#take29','#cam29'],['#pick29','#files29']]){
  const el=$(input);$(btn).onclick=()=>el.click();el.onchange=()=>{if(el.files.length)scan29([...el.files])}
 }
 $('#manual29').onclick=()=>{
  if(pages.length>=limit297)return toast('Antrean penuh.');
  const p=page29();pages.push(p);render();edit29(p)
 };
 document.querySelectorAll('[data-edit29]').forEach(b=>b.onclick=()=>resume296(pages[b.dataset.edit29]));
 if($('#review29'))$('#review29').onclick=()=>run(review29)
}
const skuText29=v=>join(v.name,info28(v).label,v.sku);
function pick29(p,r){
 sheet('Cocokkan SKU',`<button class="text" id="back29">‹ Kembali</button><b class="note29">${join(r.name,r.desc||'')||'Pilih produk dan varian'}</b>${search('Cari produk, varian atau SKU','','look29')}<div id="suggest29"></div>`);
 $('#back29').onclick=()=>edit29(p,r);
 const refresh=()=>{
  const q=$('#look29').value,words=fold27(r.name).split(' ').filter(w=>w.length>1);
  const description=fold27(r.desc);
  let list=q?search27(q):vs.slice();
  if(!q&&words.length){
   const score=v=>{
    const base=words.reduce((n,w)=>n+(fold27(v.name).includes(w)?4:fold27(v.label).includes(w)?2:0),0);
    const label=fold27(info28(v).label);
    return base+(base&&description?(label===description?3.5:(' '+label+' ').includes(' '+description+' ')?3:0):0)
   };
   list=list.map(v=>[v,score(v)]).sort((a,b)=>b[1]-a[1]).map(t=>t[0])
  }
  $('#suggest29').innerHTML=list.slice(0,40).map((v,i)=>`<button class="row item" data-choice29="${i}"><span class="grow"><b>${esc(v.name)}</b><small>${join(info28(v).label,v.sku)}</small></span><b>${N(v.stock)}</b></button>`).join('')||empty('SKU belum ditemukan. Tambahkan di Produk dulu.');
  document.querySelectorAll('[data-choice29]').forEach(b=>b.onclick=()=>{
   r.id=list[b.dataset.choice29].id;r.auto297=false;r.cap='';p.checked=false;edit29(p,r)
  })
 };
 $('#look29').oninput=refresh;refresh()
}


function mark293(p){
 const points=[];
 sheet('Tandai tabel',`<button class="text" id="cancel293">‹ Kembali ke lembar</button>
 <p role="status" id="tip293">1 dari 2 · Ketuk tengah tulisan “No.” di kiri Nama Barang, bukan No. Faktur.</p>
 <div style="overflow:auto;max-height:47vh;border-radius:12px"><div id="map293" style="position:relative;width:180%"><img alt="Tabel pada faktur" style="display:block;width:100%;max-width:none" draggable="false"></div></div>
 <small>Geser untuk melihat kolom lain. Tandai dua judul di baris yang sama. Isian lembar diganti jika berhasil.</small>
 <div class="pair29"><button class="text" id="reset293">Ulangi</button><button class="primary" id="read293" disabled>Baca tabel</button></div>`);
 const map=$('#map293'),img=$('#map293 img');
 img.src=p.preview;
 $('#cancel293').onclick=()=>edit29(p);
 $('#reset293').onclick=()=>mark293(p);
 img.onclick=e=>{
  if(points.length>=2)return;
  const box=img.getBoundingClientRect(),x=(e.clientX-box.left)/box.width,y=(e.clientY-box.top)/box.height;
  if(points.length&&x<=points[0].x+.07){$('#tip293').textContent='Pilih Qty di sebelah kanan No. atau ketuk Ulangi.';return}
  points.push({x,y});
  const mark=document.createElement('i');
  mark.style.cssText='position:absolute;pointer-events:none;transform:translate(-50%,-50%);border-radius:50%;border:3px solid #195cf8;box-shadow:0 0 0 2px white;width:24px;height:24px;left:'+x*100+'%;top:'+y*100+'%';
  map.append(mark);
  $('#tip293').textContent=points.length===1?'2 dari 2 · Ketuk tengah tulisan “Qty” di judul tabel.':'Cek kedua lingkaran, lalu ketuk Baca tabel.';
  $('#read293').disabled=points.length!==2
 };
 $('#read293').onclick=()=>{if(points.length===2)scan29([p.file],p,false,points)}
}


function edit29(p,focus){
 const state=draft29(),pages=state.pages;
 save296(state);
 const num=(k,label,max)=>`<label>${label}<input inputmode="numeric" maxlength="${max}" autocomplete="off" data-num29="${k}" value="${esc(p[k])}"></label>`;
 sheet('Periksa lembar '+(pages.indexOf(p)+1),`<div class="row"><button class="text" data-scan29>‹ Antrean</button>
 <button class="text red" id="delete29">Hapus lembar</button></div>
 ${note296(state)}
 <small class="warn297" role="status" data-warn297="${pages.indexOf(p)}" hidden></small>
 <small id="dupes297" class="warn297" hidden></small>
 ${p.preview?`<button id="photo29" aria-label="Perbesar foto"><img alt="Lembar faktur"></button>
 <small>Ketuk foto untuk zoom. Putar hanya lembar ini untuk membaca ulang.</small>
 <div class="turns299"><button class="soft" data-turn299="3">↶ Kiri</button><button class="soft" data-turn299="2">180°</button><button class="soft" data-turn299="1" id="turn29">Kanan ↷</button></div>
 <button class="text wide" id="retry292">${ico('refresh')} Baca ulang tanpa putar</button>`:''}
 ${p.smart14?`<div style="display:flex;align-items:center;gap:7px;color:var(--brand);font-size:14px;font-weight:700;margin:8px 0">${ico('scan')} Smart Scan · ${p.smart14==='number'&&p.suggestion?'Periksa usulan nomor':p.smart14==='items'?'Cek hasil baca ulang':'Selesai membandingkan'}</div>`:''}
 ${p.message?`<div class="warn29">${esc(p.message)}</div>`:'<small>Gunakan No. Faktur di atas atau di pojok kanan bawah. Abaikan Reference No.</small>'}
 ${snippets294.get(p)?`<img src="${esc(snippets294.get(p))}" alt="Baris nomor pada foto" style="display:block;width:100%;max-width:370px;border-radius:7px;margin:8px auto">`:''}
 ${p.suggestion?`<button id="use293" class="primary wide">Konfirmasi No. Faktur ${esc(p.suggestion)}</button>`:''}
 ${p.preview?'<button class="text" id="mark293">Tandai tabel</button><button class="text" id="check292">Uji pemindai</button><small id="out292" role="status"></small>':''}
 <div class="nums29">${num('no','No. Faktur',15)}${num('page','Hal.',2)}${num('total','Dari',2)}</div>
 <button class="text" id="one29">Cuma 1 halaman</button>
 ${p.rows.map((r,i)=>{
  const v=vs.find(x=>x.id===r.id),body=v&&info28(v).body;
  return `<section class="card29" id="row29-${i}">
   <div class="row"><b>Barang ${i+1}</b><button class="icon" data-rm29="${i}" aria-label="Hapus barang ${i+1}">${ico('close')}</button></div>
   ${r.qtyConflict?'<small class="warn297" data-conflict2910>Dua bacaan Qty berbeda. Isi jumlah sesuai foto.</small>':''}
   ${r.oilCheck?'<small style="color:var(--amber)">Cek tipe oli, kode SAE, spesifikasi dan volume pada foto sebelum pilih SKU.</small>':r.checkSize?'<small style="color:var(--amber)">Cek angka ukuran di foto sebelum memilih SKU.</small>':r.uncertain?'<small style="color:var(--amber)">Bacaan kurang jelas. Cocokkan nama dan Qty.</small>':''}
   ${snippets294.get(r)?`<div style="display:grid;grid-template-columns:1fr 23%;gap:8px;align-items:start;margin:6px 0">${snippets294.get(r).slice(0,2).map((src,j)=>src?`<img alt="${j?'Qty':'Nama barang'} pada foto" style="display:block;width:100%;border-radius:6px" src="${esc(src)}">`:'').join('')}</div>`:''}
   <label>Nama di faktur<textarea rows="2" maxlength="160" placeholder="Opsional jika pilih SKU langsung" data-name29="${i}">${esc(r.name)}</textarea></label>
   <label>Deskripsi / warna
    ${snippets294.get(r)?.[2]?`<img src="${esc(snippets294.get(r)[2])}" alt="Deskripsi pada foto" style="display:block;width:78%;max-width:310px;border-radius:6px;margin:6px 0">`:''}
    <input data-desc29="${i}" maxlength="110" autocomplete="off" placeholder="Kosong jika tidak ada" value="${esc(r.desc||'')}">
   </label>
   ${r.descCheck?'<small class="warn297" data-descwarn>Periksa kolom Deskripsi di foto. Isi warna jika ada dan pilih SKU secara manual.</small>':''}
   <button class="match29" data-match29="${i}"><span>${v?skuText29(v):'Pilih SKU gudang'}</span>${ico('right')}</button>
   ${v&&r.auto297?'<small class="match297">SKU otomatis · Cek lagi ukuran dan warna</small>':''}
   ${v?.part281?`<small>Komponen · ${esc(v.part281)}</small>`:body?`<label>Tutup ${desc28(body)}<select data-lid29="${i}"><option value="">Pilih tutup</option>${body==='cup'?'<option value="none" '+(r.cap==='none'?'selected':'')+'>Tanpa tutup</option>':''}${lids28(body).map(c=>`<option value="${c.id}" ${c.id===r.cap?'selected':''}>${join(info28(c).label,N(c.stock)+' pcs')}</option>`).join('')}</select></label>`:''}
   <div class="row"><label class="check29"><input type="checkbox" data-save29="${i}" ${r.remember?'checked':''}>Ingat nama, warna & SKU</label>
   <label class="qty29">Qty (pcs)<input inputmode="numeric" maxlength="9" data-units29="${i}" value="${esc(r.qty)}"></label></div>
  </section>`
 }).join('')}
 <button id="add29" class="soft wide">${ico('plus')} Tambah baris</button>
 <label class="check29"><input id="confirm29" type="checkbox" ${p.checked?'checked':''}>Nomor, halaman, barang, deskripsi, varian dan jumlah pcs sudah sesuai faktur.</label>
 <button id="keep29" class="primary wide">${ico('check')} Simpan ke antrean</button>`);
 check297(state,[p]);
  if($('#use293'))$('#use293').onclick=()=>{p.no=p.suggestion;p.suggestion='';p.checked=false;p.message='Cek nomor, halaman, dan semua barang dengan faktur.';edit29(p)};
 if(p.preview){
  $('#mark293').onclick=()=>mark293(p);
  $('#photo29 img').src=p.preview;
  $('#photo29').onclick=()=>$('#photo29').classList.toggle('zoom29');
  $('#check292').onclick=()=>run(()=>testReader292($('#out292')));
  $('#retry292').onclick=()=>{
   if((p.no||p.page||p.total||p.rows.some(r=>r.id||r.qty||r.name))&&!confirm('Baca ulang foto? Isian lembar ini akan diganti jika berhasil.'))return;
   scan29([p.file],p)
  };
  for(const b of document.querySelectorAll('[data-turn299]'))b.onclick=()=>{
   if((p.no||p.page||p.total||p.rows.some(r=>r.id||r.qty||r.name))&&!confirm('Putar dan baca ulang? Isian lembar ini akan diganti jika berhasil.'))return;
   scan29([p.file],p,+b.dataset.turn299)
  }
 }
 const dirty=()=>{p.checked=false;$('#confirm29').checked=false};
 $('#delete29').onclick=()=>{if(current297(state)&&confirm('Hapus lembar ini dari antrean?')){dropPhoto296(p);pages.splice(pages.indexOf(p),1);save296(state);render();scanHome29()}};
 $('#one29').onclick=()=>{p.page=p.total='1';p.checked=false;edit29(p)};
 document.querySelectorAll('[data-num29]').forEach(t=>t.oninput=()=>{dirty();if(t.dataset.num29==='no'&&p.suggestion){p.suggestion='';$('#use293')?.remove();p.message='Cek nomor, halaman, dan semua barang dengan faktur.';}p[t.dataset.num29]=t.value.trim();check297(state,[p],400)});
 p.rows.forEach((r,i)=>{
  const field=k=>$('['+'data-'+k+'29="'+i+'"]');
  field('rm').onclick=()=>{p.rows.splice(i,1);p.checked=false;edit29(p)};
  field('match').onclick=()=>pick29(p,r);
  field('name').oninput=e=>{
   dirty();
   const value=e.target.value;
   if(r.id&&alias29(value)!==alias29(r.name)){
    r.id='';r.auto297=false;r.cap='';r.name=value;
    const pos=e.target.selectionStart;
    edit29(p,r);const input=field('name');input.focus();input.setSelectionRange(pos,pos);
   }else r.name=value
  };
  field('desc').oninput=e=>{
   dirty();
   const value=e.target.value,changed=alias29(value)!==alias29(r.desc||'');
   r.desc=value;
   if(!changed)return;
   r.descCheck=false;
   e.target.closest('section')?.querySelector('[data-descwarn]')?.remove();
   if(r.id){
    const pos=e.target.selectionStart;
    r.id='';r.auto297=false;r.cap='';
    edit29(p,r);const input=field('desc');input.focus();input.setSelectionRange(pos,pos)
   }
  };
  field('desc').onchange=field('name').onchange=()=>{
   if(!r.id&&r.remember&&!r.checkSize&&!r.descCheck&&document.body.contains(field('name'))){
    const id=match297(mappedKey2912(r));
    if(id){r.id=id;r.auto297=true;edit29(p,r)}
   }
  };
  field('units').oninput=e=>{
   dirty();r.qty=e.target.value.trim();
   if(r.qtyConflict&&/^[1-9]\d{0,8}$/.test(r.qty)){
    r.qtyConflict=false;e.target.closest('section')?.querySelector('[data-conflict2910]')?.remove()
   }
  };
  field('save').onchange=e=>{r.remember=e.target.checked};
  if(field('lid'))field('lid').onchange=e=>{dirty();r.cap=e.target.value}
 });
 $('#add29').onclick=()=>{const r=row29();p.rows.push(r);p.checked=false;edit29(p,r)};
 $('#keep29').onclick=()=>{
  try{
   if(!current297(state))return;
   validatePage29(p);
   if(state.seen297?.has(key29(p.no)))throw Error('Faktur sudah diproses oleh tim. Cek riwayat.');
   if(pages.some(q=>q!==p&&canonical29(q.no)===canonical29(p.no)&&+q.page===+p.page))throw Error('Halaman ini sudah ada di antrean. Cek nomor atau hapus salinan.');
   if(!$('#confirm29').checked)throw Error('Cocokkan dengan kertas lalu centang konfirmasi.');
   p.checked=true;rematch297(state);
   const next=pages.find(x=>!x.checked);
   scanHome29();if(next)resume296(next)
  }catch(e){toast(e.message)}
 };
 if(focus)$('#row29-'+p.rows.indexOf(focus))?.scrollIntoView({block:'center'})
}
async function review29(){
 const state=draft29(),session=epoch;
 if(!current297(state))return;
 if(getPending()||sessionStorage.getItem('stockflow_pending_bulk'))throw Error('Tinjau transaksi tertunda lebih dulu.');
 await load();if(session!==epoch)return;
 const groups=group29(state.pages);
 if(!groups.length)return;
 const seen=await existing29(groups.map(g=>g.key));if(session!==epoch)return;
 if(seen.length){
  const g=groups.find(a=>a.key===seen[0].request_id);
  return toast('Faktur '+g.no+' sudah diproses oleh '+who(seen[0].actor_id)+'. Hapus salinan dari antrean.')
 }
 const picks=[],caps=[];
 sheet('Tinjau stok keluar',`<button class="text" data-scan29>‹ Antrean</button><div class="hero29"><b>${groups.length} faktur · ${state.pages.length} lembar</b><small>Tiap faktur disimpan utuh. Jika satu gagal, proses berhenti dan yang sudah berhasil tetap tercatat.</small></div>
 <div id="total297" aria-live="polite"></div>
 ${groups.map(g=>`<section class="card29"><b>Faktur ${esc(g.no)}</b>${[...g.lines].map(([v,n])=>{
  let selector='',lid='',amount='−'+N(n);
  if(g.overlap.has(v)){
   const {kit,printed}=g.overlap.get(v),i=caps.push({g,v})-1;
   const mode=g.pages[0].lids296?.[v.id];
   const same=mode&&mode.kit===kit&&mode.printed===printed&&mode.key===g.key&&['shared','extra'].includes(mode.choice);
   if(same)g.overlap.get(v).mode=mode.choice;
   amount=`<span id="amount291-${i}">${same?'−'+N(count291(g,v)):'?'}</span>`;
   lid=`<div class="warn29">Butuh ${N(kit)} tutup untuk botol atau toples. Faktur juga mencantumkan ${N(printed)} tutup ini.</div>
    <label>Baris tutup di faktur<select data-overlap291="${i}">
     <option value="">Pilih cara hitung</option>
     <option value="shared" ${same&&mode.choice==='shared'?'selected':''}>Sudah termasuk · ${N(Math.max(kit,printed))} total</option>
     <option value="extra" ${same&&mode.choice==='extra'?'selected':''}>Tambahan · ${N(kit+printed)} total</option>
    </select></label>`
  }
  if(detailed(v)){
   const key=g.key+v.id,zs=zoneList(v),i=picks.push({key,zs})-1;
   selector=`<label>Ambil dari<select data-bin29="${i}"><option value="">Pilih lokasi</option>${zs.map(([z,q],j)=>`<option value="${j}" ${state.zones.get(key)===z?'selected':''}>${join(zoneName(z),N(q)+' pcs')}</option>`).join('')}</select></label>`
  }
  return `<div class="line29"><div class="row"><span class="grow">${skuText29(v)}</span><b class="amber">${amount}</b></div><small>${join(v.location,'Stok '+N(v.stock)+' pcs')}</small>${lid}${selector}</div>`
 }).join('')}</section>`).join('')}
 ${note296(state)}
 <small class="note29">Pastikan nomor faktur belum pernah dipakai. Transaksi manual lama perlu dicek sendiri.</small>
 <button class="primary wide" id="send29">Potong stok · ${groups.length} faktur</button>`);
 totals297(groups);
 document.querySelectorAll('[data-overlap291]').forEach(t=>t.onchange=()=>{
  const i=t.dataset.overlap291,{g,v}=caps[i];
  const overlap=g.overlap.get(v);
  overlap.mode=t.value;totals297(groups);
  const p=g.pages[0];
  if(!p.lids296)p.lids296={};
  p.lids296[v.id]={choice:t.value,key:g.key,kit:overlap.kit,printed:overlap.printed};
  save296(state);
  const n=count291(g,v);
  $('#amount291-'+i).textContent=n==null?'?':'−'+N(n)
 });
 document.querySelectorAll('[data-bin29]').forEach(t=>t.onchange=()=>{
  const {key,zs}=picks[t.dataset.bin29];
  if(t.value==='')state.zones.delete(key);else state.zones.set(key,zs[+t.value][0])
 });
 $('#send29').onclick=()=>run(()=>post29(plans29(groups,state.zones),state))
}
async function post29(plans,state){
 const session=epoch,done=[];
 let message='',failed=false;
 try{
  for(const {g,items} of plans){
   if(epoch!==session||!current297(state))return;
   $('#send29').textContent='Menyimpan '+g.no+'…';
   if((await existing29([g.key])).length)throw Error('Nomor ini sudah dipakai.');
   if(epoch!==session||!current297(state))return;
   // sf23_stock locks the request and enforces stock and bin revisions atomically.
   for(const p of g.pages)p.pending296=g.key;
   save296(state);
   await rpc('sf23_stock',{p_items:items,p_request_id:g.key,p_note:'[SF29] Faktur '+g.no});
   if(epoch!==session)return;
   if(!current297(state)){
    closeSheet();delete ui.scan29;restore296();render();
    toast('Faktur '+g.no+' sudah tercatat. Cek draf terbaru sebelum lanjut.');return
   }
   done.push(g.no);
   for(const p of g.pages)dropPhoto296(p);
   state.pages=state.pages.filter(p=>!g.pages.includes(p));
   save296(state);
   try{
    learn297(g.pages)
   }catch{failed=true}
   // A preceding invoice can change revisions on the same SKU.
   for(const other of plans.slice(done.length))for(const item of other.items){
    const prev=items.find(x=>x.variant_id===item.variant_id);
    if(prev&&'zone' in item)item.rev=Number(item.rev)+(prev.zone===''?1:2)
   }
  }
 }catch(e){
  message='Cek faktur '+plans[done.length]?.g.no+' di Cek faktur sebelum mengulang. '+(e.message||'Koneksi terputus.')
 }
 if(session!==epoch)return;
 try{await load()}catch{message+=' Perbarui stok saat tersambung.'}
 if(session!==epoch)return;
 if(state.pages.length){render();scanHome29()}else{state.zones.clear();closeSheet();render()}
 toast([done.length?done.length+' faktur tersimpan.':'',message,failed?'Nama SKU gagal diingat di HP.':''].filter(Boolean).join(' '))
}
function history29(){
 sheet('Cek faktur tim',`<label>Nomor faktur<input id="no29" inputmode="numeric" maxlength="15" autocomplete="off" placeholder="Ketik nomor lengkap"></label><button class="primary wide" id="find29">${ico('search')} Cari faktur</button><div id="hit29"></div><small class="note29">Untuk faktur yang dicatat lewat Scan faktur, termasuk input manual di menu itu.</small><button class="text wide" data-scan29>Ke antrean</button>`);
 $('#find29').onclick=()=>run(async()=>{
  const hit=$('#hit29'),n=$('#no29').value.trim();hit.innerHTML='';
  const [r]=await existing29([key29(n)]);
  hit.innerHTML=r?`<section class="card29"><b>Faktur ${esc(n)} · Tercatat</b><small>${join(who(r.actor_id),dt(r.created_at))}</small>
  ${r.sf_plan[0].map(i=>`<div class="line29">${find(i.variant_id)?skuText29(find(i.variant_id)):'SKU lama'}<small>Keluar ${N(i.qty)} pcs ${i.zone!=null?'· '+esc(zoneName(i.zone)):''}</small></div>`).join('')}</section>`:empty('Nomor '+n+' belum tercatat lewat Scan faktur.','history')
 })
}

if(new URLSearchParams(location.search).get('uji')==='scan')showTest292();else init().catch(()=>toast('Muat ulang StockFlow untuk mencoba lagi.'));

async function readTable(file){
 if(/\.csv$/i.test(file.name)){
  const text=(await file.text()).replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n');
  const sep=text.split('\n',1)[0].match(/[,;\t]/)?.[0]||',';
  let row=[],cell='',quoted=false,rows=[];
  for(let i=0;i<=text.length;i++){
   const ch=text[i]??'\n';
   if(ch==='"'){
    if(quoted&&text[i+1]==='"'){cell+='"';i++}else quoted=!quoted
   }else if(!quoted&&(ch===sep||ch==='\n')){
    row.push(cell);cell='';
    if(ch==='\n'){if(row.some(norm))rows.push(row);row=[]}
    if(row.length>256||rows.length>10000)throw Error('Tabel terlalu besar. Pisahkan file terlebih dahulu.')
   }else cell+=ch
  }
  if(quoted||!rows.length)throw Error('Cek isi dan tanda kutip di CSV.');
  return rows
 }
 if(!/\.xlsx$/i.test(file.name))throw Error('Pilih file .xlsx atau .csv.');
 const bad=()=>{throw Error('File Excel tidak terbaca. Simpan lembar sebagai CSV lalu coba lagi.')};
 const bytes=new Uint8Array(await file.arrayBuffer()),view=new DataView(bytes.buffer);
 const u16=i=>view.getUint16(i,true),u32=i=>view.getUint32(i,true),dec=new TextDecoder();
 let end=bytes.length-22;
 while(end>=0&&end>bytes.length-65558&&u32(end)!==0x06054b50)end--;
 if(end<0||u32(end)!==0x06054b50||u16(end+10)>4096)bad();
 const files=new Map();
 for(let n=u16(end+10),p=u32(end+16);n>0;n--){
  if(p+46>bytes.length||u32(p)!==0x02014b50)bad();
  const len=u16(p+28);
  files.set(dec.decode(bytes.subarray(p+46,p+46+len)),p);
  p+=46+len+u16(p+30)+u16(p+32)
 }
 async function xml(path){
  const p=files.get(path);if(p==null)bad();
  const start=u32(p+42),size=u32(p+24),method=u16(p+10);
  if(start+30>bytes.length||u32(start)!==0x04034b50||size>6000000||![0,8].includes(method))bad();
  const at=start+30+u16(start+26)+u16(start+28);
  let data=bytes.subarray(at,at+u32(p+20));
  if(method===8){
   try{
    let decoder;
    try{decoder=new DecompressionStream('deflate-raw')}
    catch{
     // Older Android WebViews support gzip but not raw deflate. Reuse the ZIP CRC and size.
     decoder=new DecompressionStream('gzip');
     const wrapped=new Uint8Array(data.length+18);
     wrapped.set([31,139,8,0,0,0,0,0,0,255]);wrapped.set(data,10);
     wrapped.set(bytes.subarray(p+16,p+20),data.length+10);
     wrapped.set(bytes.subarray(p+24,p+28),data.length+14);
     data=wrapped
    }
    const reader=new Blob([data]).stream().pipeThrough(decoder).getReader();
    data=new Uint8Array(size);let offset=0;
    for(;;){
     const {value,done}=await reader.read();if(done)break;
     if(offset+value.length>size){reader.cancel();bad()}
     data.set(value,offset);offset+=value.length
    }
    if(offset!==size)bad()
   }catch{bad()}
  }
  if(data.length!==size)bad();
  const s=dec.decode(data);if(/<!DOCTYPE|<!ENTITY/i.test(s))bad();
  const doc=new DOMParser().parseFromString(s,'application/xml');
  if(doc.querySelector('parsererror'))bad();
  return doc
 }
 const tags=(node,tag)=>Array.from(node.getElementsByTagNameNS('*',tag));
 const content=node=>tags(node,'t').map(t=>t.textContent).join('');
 const book=await xml('xl/workbook.xml'),links=await xml('xl/_rels/workbook.xml.rels');
 const id=tags(book,'sheet')[0]?.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships','id');
 const target=tags(links,'Relationship').find(r=>r.getAttribute('Id')===id)?.getAttribute('Target');
 if(!target||!/^((\/)?xl\/)?worksheets\/[\w.-]+\.xml$/.test(target))bad();
 const doc=await xml('xl/'+target.replace(/^\/?xl\//,''));
 const strings=files.has('xl/sharedStrings.xml')?tags(await xml('xl/sharedStrings.xml'),'si').map(content):[];
 const rows=[];
 for(const r of tags(doc,'row')){
  const row=[];
  for(const cell of tags(r,'c')){
   const ref=cell.getAttribute('r')?.match(/^([A-Z]+)\d+$/);
   const col=ref?[...ref[1]].reduce((a,x)=>a*26+x.charCodeAt(0)-64,0)-1:row.length;
   const type=cell.getAttribute('t'),v=tags(cell,'v')[0]?.textContent||'';
   if(col>255||rows.length>10000)bad();
   if(tags(cell,'f').length||type==='e')throw Error('Ubah rumus dan sel error jadi nilai biasa sebelum impor.');
   row[col]=type==='s'?strings[Number(v)]:type==='inlineStr'?content(cell):v
  }
  if(row.some(norm))rows.push(row)
 }
 if(!rows.length)bad();
 return rows
}
if(location.protocol==='https:'&&'serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').catch(()=>{});
