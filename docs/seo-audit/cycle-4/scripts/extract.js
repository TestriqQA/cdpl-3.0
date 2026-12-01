const fs=require('fs');
const D=process.argv[2], out=process.argv[3];
const urls=fs.readFileSync(D+'/sitemap.txt','utf8').trim().split(/\r?\n/).filter(Boolean);
const slug=u=>u.replace(/^https?:\/\//,'').replace(/\/$/,'').replace(/[/?=&:]/g,'_');
const esc=s=>'"'+String(s==null?'':s).replace(/"/g,'""').replace(/[\r\n]+/g,' ').trim()+'"';
const m1=(h,re)=>{const m=h.match(re);return m?m[1].trim():''};
const cnt=(h,re)=>(h.match(re)||[]).length;
const res=[];
for(const url of urls){
  const f=D+'/cdpl/'+slug(url)+'.html';
  let h=''; try{h=fs.readFileSync(f,'utf8')}catch(e){res.push([url,'MISSING']);continue}
  const title=m1(h,/<title[^>]*>([\s\S]*?)<\/title>/i).replace(/\s+/g,' ');
  const desc=m1(h,/<meta[^>]+name=["']description["'][^>]+content=["']([\s\S]*?)["']/i)||m1(h,/<meta[^>]+content=["']([\s\S]*?)["'][^>]+name=["']description["']/i);
  const canon=m1(h,/<link[^>]+rel=["']canonical["'][^>]+href=["']([^"']+)/i);
  const robots=m1(h,/<meta[^>]+name=["']robots["'][^>]+content=["']([^"']+)/i);
  const h1s=[...h.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)].map(m=>m[1].replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()).filter(Boolean);
  const h2s=[...h.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map(m=>m[1].replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim()).filter(Boolean);
  const types=[...h.matchAll(/"@type"\s*:\s*"([^"]+)"/g)].map(m=>m[1]);
  const body=h.replace(/<script[\s\S]*?<\/script>/gi,' ').replace(/<style[\s\S]*?<\/style>/gi,' ').replace(/<[^>]+>/g,' ');
  const words=(body.match(/[A-Za-z0-9'’]+/g)||[]).length;
  const imgs=[...h.matchAll(/<img[^>]*>/gi)].map(m=>m[0]);
  const links=[...h.matchAll(/<a[^>]+href=["']([^"'#]+)/gi)].map(m=>m[1]);
  res.push([url,200,title,title.length,desc,desc.length,h1s.length,h1s[0]||'',h2s.length,cnt(h,/<h3[\s>]/gi),canon,
    canon&&canon.replace(/\/$/,'')===url.replace(/\/$/,'')?'self':'OTHER',robots,[...new Set(types)].join(' '),
    words,Math.round(h.length/1024),imgs.length,imgs.filter(t=>!/\salt=/i.test(t)).length,imgs.filter(t=>/\salt=["']\s*["']/i.test(t)).length,
    links.filter(u=>u.startsWith('/')||u.includes('cinutedigital.com')).length,
    links.filter(u=>/^https?:\/\//.test(u)&&!u.includes('cinutedigital.com')).length,
    cnt(h,/<form[\s>]/gi),cnt(h,/wa\.me|whatsapp/gi),cnt(h,/href=["']tel:/gi),
    /placement guarantee|100% placement|guaranteed placement/i.test(body)?'YES':'',
    /₹|INR\s?\d|Rs\.?\s?\d/.test(body)?'YES':'',
    (body.match(/(\d[\d,]*\+?)\s*(Students|Learners|Hiring Partners|Alumni|Placed)/gi)||[]).slice(0,4).join(' ; '),
    h2s.slice(0,45).join(' | ')]);
}
const head=['url','http','title','title_len','meta_description','desc_len','h1_count','h1','h2_count','h3_count','canonical','canonical_self','robots_meta','schema_types','word_count','html_kb','img_count','img_no_alt','img_empty_alt','internal_links','external_links','forms','whatsapp_refs','tel_links','placement_guarantee','price_shown','stat_claims','h2_list'];
fs.writeFileSync(out,[head.map(esc).join(','),...res.map(r=>r.map(esc).join(','))].join('\n'));
console.log('rows:',res.length);
