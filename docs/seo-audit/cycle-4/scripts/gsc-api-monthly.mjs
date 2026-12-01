// Pulls a month-vs-previous-month Search Console snapshot for cinutedigital.com via the GSC API.
// Needs the OAuth client JSON and gsc-token.json (refresh token) in ../../../../SEO (outside the repo; never commit them).
// Edit the P periods, then run: node gsc-api-monthly.mjs  -> writes JSON into ./report/

import fs from 'node:fs'; import path from 'node:path';
const D='C:/Users/Testriq_L59/Documents/GitHub/SEO';
const c=JSON.parse(fs.readFileSync(path.join(D,fs.readdirSync(D).find(f=>f.startsWith('client_secret_'))),'utf8')).web;
const t=JSON.parse(fs.readFileSync(path.join(D,'gsc-token.json'),'utf8'));
let tok;
async function token(){ if(tok) return tok;
  const r=await fetch(c.token_uri,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:new URLSearchParams({client_id:c.client_id,client_secret:c.client_secret,refresh_token:t.refresh_token,grant_type:'refresh_token'})});
  tok=(await r.json()).access_token; return tok; }
const SITE='https://www.cinutedigital.com/';
async function q(body, site=SITE){
  const r=await fetch('https://www.googleapis.com/webmasters/v3/sites/'+encodeURIComponent(site)+'/searchAnalytics/query',{method:'POST',headers:{Authorization:'Bearer '+await token(),'Content-Type':'application/json'},body:JSON.stringify(body)});
  const j=await r.json(); if(!r.ok) throw new Error(JSON.stringify(j)); return j.rows||[]; }
async function all(body){ let out=[],start=0; for(;;){ const rows=await q({...body,rowLimit:25000,startRow:start}); out.push(...rows); if(rows.length<25000) break; start+=25000;} return out; }
fs.mkdirSync('report',{recursive:true});
const P={cur:['2026-11-01','2026-11-28','Nov 1–28, 2026'],prev:['2026-10-01','2026-10-28','Oct 1–28, 2026'],yoy:['2025-11-01','2025-11-28','Nov 1–28, 2025']};
const BRAND='cinute|cdpl|c\.d\.p\.l|cinut';
const r4=x=>Math.round(x*10000)/10000, r2=x=>Math.round(x*100)/100;
const pulled=new Date().toISOString();
const meta=(extra)=>[{label:'Source',value:'Google Search Console API — Search Analytics'},{label:'Property',value:SITE},{label:'Search type',value:'Web'},{label:'Pulled',value:pulled},...extra];
const save=(n,rows,extra=[])=>{fs.writeFileSync(`report/${n}.json`,JSON.stringify({rows,meta:meta(extra)}));console.log(n,rows.length,'rows',(fs.statSync(`report/${n}.json`).size/1024).toFixed(1)+'KB');};
const rng=k=>({startDate:P[k][0],endDate:P[k][1],type:'web'});
const fil=(op,expr)=>({dimensionFilterGroups:[{filters:[{dimension:'query',operator:op,expression:expr}]}]});

// totals
const totals=[];
for(const k of ['cur','prev','yoy']){
  const [t]=await q({...rng(k)}); const [b]=await q({...rng(k),...fil('includingRegex',BRAND)}); const [n]=await q({...rng(k),...fil('excludingRegex',BRAND)});
  totals.push({period:k,label:P[k][2],start:P[k][0],end:P[k][1],clicks:t?.clicks??0,impressions:t?.impressions??0,ctr:r4(t?.ctr??0),position:r2(t?.position??0),
    brand_clicks:b?.clicks??0,brand_impressions:b?.impressions??0,nonbrand_clicks:n?.clicks??0,nonbrand_impressions:n?.impressions??0});
}
save('totals',totals,[{label:'Periods',value:Object.values(P).map(p=>p[2]).join(' · ')},{label:'Brand rule',value:'query matches regex '+BRAND}]);

// daily
const daily=[];
for(const k of ['cur','prev']){ for(const r of await q({...rng(k),dimensions:['date']})) daily.push({date:r.keys[0],period:k==='cur'?'Nov 2026':'Oct 2026',day:+r.keys[0].slice(8),clicks:r.clicks,impressions:r.impressions,ctr:r4(r.ctr),position:r2(r.position)}); }
save('daily',daily,[{label:'Range',value:'2026-10-01 to 2026-10-28 and 2026-11-01 to 2026-11-28'}]);

// merged dimension
async function merged(dim,keyName){
  const cur=await all({...rng('cur'),dimensions:[dim]}), prev=await all({...rng('prev'),dimensions:[dim]});
  const pm=new Map(prev.map(r=>[r.keys[0],r]));
  const rows=cur.map(r=>{const p=pm.get(r.keys[0]);return {[keyName]:r.keys[0],clicks:r.clicks,impressions:r.impressions,ctr:r4(r.ctr),position:r2(r.position),prev_clicks:p?.clicks??0,prev_impressions:p?.impressions??0,prev_position:p?r2(p.position):null};});
  rows.sort((a,b)=>b.clicks-a.clicks||b.impressions-a.impressions);
  return {rows,prevCount:prev.length,lost:prev.filter(r=>!cur.some(c=>c.keys[0]===r.keys[0]))};
}
const Q=await merged('query','query'); const re=new RegExp(BRAND,'i'); Q.rows.forEach(r=>r.brand=re.test(r.query));
save('queries',Q.rows,[{label:'Range',value:'Nov 1–28, 2026; prev_* columns are Oct 1–28, 2026'},{label:'Note',value:'Google hides rare (anonymised) queries, so these rows sum to less than the totals'}]);
const Pg=await merged('page','page');
save('pages',Pg.rows,[{label:'Range',value:'Nov 1–28, 2026; prev_* columns are Oct 1–28, 2026'}]);
const Dv=await merged('device','device'); save('devices',Dv.rows,[{label:'Range',value:'Nov 1–28, 2026; prev_* columns are Oct 1–28, 2026'}]);
const C=await merged('country','country'); save('countries',C.rows,[{label:'Range',value:'Nov 1–28, 2026; prev_* columns are Oct 1–28, 2026'}]);
console.log(JSON.stringify(totals,null,1));
console.log('lost queries w/ clicks:',Q.lost.filter(r=>r.clicks>0).sort((a,b)=>b.clicks-a.clicks).slice(0,10).map(r=>r.keys[0]+':'+r.clicks).join(' | '));
console.log('lost pages w/ clicks:',Pg.lost.filter(r=>r.clicks>0).sort((a,b)=>b.clicks-a.clicks).slice(0,10).map(r=>r.keys[0]+':'+r.clicks).join(' | '));
