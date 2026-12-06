(()=>{'use strict';
 const header=document.querySelector('.fgc-header-tools');if(!header||document.getElementById('g49-open'))return;
 const E=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 const B=(txt,fn,cls='g49-btn')=>{const b=E('button',cls,txt);b.type='button';b.onclick=fn;return b};
 const append=(n,...children)=>{n.append(...children);return n};
 const norm=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/-\s*\n\s*/g,'').replace(/\s+/g,' ');
 const style=E('style');style.textContent=`
 #g49-open{display:flex;align-items:center;justify-content:center;gap:7px;min-height:34px;padding:7px 10px;background:transparent;color:var(--rd-nav-text,#afc7d8);border:1px solid transparent;border-radius:8px;font:600 12px system-ui;cursor:pointer;text-align:left}#g49-open:hover,#g49-open:focus-visible{border-color:#24e1d2;color:#24e1d2;background:#12333f}#g49-open svg{width:17px;height:17px;flex:none;stroke:currentColor;fill:none;stroke-width:1.6}#g49-open span{white-space:nowrap}@media(max-width:760px){#g49-open{padding:5px;width:34px;min-width:34px}#g49-open span{display:none}}
 #g49-dialog{--gc:var(--rd-canvas,#071525);--gp:var(--rd-panel,#102438);--gi:var(--rd-ink,#e7f2fb);--gm:var(--rd-muted,#a8bed1);--gl:var(--rd-line,#28445c);--ga:var(--rd-select,#24e1d2);--gs:var(--rd-select-bg,#103d49);color:var(--gi);background:var(--gc);border:1px solid var(--gl);border-radius:17px;padding:0;width:min(940px,calc(100vw - 28px));max-width:calc(100vw - 28px);max-height:90dvh;overflow:hidden;box-shadow:0 24px 80px #0006;font:14px/1.5 system-ui,-apple-system,sans-serif;box-sizing:border-box;position:fixed;inset:0;margin:auto}#g49-dialog::backdrop{background:#071525aa;backdrop-filter:blur(4px)}#g49-dialog[open]{display:flex;flex-direction:column}#g49-dialog *{box-sizing:border-box}#g49-dialog [hidden]{display:none!important}#g49-dialog .g49-top{padding:17px 20px 14px;border-bottom:1px solid var(--gl);display:flex;justify-content:space-between;align-items:center;background:var(--gp);gap:10px}#g49-dialog h2,#g49-dialog h3,#g49-dialog h4,#g49-dialog p{margin:0}#g49-dialog h2{font-size:22px;letter-spacing:-.6px}#g49-dialog h3{font-size:17px;margin-bottom:8px}#g49-dialog h4{font-size:14px}#g49-dialog .g49-sub{font-size:12px;color:var(--gm)}#g49-dialog .g49-content{overflow:auto;min-height:0;padding:20px;display:grid;gap:15px;align-content:start}#g49-dialog .g49-foot{padding:9px 20px;background:var(--gp);color:var(--gm);border-top:1px solid var(--gl);font-size:11px}#g49-dialog .g49-btn,#g49-dialog a.g49-btn{font:650 12px/1.4 system-ui;color:var(--ga);background:var(--gp);border:1px solid var(--gl);border-radius:9px;padding:9px 12px;cursor:pointer;text-decoration:none;min-height:38px;display:inline-flex;align-items:center;justify-content:center;gap:6px;max-width:100%;overflow-wrap:anywhere}#g49-dialog .g49-btn:hover,#g49-dialog .g49-btn:focus-visible,#g49-dialog .g49-btn[aria-pressed=true]{border-color:var(--ga);background:var(--gs)}#g49-dialog input{width:100%;min-height:46px;color:var(--gi);background:var(--gp);border:1px solid var(--gl);border-radius:10px;font:inherit;padding:10px 13px;outline-offset:3px}#g49-dialog input:focus{border-color:var(--ga)}#g49-dialog .g49-actions{display:flex;gap:8px;flex-wrap:wrap;align-items:center}#g49-dialog .g49-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px}#g49-dialog .g49-card{display:flex;flex-direction:column;align-items:stretch;gap:8px;text-align:left;min-width:0;background:var(--gp);color:var(--gi);border:1px solid var(--gl);border-radius:13px;padding:14px;cursor:pointer;position:relative;font:inherit;min-height:100px}#g49-dialog .g49-card:hover,#g49-dialog .g49-card:focus-visible{border-color:var(--ga);box-shadow:0 0 0 1px var(--ga)}#g49-dialog .g49-fact{background:var(--gp);border:1px solid var(--gl);border-radius:11px;padding:12px;display:grid;gap:4px}#g49-dialog .g49-fact strong{font-size:20px;color:var(--ga);line-height:1.2}#g49-dialog .g49-card:after{content:'';height:2px;width:32px;background:var(--g-accent,var(--ga));border-radius:4px;box-shadow:0 0 9px var(--g-accent,var(--ga));margin-top:auto}#g49-dialog .g49-cardtop{display:flex;align-items:center;justify-content:space-between;gap:6px}#g49-dialog .g49-symbol{display:grid;place-items:center;min-width:35px;height:35px;color:var(--g-accent,var(--ga));background:var(--gs);border-radius:9px;font-size:13px;font-weight:800;letter-spacing:.02em}#g49-dialog .g49-num{color:var(--ga);font-size:22px;font-weight:750;font-variant-numeric:tabular-nums}#g49-dialog .g49-list{display:grid;gap:7px}#g49-dialog .g49-row{width:100%;text-align:left;display:flex;align-items:center;justify-content:space-between;gap:10px;background:var(--gp);border:1px solid var(--gl);border-radius:10px;padding:11px 13px;color:var(--gi);font:inherit;cursor:pointer}#g49-dialog .g49-row:hover{border-color:var(--ga)}#g49-dialog .g49-panel{background:var(--gp);border:1px solid var(--gl);border-radius:12px;padding:14px;display:grid;gap:8px;min-width:0}#g49-dialog .g49-warn{border-left:3px solid #d39b55;background:var(--gp);padding:11px 13px;border-radius:8px;white-space:pre-wrap;overflow-wrap:anywhere}#g49-dialog .g49-text{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.6;margin:0;font:inherit}#g49-dialog details{border:1px solid var(--gl);border-radius:10px;background:var(--gp);padding:10px 12px;min-width:0}#g49-dialog summary{cursor:pointer;font-weight:700;color:var(--gi);padding:4px 0}#g49-dialog details .g49-text{margin-top:9px}#g49-dialog details.g49-step{margin:8px 0;border-left:2px solid var(--ga);background:var(--gc)}#g49-dialog details.g49-step summary{font-size:13px;font-weight:650}#g49-dialog .g49-table{overflow:auto;max-width:100%}#g49-dialog table{border-collapse:collapse;width:100%;font-size:12px}#g49-dialog td,#g49-dialog th{text-align:left;padding:9px 8px;border-bottom:1px solid var(--gl);white-space:normal}#g49-dialog th{color:var(--gm)}#g49-dialog td:last-child{font-weight:750;color:var(--ga)}#g49-dialog .g49-crumb{color:var(--gm);font-size:12px}#g49-dialog .g49-linktarget{display:block;color:var(--gm);font-size:11px;overflow-wrap:anywhere}#g49-dialog .g49-empty{padding:18px;border:1px dashed var(--gl);border-radius:12px;color:var(--gm)}
 #g49-dialog .g50-form{display:grid;gap:12px}#g49-dialog .g50-field{display:grid;gap:5px;font-weight:650;font-size:12px}#g49-dialog textarea{display:block;width:100%;resize:vertical;min-height:84px;border:1px solid var(--gl);border-radius:10px;padding:10px 12px;color:var(--gi);background:var(--gp);font:14px/1.5 system-ui;outline-offset:3px}#g49-dialog textarea:focus{border-color:var(--ga)}#g49-dialog .g50-primary{background:var(--gs);border-color:var(--ga)}#g49-dialog .g49-btn:disabled{opacity:.5;cursor:wait}#g49-dialog .g50-rev{font-size:12px;color:var(--ga);font-weight:750}
 @media(min-width:641px) and (max-width:900px){#g49-dialog .g49-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
 @media(max-width:640px){#g49-dialog{width:calc(100vw - 12px);max-width:calc(100vw - 12px);max-height:94dvh;border-radius:12px}#g49-dialog .g49-content{padding:12px;gap:12px}#g49-dialog .g49-top{padding:12px}#g49-dialog .g49-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}#g49-dialog .g49-card{padding:11px;min-height:91px}#g49-dialog h2{font-size:19px}}
 #g49-dialog .g50-flow{display:grid;gap:12px;min-width:0}#g49-dialog .g50-flow>h3{margin:0;font-size:18px}#g49-dialog .g50-timeline{display:grid;gap:8px}#g49-dialog .g50-flow-item{display:grid;grid-template-columns:32px minmax(0,1fr);gap:10px;align-items:start;position:relative}#g49-dialog .g50-dot{display:grid;place-items:center;min-height:32px;border:1px solid var(--ga);border-radius:9px;color:var(--ga);font:800 12px/1 system-ui;background:var(--gs);font-variant-numeric:tabular-nums;box-shadow:0 0 8px #24e1d21a}#g49-dialog .g50-flow-card{display:grid;gap:9px;background:var(--gp);border:1px solid var(--gl);border-radius:11px;padding:12px 14px;min-width:0}#g49-dialog .g50-copy{font-size:14px;line-height:1.55;overflow-wrap:anywhere;white-space:normal;margin:0}#g49-dialog .g50-flow-card>.g50-copy{font-weight:550}#g49-dialog .g50-em{font-weight:780}#g49-dialog .g50-substep{display:grid;grid-template-columns:16px minmax(0,1fr);gap:7px;align-items:start;padding-top:7px;border-top:1px solid var(--gl);color:var(--gi)}#g49-dialog .g50-substep .g50-copy{font-size:13px;font-weight:450}#g49-dialog .g50-subdeep{margin-left:17px}#g49-dialog .g50-bullet{color:var(--ga);font-weight:700}#g49-dialog .g50-context{padding:10px 13px;background:var(--gp);border-left:3px solid var(--ga);border-radius:8px}#g49-dialog .g50-branch{margin:9px 0 1px;padding:9px 12px;border:1px solid var(--gl);background:var(--gs);border-radius:8px;color:var(--ga);font-size:14px;letter-spacing:.02em}#g49-dialog .g50-route{padding:9px 11px;background:var(--gs);border-radius:7px;border:1px solid var(--gl);color:var(--ga);font-weight:650}#g49-dialog .g50-arrow{color:var(--ga);padding:0 2px}#g49-dialog .g50-source .g49-text{font-size:12px;line-height:1.55}#g49-dialog .g50-reference{margin-top:0}#g49-dialog .g50-reference .g49-text{font-size:13px}#g49-dialog .g50-reference summary{color:var(--gm)}@media(max-width:640px){#g49-dialog .g50-flow-item{grid-template-columns:27px minmax(0,1fr);gap:7px}#g49-dialog .g50-dot{min-height:28px;border-radius:7px}#g49-dialog .g50-flow-card{padding:10px}#g49-dialog .g50-copy{font-size:14px}}
 #g49-dialog .g51-calc{display:grid;gap:12px;min-width:0}#g49-dialog .g51-calc h3{margin:0}#g49-dialog .g51-form{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:end;gap:10px;padding:14px;background:var(--gp);border:1px solid var(--gl);border-radius:13px}#g49-dialog .g51-field{display:grid;gap:5px;min-width:0}#g49-dialog .g51-label{font-size:12px;font-weight:650;color:var(--gm)}#g49-dialog .g51-input{display:flex;align-items:center;gap:8px;position:relative}#g49-dialog .g51-input input{font-size:25px;font-weight:750;font-variant-numeric:tabular-nums;padding-right:42px;min-height:55px}#g49-dialog .g51-input span{position:absolute;right:14px;font-size:20px;font-weight:650;color:var(--ga);pointer-events:none}#g49-dialog .g51-submit{min-height:55px;align-self:start;margin-top:23px;border:1px solid var(--ga);border-radius:10px;padding:10px 24px;font:750 14px system-ui;color:var(--ga);background:var(--gs);cursor:pointer}#g49-dialog .g51-submit:hover,#g49-dialog .g51-submit:focus-visible{box-shadow:0 0 0 2px var(--ga)}#g49-dialog .g51-results{display:grid;gap:10px}#g49-dialog .g51-results:empty{display:none}#g49-dialog .g51-total{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:15px 16px;border:1px solid var(--gl);border-left:3px solid var(--ga);border-radius:12px;background:var(--gp)}#g49-dialog .g51-total>div{display:grid;gap:3px}#g49-dialog .g51-value{font-size:32px;line-height:1.15;color:var(--ga);font-variant-numeric:tabular-nums;letter-spacing:-.7px}#g49-dialog .g51-opcount{font-size:12px;font-weight:700;color:var(--gm);white-space:nowrap}#g49-dialog .g51-notice{font-size:13px;color:var(--gi);border-left:3px solid #d39b55;padding:7px 10px;background:var(--gp);border-radius:7px}#g49-dialog .g51-operation{display:grid;gap:9px;padding:13px;border:1px solid var(--gl);border-radius:13px;background:var(--gp)}#g49-dialog .g51-ophead{display:flex;justify-content:space-between;align-items:center;color:var(--ga)}#g49-dialog .g51-ophead h4{color:var(--gi);font-size:14px}#g49-dialog .g51-action{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:12px;border:1px solid var(--gl);border-radius:10px;background:var(--gc);padding:11px 12px;border-left:3px solid var(--ga);min-width:0}#g49-dialog .g51-cancel{border-left-color:#d6a56a}#g49-dialog .g51-count{display:grid;justify-items:center;gap:2px;border-right:1px solid var(--gl);padding-right:10px}#g49-dialog .g51-count strong{font-size:26px;line-height:1.1;color:var(--ga)}#g49-dialog .g51-cancel .g51-count strong{color:var(--gi)}#g49-dialog .g51-action-copy{display:grid;gap:2px;min-width:0}#g49-dialog .g51-action-label{font-size:11px;letter-spacing:.07em;text-transform:uppercase;font-weight:750;color:var(--gm)}#g49-dialog .g51-ticket{font-size:14px;overflow-wrap:anywhere;line-height:1.35}#g49-dialog .g51-sum{font-size:17px;font-variant-numeric:tabular-nums;white-space:nowrap}#g49-dialog .g51-equation{font-size:13px;color:var(--gm);text-align:right;font-variant-numeric:tabular-nums}#g49-dialog .g51-final{display:flex;justify-content:space-between;align-items:center;padding:11px 15px;border-top:1px solid var(--ga);color:var(--ga);font-size:17px}#g49-dialog input[aria-invalid=true]{border-color:#d9757d}
 @media(max-width:520px){#g49-dialog .g51-form{padding:10px;gap:7px}#g49-dialog .g51-submit{padding:10px 13px}#g49-dialog .g51-action{grid-template-columns:minmax(0,1fr) auto;gap:7px;padding:9px 8px}#g49-dialog .g51-count{padding-right:6px}#g49-dialog .g51-count strong{font-size:22px}#g49-dialog .g51-count .g49-sub{font-size:9px}#g49-dialog .g51-ticket{font-size:12px}#g49-dialog .g51-sum{font-size:14px}#g49-dialog .g51-operation{padding:10px}#g49-dialog .g51-value{font-size:29px}#g49-dialog .g51-equation{font-size:12px}}

 /* 52A · Compact catalogue and operational reading. Only the presentation changes. */
 #g49-dialog .g49-content{gap:10px;padding:15px 18px}
 #g49-dialog .g49-top{padding:12px 18px}
 #g49-dialog .g49-content>h3{margin:0;font-size:16px}
 #g49-dialog .g52-categories{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px}
 #g49-dialog .g52-categories .g49-card{display:grid;grid-template-columns:27px minmax(0,1fr) auto;align-items:center;gap:8px;min-height:48px;padding:7px 9px;border-radius:9px;border-left:2px solid var(--g-accent,var(--ga));box-shadow:none}
 #g49-dialog .g52-categories .g49-card:after{display:none}
 #g49-dialog .g52-categories .g49-symbol{width:27px;min-width:27px;height:27px;font-size:10px;border-radius:6px;color:var(--ga)}
 #g49-dialog .g52-categories strong{font-size:12px;line-height:1.25;font-weight:650;overflow-wrap:anywhere}
 #g49-dialog .g52-categories .g49-num{font-size:12px;font-weight:700;color:var(--gm)}
 #g49-dialog .g52-shortcuts{gap:5px}
 #g49-dialog .g52-shortcuts .g49-btn{padding:6px 9px;min-height:34px;font-size:11px}
 #g49-dialog .g49-list{gap:5px}
 #g49-dialog .g49-row{padding:8px 11px;border-radius:8px;font-size:13px;min-height:44px}
 #g49-dialog .g49-row strong{font-size:13px;font-weight:650}
 #g49-dialog .g49-row .g49-sub{font-size:11px}
 #g49-dialog .g52-facts{display:flex;flex-wrap:wrap;gap:6px}
 #g49-dialog .g52-facts .g49-fact{display:flex;align-items:baseline;gap:7px;padding:6px 9px;flex:1 1 190px;border-radius:8px;border-left:2px solid var(--ga)}
 #g49-dialog .g52-facts .g49-fact strong{font-size:15px;white-space:normal;flex:none;max-width:48%}
 #g49-dialog .g52-facts .g49-sub{font-size:11px;line-height:1.3}
 #g49-dialog .g49-warn{padding:8px 11px;font-size:12px}
 #g49-dialog .g49-warn .g49-text{font-size:13px;line-height:1.45}
 #g49-dialog .g50-flow{gap:8px}
 #g49-dialog .g50-flow>h3{font-size:15px}
 #g49-dialog .g50-timeline{display:grid;gap:0;border:1px solid var(--gl);border-radius:11px;background:var(--gp);padding:3px 11px}
 #g49-dialog .g50-flow-item{grid-template-columns:24px minmax(0,1fr);gap:8px;padding:9px 0;border-bottom:1px solid var(--gl)}
 #g49-dialog .g50-flow-item:last-child{border-bottom:0}
 #g49-dialog .g50-dot{min-height:24px;height:24px;border-radius:6px;font-size:11px;box-shadow:none}
 #g49-dialog .g50-flow-card{display:grid;gap:5px;border:0;border-radius:0;padding:0;background:transparent}
 #g49-dialog .g50-copy{font-size:13px;line-height:1.48}
 #g49-dialog .g50-substep{gap:4px;grid-template-columns:12px minmax(0,1fr);padding-top:2px;border-top:0}
 #g49-dialog .g50-substep .g50-copy{font-size:13px;line-height:1.45}
 #g49-dialog .g50-context{padding:8px 9px;margin:6px 0;border-radius:6px;background:var(--gc)}
 #g49-dialog .g50-branch{margin:8px 0 2px;padding:6px 9px;font-size:13px;border-radius:6px}
 #g49-dialog .g50-route{padding:6px 8px;line-height:1.45}
 #g49-dialog .g50-source,#g49-dialog .g50-reference{padding:6px 10px;font-size:12px}
 @media(max-width:640px){#g49-dialog .g49-content{padding:10px;gap:9px}#g49-dialog .g49-top{padding:10px 12px}#g49-dialog .g52-categories{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}#g49-dialog .g52-categories .g49-card{min-height:46px;padding:6px;gap:5px;grid-template-columns:23px minmax(0,1fr) auto}#g49-dialog .g52-categories .g49-symbol{width:23px;min-width:23px;height:23px;font-size:9px}#g49-dialog .g52-categories strong{font-size:11.5px}#g49-dialog .g52-facts .g49-fact{flex-basis:100%}#g49-dialog .g50-timeline{padding:2px 8px}#g49-dialog .g50-flow-item{gap:7px}}
 `;document.head.append(style);
 const trigger=B('',open,'');trigger.id='g49-open';trigger.title="Guia d’estacions";trigger.setAttribute('aria-label',"Guia d’estacions");trigger.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5c-3-2-7-2-10-1v15c3-1 7-1 10 1 3-2 7-2 10-1V4c-3-1-7-1-10 1Zm0 0v15"/></svg><span>Guia d’estacions</span>';header.prepend(trigger);
 const dialog=E('dialog');dialog.id='g49-dialog';dialog.setAttribute('aria-labelledby','g49-title');const title=E('h2','',"Guia d’estacions");title.id='g49-title';const top=append(E('div','g49-top'),append(E('div'),title,E('p','g49-sub','Consulta ràpida · Documentació no oficial')),B('Tancar ✕',()=>dialog.close()));const content=E('div','g49-content');const foot=E('div','g49-foot','Guia no oficial. Preval sempre la documentació oficial vigent.');dialog.append(top,content,foot);document.body.append(dialog);
 let data=null,controller=null,seq=0,scope='',prefs={fav:[],recent:[]};let pdfUrls=[];let editor=false,editAvailable=false,originals=new Map(),edits=new Map();
 const ROOT='https://pllnfrqutjvgxwhsemap.supabase.co';
 function jwtSub(token){try{let s=token.split('.')[1];return JSON.parse(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'='))).sub||''}catch{return ''}}
 async function auth(){if(typeof FGCAuth==='undefined')throw Error('Sessió no disponible.');const a=await FGCAuth.session();if(!a)throw Error('Inicia sessió de nou.');return a}
 async function get(path,a,signal){const r=await fetch(ROOT+path,{headers:{apikey:a.key,Authorization:'Bearer '+a.access_token},signal,cache:'no-store'});if(!r.ok)throw Error(r.status===401||r.status===403?'Accés no autoritzat.':'No s’ha pogut carregar (HTTP '+r.status+').');return r}
 function loadPrefs(){prefs={fav:[],recent:[]};try{if(scope){const v=JSON.parse(localStorage.getItem('fgc_guide49_pref_'+scope)||'{}');for(const k of ['fav','recent'])if(Array.isArray(v[k]))prefs[k]=v[k].filter(Number.isInteger).slice(0,100)}}catch{}}
 function savePrefs(){try{if(scope)localStorage.setItem('fgc_guide49_pref_'+scope,JSON.stringify(prefs))}catch{}}
 async function post50(name,body,a){const r=await fetch(ROOT+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:a.key,Authorization:'Bearer '+a.access_token,'Content-Type':'application/json'},body:JSON.stringify(body),signal:AbortSignal.timeout(20000),cache:'no-store'});const j=await r.json().catch(()=>null);if(!r.ok)throw Error(j?.message||('HTTP '+r.status));return j}
 function apply50(){data.entries=[...originals.values()].map(e=>{const x=edits.get(e.id);return x?merged50(e,x):e});for(const [id,x] of edits)if(!originals.has(id))data.entries.push(merged50(null,x));}
 function merged50(e,x){const c=x.content;return {...(e||{id:x.entry_id,pages:[],links:[]}),title:c.title,category:c.category,origin:c.origin,date:c.date,body:c.body,warnings:c.warnings.split('\n').filter(v=>v.trim()),facts:[],revision:x.revision,updatedAt:x.updated_at,edited:true};}
 async function load50(a,signal){editor=false;editAvailable=false;originals=new Map(data.entries.map(e=>[e.id,e]));edits=new Map();try{const r=await get('/rest/v1/fgc_guide50_entries?select=entry_id,revision,content,updated_at&order=entry_id.asc',a,signal);const xs=await r.json();if(!Array.isArray(xs))throw Error('Resposta no vàlida');for(const x of xs){if(!Number.isInteger(x.entry_id)||!x.content||typeof x.content.warnings!=='string')throw Error('Revisió no vàlida');edits.set(x.entry_id,x)}if(signal.aborted||!data)throw new DOMException('Cancel·lat','AbortError');editAvailable=true;apply50()}catch(e){if(signal.aborted)throw e;console.warn('Edició de la guia no disponible',e);return}try{editor=(await post50('fgc_is_admin',{},a))===true}catch{editor=false}}
 function showError(msg){content.replaceChildren(E('p','g49-empty',msg),B('Tornar a provar',load));}
 async function open(){if(dialog.open)return;dialog.showModal();load()}
 async function load(){controller?.abort();controller=new AbortController();const n=++seq;data=null;content.replaceChildren(E('p','g49-empty','Carregant la guia privada…'));try{const a=await auth();const r=await get('/rest/v1/fgc_station_guide_49a?select=catalog&id=eq.current',a,controller.signal);const json=await r.json();if(!dialog.open||n!==seq)return;if(!Array.isArray(json)||!json[0]?.catalog?.entries?.length)throw Error('Guia no disponible o permís no concedit. Comprova la instal·lació a Supabase.');data=json[0].catalog;await load50(a,controller.signal);if(!dialog.open||n!==seq)return;scope=jwtSub(a.access_token);loadPrefs();home()}catch(e){if(dialog.open&&n===seq&&e.name!=='AbortError')showError(e.message||'Error de connexió.')}}
 function reset(){content.replaceChildren();content.scrollTop=0}function back(fn=home){return B('← Tornar',fn)}
 function home(){if(!data)return;reset();const input=E('input');input.placeholder='Cerca una tasca, sigla, estació o paraula…';input.setAttribute('aria-label','Cercador de la guia');const list=E('div','g49-list');const all=E('div','g49-grid g52-categories');const cats=[...new Set(data.entries.map(e=>e.category))];const labels=['PM','REC','TM','PEN','T16','AT','MET','TA','Z','MAE'];const palette=['#d9aa67','#7ab9ef','#29e6d3','#b7a3ef','#69cfa6','#d7c979','#e19ac5','#8da8e8','#29e6d3','#7ab9ef'];cats.forEach((c,i)=>{const items=data.entries.filter(e=>e.category===c);const card=B('',()=>listing(c,items),'g49-card');card.style.setProperty('--g-accent',palette[i%palette.length]);const short=c.toLocaleLowerCase('ca').startsWith('bonific')?'Bonificació per atur':c.startsWith('T-METROPOLITANA')?'T-Metropolitana':c.startsWith('T-MOBILITAT')?'T-Mobilitat / TPW':c.charAt(0)+c.slice(1).toLocaleLowerCase('ca');card.title=c;card.setAttribute('aria-label',c+' · '+items.length+' fitxes');card.append(E('span','g49-symbol',labels[i]||'·'),E('strong','',short),E('span','g49-num',String(items.length)));all.append(card)});const summary=E('p','g49-sub',`${data.entries.length} fitxes · ${cats.length} àmbits · Guia del ${data.version}`);const shortcuts=append(E('div','g49-actions g52-shortcuts'),B(`☆ Favorits (${prefs.fav.length})`,()=>listing('Favorits',prefs.fav.map(id=>data.entries.find(e=>e.id===id)).filter(Boolean))),B('◷ Recents',()=>listing('Consultes recents',prefs.recent.map(id=>data.entries.find(e=>e.id===id)).filter(Boolean))),B('Codis i zones',()=>stationTool()),B('Devolucions',refundTool),B('PDF original',()=>pdf(1)));if(editor)shortcuts.append(B('+ Nova fitxa',()=>edit50(null)));const catTitle=E('h3','','Àmbits de consulta');content.append(summary,input,shortcuts);if(!editAvailable)content.append(E('p','g49-warn','No s’han pogut carregar les revisions. Es mostra exclusivament la guia original; torna a carregar si necessites informació actualitzada.'));content.append(catTitle,all,list);input.oninput=()=>{const q=norm(input.value).trim();list.replaceChildren();all.hidden=catTitle.hidden=!!q;if(!q)return;const found=data.entries.filter(e=>norm([e.title,e.category,e.origin,e.body,...(e.edited?[]:e.pages.map(n=>data.pages[n-1]?.text||''))].join(' ')).includes(q));list.append(E('p','g49-sub',found.length+' coincidències'));for(const e of found)list.append(row(e));if(!found.length)list.append(E('p','g49-empty','No s’han trobat coincidències.'))};content.append(B('Condicions d’ús i actualitzacions',()=>originalNotes()));}
 function row(e){const b=B('',()=>detail(e.id),'g49-row');b.append(append(E('div'),E('strong','',e.title),E('p','g49-sub',e.category+(e.edited?' · Rev. '+e.revision:'')+(e.pages.length?' · pàg. '+e.pages.join('–'):' · Fitxa pròpia'))),E('span','',prefs.fav.includes(e.id)?'★ ›':'›'));return b}
 function listing(name,entries){reset();content.append(back(),E('h3','',name));const l=E('div','g49-list');for(const e of entries)l.append(row(e));content.append(l);if(!entries.length)content.append(E('p','g49-empty','Encara no hi ha fitxes en aquesta selecció.'))}
 // Readable, source-preserving display. A heading or an alternative is never numbered as an action.
 function g50Tokens(body){
  const out=[];let current=null;
  const finish=()=>{if(current&&current.parts.length)out.push(current);current=null};
  const isHeading=s=>/^(?:Bloqueig|Desbloqueig|Supòsit\s+\d+\s*:|ANUL·LACIÓ|VENDA AMB VAL|Sol·licituds de carnets\b.*|En el cas de\b.*:\s*|Si van a una estació,.*:\s*|Només en el cas d[’']OPOSAR-SE.*:\s*)$/i.test(s);
  for(const raw of String(body||'').split('\n')){
   const s=raw.trim();if(!s){finish();continue}
   const m=/^([•·◦▪]|o(?=\s|$)|[a-z]\)|\d+[.)])\s*(.*)$/.exec(s);
   if(isHeading(s)||m&&/^(?:Bloqueig|Desbloqueig)$/.test(m[2].trim())){finish();out.push({kind:'heading',level:0,parts:[m?m[2].trim():s]});continue}
   if(m){finish();const mark=m[1],level=mark==='◦'||mark==='o'?1:mark==='▪'||mark===''?2:0;current={kind:'item',level,marker:mark,parts:m[2]?[(/^[a-z0-9]/i.test(mark)&&mark!=='o'?mark+' ':'')+m[2]]:[]};continue}
   if(!current)current={kind:'text',level:0,parts:[]};current.parts.push(s);
  }finish();return out;
 }
 function g50Join(parts){let text='';for(const p of parts){text+=text?(text.endsWith('-')?'':' ')+p:p}return text}
 function g50Text(parts){const text=g50Join(parts),p=E('p','g50-copy');
  // Preserve the words; emphasize only explicit menu separators, numeric terms and upper-case labels.
  const route=/>\s*>/.test(text);if(route)p.classList.add('g50-route');
  const re=/(>\s*>|\b\d+(?:[.,]\d+)?\s*(?:dies|hores|minuts|mesos|anys|h|€|%)(?![\p{L}])|\b[A-ZÀ-ÜÇ]{3,}(?:\s+[A-ZÀ-ÜÇ]{2,}){0,3}\b)/gu;
  let last=0;for(const m of text.matchAll(re)){p.append(document.createTextNode(text.slice(last,m.index)));p.append(E('strong',m[0].includes('>')?'g50-arrow':'g50-em',m[0]));last=m.index+m[0].length}p.append(document.createTextNode(text.slice(last)));return p;
 }
 function g50Flow(e){const container=E('section','g50-flow');const isTable=!e.edited&&[38,39,40].includes(e.id);const ordered=!e.edited&&[4,9,10,12,14,15,22,29,30,31,32,33,34,36,37].includes(e.id);
  const h=E('h3','',ordered?'Passos i comprovacions':'Instruccions i supòsits');container.append(h);
  let body=e.body;
  if(isTable&&e.id===40){const i=body.indexOf('\nANUL·LAR\nCOMPRA AMB VAL');if(i>=0)body=body.slice(0,i)}
  if(isTable&&(e.id===38||e.id===39)){container.append(E('p','g49-sub','Consulta la taula amb el cercador superior. Les notes i la taula completa es mantenen a la transcripció i al PDF.'))}
  else{
   const list=E('div','g50-timeline');let counter=0,card=null;
   for(const t of g50Tokens(body)){
    const text=g50Join(t.parts);
    if(t.kind==='heading'){list.append(E('h4','g50-branch',text));card=null;continue}
    if(t.kind==='text'){const context=E('div','g50-context');context.append(g50Text(t.parts));list.append(context);card=null;continue}
    if(!card||t.level===0){const item=E('div','g50-flow-item'),dot=E('span','g50-dot',ordered&&t.level===0?String(++counter).padStart(2,'0'):'•');dot.setAttribute('aria-hidden','true');card=E('div','g50-flow-card');item.append(dot,card);list.append(item);card.append(g50Text(t.parts));continue}
    const child=E('div','g50-substep');child.classList.toggle('g50-subdeep',t.level===2);child.append(E('span','g50-bullet',t.level===2?'▪':'↳'),g50Text(t.parts));card.append(child);
   }container.append(list);
  }
  const raw=E('details','g50-source');raw.append(E('summary','','Transcripció completa '+(e.edited?'de la revisió':'de la guia')),E('p','g49-text',e.body));container.append(raw);return container;
 }
 function detail(id){const e=data?.entries.find(x=>x.id===id);if(!e)return;reset();prefs.recent=[id,...prefs.recent.filter(x=>x!==id)].slice(0,12);savePrefs();const favorite=B(prefs.fav.includes(id)?'★ Favorit':'☆ Favorit',()=>{prefs.fav=prefs.fav.includes(id)?prefs.fav.filter(x=>x!==id):[id,...prefs.fav];savePrefs();favorite.textContent=prefs.fav.includes(id)?'★ Favorit':'☆ Favorit';favorite.setAttribute('aria-pressed',String(prefs.fav.includes(id)))});favorite.setAttribute('aria-pressed',String(prefs.fav.includes(id)));favorite.title='Afegir o treure de favorits';content.append(append(E('div','g49-actions'),back(()=>listing(e.category,data.entries.filter(x=>x.category===e.category))),favorite,...(e.pages.length?[B('PDF · pàg. '+e.pages[0],()=>pdf(e.pages[0]))]:[])),E('p','g49-crumb',e.category),E('h3','',e.title));if(e.edited)content.append(append(E('div','g49-panel'),E('strong','','Revisió interna · '+e.revision),E('p','g49-sub','Actualitzada: '+new Date(e.updatedAt).toLocaleString('ca-ES')+' · No equival a una publicació oficial.'),...(originals.has(id)?[B('Veure transcripció original',()=>original50(id))]:[])));
 if(id===40){content.append(g51Calculator(e));if(editor){const tools=E('details','g50-reference');tools.append(E('summary','','Administració de la fitxa documental'),append(E('div','g49-actions'),B('Editar',()=>edit50(id)),B('Historial',()=>history50(id))));content.append(tools)}return;}
 if(e.facts?.length){const grid=E('div','g52-facts');for(const f of e.facts)grid.append(append(E('div','g49-fact'),E('strong','',f.value),E('span','g49-sub',f.label)));content.append(grid)}
 for(const w of e.warnings||[])content.append(append(E('div','g49-warn'),E('strong','',e.edited?'Advertiment de la fitxa':'Advertiment del document'),E('p','g49-text',w)));
 if(id===38||id===39)content.append(B('Obrir cercador de codis i zones',()=>stationTool(id)));
 content.append(g50Flow(e));const ref=E('details','g50-reference');ref.append(E('summary','',e.edited?'Referència indicada a la fitxa':'Document d’origen indicat a la guia'),E('p','g49-text',e.origin),E('p','g49-sub','Publicació: '+e.date+' · Guia: '+data.version));content.append(ref);if(editor){const tools=E('details','g50-reference');tools.append(E('summary','','Administració de la fitxa'),append(E('div','g49-actions'),B('Editar',()=>edit50(id)),B('Historial',()=>history50(id))));content.append(tools);}
 if(e.links?.length){const l=E('div','g49-panel');l.append(E('h4','',e.edited?'Enllaços de la font original (verifica la vigència)':'Enllaços del document'));for(const link of e.links){if(link.page){l.append(B(link.label,()=>data.entries.some(x=>x.id===link.page)?detail(link.page):pdf(link.page)));continue}if(!/^(https?:\/\/|mailto:)/i.test(link.uri||''))continue;const a=E('a','g49-btn',link.label||link.uri);a.href=link.uri;if(!link.uri.startsWith('mailto:')){a.target='_blank';a.rel='noopener noreferrer'}l.append(a,E('span','g49-linktarget',link.uri));}l.append(E('p','g49-sub','Enllaços originals: verifica la destinació i l’adreça abans d’enviar dades.'));content.append(l)}
 if(e.pages.length>1&&!e.edited){const extra=E('details');extra.append(E('summary','','Text extret de les pàgines següents'));for(const n of e.pages.slice(1))extra.append(E('h4','','Pàgina '+n),E('p','g49-text',data.pages[n-1].text));content.append(extra)}content.append(E('p','g49-sub','Transcripció de consulta. Si el format o una instrucció genera dubtes, consulta el PDF i la font oficial.'))}
 function stationTool(page){reset();const input=E('input');input.placeholder='Estació, abreviatura, codi o zona lògica';const results=E('div','g49-table');content.append(back(),E('h3','','Estacions i zones'),E('p','g49-sub','Taules originals de Barcelona–Vallès i Llobregat–Anoia (pàg. 38–39).'),input,results,append(E('div','g49-actions'),B('Notes Barcelona–Vallès',()=>detail(38)),B('Notes Llobregat–Anoia',()=>detail(39))));const paint=()=>{const q=norm(input.value).trim(),t=E('table'),h=E('tr');for(const v of ['Estació','Codi','Zona lògica'])h.append(E('th','',v));t.append(h);const rows=data.stations.filter(s=>(!page||page===s.page)&&norm([s.name,s.abbr,s.code,s.zone].join(' ')).includes(q));for(const s of rows){const tr=E('tr');tr.append(E('td','',s.abbr+' · '+s.name),E('td','',s.code||'—'),E('td','',s.zone));t.append(tr)}results.replaceChildren(E('p','g49-sub',rows.length+' estacions'),t)};input.oninput=paint;paint();content.append(E('p','g49-sub','Els asteriscs originals remeten a excepcions de tarifa metropolitana o monomodal. Consulta les notes de la línia; zona lògica no és el nombre de zones del viatge.'))}
 // 51A — Reimplementació de la calculadora Devolucions 2026 2.0 (J_E_O).
 // Font pública: fgcagents/utilitats, calculadora-devolucions.js, blob 18eba7ac5a3dcae1f4a95f7c7693b1e478fcaf72.
 // Els imports, les quantitats i els desempats reprodueixen la font consultada.
 const g51Tariffs=[['SENZILL (1Z)',290],['SENZILL (2Z)',415],['SENZILL (3Z)',540],['PENSIONISTA A 75% (1Z)',75],['PENSIONISTA A 75% (2Z)',105],['PENSIONISTA A 75% (3Z)',135],['PENSIONISTA B 50% (1Z)',145],['PENSIONISTA B 50% (2Z)',210],['PENSIONISTA B 50% (3Z)',270]];
 let g51Operations=null;
 function g51Compare(a,b){for(let i=0;i<a.length;i++){if(a[i]<b[i])return -1;if(a[i]>b[i])return 1}return 0}
 function g51Money(n){return (n/100).toLocaleString('ca-ES',{minimumFractionDigits:2,maximumFractionDigits:2})+' €'}
 function g51Build(){if(g51Operations)return g51Operations;const combos=g51Tariffs.flatMap(([name,price])=>Array.from({length:5},(_,i)=>({name,price,count:i+1,sum:price*(i+1)})));const map=new Map();
  for(const cancel of combos)for(const buy of combos){const diff=cancel.sum-buy.sum;if(diff<=0||diff>1200)continue;const op={cancel,buy,diff,tickets:cancel.count+buy.count,moved:cancel.sum+buy.sum};op.key=[op.tickets,op.moved,cancel.count,2,cancel.sum,cancel.name+'|'+buy.name];const prior=map.get(diff);if(!prior||g51Compare(op.key,prior.key)<0)map.set(diff,op)}
  return g51Operations=map;
 }
 function g51Solve(amount){if(!Number.isInteger(amount)||amount<5||amount>1200||amount%5!==0)return null;const ops=g51Build(),direct=ops.get(amount);if(direct)return [direct];let best=null,key=null;
  for(let n=5;n<amount;n+=5){const a=ops.get(n),b=ops.get(amount-n);if(!a||!b)continue;const k=[2,a.tickets+b.tickets,a.moved+b.moved,a.cancel.count+b.cancel.count,a.cancel.name+'|'+a.buy.name+'||'+b.cancel.name+'|'+b.buy.name];if(!key||g51Compare(k,key)<0){best=[a,b];key=k}}
  return best;
 }
 function g51Parse(s){const t=String(s).trim().replace(/\s*€\s*$/,'');if(!/^\d{1,2}(?:[.,]\d{1,2})?$/.test(t))return null;const [whole,fraction='']=t.replace(',','.').split('.');const n=Number(whole)*100+Number(fraction.padEnd(2,'0'));return n>=5&&n<=1200&&n%5===0?n:null}
 function refundTool(){detail(40)}
 function g51Calculator(e){const panel=E('section','g51-calc');panel.append(E('h3','','Calculadora de devolucions'),E('p','g49-sub','Tarifes 2026 · De 0,05 € a 12,00 € · Múltiples de 0,05 €'));
  const form=E('form','g51-form'),input=E('input'),label=E('label','g51-label','Import a retornar');input.id='g51-amount';label.htmlFor=input.id;input.inputMode='decimal';input.autocomplete='off';input.placeholder='0,00';input.setAttribute('aria-describedby','g51-hint');input.required=true;const hint=E('p','g49-sub','Introdueix l’import exacte amb coma o punt.');hint.id='g51-hint';const field=append(E('div','g51-field'),label,append(E('div','g51-input'),input,E('span','','€')),hint);const submit=E('button','g51-submit','Calcular');submit.type='submit';form.append(field,submit);panel.append(form);
  const result=E('div','g51-results');result.setAttribute('aria-live','polite');result.setAttribute('aria-atomic','true');panel.append(result);
  function action(label,combo,kind){const block=E('div','g51-action g51-'+kind);const text=append(E('div','g51-action-copy'),E('span','g51-action-label',label),E('strong','g51-ticket',(combo.count>1?combo.count+' × ':'')+combo.name));if(combo.count>1)text.append(E('span','g49-sub',g51Money(combo.price)+' / títol'));block.append(text,E('strong','g51-sum',g51Money(combo.sum)));return block}
  form.addEventListener('submit',ev=>{ev.preventDefault();result.replaceChildren();const n=g51Parse(input.value);if(n===null){input.setAttribute('aria-invalid','true');result.append(E('p','g49-warn','Introdueix un import vàlid entre 0,05 € i 12,00 €, en salts de 0,05 €.'));return}input.removeAttribute('aria-invalid');const solution=g51Solve(n);if(!solution){result.append(E('p','g49-warn','No s’ha trobat cap combinació possible per a aquest import.'));return}
   result.append(append(E('div','g51-total'),append(E('div'),E('span','g49-sub','Import a retornar'),E('strong','g51-value',g51Money(n))),E('span','g51-opcount',solution.length===1?'1 operació':'2 operacions')));
   if(solution.length===2)result.append(E('p','g51-notice','Cal fer 2 operacions, per ordre.'));
   solution.forEach((op,i)=>{const card=E('article','g51-operation');card.append(append(E('div','g51-ophead'),E('h4','',solution.length===1?'Operació':'Pas '+(i+1)),E('strong','',g51Money(op.diff))),action('Anul·lar',op.cancel,'cancel'),action('Comprar amb val',op.buy,'buy'),E('p','g51-equation',g51Money(op.cancel.sum)+' − '+g51Money(op.buy.sum)+' = '+g51Money(op.diff)));result.append(card)});
   if(solution.length===2)result.append(append(E('div','g51-final'),E('strong','','Total final'),E('strong','',g51Money(solution.reduce((s,o)=>s+o.diff,0)))));
  });input.addEventListener('input',()=>{input.removeAttribute('aria-invalid');result.replaceChildren()});
  const a=E('a','g49-btn','Calculadora original · J_E_O ↗');a.href='https://fgcagents.github.io/utilitats/calculadora-devolucions.html';a.target='_blank';a.rel='noopener noreferrer';
  panel.append(E('p','g49-sub','Reproducció dels resultats de la calculadora Devolucions 2026 2.0 consultada el 05/12/2026. Les tarifes no s’actualitzen automàticament. Aquesta eina no verifica si la devolució és procedent.'),append(E('div','g49-actions'),B('Condicions i taula original · PDF',()=>pdf(40)),a));return panel;
 }

 function original50(id){const e=originals.get(id);if(!e)return;reset();content.append(back(()=>detail(id)),E('h3','','Font original · '+e.title),E('p','g49-sub',e.origin+' · '+e.date),E('p','g49-text',e.body));for(const p of e.pages)content.append(B('PDF · pàgina '+p,()=>pdf(p)));}
 function edit50(id,previous=null){if(!editor||!data)return;const e=id==null?null:data.entries.find(x=>x.id===id);if(id!=null&&!e)return;reset();const rev=e?.revision||0;const draft=previous||{title:e?.title||'',category:e?.category||'',origin:e?.origin||'',date:e?.date||'',body:e?.body||'',warnings:e?.warnings?.join('\n')||''};
 content.append(back(()=>id==null?home():detail(id)),E('h3','',id==null?'Nova fitxa':'Editar fitxa'),E('p','g49-sub',id==null?'Fitxa interna de consulta, independent del PDF.':'Revisió '+rev+' · El PDF original es conserva intacte.'));const form=E('form','g50-form'),fields={};
 function field(k,label,max,multi=false,required=true){const x=E(multi?'textarea':'input');x.value=draft[k]||'';x.maxLength=max;x.required=required;if(multi)x.rows=k==='body'?10:3;const l=append(E('label','g50-field'),E('span','',label),x);form.append(l);fields[k]=x;return x;}
 field('title','Títol',200);const category=field('category','Categoria',120);const dl=E('datalist');dl.id='g50-categories';for(const c of new Set(data.entries.map(e=>e.category))){const o=E('option');o.value=c;dl.append(o)}category.setAttribute('list',dl.id);form.append(dl);
 field('origin','Referència documental o origen de la informació',1000);field('date','Data de la font / actualització',100);field('body','Instruccions completes',50000,true);field('warnings','Advertiments (un per línia)',8000,true,false);
 const why=E('textarea');why.maxLength=1000;why.required=true;why.rows=3;why.placeholder='Què canvia i per quin motiu?';form.append(append(E('label','g50-field'),E('span','','Motiu de la revisió'),why));
 const msg=E('p','g49-sub','En desar, la revisió serà visible per als comptes aprovats. Revisa els terminis i la referència oficial abans de publicar.');msg.setAttribute('role','status');const save=E('button','g49-btn g50-primary','Desar revisió');save.type='submit';form.append(msg,save);content.append(form);
 form.onsubmit=async ev=>{ev.preventDefault();if(!editor||save.disabled||!dialog.open)return;const n=seq;const values=Object.fromEntries(Object.entries(fields).map(([k,x])=>[k,x.value]));if(!Object.entries(values).every(([k,v])=>k==='warnings'||v.trim())||!why.value.trim()){msg.textContent='Omple tots els camps obligatoris.';return}save.disabled=true;msg.textContent='Desant la revisió…';try{const a=await auth();const result=await post50('fgc_guide50_save',{p_id:id,p_revision:rev,p_content:values,p_reason:why.value},a);if(!dialog.open||seq!==n||!form.isConnected)return;if(!Number.isInteger(result?.entry_id)||!result.content)throw Error('Resposta de revisió inesperada. Torna a carregar.');edits.set(result.entry_id,result);apply50();detail(result.entry_id)}catch(err){msg.textContent='No s’ha pogut desar: '+err.message;msg.className='g49-warn'}finally{save.disabled=false}};
 }
 async function history50(id){if(!editor||!data)return;const n=seq;reset();const panel=E('div','g49-list');content.append(back(()=>detail(id)),E('h3','','Historial de revisions'),panel);panel.append(E('p','g49-sub','Carregant historial…'));try{const a=await auth();const r=await get('/rest/v1/fgc_guide50_history?select=entry_id,revision,content,changed_at,reason&entry_id=eq.'+encodeURIComponent(id)+'&order=revision.desc&limit=100',a,AbortSignal.timeout(20000));const xs=await r.json();if(seq!==n||!panel.isConnected)return;if(!Array.isArray(xs))throw Error('Resposta no vàlida');panel.replaceChildren();if(originals.has(id))panel.append(B('Font original (sense revisar)',()=>original50(id)));for(const x of xs){const d=E('details');d.append(E('summary','','Rev. '+x.revision+' · '+new Date(x.changed_at).toLocaleString('ca-ES')),E('p','g49-text',x.reason),E('h4','',x.content.title),E('p','g49-text',x.content.body),B('Utilitzar com a base d’una nova revisió',()=>edit50(id,x.content)));panel.append(d)}if(!xs.length)panel.append(E('p','g49-sub','Encara no hi ha revisions internes.'));if(xs.length===100)panel.append(E('p','g49-sub','Es mostren les 100 revisions més recents.'))}catch(err){if(seq===n&&panel.isConnected)panel.replaceChildren(E('p','g49-warn',err.message))}}
 function originalNotes(){reset();content.append(back(),E('h3','','Condicions d’ús i actualitzacions'));for(const i of [2,3])content.append(append(E('div','g49-panel'),E('h4','','Pàgina '+i),E('p','g49-text',data.pages[i-1].text),B('Obrir PDF',()=>pdf(i))))}
 async function pdf(page){const w=window.open('about:blank','_blank');if(w){try{w.opener=null;w.document.body.textContent='Carregant la guia privada…'}catch{}}try{const a=await auth();const r=await get('/storage/v1/object/authenticated/fgc-station-guide-49a/guia.pdf',a,AbortSignal.timeout(25000));const blob=new Blob([await r.arrayBuffer()],{type:'application/pdf'});const url=URL.createObjectURL(blob);pdfUrls.push(url);setTimeout(()=>{URL.revokeObjectURL(url);pdfUrls=pdfUrls.filter(x=>x!==url)},300000);if(w&&!w.closed)w.location.replace(url+'#page='+page);else{const a=E('a','g49-btn','Obrir PDF · pàgina '+page);a.href=url+'#page='+page;a.target='_blank';a.rel='noopener noreferrer';content.prepend(a)}}catch(e){if(w&&!w.closed)w.close();content.prepend(E('p','g49-warn','No s’ha pogut obrir el PDF original. Comprova que guia.pdf estigui al bucket privat i que tinguis permís. '+e.message))}}
 dialog.addEventListener('close',()=>{seq++;controller?.abort();data=null;editor=false;editAvailable=false;originals.clear();edits.clear();scope='';prefs={fav:[],recent:[]};content.replaceChildren();trigger.focus()});window.addEventListener('storage',e=>{if(e.key==='fgc_circulacions_session_v3'&&!e.newValue&&dialog.open)dialog.close()});
})();

/* Mobile navigation and reading layer. No data fetching or calculation. */
(()=>{'use strict';
 const q=(s,r=document)=>r.querySelector(s), qa=(s,r=document)=>[...r.querySelectorAll(s)];
 const nav=q('#shell>.header .primary-nav,.fgc-header .fgc-nav'); if(!nav||q('#m53-style'))return;
 const E=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n};
 const button=(label,fn,cls='m53-btn')=>{const b=E('button',cls,label);b.type='button';b.addEventListener('click',fn);return b};
 const mobile=matchMedia('(max-width:760px)');
 const style=E('style');style.id='m53-style';style.textContent=`
 .m53-only,.m53-jump{display:none!important}
 @media(max-width:760px){
 :root{--m53-nav:calc(64px + env(safe-area-inset-bottom,0px));--fgc-mobile-nav:var(--m53-nav)}
 html:root #shell,html:root body.cc-secondary{padding-bottom:var(--m53-nav)!important}
 html:root #shell>.header .primary-nav,html:root .fgc-header .fgc-nav{grid-template-columns:repeat(6,minmax(0,1fr))!important;height:var(--m53-nav)!important;background:linear-gradient(180deg,#102438,#071525)!important;border-top:1px solid #28465a!important;gap:2px!important;padding-top:5px!important;box-shadow:0 -4px 20px #0003!important}
 html:root #shell>.header .primary-nav :is(.btn,a),html:root .fgc-header .fgc-nav a{font-size:11px!important;line-height:1.15!important;gap:4px!important;min-height:44px!important;white-space:nowrap!important;color:#c0d0df!important;overflow-wrap:normal!important;letter-spacing:-.25px!important;background:transparent!important;box-shadow:none!important;border:1px solid transparent!important}
 html:root #shell>.header .primary-nav :is(.btn,a):is(.active,[aria-current=page]),html:root .fgc-header .fgc-nav a[aria-current=page]{color:#39ecdb!important;background:#143a46!important;border-color:#2b5b69!important;box-shadow:inset 0 2px #29e6d3!important}
 html:root :is(.primary-nav,.fgc-nav) .navicon{width:21px!important;height:21px!important;flex-shrink:0}
 html:root :is(.primary-nav,.fgc-nav) [data-m53-short]{font-size:0!important;line-height:1!important;white-space:nowrap!important}html:root :is(.primary-nav,.fgc-nav) [data-m53-short]::after{content:attr(data-m53-short);font-size:11px;line-height:1.15}
 html:root #g49-open{min-width:44px!important;width:auto!important;min-height:44px!important;padding:4px 6px!important;color:#a8e8df!important;gap:4px!important}html:root #g49-open span{display:inline!important;font-size:0!important}html:root #g49-open span::after{content:'Guia';font-size:11px;font-weight:650}html:root #g49-open svg{width:18px;height:18px}
 html:root :is(.header .brand h1,.fgc-header .fgc-brand){font-size:clamp(15px,4.1vw,19px)!important;letter-spacing:-.55px!important;overflow-wrap:normal}
 html:root :is(.header,.fgc-header) .fgc-header-tools{gap:3px!important}html:root .fgc-header-tools .fgc-appearance-trigger{min-width:44px!important;min-height:44px!important;padding:4px!important}
 #shell #a45-dashboard{padding:9px 10px 16px!important;scrollbar-gutter:auto!important}#a45-dashboard .a45-inner{gap:8px!important}#a45-dashboard .a45-kpis{gap:5px!important}#a45-dashboard .a45-kpi{min-height:67px!important;padding:8px 10px!important;gap:3px!important}#a45-dashboard .a45-kpi b{font-size:25px!important}#a45-dashboard .a45-kpi span{font-size:12px!important}#a45-dashboard .a45-kpi small{font-size:11px!important}#a45-dashboard .a45-service{padding:8px 10px!important}#a45-dashboard .a45-service strong{margin-bottom:1px!important}#a45-dashboard .a45-service .a45-note{margin:2px 0!important}#a45-dashboard .a45-panel{padding:10px!important}#a45-dashboard .a45-actions{gap:5px!important}#a45-dashboard .a45-link{min-height:48px!important;padding:8px 10px!important}#a45-dashboard .a45-link b{margin:0 0 2px!important}#a45-dashboard .a45-link small{font-size:11px!important}
 .m53-only{display:block!important}.m53-quick-guide{display:flex!important;align-items:center;justify-content:space-between;width:100%;text-align:left;gap:8px;border:1px solid var(--rd-line,#28445c);background:var(--rd-panel,#102438);color:var(--rd-ink,#e7f2fb);border-radius:10px;min-height:44px;padding:8px 11px;font:650 13px system-ui}.m53-quick-guide span:last-child{color:var(--rd-select,#29e6d3)}
 #shell>.top .search input,body.cc-secondary select,body.cc-secondary input:not([type=range]),#g49-dialog input,#g49-dialog textarea,#g49-dialog select{font-size:16px!important}
 #shell .itinerary-filters{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important}#shell .itinerary-filters label:has(#itStation),#shell .itinerary-filters label:has(#itCode){grid-column:auto!important}#shell .itinerary-filters label:has(#itServiceChoice){grid-column:1/-1!important}
 #shell .itinerary-filters label,#controls .filterbar label{min-width:0!important}#shell .itinerary-filters :is(input,select),#controls .filterbar :is(input,select){min-width:0!important;width:100%!important;max-width:100%!important}
 .m53-filterbar{display:flex!important;align-items:center;justify-content:space-between;gap:8px;margin:6px 0;color:var(--rd-muted,#536a7c);font:12px/1.35 system-ui}.m53-filterbar .m53-btn{flex:none}.m53-summary{min-width:0;overflow-wrap:anywhere}
 .m53-btn{background:var(--rd-select-bg,#103d49);color:var(--rd-select,#087e76);border:1px solid var(--rd-line,#28445c);border-radius:9px;font:650 12px/1.25 system-ui;padding:8px 11px;min-height:44px;cursor:pointer}
 #controls.m53-collapsed .filterbar label,#shell .itinerary-filters.m53-collapsed label:has(#itLine),#shell .itinerary-filters.m53-collapsed label:has(#itFrom),#shell .itinerary-filters.m53-collapsed label:has(#itTo){display:none!important}
 #controls .filterbar{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important}#controls #load{grid-column:1/-1!important;width:100%!important;min-height:44px!important}#controls .periods{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:4px!important}#controls .periods button{min-height:44px!important;padding:5px!important}
 body.cc-secondary .pv-metrics{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important}body.cc-secondary .pv-kpi{min-width:0!important;min-height:65px!important;padding:8px!important}body.cc-secondary .pv-kpi small{font-size:11px!important}body.cc-secondary .pv-filter-grid{min-width:0!important}body.cc-secondary #app>nav button{font-size:12px!important;line-height:1.15!important;white-space:normal!important;min-height:44px!important}body.cc-secondary #windows{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:5px!important}body.cc-secondary #windows button{min-width:0!important;min-height:44px!important;padding:4px!important}body.cc-secondary .pv-extra summary{min-height:44px!important;display:list-item!important;padding:12px 0!important;font-size:12px!important}
 body.cc-secondary :is(.rd-panel,.st41-panel,.a42-card){min-width:0!important}body.cc-secondary :is(.rd-heat-scroll,.st41-heat-scroll,.chart-scroll,.heat-scroll,.tablewrap){max-width:100%;overflow-x:auto;overscroll-behavior-x:contain}
 body.cc-secondary :is(#rdPriority,#rdHeat,#rdCoverage,#a49Capacity,#rdTrainDetails,#trendChart,#departureChart,#st41-board,#st41-heat,#st41-trips,#st41-lines,#st41-stations,#st41-formations,#st41-punctual,#st41-raw,#a42,#a42-recur,#a48-patterns,#peakPanel,#rawPeakPanel,#incidentResults,#incList,#tripProfile,#daily){scroll-margin-top:calc(68px + env(safe-area-inset-top,0px))}
 .m53-jump:not([hidden]){display:flex!important;position:fixed;right:max(12px,env(safe-area-inset-right,0px));bottom:calc(var(--m53-nav) + 10px);z-index:1110;align-items:center;gap:7px;min-height:44px;padding:9px 14px;background:#102d3a;color:#82f0e2;border:1px solid #398178;box-shadow:0 5px 18px #0005;border-radius:22px;font:700 12px system-ui;cursor:pointer}body.cc-secondary:has(.m53-jump:not([hidden]))>main{padding-bottom:68px!important}
 #m53-dialog{width:min(440px,calc(100vw - 20px));max-width:calc(100vw - 20px);max-height:calc(85dvh - env(safe-area-inset-top,0px));margin:auto auto calc(var(--m53-nav) + 8px);padding:0;background:var(--rd-panel,#102438);color:var(--rd-ink,#e7f2fb);border:1px solid var(--rd-line,#28445c);border-radius:16px;box-shadow:0 20px 70px #0007;font:14px/1.4 system-ui}#m53-dialog::backdrop{background:#07152599}#m53-dialog[open]{display:flex;flex-direction:column}#m53-dialog .m53-dialog-head{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:12px;border-bottom:1px solid var(--rd-line,#28445c)}#m53-dialog .m53-dialog-head strong{font-size:18px}#m53-dialog .m53-dialog-list{overflow:auto;display:grid;gap:5px;padding:10px}#m53-dialog .m53-section{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:48px;text-align:left;background:var(--rd-inset,#102438);color:var(--rd-ink,#e7f2fb);border:1px solid var(--rd-line,#28445c);border-radius:9px;padding:9px 11px;font:650 13px system-ui;cursor:pointer}#m53-dialog .m53-section span:last-child{color:var(--rd-select,#29e6d3)}
 #g49-dialog{width:100vw!important;max-width:100vw!important;height:100dvh!important;max-height:100dvh!important;border-radius:0!important;border:0!important}#g49-dialog .g49-top{padding:calc(9px + env(safe-area-inset-top,0px)) 12px 9px!important;flex-shrink:0}#g49-dialog .g49-content{padding:10px 12px!important;gap:9px!important;flex:1;overscroll-behavior:contain}#g49-dialog .g49-foot{padding:7px 12px calc(7px + env(safe-area-inset-bottom,0px))!important;flex-shrink:0}#g49-dialog .g49-top .g49-btn{min-height:44px!important}#g49-dialog .g49-content>.g49-actions .g49-btn{min-height:44px!important}#g49-dialog .g52-categories .g49-card{min-height:48px!important}#g49-dialog .g52-categories strong{font-size:12px!important;line-height:1.25!important}#g49-dialog .g49-row{min-height:48px!important}#g49-dialog .g49-content>.g49-list{min-width:0}#g49-dialog .g49-content>input[aria-label="Cercador de la guia"]{position:sticky;top:0;z-index:2;min-height:46px;background:var(--gp);box-shadow:0 3px 10px #0001}#g49-dialog .g50-flow-item{line-height:1.45!important}#g49-dialog .g49-text{line-height:1.5!important}#g49-dialog .g52-facts .g49-fact{flex:1 1 43%!important;min-width:0!important}
 }
 @media(max-width:360px){html:root #g49-open span{display:none!important}html:root #g49-open{width:44px!important}html:root :is(.primary-nav,.fgc-nav) [data-m53-short]::after{font-size:10px}html:root #shell>.header .primary-nav :is(.btn,a),html:root .fgc-header .fgc-nav a{font-size:10px!important}}
 @media(prefers-reduced-motion:reduce){.m53-section,.m53-btn{transition:none!important}}

 /* 54A: Inici a la capçalera. Només s’activa quan es troba el control original. */
 .m54-home{display:none!important}
 @media(max-width:760px){
 html:root #shell>.header .primary-nav.m54-nav,html:root .fgc-header .fgc-nav.m54-nav{grid-template-columns:repeat(5,minmax(0,1fr))!important}
 html:root :is(.primary-nav,.fgc-nav).m54-nav>.m54-original-home{display:none!important}
 html:root :is(.header,.fgc-header)>.m54-original-brand{display:none!important}
 html:root :is(.header,.fgc-header)>.m54-home{display:flex!important;grid-column:1;grid-row:1;align-items:center;justify-content:flex-start;align-self:center;gap:7px;min-width:0;max-width:100%;min-height:44px;flex:1 1 auto;padding:2px 0!important;margin:0!important;background:transparent!important;color:#e7f2fb!important;border:0!important;border-radius:8px;box-shadow:none!important;text-decoration:none!important;text-align:left;cursor:pointer;font:750 clamp(14px,4.1vw,19px)/1.13 system-ui,-apple-system,sans-serif;letter-spacing:-.4px;white-space:normal!important}
 html:root .m54-home .m54-home-icon{display:grid;place-items:center;flex:0 0 34px;height:34px;background:#102e3b;border:1px solid #335466;border-radius:9px;color:#a8bed1;box-sizing:border-box}
 html:root .m54-home svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
 html:root .m54-home .m54-home-name{min-width:0;overflow-wrap:normal;word-break:normal}
 html:root .m54-home[aria-current=page] .m54-home-icon{color:#29e6d3;background:#143a46;border-color:#29e6d3;box-shadow:0 0 10px #29e6d322}
 html:root .m54-home:focus-visible{outline:2px solid #29e6d3;outline-offset:2px}
 html:root :is(.primary-nav,.fgc-nav).m54-nav .navicon{width:23px!important;height:23px!important}
 html:root :is(.primary-nav,.fgc-nav).m54-nav [data-m53-short]::after{font-size:11px}
 }
 @media(max-width:360px){html:root :is(.header,.fgc-header)>.m54-home{gap:5px;font-size:14px!important}html:root .m54-home .m54-home-icon{flex-basis:28px;height:30px}html:root .m54-home svg{width:17px;height:17px}html:root :is(.primary-nav,.fgc-nav).m54-nav [data-m53-short]::after{font-size:10px}}
 `;document.head.append(style);
 // Use the existing navigation controls and preserve all event handlers.
 const short={'Circulacions':'Trens','Estadístiques':'Estadíst.','Itineraris':'Horaris'};
 qa('button,a',nav).forEach(n=>{const span=q('span',n);if(!span)return;const label=span.textContent.trim();if(short[label]){span.dataset.m53Short=short[label];n.setAttribute('aria-label',label);n.title=label}});

 // Reuse the existing Inici action; do not duplicate routing or session checks.
 const originalHome=qa('button,a',nav).find(n=>n.dataset.view==='dashboard'||q('span',n)?.textContent.trim()==='Inici');
 const mapHome=qa('button,a',nav).find(n=>n.dataset.view==='map'||q('span',n)?.textContent.trim()==='Mapa');
 const header=nav.parentElement,brand=header&&q(':scope > .brand,:scope > .fgc-brand',header);
 if(originalHome&&brand&&mapHome){
  const link=mapHome.tagName==='A';
  const h=link?E('a','m54-home'):button('',()=>mapHome.click(),'m54-home');
  if(link)h.href=mapHome.href;
  h.setAttribute('aria-label','Mapa · Circulacions FGC');h.title='Tornar al mapa';
  const i=E('span','m54-home-icon');i.setAttribute('aria-hidden','true');i.innerHTML='<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>';
  h.append(i,E('span','m54-home-name','Circulacions FGC'));brand.before(h);
  brand.classList.add('m54-original-brand');originalHome.classList.add('m54-original-home');nav.classList.add('m54-nav');
  const sync=()=>{if(mapHome.getAttribute('aria-current')==='page'||mapHome.classList.contains('active'))h.setAttribute('aria-current','page');else h.removeAttribute('aria-current')};
  new MutationObserver(sync).observe(mapHome,{attributes:true,attributeFilter:['aria-current','class']});sync();
  // Use the available width for complete names when possible.
  const itinerary=qa('button,a',nav).find(n=>q('span',n)?.textContent.trim()==='Itineraris');if(itinerary)q('span',itinerary).dataset.m53Short='Itineraris';
 }
 const guide=q('#g49-open'),service=q('#a45-dashboard .a45-service');
 if(guide&&service){const b=button('',()=>guide.click(),'m53-only m53-quick-guide');b.append(E('span','','Guia d’estacions · consulta ràpida'),E('span','','›'));service.after(b)}
 // Keep the original controls in place, only collapse optional groups on mobile.
 const val=id=>{const n=document.getElementById(id);return n?.value||''};
 const selected=id=>{const n=document.getElementById(id);return n?.selectedOptions?.[0]?.textContent?.trim()||val(id)};
 function disclosure(panel,anchor,summaryFn){if(!panel||!anchor)return;const bar=E('div','m53-only m53-filterbar');const summary=E('span','m53-summary');let expanded=false;const b=button('Filtres +',()=>{expanded=!expanded;paint()});bar.append(summary,b);anchor.before(bar);function paint(){panel.classList.toggle('m53-collapsed',!expanded);b.textContent=expanded?'Plegar filtres':'Filtres +';b.setAttribute('aria-expanded',String(expanded));summary.textContent=summaryFn()||'Tots els filtres'}panel.addEventListener('change',paint);panel.addEventListener('input',paint);panel.addEventListener('click',()=>requestAnimationFrame(paint));mobile.addEventListener('change',paint);paint()}
 const stats=q('#controls'),bar=stats&&q('.filterbar',stats);if(stats&&bar){disclosure(stats,bar,()=>[val('from')&&val('to')?val('from').split('-').reverse().join('/')+' – '+val('to').split('-').reverse().join('/'):'',val('line')&&selected('line'),val('group')&&selected('group'),val('code'),val('units')&&q('#incidentsTab')?.getAttribute('aria-pressed')!=='true'&&selected('units')].filter(Boolean).join(' · '))}
 // Itineraris utilitza el cercador compacte compartit de la secció final.
 // Section index uses actual visible panels; no cloned controls or records.
 if(!document.body.classList.contains('cc-secondary'))return;
 const forecast=!!q('#pvScheduleControls');
 const sections=forecast?[
 ['Consulta i filtres','#pvScheduleControls'],['Ocupació prevista per hora','#trendChart'],['Circulacions prioritàries','#rdPriority'],['Ocupació per estació','#rdHeat'],['Revisió de capacitat','#a49Capacity'],['Disponibilitat de previsió','#rdCoverage'],['Sortides programades','#departureChart'],['Totes les circulacions','#rdTrainDetails'],['Pròxims passos per estació','#stationResults'],['Perfil de circulació','#profileBody'],['Simulador','#scenarioResult'],['Qualitat del model','#qualityMetrics']
 ]:[['Període i filtres','#controls'],['Resum general','#st41-board,#kpis'],['Comparatives i recurrències','#a42'],['Mapa de calor','#st41-heat,#heat'],['Circulacions i pics','#st41-trips,#peakPanel'],['Estacions','#st41-stations,#stationsRank'],['Composició','#st41-formations,#formationStats'],['Puntualitat','#st41-punctual,#punctual'],['Patrons operatius','#a48-patterns'],['Pics originals','#st41-raw,#rawPeakPanel'],['Perfil de circulació','#tripProfile'],['Evolució per jornada','#daily'],['Registres i exportació','.details-panel'],['Incidències','#incidentResults'],['Circulacions afectades','#incList']];
 function visible(n){return !!n&&n.getClientRects().length>0&&getComputedStyle(n).visibility!=='hidden'&&!n.closest('[hidden],.hidden')}
 function target(selector){return qa(selector).find(visible)}
 const dialog=E('dialog');dialog.id='m53-dialog';dialog.setAttribute('aria-label','Anar a un apartat');const list=E('div','m53-dialog-list'),head=E('div','m53-dialog-head');head.append(E('strong','','Anar a un apartat'),button('Tancar',()=>dialog.close()));dialog.append(head,list);document.body.append(dialog);
 function jumpTo(n){dialog.close();const parent=n.closest('details');if(parent)parent.open=true;n.scrollIntoView({block:'start',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});n.setAttribute('tabindex','-1');n.focus({preventScroll:true})}
 function show(){list.replaceChildren();for(const [label,selector] of sections){const n=target(selector);if(!n)continue;const b=button('',()=>jumpTo(n),'m53-section');b.append(E('span','',label),E('span','','›'));list.append(b)}if(list.children.length&&!dialog.open)dialog.showModal()}
 const jump=button('☷ Apartats',show,'m53-jump');jump.hidden=true;jump.setAttribute('aria-haspopup','dialog');document.body.append(jump);
 let pending=false;function update(){if(pending)return;pending=true;requestAnimationFrame(()=>{pending=false;const count=sections.filter(([,selector])=>target(selector)).length;const hide=!mobile.matches||count<2||!!q('input:focus,textarea:focus,select:focus');if(jump.hidden!==hide)jump.hidden=hide;if(!mobile.matches&&dialog.open)dialog.close()})}
 new MutationObserver(update).observe(document.body,{subtree:true,attributes:true,attributeFilter:['hidden','class'],childList:true});document.addEventListener('focusin',update);document.addEventListener('focusout',update);mobile.addEventListener('change',update);update();
})();

/* 56A — Directori telefònic. Contingut només a Supabase; cap contacte al fitxer públic. */
(()=>{'use strict';
 const header=document.querySelector('.fgc-header-tools');if(!header||document.getElementById('d55-open'))return;
 const E=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 const B=(txt,fn,cls='d55-btn')=>{const b=E('button',cls,txt);b.type='button';b.onclick=fn;return b};
 const phoneIcon=()=>{const n=E('span','d55-icon');n.setAttribute('aria-hidden','true');n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.3 4.2 2 2 0 0 1 4.3 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 2l-1.3 1.3a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2-.6l3 .5a2 2 0 0 1 1.8 2.3z"/></svg>';return n};
 const style=E('style');style.textContent=`
 #d55-open{display:flex;align-items:center;justify-content:center;gap:7px;min-height:34px;padding:7px 10px;background:transparent;color:var(--rd-nav-text,#afc7d8);border:1px solid transparent;border-radius:8px;font:600 12px system-ui;cursor:pointer;text-align:left}#d55-open:hover,#d55-open:focus-visible{border-color:#29e6d3;color:#29e6d3;background:#12333f}#d55-open .d55-icon,#d55-dialog .d55-icon{display:inline-flex;flex:none;width:18px;height:18px;align-items:center;justify-content:center}#d55-open svg,#d55-dialog svg{width:100%;height:100%}#d55-open span{white-space:nowrap}
 /* Scoped layout: the host pages use global full-width buttons and inputs. */
 #d55-dialog{--dc:var(--rd-canvas,#071525);--dp:var(--rd-panel,#102438);--di:var(--rd-ink,#e7f2fb);--dm:var(--rd-muted,#a8bed1);--dl:var(--rd-line,#28445c);--da:var(--rd-select,#29e6d3);--ds:var(--rd-select-bg,#103d49);color:var(--di);background:var(--dc);border:1px solid var(--dl);border-radius:16px;padding:0!important;width:min(820px,calc(100vw - 32px))!important;max-width:calc(100vw - 32px)!important;min-width:0!important;height:min(780px,88vh);height:min(780px,88dvh);max-height:88vh;max-height:88dvh;overflow:hidden!important;box-shadow:0 24px 80px #0006;font:14px/1.45 system-ui,-apple-system,sans-serif;box-sizing:border-box;position:fixed;inset:0;margin:auto}
 #d55-dialog[open]{display:flex!important;flex-direction:column!important}
 #d55-dialog::backdrop{background:#071525aa;backdrop-filter:blur(4px)}
 #d55-dialog *{box-sizing:border-box;min-width:0}
 #d55-dialog [hidden]{display:none!important}
 #d55-dialog h2,#d55-dialog h3,#d55-dialog p{margin:0!important}
 #d55-dialog .d55-top{padding:16px 20px;display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:center;gap:12px;background:var(--dp);border-bottom:1px solid var(--dl);flex:none}
 #d55-dialog h2{font-size:21px;line-height:1.2;letter-spacing:-.4px;font-weight:750}
 #d55-dialog .d55-sub{color:var(--dm);font-size:12px;line-height:1.4}
 #d55-dialog .d55-top .d55-sub{margin-top:4px!important}
 html:root body #d55-dialog button.d55-btn{width:auto!important;max-width:100%!important;min-width:0!important;flex:0 0 auto!important;margin:0!important;min-height:44px!important;padding:8px 12px!important;border:1px solid var(--dl);border-radius:9px;color:var(--da);background:var(--dp);font:650 13px system-ui!important;cursor:pointer;text-decoration:none;display:inline-flex!important;align-items:center;justify-content:center;gap:6px;white-space:nowrap;line-height:1.2}
 html:root body #d55-dialog button.d55-btn:hover,html:root body #d55-dialog button.d55-btn[aria-pressed=true],#d55-dialog .d55-call:hover{border-color:var(--da);background:var(--ds)}
 #d55-dialog :is(button,input,select,a):focus-visible{outline:2px solid var(--da);outline-offset:2px}
 #d55-dialog .d55-search{padding:12px 20px;display:grid;gap:10px;background:var(--dc);border-bottom:1px solid var(--dl);flex:none}
 #d55-dialog .d55-search:empty{display:none}
 #d55-dialog .d55-searchrow{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:center;gap:8px}
 #d55-dialog .d55-searchbox{display:grid;grid-template-columns:20px minmax(0,1fr);align-items:center;gap:8px;background:var(--dp);border:1px solid var(--dl);border-radius:10px;padding:0 12px;color:var(--dm);min-width:0}
 #d55-dialog .d55-searchbox:focus-within{border-color:var(--da);outline:1px solid var(--da)}
 html:root body #d55-dialog input.d55-query{display:block!important;width:100%!important;min-width:0!important;max-width:100%!important;min-height:44px!important;margin:0!important;flex:none!important;background:transparent!important;border:0!important;border-radius:0!important;box-shadow:none!important;color:var(--di);padding:8px 0!important;font:16px system-ui!important;outline:none!important}
 #d55-dialog input::placeholder{color:var(--dm);opacity:1}
 html:root body #d55-dialog select{width:auto!important;min-width:0!important;max-width:100%!important;min-height:44px!important;margin:0!important;flex:none!important;background:var(--dp);border:1px solid var(--dl);color:var(--di);border-radius:9px;padding:8px 10px!important;font:14px system-ui!important}
 #d55-dialog .d55-tools{display:grid!important;grid-template-columns:auto auto minmax(0,1fr)!important;align-items:center;gap:8px}
 #d55-dialog .d55-count{justify-self:end;color:var(--dm);font-size:12px;line-height:1.3;text-align:right;font-variant-numeric:tabular-nums;overflow-wrap:normal}
 #d55-dialog .d55-results{padding:12px 20px;display:grid;grid-template-columns:minmax(0,1fr);gap:8px;flex:1 1 auto!important;overflow-y:auto!important;overflow-x:hidden!important;min-height:0;align-content:start;overscroll-behavior:contain}
 #d55-dialog .d55-card{background:var(--dp);border:1px solid var(--dl);border-radius:12px;padding:12px 14px;display:grid;grid-template-columns:minmax(0,1fr);gap:9px;min-width:0}
 #d55-dialog .d55-cardhead{display:grid!important;grid-template-columns:minmax(0,1fr) 44px!important;align-items:center;gap:10px}
 #d55-dialog h3{font-size:15px;font-weight:700;line-height:1.3;white-space:normal!important;word-break:normal!important;overflow-wrap:break-word}
 #d55-dialog .d55-id{font-size:12px;color:var(--dm);margin-top:3px!important}
 html:root body #d55-dialog button.d55-fav{width:44px!important;min-width:44px!important;max-width:44px!important;height:44px!important;padding:0!important;font-size:23px!important;line-height:1!important}
 #d55-dialog .d55-numbers{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:7px}
 #d55-dialog .d55-call{display:flex!important;justify-content:space-between;align-items:center;gap:8px;min-width:0;width:100%!important;max-width:100%!important;min-height:47px;padding:7px 10px;border:1px solid var(--dl);border-radius:9px;background:var(--ds);color:var(--da);text-decoration:none;font:650 14px system-ui;cursor:pointer}
 #d55-dialog .d55-call small{display:block;color:var(--dm);font-size:11px;font-weight:500;line-height:1.2}
 #d55-dialog .d55-call b{display:block;white-space:normal;overflow-wrap:break-word;font-size:14px;line-height:1.35;font-variant-numeric:tabular-nums}
 #d55-dialog .d55-call .d55-icon{width:17px;height:17px;flex:none}
 #d55-dialog .d55-obs{white-space:pre-wrap;overflow-wrap:break-word;font-size:12px;color:var(--dm);border-top:1px solid var(--dl);padding-top:7px}
 #d55-dialog .d55-empty{padding:14px;color:var(--dm);border:1px dashed var(--dl);border-radius:10px}
 #d55-dialog .d55-results>.d55-btn{justify-self:center}
 #d55-dialog .d55-foot{padding:8px 20px;font-size:11px;line-height:1.35;color:var(--dm);border-top:1px solid var(--dl);background:var(--dp);flex:none}
 @media(max-width:760px){html:root #d55-open{width:40px!important;min-width:40px!important;min-height:44px!important;padding:4px!important;color:#a8e8df!important}#d55-open .d55-label{display:none!important}html:root #g49-open span{display:none!important}html:root #g49-open{width:40px!important;min-width:40px!important}html:root :is(.header,.fgc-header) .fgc-header-tools{gap:2px!important}#d55-dialog{width:100vw!important;max-width:100vw!important;height:100vh!important;height:100dvh!important;max-height:100vh!important;max-height:100dvh!important;border:0;border-radius:0}#d55-dialog .d55-top{padding:calc(10px + env(safe-area-inset-top,0px)) 12px 10px}#d55-dialog .d55-search,#d55-dialog .d55-results{padding:10px 12px}#d55-dialog .d55-foot{padding:7px 12px calc(7px + env(safe-area-inset-bottom,0px))}#d55-dialog h2{font-size:19px}#d55-dialog .d55-card{padding:10px 11px}}
 @media(max-width:480px){#d55-dialog .d55-numbers{grid-template-columns:repeat(2,minmax(0,1fr))}#d55-dialog .d55-call:only-child{grid-column:1/-1}#d55-dialog .d55-tools{grid-template-columns:minmax(0,1fr) auto auto!important;gap:6px}#d55-dialog .d55-searchbox{padding:0 9px;gap:5px}#d55-dialog .d55-count{font-size:11px}#d55-dialog .d55-cardhead{gap:6px}}
 @media(max-width:360px){#d55-dialog .d55-numbers{grid-template-columns:minmax(0,1fr)}#d55-dialog .d55-top{gap:6px}#d55-dialog .d55-top h2{font-size:18px}#d55-dialog .d55-tools{grid-template-columns:minmax(0,1fr) auto!important}#d55-dialog .d55-count{grid-column:1/-1}#d55-dialog .d55-searchrow{gap:5px}}
 @media(max-width:360px){html:root #d55-open,html:root #g49-open{min-width:36px!important;width:36px!important}html:root .fgc-header-tools .fgc-appearance-trigger{min-width:36px!important;width:36px!important}html:root :is(.header,.fgc-header)>.m54-home{font-size:13px!important;gap:4px!important}html:root .m54-home .m54-home-icon{flex-basis:26px}}
 `;document.head.append(style);
 const trigger=B('',open,'');trigger.id='d55-open';trigger.title='Directori telefònic';trigger.setAttribute('aria-label','Directori telefònic');trigger.append(phoneIcon(),E('span','d55-label','Directori telefònic'));const guide=header.querySelector('#g49-open');if(guide)guide.after(trigger);else header.prepend(trigger);
 const dialog=E('dialog');dialog.id='d55-dialog';dialog.setAttribute('aria-labelledby','d55-title');const title=E('h2','','Directori telefònic');title.id='d55-title';const top=E('div','d55-top'),heading=E('div','d55-heading');heading.append(title,E('p','d55-sub','Agenda de personal · Accés restringit'));const headerActions=E('div','d61-topactions'),addBtn=B('+',showAdd,'d55-btn d61-add');addBtn.hidden=true;addBtn.title='Afegir contacte';addBtn.setAttribute('aria-label','Afegir contacte');headerActions.append(addBtn,B('Tancar ✕',()=>{purge();dialog.close()}));top.append(heading,headerActions);const controls=E('div','d55-search'),results=E('div','d55-results'),editorPanel=E('div','d61-editor'),foot=E('div','d55-foot','Font: Agenda Telefònica FGC · Còpia de consulta. No s’actualitza automàticament.');editorPanel.hidden=true;dialog.append(top,controls,results,editorPanel,foot);document.body.append(dialog);
 let entries=[],req=null,seq=0,limit=40,scope='',favoriteIds=new Set(),favoritesOnly=false,search=null,alpha=null,count=null,guard=null,checking=false,addAllowed=false;
 const ROOT='https://pllnfrqutjvgxwhsemap.supabase.co';
 const normalize=s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();const digits=s=>String(s??'').replace(/\D/g,'');
 const name=a=>[[a.apellido1,a.apellido2].filter(Boolean).join(' '),a.nombre].filter(Boolean).join(', ');const nameOrder=new Intl.Collator('ca',{sensitivity:'base'});
 function subject(t){try{let s=t.split('.')[1];return JSON.parse(atob(s.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(s.length/4)*4,'='))).sub||''}catch{return ''}}
 async function auth(){if(typeof FGCAuth==='undefined')throw Error('Sessió no disponible.');const a=await FGCAuth.session();if(!a)throw Error('Inicia sessió de nou.');return a}
 async function fetchDir(a,select,signal){const r=await fetch(ROOT+'/rest/v1/fgc_phone_directory_55a?id=eq.current&select='+select,{headers:{apikey:a.key,Authorization:'Bearer '+a.access_token},signal,cache:'no-store'});if(!r.ok)throw Error(r.status===401||r.status===403?'Accés al directori no autoritzat.':'No s’ha pogut consultar el directori (HTTP '+r.status+').');return r.json()}
 function error(message){resetAdd();addAllowed=false;addBtn.hidden=true;controls.replaceChildren();results.replaceChildren(E('p','d55-empty',message),B('Tornar a provar',load));entries=[]}
 function purge(){seq++;req?.abort();clearInterval(guard);guard=null;addAllowed=false;addBtn.hidden=true;resetAdd();entries=[];search=alpha=count=null;controls.replaceChildren();results.replaceChildren()}
 async function open(){if(dialog.open)return;dialog.showModal();load()}
 async function load(){purge();req=new AbortController();const n=seq;results.append(E('p','d55-empty','Carregant el directori privat…'));try{const a=await auth(),sub=subject(a.access_token);if(!sub)throw Error('Sessió no vàlida.');if(scope!==sub){scope=sub;favoriteIds.clear()}const j=await fetchDir(a,'catalog,updated_at',req.signal);if(!dialog.open||n!==seq)return;if(!Array.isArray(j)||!j[0]?.catalog?.entries||!Array.isArray(j[0].catalog.entries))throw Error('No tens permís específic per al directori o encara no s’ha instal·lat. Contacta amb l’administració.');const c=j[0].catalog;entries=c.entries.map((a,i)=>({a,i,key:normalize([a.nombre,a.apellido1,a.apellido2,a.nomina,a.telefono_fijo,a.movil1,a.movil2,a.observaciones].join(' ')),nums:[a.nomina,a.telefono_fijo,a.movil1,a.movil2].map(digits)})).sort((a,b)=>nameOrder.compare(name(a.a),name(b.a))||a.i-b.i);if(!entries.length)throw Error('El directori no conté registres.');foot.textContent='Font: Agenda Telefònica FGC · Còpia del '+(c.snapshot||'document facilitat')+(c.manual_updates?' · Amb altes manuals.':'')+' · Ús professional autoritzat.';favoriteIds=new Set([...favoriteIds].filter(i=>i<entries.length));favoritesOnly=false;limit=40;renderControls();render();guard=setInterval(verify,60000);checkAdd(a,n,req.signal)}catch(e){if(dialog.open&&n===seq&&e.name!=='AbortError')error(e.message||'Error de connexió.')}}
 async function verify(){if(checking||!dialog.open||!entries.length||document.hidden)return;checking=true;const n=seq;try{const a=await auth();if(subject(a.access_token)!==scope)throw Error('Sessió canviada');const j=await fetchDir(a,'id',AbortSignal.timeout(10000));if(!Array.isArray(j)||!j.length)throw Error('Accés retirat');await checkAdd(a,n,AbortSignal.timeout(10000));}catch{if(n===seq&&dialog.open){purge();error('No s’ha pogut verificar l’accés. Torna a provar.')}}finally{checking=false}}

 async function rpc61(a,fn,body,signal){
   const r=await fetch(ROOT+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:a.key,Authorization:'Bearer '+a.access_token,'Content-Type':'application/json'},body:JSON.stringify(body),signal,cache:'no-store'});
   if(!r.ok){
     let j;try{j=await r.json()}catch{}
     const safe=j?.code==='23505'?'Aquest contacte ja existeix.':j?.code==='42501'||r.status===403||r.status===401?'No tens permís per afegir contactes.':j?.code==='22023'?'Revisa el nom, els camps i el format dels telèfons.':'No s’ha pogut confirmar l’alta. Torna a obrir el directori i comprova si el contacte s’ha desat abans de repetir-la.';
     throw Error(safe)
   }
   return r.json()
 }
 async function checkAdd(a,n,signal){
   try{const allowed=await rpc61(a,'fgc_dir61_can_add',{},signal);if(n===seq&&dialog.open){addAllowed=allowed===true;if(!addAllowed&&!editorPanel.hidden)resetAdd();addBtn.hidden=!addAllowed||!editorPanel.hidden}}catch{}
 }
 function resetAdd(){editorPanel.replaceChildren();editorPanel.hidden=true;controls.hidden=false;results.hidden=false}
 function cancelAdd(){resetAdd();addBtn.hidden=!addAllowed;if(addAllowed)addBtn.focus()}
 function showAdd(){
   if(!addAllowed||!dialog.open||!editorPanel.hidden)return;
   const form=E('form','d61-form'),head=E('div','d61-formhead');head.append(E('h3','','Nou contacte'),E('p','d55-sub','Indica almenys un nom o cognom i un telèfon. Els altres camps són opcionals.'));
   const fields=E('div','d61-fields'),inputs={};
   for(const [key,label,type,max] of [['nombre','Nom','text',100],['apellido1','Primer cognom','text',100],['apellido2','Segon cognom','text',100],['nomina','Nòmina','text',40],['telefono_fijo','Telèfon fix','tel',40],['movil1','Mòbil principal','tel',40],['movil2','Mòbil secundari','tel',40],['observaciones','Observacions','textarea',1000]]){
     const field=E('label',type==='textarea'?'d61-wide':'');field.append(E('span','',label));const input=E(type==='textarea'?'textarea':'input');input.name=key;if(type!=='textarea')input.type=type;else input.rows=3;input.maxLength=max;input.autocomplete='off';field.append(input);fields.append(field);inputs[key]=input
   }
   const status=E('p','d61-status');status.setAttribute('role','status');
   const actions=E('div','d61-formactions'),cancel=B('Cancel·lar',cancelAdd),save=B('Desar contacte',()=>{},'d55-btn d61-save');save.type='submit';actions.append(cancel,save);
   form.append(head,fields,status,actions);editorPanel.replaceChildren(form);editorPanel.hidden=false;controls.hidden=true;results.hidden=true;addBtn.hidden=true;inputs.nombre.focus();
   form.onsubmit=async e=>{
     e.preventDefault();if(save.disabled||!addAllowed)return;
     const values=Object.fromEntries(Object.entries(inputs).map(([k,v])=>[k,v.value.trim()]));
     if(!values.nombre&&!values.apellido1&&!values.apellido2){status.textContent='Indica almenys un nom o cognom.';return}
     const phones=[values.telefono_fijo,values.movil1,values.movil2].filter(Boolean);
     if(!phones.length||phones.some(p=>!/[0-9]/.test(p)||!/^[0-9+() ./-]+$/.test(p))){status.textContent='Indica almenys un telèfon vàlid.';return}
     save.disabled=true;cancel.disabled=true;status.textContent='Desant el contacte…';const n=seq;
     try{
       const a=await auth();if(subject(a.access_token)!==scope||n!==seq||!dialog.open)throw Error('La sessió ha canviat. Torna a obrir el directori.');
       await rpc61(a,'fgc_dir61_add_contact',{p_contact:values},AbortSignal.timeout(20000));
       if(n!==seq||!dialog.open)return;
       await load();
       if(dialog.open&&search){search.value=[values.apellido1,values.apellido2,values.nombre].filter(Boolean).join(' ');limit=40;render();results.prepend(E('p','d61-saved','Contacte afegit correctament.'))}
     }catch(err){if(n===seq&&dialog.open){status.textContent=err.message||'No s’ha pogut desar.';save.disabled=false;cancel.disabled=false}}
   }
 }
 function renderControls(){controls.replaceChildren();search=E('input','d55-query');search.type='search';search.placeholder='Nom, nòmina o telèfon';search.setAttribute('aria-label','Cerca al directori');search.autocomplete='off';search.spellcheck=false;const row=E('div','d55-searchrow'),box=E('div','d55-searchbox'),si=E('span','d55-icon');si.setAttribute('aria-hidden','true');si.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="10.8" cy="10.8" r="6.4"/><path d="m16 16 4.5 4.5"/></svg>';box.append(si,search);row.append(box,B('Netejar',()=>{search.value='';alpha.value='all';favoritesOnly=false;fav.setAttribute('aria-pressed','false');limit=40;render();results.scrollTop=0;search.focus()}));alpha=E('select');alpha.setAttribute('aria-label','Filtrar per inicial del primer cognom');for(const v of ['all',...'ABCDEFGHIJKLMNOPQRSTUVWXYZ']){const o=E('option','',v==='all'?'Totes les lletres':v);o.value=v;alpha.append(o)}const fav=B('☆ Favorits',()=>{favoritesOnly=!favoritesOnly;fav.setAttribute('aria-pressed',String(favoritesOnly));limit=40;render();results.scrollTop=0});fav.setAttribute('aria-pressed','false');count=E('span','d55-count');count.setAttribute('aria-live','polite');const tools=E('div','d55-tools');tools.append(alpha,fav,count);controls.append(row,tools);search.oninput=alpha.onchange=()=>{limit=40;render();results.scrollTop=0}}
 function match(e,q){if(alpha.value!=='all'&&!normalize(e.a.apellido1).startsWith(alpha.value.toLowerCase()))return false;if(favoritesOnly&&!favoriteIds.has(e.i))return false;if(!q)return true;if(/^\d[\d\s.\-()+]*$/.test(q)){const d=digits(q);return !!d&&e.nums.some(n=>n.includes(d))}return q.split(/\s+/).every(t=>e.key.includes(t))}
 function render(){if(!search||!count)return;const q=normalize(search.value),list=entries.filter(e=>match(e,q));count.textContent=list.length.toLocaleString('ca-ES')+' / '+entries.length.toLocaleString('ca-ES');results.replaceChildren();if(!list.length){results.append(E('p','d55-empty','No s’han trobat contactes.'));return}for(const e of list.slice(0,limit))results.append(card(e));if(list.length>limit)results.append(B('Mostra’n '+Math.min(40,list.length-limit)+' més',()=>{const y=results.scrollTop;limit+=40;render();results.scrollTop=y}));}
 function card(e){const a=e.a,root=E('article','d55-card'),h=E('div','d55-cardhead'),t=E('div','d55-person');t.append(E('h3','',name(a)||'Sense nom'),E('p','d55-id',a.nomina?'Nòmina '+a.nomina:'Nòmina no indicada'));const fav=B(favoriteIds.has(e.i)?'★':'☆',()=>{if(favoriteIds.has(e.i))favoriteIds.delete(e.i);else favoriteIds.add(e.i);render()},'d55-btn d55-fav');fav.setAttribute('aria-label',favoriteIds.has(e.i)?'Treure dels favorits':'Marcar com a favorit');fav.setAttribute('aria-pressed',String(favoriteIds.has(e.i)));h.append(t,fav);root.append(h);const nums=E('div','d55-numbers');for(const [label,value] of [['Fix',a.telefono_fijo],['Mòbil principal',a.movil1],['Mòbil secundari',a.movil2]]){if(!value)continue;const d=digits(value),n=E(d?'a':'div','d55-call'),txt=E('span');txt.append(E('small','',label),E('b','',value));if(d){n.href='tel:'+d;n.setAttribute('aria-label','Trucar · '+label+' · '+value)}n.append(txt,phoneIcon());nums.append(n)}if(nums.children.length)root.append(nums);else root.append(E('p','d55-sub','Sense telèfon indicat'));if(a.observaciones)root.append(E('p','d55-obs',a.observaciones));return root}
 dialog.addEventListener('close',()=>{purge();trigger.focus()});window.addEventListener('storage',e=>{if(e.key==='fgc_circulacions_session_v3'){scope='';favoriteIds.clear();if(dialog.open)dialog.close()}});document.addEventListener('visibilitychange',()=>{if(!document.hidden)verify()});
})();

/* 57A — Menú lateral d'escriptori: només presentació, amb els controls originals. */
(()=>{
 'use strict';
 const header=document.querySelector('#shell>.header, .fgc-header');
 if(!header||document.getElementById('m57-sidebar-style'))return;
 const style=document.createElement('style');style.id='m57-sidebar-style';
 style.textContent=`
 @media(min-width:1100px){
   /* One shared width, also consumed by #shell and the secondary page's main. */
   html:root{--cc-rail:clamp(232px,18vw,260px)!important}
   html:root :is(#shell>.header,body.cc-secondary>.fgc-header,.fgc-header){
     width:var(--cc-rail)!important;min-width:0!important;max-width:none!important;
     padding:22px 15px 16px!important;gap:0!important;box-sizing:border-box;
     height:100vh;height:100dvh;overflow-y:auto!important;overflow-x:hidden!important;
     overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#345066 transparent
   }
   html:root :is(#shell>.header,body.cc-secondary>.fgc-header) > :is(.brand,.fgc-brand){
     padding:3px 12px 20px!important;flex:0 0 auto;min-width:0;
     margin:0!important;border-bottom:1px solid #afc7d822
   }
   html:root :is(#shell>.header .brand h1,.fgc-header .fgc-brand){
     margin:0!important;font-size:23px!important;line-height:1.12!important;letter-spacing:-.6px!important
   }
   html:root :is(#shell>.header .brand h1 span,.fgc-header .fgc-brand span){
     font-size:27px!important;line-height:1.1!important;margin-top:2px!important
   }
   html:root :is(#shell>.header>.primary-nav,.fgc-header>.fgc-nav){
     display:flex!important;flex-direction:column!important;align-items:stretch!important;
     flex:0 0 auto!important;margin:16px 0 0!important;padding:0!important;gap:5px!important;
     min-width:0!important;width:100%!important;max-width:100%!important
   }
   /* Primary navigation and utilities share the same icon column, padding and type. */
   html:root :is(#shell>.header>.primary-nav,.fgc-header>.fgc-nav)>:is(button,a),
   html:root :is(#shell>.header,.fgc-header)>.fgc-header-tools>:is(#g49-open,#d55-open),
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .fgc-appearance-trigger,
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .account-menu>summary{
     display:flex!important;flex-direction:row!important;justify-content:flex-start!important;
     align-items:center!important;gap:12px!important;min-width:0!important;max-width:100%!important;
     width:100%!important;min-height:46px!important;height:auto!important;box-sizing:border-box!important;
     padding:10px 12px!important;margin:0!important;text-align:left!important;
     border-radius:10px!important;font:600 14px/1.3 system-ui,-apple-system,sans-serif!important;
     white-space:normal!important;word-break:normal!important;overflow-wrap:normal!important
   }
   html:root :is(#shell>.header>.primary-nav,.fgc-header>.fgc-nav)>:is(button,a)>span,
   html:root :is(#g49-open,#d55-open,.fgc-appearance-trigger)>.d55-label,
   html:root #g49-open>span,html:root .fgc-appearance-trigger>.fgc-appearance-label{
     min-width:0;white-space:normal!important;overflow-wrap:normal!important
   }
   html:root :is(#shell>.header>.primary-nav,.fgc-header>.fgc-nav) .navicon,
   html:root #g49-open>svg,html:root #d55-open>.d55-icon,
   html:root :is(#shell>.header,.fgc-header) .fgc-appearance-trigger>.theme-symbol,
   html:root :is(#shell>.header,.fgc-header) .account-menu>summary>svg{
     width:21px!important;height:21px!important;flex:0 0 21px!important;margin:0!important
   }
   html:root :is(#shell>.header,.fgc-header)>.fgc-header-tools{
     display:flex!important;flex-direction:column!important;align-items:stretch!important;
     justify-content:flex-start!important;flex:1 0 auto!important;align-self:stretch!important;
     min-width:0!important;width:100%!important;max-width:100%!important;gap:5px!important;
     margin:20px 0 0!important;padding:15px 0 0!important;border-top:1px solid #afc7d822
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools>:is(#g49-open,#d55-open),
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .fgc-appearance-trigger,
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .account-menu>summary{
     flex:none!important;border:1px solid transparent!important;background:transparent!important;
     color:var(--rd-nav-text,#afc7d8)!important;box-shadow:none!important;cursor:pointer
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools>:is(#g49-open,#d55-open):is(:hover,:focus-visible),
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .fgc-appearance-trigger:is(:hover,[aria-expanded=true]),
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .account-menu>summary:hover{
     border-color:#24e1d245!important;background:#24e1d213!important;
     color:var(--rd-nav-active,#24e1d2)!important
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools>.fgc-appearance{
     flex:0 0 auto!important;min-width:0!important;width:100%!important;
     margin:8px 0 0!important;padding:9px 0 0!important;border-top:1px solid #afc7d822
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-appearance-trigger::after{
     content:'';width:6px;height:6px;border-right:1.5px solid currentColor;
     border-bottom:1.5px solid currentColor;transform:rotate(45deg);margin-left:auto;flex:none
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-appearance-trigger[aria-expanded=true]::after{
     transform:rotate(225deg)
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools> :is(.account-menu,.fgc-exit){
     flex:0 0 auto!important;margin: auto 0 0!important;align-self:stretch!important;
     min-width:0!important;max-width:100%!important;width:100%!important
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools>.account-menu{
     border-top:1px solid #afc7d822;padding:10px 0 0!important
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .account-menu>summary::after{
     font:600 14px/1.3 system-ui,-apple-system,sans-serif;white-space:normal
   }
   html:root .fgc-header .fgc-header-tools>.fgc-exit:not([hidden]):not(.hidden){
     min-height:46px!important;padding:10px 12px!important;text-align:left!important;
     font:600 14px/1.3 system-ui,-apple-system,sans-serif!important;border-radius:10px!important
   }
   /* Expanded options remain reachable within the scrolling sidebar, on short screens too. */
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools :is(.fgc-appearance-options,.account-pop){
     position:static!important;inset:auto!important;width:100%!important;min-width:0!important;
     max-width:100%!important;box-sizing:border-box!important;margin:5px 0 0!important;box-shadow:none!important
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .fgc-appearance-options[hidden]{display:none!important}
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .account-menu:not([open])>.account-pop{display:none!important}
 }
 @media(min-width:1100px) and (min-height:800px){
   html:root :is(#shell>.header,body.cc-secondary>.fgc-header,.fgc-header){padding:26px 17px 20px!important}
   html:root :is(#shell>.header>.primary-nav,.fgc-header>.fgc-nav){gap:7px!important;margin-top:22px!important}
   html:root :is(#shell>.header,.fgc-header)>.fgc-header-tools{gap:7px!important;margin-top:26px!important;padding-top:18px!important}
   html:root :is(#shell>.header>.primary-nav,.fgc-header>.fgc-nav)>:is(button,a),
   html:root :is(#shell>.header,.fgc-header)>.fgc-header-tools>:is(#g49-open,#d55-open),
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .fgc-appearance-trigger,
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .account-menu>summary{min-height:49px!important}
 }
 @media(min-width:1100px) and (max-height:690px){
   html:root :is(#shell>.header,body.cc-secondary>.fgc-header,.fgc-header){padding:15px 13px 12px!important}
   html:root :is(#shell>.header,body.cc-secondary>.fgc-header) > :is(.brand,.fgc-brand){padding-bottom:13px!important}
   html:root :is(#shell>.header>.primary-nav,.fgc-header>.fgc-nav){margin-top:12px!important;gap:3px!important}
   html:root :is(#shell>.header,.fgc-header)>.fgc-header-tools{margin-top:12px!important;padding-top:10px!important;gap:3px!important}
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools>.fgc-appearance{margin-top:4px!important;padding-top:5px!important}
 }
 `;
 document.head.append(style);
})();

/* 58A — Eines secundàries més discretes; únicament al menú lateral. */
(()=>{
 const style=document.createElement('style');
 style.textContent=`
 @media(min-width:1100px){
   html:root :is(#shell>.header,.fgc-header)>.fgc-header-tools>:is(#g49-open,#d55-open),
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .fgc-appearance-trigger{
     min-height:36px!important;height:auto!important;gap:14px!important;
     padding:7px 14px!important;font:550 12px/1.3 system-ui,-apple-system,sans-serif!important;
     border-radius:8px!important
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools #g49-open>span,
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools #d55-open>.d55-label,
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .fgc-appearance-trigger>.fgc-appearance-label{
     font:inherit!important
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools #g49-open>svg,
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools #d55-open>.d55-icon,
   html:root :is(#shell>.header,.fgc-header) .fgc-header-tools .fgc-appearance-trigger>.theme-symbol{
     width:17px!important;height:17px!important;flex:0 0 17px!important
   }
   html:root :is(#shell>.header,.fgc-header) .fgc-appearance-trigger::after{
     width:5px;height:5px
   }
 }
 `;
 document.head.append(style);
})();

/* 59A — El mapa és l'entrada. Resum operatiu integrat com a acció contextual. */
(()=>{
 'use strict';
 const style=document.createElement('style');
 style.textContent=`
 html:root :is(#shell>.header>.primary-nav,.fgc-header>.fgc-nav)>.m54-original-home,
 html:root #shell>.header>.primary-nav>button[data-view=dashboard]{display:none!important}
 @media(max-width:1099px){
   html:root :is(#shell>.header>.primary-nav,.fgc-header>.fgc-nav).m54-nav{grid-template-columns:repeat(5,minmax(0,1fr))!important}
 }
 html:root #shell[data-view=dashboard]>.header>.primary-nav>button[data-view=map]{
   background:linear-gradient(100deg,#24e1d225,#24e1d208);color:var(--rd-nav-active,#24e1d2)!important;
   border-color:#24e1d23d!important;box-shadow:inset 3px 0 var(--rd-nav-active,#24e1d2)
 }
 html:root #shell>.cc-heading>#m59-summary{
   display:inline-flex!important;flex:0 0 auto!important;align-items:center;justify-content:center;gap:7px;
   width:auto!important;max-width:100%!important;min-width:0!important;min-height:36px!important;
   margin:0!important;padding:8px 12px!important;border:1px solid var(--rd-line,#28445c);
   border-radius:9px;background:var(--rd-panel,#102438);color:var(--rd-select,#24e1d2);
   font:650 13px/1.2 system-ui,-apple-system,sans-serif!important;white-space:nowrap;
   cursor:pointer;box-shadow:none
 }
 html:root #shell>.cc-heading>#m59-summary[hidden]{display:none!important}
 html:root #shell>.cc-heading>#m59-summary:is(:hover,:focus-visible){
   border-color:var(--rd-select,#24e1d2);background:var(--rd-select-bg,#103d49)
 }
 html:root #shell>.cc-heading>#m59-summary>svg{
   width:17px;height:17px;flex:none;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round
 }
 html:root #shell>.cc-heading>.cc-date{margin-left:auto}
 @media(max-width:760px){
   html:root #shell>.cc-heading{gap:7px!important}
   html:root #shell>.cc-heading>#m59-summary{min-height:40px!important;padding:7px 9px!important;font-size:12px!important;margin-left:auto!important}
   html:root #shell>.cc-heading>.cc-view-title{min-width:0;overflow-wrap:normal;line-height:1.15}
   html:root #shell[data-view=dashboard]>.header>.primary-nav>button[data-view=map]{box-shadow:inset 0 -2px var(--rd-nav-active,#24e1d2)}
 }
 `;
 document.head.append(style);
 const shell=document.getElementById('shell'),heading=shell?.querySelector(':scope > .cc-heading'),nav=shell?.querySelector('.primary-nav');
 const dashboard=nav?.querySelector('button[data-view=dashboard]'),map=nav?.querySelector('button[data-view=map]');
 if(!heading||!dashboard||!map||!document.getElementById('a45-dashboard'))return;
 const button=document.createElement('button');button.type='button';button.id='m59-summary';
 const icon=document.createElementNS('http://www.w3.org/2000/svg','svg');icon.setAttribute('viewBox','0 0 24 24');icon.setAttribute('aria-hidden','true');
 const label=document.createElement('span');button.append(icon,label);heading.append(button);
 button.onclick=()=>{(shell.dataset.view==='dashboard'?map:dashboard).click()};
 function sync(){
   const inSummary=shell.dataset.view==='dashboard';
   button.hidden=!inSummary&&shell.dataset.view!=='map';
   label.textContent=inSummary?'Mapa':'Resum';
   button.title=inSummary?'Tornar al mapa i esquema':'Obrir el resum operatiu';
   button.setAttribute('aria-label',button.title);
   icon.innerHTML=inSummary?'<path d="m14 5-7 7 7 7M7 12h14"/>':'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>';
 }
 new MutationObserver(sync).observe(shell,{attributes:true,attributeFilter:['data-view']});sync();
})();

/* 60A — Consulta ràpida d'itineraris i comptadors discrets de circulacions. */
(()=>{
 'use strict';
 const $=id=>document.getElementById(id),page=$('itineraryPage'),shell=$('shell');
 if(!page||!shell)return;
 const panel=page.querySelector('.itinerary-filters'),quick=page.querySelector('.quick-times'),actions=panel?.querySelector('.it-actions'),layout=page.querySelector('.it-layout');
 const code=$('itCode'),station=$('itStation'),service=$('itServiceChoice'),line=$('itLine'),from=$('itFrom'),to=$('itTo'),detail=$('itDetail'),results=$('itResults');
 if(!panel||!quick||!actions||!layout||![code,station,service,line,from,to,detail,results].every(Boolean))return;
 const E=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el};
 const B=(text,action,cls='i60-btn')=>{const b=E('button',cls,text);b.type='button';b.addEventListener('click',action);return b};
 const css=E('style');css.textContent=`
 /* The original review-only flags stay effective. */
 html:root #shell[data-view=list] #liveStats{display:flex!important;flex-wrap:wrap;justify-content:flex-start;align-items:center;gap:6px 14px!important;padding:3px 0!important;margin:4px 0 6px!important;background:transparent!important;border:0!important;box-shadow:none!important}
 html:root #shell[data-view=list] #liveStats>.stat{display:inline-flex!important;align-items:baseline;gap:4px;min-height:0!important;min-width:0;flex:0 0 auto!important;width:auto!important;padding:0!important;margin:0!important;border:0!important;background:transparent!important;box-shadow:none!important}
 html:root #shell[data-view=list] #liveStats>.stat::before,html:root #shell[data-view=list] #liveStats>.stat::after{display:none!important}
 html:root #shell[data-view=list] #liveStats>.stat :is(b,span){display:inline!important;color:var(--rd-muted,#a8bed1)!important;font:500 11px/1.4 system-ui!important;letter-spacing:0!important;white-space:nowrap;margin:0!important}
 html:root #shell[data-view=list] #liveStats>.stat b{font-weight:650!important;font-variant-numeric:tabular-nums}
 html:root body:not(.fgc-review-admin) #shell[data-view=list] #liveStats>[data-review-only]{display:none!important}
 #shell #itineraryPage.i60-ready{padding-top:14px}
 #shell #itineraryPage.i60-ready .itinerary-intro{margin:0 0 10px!important;padding:0!important;border:0!important}
 #shell #itineraryPage.i60-ready .itinerary-intro h2{font-size:26px;margin:0}
 #shell #itineraryPage.i60-ready .itinerary-intro p{margin:3px 0;font-size:12px}
 html:root #shell #itineraryPage.i60-ready .itinerary-filters{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:9px!important;padding:12px!important;border-radius:12px}
 #shell .i60-main{display:grid;grid-template-columns:minmax(130px,1fr) minmax(170px,1.35fr) minmax(170px,1.15fr);gap:8px;align-items:end}
 html:root #shell #itineraryPage.i60-ready .itinerary-filters label{display:block;grid-column:auto!important;min-width:0;font-size:11px;line-height:1.3}
 html:root #shell #itineraryPage.i60-ready .itinerary-filters label[hidden]{display:none!important}
 html:root #shell #itineraryPage.i60-ready .itinerary-filters :is(input,select,.i60-picker){box-sizing:border-box;width:100%!important;min-width:0!important;max-width:100%!important;min-height:42px!important;height:auto!important;margin:4px 0 0!important;padding:8px 10px!important;font:500 14px/1.3 system-ui!important;border:1px solid var(--rd-line,#28445c);border-radius:8px;background:var(--rd-inset,#102438);color:var(--rd-ink,#e7f2fb)}
 html:root #shell #itineraryPage.i60-ready .itinerary-filters #itStation.i60-native{display:none!important}
 #shell .i60-picker{display:flex;justify-content:space-between;align-items:center;gap:5px;text-align:left;white-space:normal;cursor:pointer}
 #shell .i60-picker span:first-child{min-width:0;overflow-wrap:break-word}
 #shell .i60-picker span:last-child{flex:none;color:var(--rd-muted)}
 #shell .i60-special{display:flex;gap:8px;flex-wrap:wrap}
 #shell .i60-special label{flex:1 1 150px}
 #shell .i60-special:not(:has(label:not([hidden]))){display:none}
 html:root #shell #itineraryPage.i60-ready .quick-times{min-width:0;display:flex!important;align-items:center;justify-content:space-between;gap:9px;flex-wrap:wrap;margin:0!important;padding:8px 0!important;background:transparent!important;border:0!important;border-top:1px solid var(--rd-line)!important;border-bottom:1px solid var(--rd-line)!important;border-radius:0!important;box-shadow:none!important}
 html:root #shell #itineraryPage.i60-ready .quick-times b{display:none!important}
 html:root #shell #itineraryPage.i60-ready .quick-times small{color:var(--rd-muted)!important;font:500 11px/1.35 system-ui!important;display:block;white-space:normal}
 #shell #itineraryPage.i60-ready .quick-times>div:first-child{flex:1 1 180px;min-width:0}
 html:root #shell #itineraryPage.i60-ready .quick-buttons{display:flex!important;flex-wrap:wrap;gap:5px!important;margin:0!important}
 html:root #shell #itineraryPage.i60-ready :is(.quick-buttons button,.i60-btn,#itClear,#itReload){width:auto!important;min-width:0!important;max-width:100%!important;min-height:36px!important;padding:6px 10px!important;margin:0!important;border:1px solid var(--rd-line,#28445c);border-radius:8px;background:var(--rd-panel,#102438);color:var(--rd-ink,#e7f2fb);font:600 12px/1.2 system-ui!important;white-space:normal;cursor:pointer;box-shadow:none}
 html:root #shell #itineraryPage.i60-ready .i60-btn[aria-expanded=true],html:root #shell #itineraryPage.i60-ready .quick-buttons button[aria-pressed=true]{background:var(--rd-select-bg,#103d49);color:var(--rd-select,#24e1d2);border-color:var(--rd-select)}
 #shell .i60-toolbar{display:flex;align-items:center;flex-wrap:wrap;gap:6px}
 #shell .i60-active{flex:1 1 100px;color:var(--rd-muted);font:500 11px/1.3 system-ui;min-width:0}
 html:root #shell #itineraryPage.i60-ready .it-actions{display:flex!important;gap:5px!important;align-items:center;flex-wrap:wrap;margin:0!important}
 #shell .i60-advanced{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding-top:5px}
 #shell .i60-advanced[hidden]{display:none!important}
 #shell #itineraryPage.i60-ready .it-source{font-size:11px;margin:8px 0}
 #shell #itineraryPage.i60-ready .it-layout{gap:12px}
 #shell #itineraryPage.i60-ready .it-row{grid-template-columns: minmax(65px,.42fr) minmax(0,1.3fr) auto;gap:8px;padding:10px 12px}
 #shell #itineraryPage.i60-ready .it-row b{font-size:16px}
 #shell #itineraryPage.i60-ready .it-row time{font-size:15px;white-space:nowrap;color:var(--rd-select)}
 #shell #itineraryPage.i60-ready .it-detail{min-width:0}
 #shell .i60-modal{color:var(--rd-ink,#e7f2fb);background:var(--rd-canvas,#071525);border:1px solid var(--rd-line,#28445c);border-radius:14px;box-sizing:border-box;width:min(520px,calc(100vw - 24px));max-width:calc(100vw - 24px);max-height:86vh;max-height:86dvh;padding:0;margin:auto;overflow:hidden}
 #shell .i60-modal[open]{display:flex;flex-direction:column;position:fixed;inset:0;overscroll-behavior:contain}
 #shell .i60-modal::backdrop{background:#071525aa;backdrop-filter:blur(3px)}
 #shell .i60-modal-head{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:10px;padding:12px 14px;border-bottom:1px solid var(--rd-line);background:var(--rd-panel);flex:none}
 #shell .i60-modal-head h3{font:750 17px/1.2 system-ui;margin:0}
 #shell .i60-modal-head .i60-btn{min-height:40px!important}
 #shell .i60-modal-search{padding:10px 14px;flex:none}
 html:root #shell #itineraryPage.i60-ready .i60-modal-search input{width:100%!important;max-width:100%!important;min-width:0!important;padding:10px 12px!important;min-height:44px!important;margin:0!important;font:16px system-ui;border-radius:8px;border:1px solid var(--rd-line);background:var(--rd-panel);color:var(--rd-ink)}
 #shell .i60-options{overflow:auto;min-height:0;overscroll-behavior:contain;padding:0 12px 12px;display:grid;align-content:start;gap:4px}
 html:root #shell #itineraryPage.i60-ready .i60-options button{display:flex!important;justify-content:space-between;align-items:center;gap:8px;text-align:left;width:100%!important;min-width:0!important;min-height:43px!important;padding:8px 10px!important;border:1px solid var(--rd-line);border-radius:8px;background:var(--rd-panel);color:var(--rd-ink);font:550 14px/1.3 system-ui;white-space:normal}
 html:root #shell #itineraryPage.i60-ready .i60-options button[aria-current=true]{border-color:var(--rd-select);color:var(--rd-select);background:var(--rd-select-bg)}
 #shell .i60-options small{color:var(--rd-muted);font-size:11px;flex:none}
 #shell .i60-options p{color:var(--rd-muted);padding:8px}
 #shell #i60-detail-dialog{width:min(620px,calc(100vw - 20px));max-width:calc(100vw - 20px)}
 #shell #i60-detail-dialog>#itDetail{position:static!important;display:block!important;overflow:auto!important;min-height:0;border:0;border-radius:0;flex:1 1 auto;box-shadow:none;padding:14px}
 @media(max-width:900px){
   #shell .i60-main{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
   #shell .i60-main>label:has(#itServiceChoice){grid-column:1/-1!important}
   #shell #itineraryPage.i60-ready .it-layout{grid-template-columns:minmax(0,1fr)}
   #shell #itineraryPage.i60-detail-ready .it-layout>#itDetail{display:none!important}
 }
 @media(max-width:760px){
   #shell #itineraryPage.i60-ready .itinerary-intro p{display:none}
   #shell #itineraryPage.i60-ready .itinerary-intro h2{font-size:23px}
   html:root #shell #itineraryPage.i60-ready .itinerary-filters{padding:9px!important;gap:7px!important}
   html:root #shell #itineraryPage.i60-ready .itinerary-filters :is(input,select,.i60-picker){font-size:16px!important}
   #shell .i60-main label:has(#itServiceChoice) select{font-size:14px!important}
   #shell #itineraryPage.i60-ready .it-row{padding:9px 8px;gap:6px}
   #shell #itineraryPage.i60-ready .it-row b{font-size:15px}
   html:root #shell[data-view=list] #liveStats{gap:4px 9px!important}
   html:root #shell[data-view=list] #liveStats>.stat :is(b,span){font-size:10px!important}
 }
 `;document.head.append(css);
 const main=E('div','i60-main'),special=E('div','i60-special'),advanced=E('div','i60-advanced'),toolbar=E('div','i60-toolbar'),active=E('span','i60-active');
 const labels=x=>x.closest('label');
 main.append(labels(code),labels(station),labels(service));
 for(const id of ['itSpecialDateLabel','itSpecialRevisionLabel']){const node=$(id);if(node)special.append(node)}
 advanced.append(labels(line),labels(from),labels(to));advanced.hidden=true;advanced.id='i60-advanced';
 const toggle=B('Més filtres',()=>{advanced.hidden=!advanced.hidden;toggle.setAttribute('aria-expanded',String(!advanced.hidden));toggle.textContent=advanced.hidden?'Més filtres':'Menys filtres'});
 toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-controls',advanced.id);
 $('itClear').textContent='Netejar';$('itReload').textContent='Recarregar';
 code.placeholder='Ex. P439';code.setAttribute('aria-label','Cerca per codi de circulació');code.setAttribute('autocapitalize','characters');
 toolbar.append(toggle,active,actions);panel.append(main,special,quick,toolbar,advanced);page.classList.add('i60-ready');
 // The original native station select remains the single source of truth for the timetable engine.
 const stationDialog=E('dialog','i60-modal');stationDialog.id='i60-station-dialog';stationDialog.setAttribute('aria-label','Cercar estació');
 const head=E('div','i60-modal-head');head.append(E('h3','','Tria una estació'),B('Tancar ✕',()=>stationDialog.close()));
 const searchbox=E('div','i60-modal-search'),query=E('input');query.type='search';query.placeholder='Nom o codi de l’estació';query.setAttribute('aria-label','Cerca una estació');query.autocomplete='off';searchbox.append(query);
 const opts=E('div','i60-options');stationDialog.append(head,searchbox,opts);page.append(stationDialog);
 const picker=B('',()=>{query.value='';paintStations();stationDialog.showModal();query.focus()},'i60-picker');picker.setAttribute('aria-label','Selecciona una estació');picker.setAttribute('aria-haspopup','dialog');
 const pickerLabel=E('span'),chevron=E('span','','⌄');chevron.setAttribute('aria-hidden','true');picker.append(pickerLabel,chevron);labels(station).append(picker);
 if(typeof stationDialog.showModal==='function'){station.classList.add('i60-native');station.tabIndex=-1;station.setAttribute('aria-hidden','true')}
 else picker.hidden=true;
 const norm=v=>String(v??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
 function sync(){
   pickerLabel.textContent=station.selectedOptions[0]?.textContent||'Totes les estacions';
   picker.setAttribute('aria-label','Estació: '+pickerLabel.textContent);
   const selected=line.value?line.selectedOptions[0]?.textContent:'',times=from.value||to.value?(from.value||'Inici')+' – '+(to.value||'Final'):'';
   active.textContent=[selected,times].filter(Boolean).join(' · ')||'Sense filtres addicionals';
   const whole=$('itWholeDay');if(whole)whole.setAttribute('aria-pressed',String(!from.value&&!to.value));
   if(stationDialog.open)paintStations();
 }
 function choose(v){station.value=v;station.dispatchEvent(new Event('input',{bubbles:true}));station.dispatchEvent(new Event('change',{bubbles:true}));sync();stationDialog.close();picker.focus()}
 function paintStations(){const term=norm(query.value);opts.replaceChildren();for(const o of station.options){if(term&&!norm(o.textContent+' '+o.value).includes(term))continue;const b=B('',()=>choose(o.value));b.append(E('span','',o.textContent));if(o.value)b.append(E('small','',o.value));b.setAttribute('aria-current',String(station.value===o.value));opts.append(b)}if(!opts.children.length)opts.append(E('p','','No s’han trobat estacions.'))}
 query.addEventListener('input',paintStations);query.addEventListener('keydown',e=>{if(e.key==='Enter'&&opts.querySelectorAll('button').length===1){e.preventDefault();opts.querySelector('button').click()}});
 stationDialog.addEventListener('close',()=>picker.focus());
 panel.addEventListener('input',sync);panel.addEventListener('change',sync);panel.addEventListener('click',()=>queueMicrotask(sync));
 new MutationObserver(sync).observe(station,{childList:true});new MutationObserver(sync).observe(results,{childList:true});
 code.addEventListener('keydown',e=>{if(e.key==='Enter'){const rows=results.querySelectorAll('.it-row');const exact=[...rows].filter(r=>norm(r.querySelector('b')?.textContent)===norm(code.value));const match=exact.length===1?exact[0]:rows.length===1?rows[0]:null;if(match){e.preventDefault();match.click()}}});
 // Open the actual itinerary detail (not a copied record) in a mobile modal.
 const dd=E('dialog','i60-modal');dd.id='i60-detail-dialog';dd.setAttribute('aria-label','Fitxa de l’itinerari');
 const dh=E('div','i60-modal-head');dh.append(E('h3','','Itinerari'),B('Tancar ✕',()=>dd.close()));dd.append(dh);page.append(dd);
 if(typeof dd.showModal==='function')page.classList.add('i60-detail-ready');
 let invoker=null;
 dd.addEventListener('i60-open',()=>{if(typeof dd.showModal!=='function'){detail.scrollIntoView({block:'start'});return}invoker=document.activeElement;dd.append(detail);if(!dd.open)dd.showModal();detail.scrollTop=0});
 dd.addEventListener('close',()=>{layout.append(detail);if(invoker?.isConnected)invoker.focus({preventScroll:true});invoker=null});
 const mq=matchMedia('(max-width:900px)');mq.addEventListener('change',()=>{if(!mq.matches&&dd.open)dd.close()});
 new MutationObserver(()=>{if(shell.dataset.view!=='itinerary'){if(dd.open)dd.close();if(stationDialog.open)stationDialog.close()}sync()}).observe(shell,{attributes:true,attributeFilter:['data-view']});
 sync();
})();

/* 61A — Eines agrupades al peu del menú i guia amb amplades aïllades del CSS general. */
(()=>{
 'use strict';
 const style=document.createElement('style');style.textContent=`
 /* The modal's controls must not inherit the page-wide button width. */
 html:root body #g49-dialog{min-width:0!important;overflow:hidden!important}
 html:root body #g49-dialog[open]{display:flex!important;flex-direction:column!important}
 #g49-dialog .g49-top{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:center;gap:12px;flex:none}
 #g49-dialog .g49-top>div{min-width:0}
 #g49-dialog .g49-top h2{font-size:22px;line-height:1.2;overflow-wrap:break-word}
 #g49-dialog .g49-content{display:grid!important;grid-template-columns:minmax(0,1fr);align-content:start;min-height:0;min-width:0;overflow-y:auto!important;overflow-x:hidden!important;overscroll-behavior:contain;flex:1 1 auto!important}
 #g49-dialog .g49-content>*{min-width:0;max-width:100%;box-sizing:border-box}
 #g49-dialog .g49-foot{flex:none;line-height:1.35}
 html:root body #g49-dialog :is(button.g49-btn,a.g49-btn){width:auto!important;min-width:0!important;max-width:100%!important;flex:0 0 auto!important;margin:0!important;padding:7px 11px!important;min-height:38px!important;display:inline-flex!important;align-items:center;justify-content:center;gap:6px;font:650 12px/1.25 system-ui,-apple-system,sans-serif!important;white-space:normal!important;overflow-wrap:break-word}
 html:root body #g49-dialog .g49-top>button.g49-btn{width:auto!important;white-space:nowrap!important;min-height:40px!important}
 #g49-dialog .g49-content>.g49-btn,#g49-dialog .g49-panel>.g49-btn{justify-self:start}
 #g49-dialog .g49-actions{display:flex!important;flex-wrap:wrap!important;align-items:center;gap:6px!important;min-width:0}
 html:root body #g49-dialog .g52-shortcuts{display:grid!important;grid-template-columns:repeat(auto-fit,minmax(min(100%,126px),1fr));gap:6px!important;align-items:stretch}
 html:root body #g49-dialog .g52-shortcuts>.g49-btn{width:100%!important;min-height:38px!important;padding:7px 6px!important;text-align:center;font-size:12px!important}
 html:root body #g49-dialog :is(input,textarea){box-sizing:border-box;min-width:0!important;max-width:100%!important;width:100%!important;margin:0!important}
 html:root body #g49-dialog .g49-content>input{min-height:46px!important;display:block!important;padding:10px 13px!important;font-size:16px!important}
 #g49-dialog .g49-content>input::placeholder{color:var(--gm);opacity:.85}
 #g49-dialog .g49-list:empty{display:none!important}
 html:root body #g49-dialog .g49-list{grid-template-columns:minmax(0,1fr)}
 html:root body #g49-dialog .g49-row{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;width:100%!important;max-width:100%!important;min-width:0!important;margin:0!important;text-align:left;gap:9px}
 #g49-dialog .g49-row>div{min-width:0;overflow-wrap:break-word}
 #g49-dialog .g49-row>span{white-space:nowrap}
 html:root body #g49-dialog .g49-card{width:100%!important;min-width:0!important;max-width:100%!important;margin:0!important;text-align:left!important}
 html:root body #g49-dialog .g52-categories .g49-card{grid-template-columns:27px minmax(0,1fr) auto;min-height:48px!important}
 #g49-dialog .g52-categories strong{overflow-wrap:break-word;word-break:normal}
 html:root body #g49-dialog .g51-form{grid-template-columns:minmax(0,1fr) auto!important}
 html:root body #g49-dialog .g51-submit{width:auto!important;min-width:0!important;max-width:100%!important;white-space:nowrap}
 #g49-dialog .g50-form .g49-btn{justify-self:start}
 #g49-dialog .g49-linktarget{max-width:100%;overflow-wrap:anywhere}
 html:root body #g49-dialog [hidden],html:root body #g49-dialog :is(button.g49-btn,a.g49-btn)[hidden]{display:none!important}
 @media(max-width:760px){
   #g49-dialog .g49-top{gap:8px}
   #g49-dialog .g49-top h2{font-size:19px}
   html:root body #g49-dialog .g52-shortcuts{grid-template-columns:repeat(3,minmax(0,1fr))}
   html:root body #g49-dialog .g52-shortcuts>.g49-btn{min-height:40px!important;font-size:11px!important}
   html:root body #g49-dialog .g52-categories .g49-card{grid-template-columns:23px minmax(0,1fr) auto}
 }
 @media(max-width:355px){html:root body #g49-dialog .g52-shortcuts{grid-template-columns:repeat(2,minmax(0,1fr))}}
 `;document.head.append(style);
})();

/* 66A — Quatre eines independents, sense text; es conserven els controladors originals. */
(()=>{
 'use strict';
 const tools=document.querySelector('.fgc-header-tools'),guide=document.getElementById('g49-open'),directory=document.getElementById('d55-open'),appearance=tools?.querySelector('.fgc-appearance');
 const account=tools?.querySelector('.account-menu'),exit=account||tools?.querySelector('.fgc-exit');
 if(!tools||!guide||!directory||!appearance||!exit||tools.classList.contains('m66-tools'))return;
 const svg='<svg class="m66-exit-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5M10 12h11m-4-4 4 4-4 4"/></svg>';
 if(account){
   const summary=account.querySelector('summary'),logout=document.getElementById('sessionExit');
   if(!summary||!logout)return;
   summary.innerHTML=svg;
   summary.title='Tancar sessió';summary.setAttribute('aria-label','Tancar sessió');
   logout.textContent='Tancar sessió';
   const adminButtons=['accessAdmin','cloudAdmin','specialAdmin'].map(id=>document.getElementById(id)).filter(Boolean);
   const hasAdmin=()=>adminButtons.some(b=>!b.hidden&&!b.classList.contains('hidden'));
   function syncLabel(){const admin=hasAdmin();summary.title=admin?'Tancar sessió · Administració':'Tancar sessió';summary.setAttribute('aria-label',summary.title);if(!admin)account.open=false}
   summary.addEventListener('click',e=>{if(!hasAdmin()){e.preventDefault();account.open=false;logout.click()}});
   const observer=new MutationObserver(syncLabel);for(const b of adminButtons)observer.observe(b,{attributes:true,attributeFilter:['hidden','class']});syncLabel();
   document.addEventListener('click',e=>{if(account.open&&!account.contains(e.target))account.open=false});
   account.addEventListener('keydown',e=>{if(e.key==='Escape'&&account.open){e.preventDefault();account.open=false;summary.focus()}});
 }else{
   exit.innerHTML=svg;exit.title='Tancar sessió';exit.setAttribute('aria-label','Tancar sessió');
 }
 tools.append(exit,appearance,guide,directory);
 tools.classList.add('m66-tools');
 const style=document.createElement('style');style.id='m66-sidebar-style';style.textContent=`
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools{
   --m66-size:42px;position:relative!important;display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:center!important;justify-content:space-between!important;gap:4px!important;min-width:0!important;box-sizing:border-box!important
 }
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools>:is(.account-menu,.fgc-appearance){
   display:block!important;position:static!important;flex:0 0 var(--m66-size)!important;width:var(--m66-size)!important;min-width:0!important;max-width:var(--m66-size)!important;margin:0!important;padding:0!important;border:0!important;align-self:center!important
 }
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools :is(#g49-open,#d55-open,.fgc-appearance-trigger,.account-menu>summary,.fgc-exit):not([hidden]):not(.hidden){
   display:flex!important;align-items:center!important;justify-content:center!important;flex:0 0 var(--m66-size)!important;flex-direction:row!important;gap:0!important;width:var(--m66-size)!important;min-width:var(--m66-size)!important;max-width:var(--m66-size)!important;height:42px!important;min-height:42px!important;margin:0!important;padding:0!important;box-sizing:border-box!important;color:var(--rd-nav-text,#afc7d8)!important;background:transparent!important;border:1px solid transparent!important;border-radius:9px!important;box-shadow:none!important;cursor:pointer;font-size:0!important
 }
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools :is(#g49-open>span,#d55-open>.d55-label,.fgc-appearance-trigger>.fgc-appearance-label){display:none!important}
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools :is(.account-menu>summary,.fgc-appearance-trigger)::after{content:none!important;display:none!important}
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools .account-menu>summary::-webkit-details-marker{display:none!important}
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools :is(#g49-open>svg,#d55-open>.d55-icon,.fgc-appearance-trigger>.theme-symbol,.m66-exit-icon){
    width:20px!important;height:20px!important;flex:0 0 20px!important;margin:0!important
 }
 .m66-tools #d55-open>.d55-icon>svg{width:20px;height:20px;display:block}
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools :is(#g49-open,#d55-open,.fgc-appearance-trigger,.account-menu>summary,.fgc-exit):is(:hover,:focus-visible,[aria-expanded=true]),
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools .account-menu[open]>summary{
   color:var(--rd-nav-active,#24e1d2)!important;background:#24e1d212!important;border-color:#24e1d240!important
 }
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools :is(#g49-open,#d55-open,.fgc-appearance-trigger,.account-menu>summary,.fgc-exit):focus-visible{outline:2px solid #24e1d2!important;outline-offset:2px}
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools :is([hidden],.fgc-exit.hidden){display:none!important}
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools .account-menu:not([open])>.account-pop{display:none!important}
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools :is(.fgc-appearance-options:not([hidden]),.account-menu[open]>.account-pop){
   position:absolute!important;left:auto!important;right:0!important;top:calc(100% + 6px)!important;bottom:auto!important;z-index:1100!important;width:190px!important;min-width:0!important;max-width:min(240px,calc(100vw - 24px))!important;margin:0!important;padding:6px!important;box-sizing:border-box!important;display:grid!important;gap:4px!important;background:#102638!important;color:#dcebf5!important;border:1px solid #38566b!important;border-radius:10px!important;box-shadow:0 8px 18px #0005!important
 }
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools .account-pop>button:not([hidden]){
   display:flex!important;width:100%!important;min-height:36px!important;padding:7px 9px!important;text-align:left!important;align-items:center!important;justify-content:flex-start!important;color:#dcebf5!important;background:transparent!important;border:1px solid transparent!important;border-radius:7px!important;font:600 12px/1.3 system-ui!important
 }
 html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools .account-pop>button:not([hidden]):hover{background:#24e1d213!important;color:#24e1d2!important}
 @media(min-width:1100px){
   html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools{
     width:100%!important;max-width:100%!important;flex:0 0 auto!important;margin:auto 0 0!important;padding:12px 0 0!important;border-top:1px solid #afc7d822!important
   }
   html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools :is(.fgc-appearance-options:not([hidden]),.account-menu[open]>.account-pop){
     left:0!important;right:0!important;top:auto!important;bottom:calc(100% + 4px)!important;width:100%!important;max-width:100%!important
   }
 }
 @media(max-width:1099px){
   html:root body :is(#shell>.header,.fgc-header)>.fgc-header-tools.m66-tools{
     --m66-size:clamp(32px,10vw,42px);width:auto!important;max-width:100%!important;justify-content:flex-end!important;gap:2px!important;margin:0!important;padding:0!important;border:0!important
   }
 }
 `;document.head.append(style);
})();

/* 61A — Formulari d'alta del directori (permís i persistència gestionats al servidor). */
(()=>{
 const css=document.createElement('style');css.textContent=`
 #d55-dialog .d61-topactions{display:flex;align-items:center;gap:6px;flex:none}
 html:root body #d55-dialog button.d61-add{width:40px!important;min-width:40px!important;max-width:40px!important;height:40px!important;min-height:40px!important;padding:0!important;font-size:23px!important;font-weight:500!important;line-height:1!important}
 #d55-dialog .d61-editor{padding:16px 20px;overflow:auto;min-height:0;flex:1 1 auto;overscroll-behavior:contain}
 #d55-dialog .d61-editor[hidden],html:root body #d55-dialog button.d61-add[hidden]{display:none!important}
 #d55-dialog .d61-form{display:grid;gap:14px;min-width:0}
 #d55-dialog .d61-formhead{display:grid;gap:5px}
 #d55-dialog .d61-formhead h3{font-size:18px}
 #d55-dialog .d61-fields{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}
 #d55-dialog .d61-fields label{display:grid;gap:4px;color:var(--dm);font:550 12px/1.3 system-ui;min-width:0}
 #d55-dialog .d61-wide{grid-column:1/-1}
 html:root body #d55-dialog .d61-fields :is(input,textarea){display:block!important;width:100%!important;max-width:100%!important;min-width:0!important;min-height:44px!important;margin:0!important;padding:10px!important;background:var(--dp);color:var(--di);border:1px solid var(--dl);border-radius:9px;font:16px/1.3 system-ui;box-sizing:border-box}
 #d55-dialog .d61-fields textarea{resize:vertical}
 #d55-dialog .d61-formactions{display:flex;justify-content:flex-end;gap:7px;flex-wrap:wrap}
 #d55-dialog .d61-status,#d55-dialog .d61-saved{font-size:13px;color:var(--da);min-height:0;overflow-wrap:anywhere}
 #d55-dialog .d61-saved{padding:10px;border:1px solid var(--dl);background:var(--ds);border-radius:8px}
 html:root body #d55-dialog button.d61-save{background:var(--ds);border-color:var(--da)}
 #d55-dialog button:disabled{opacity:.55;cursor:wait}
 @media(max-width:760px){#d55-dialog .d61-editor{padding:12px}#d55-dialog .d61-topactions{gap:4px}html:root body #d55-dialog button.d61-add{width:38px!important;min-width:38px!important;max-width:38px!important}}
 @media(max-width:380px){#d55-dialog .d61-fields{grid-template-columns:minmax(0,1fr)}#d55-dialog .d55-top .d55-sub{font-size:11px}#d55-dialog .d55-top .d61-topactions .d55-btn:not(.d61-add){padding:7px 8px!important}}
 `;document.head.append(css);
})();

/* 67A — Estadístiques: composició mòbil aïllada de la resta de l'aplicació. */
(()=>{
 'use strict';
 if(!document.body.classList.contains('cc-secondary')||!document.getElementById('analysisTabs')||!document.getElementById('incidentResults')||document.getElementById('m67-stats-style'))return;
 document.body.classList.add('m67-stats');
 const style=document.createElement('style');style.id='m67-stats-style';
 style.textContent=`
 @media(max-width:1099px){
   html:root body.m67-stats>main{width:100%!important;max-width:100%!important;min-width:0!important;margin:0!important;box-sizing:border-box!important;padding:12px 14px 20px!important}
 }
 @media(max-width:900px){
   html:root body.m67-stats>main{padding:10px max(10px,env(safe-area-inset-right,0px)) 16px max(10px,env(safe-area-inset-left,0px))!important}
   /* All widths belong to the content column. Wide charts retain their own scroller. */
   html:root body.m67-stats main :is(#results,#incidentResults,#controls,.surface,.st41-panel,.a42-card,#a42,#a48-patterns,.st41-detail,.viz-grid,.st41-board,.a42-grid,.peak-list,.inc-list,.kpis,.split,.p48-grid,.data-list){
     min-width:0!important;max-width:100%!important;box-sizing:border-box!important
   }
   html:root body.m67-stats main :is(#results,#incidentResults){width:100%!important;padding:0!important;margin:10px 0 0!important}
   html:root body.m67-stats main [hidden]{display:none!important}
   html:root body.m67-stats .dash-title{display:block!important;margin:0 0 10px!important;min-width:0}
   html:root body.m67-stats .dash-title .page-title{font-size:23px!important;margin:0!important}
   html:root body.m67-stats .dash-title .note{margin:3px 0 0!important}
   html:root body.m67-stats main :is(.note,.st41-note,.a42-muted,.a42-chip,.p48-coverage,.chart-note){overflow-wrap:anywhere}
   html:root body.m67-stats main :is(.surface,.st41-panel,.a42-card,#a48-patterns){
     padding:11px!important;border-radius:12px!important;box-sizing:border-box
   }
   html:root body.m67-stats #controls{width:100%!important;margin:0 0 8px!important}
   html:root body.m67-stats #analysisTabs:not([hidden]){display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:4px!important;width:100%!important;max-width:100%!important;margin:0 0 10px!important;padding:4px!important;background:var(--rd-inset);border-color:var(--rd-line);box-sizing:border-box}
   html:root body.m67-stats #analysisTabs>button{width:100%!important;min-width:0!important;min-height:44px!important;white-space:normal!important;line-height:1.2!important;padding:6px 5px!important;font-size:12px!important;text-align:center!important}
   html:root body.m67-stats #controls .periods{display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;width:100%!important;max-width:100%!important;margin:0 0 8px!important;gap:3px!important;background:var(--rd-inset)}
   html:root body.m67-stats #controls .periods button{width:100%!important;min-width:0!important;min-height:42px!important;padding:5px 2px!important;white-space:normal!important;font-size:12px!important;line-height:1.15!important}
   html:root body.m67-stats #controls .m53-filterbar{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:8px!important;align-items:center!important}
   html:root body.m67-stats #controls .m53-filterbar>button{width:auto!important;min-width:0!important;max-width:100%!important;white-space:normal!important;padding:6px 9px!important}
   html:root body.m67-stats main :is(.filterbar,.peak-controls,.inc-filters){
     display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important;align-items:end!important;min-width:0!important
   }
   html:root body.m67-stats main :is(.filterbar,.peak-controls,.inc-filters)>label{
     min-width:0!important;max-width:100%!important;width:100%!important;display:grid;gap:4px;line-height:1.3;overflow-wrap:anywhere
   }
   html:root body.m67-stats #controls.m53-collapsed .filterbar>label{display:none!important}
   html:root body.m67-stats main :is(.filterbar,.inc-filters) :is(select,input),html:root body.m67-stats main :is(#trip,#p48-group){
     display:block!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;padding:7px 8px!important;min-height:44px!important;font-size:16px!important
   }
   html:root body.m67-stats main input[type=date]{-webkit-appearance:none;appearance:none;text-align:left}
   html:root body.m67-stats main input[type=date]::-webkit-date-and-time-value{min-width:0;text-align:left}
   html:root body.m67-stats main :is(.filterbar,.peak-controls)>button{grid-column:1/-1!important;width:100%!important;min-height:44px!important;margin:0!important;white-space:normal!important}
   html:root body.m67-stats #rawPeakPanel label:has(#rawMetric){grid-column:1/-1}
   html:root body.m67-stats #controls #load{grid-column:1/-1!important;width:100%!important}
   html:root body.m67-stats main :is(.kpis,.split,.st41-formation){
     display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:7px!important;margin:8px 0!important;align-items:stretch!important
   }
   html:root body.m67-stats main :is(.kpi,.st41-inset){min-width:0!important;max-width:100%;padding:10px!important;overflow-wrap:anywhere}
   html:root body.m67-stats main .kpi strong{font-size:clamp(21px,6vw,27px)!important;line-height:1.15!important;letter-spacing:-.65px!important;overflow-wrap:anywhere}
   html:root body.m67-stats main .kpi small{font-size:11px!important;line-height:1.3!important;white-space:normal!important;overflow-wrap:anywhere}
   html:root body.m67-stats main :is(.st41-board,.a42-grid,.viz-grid){display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:9px!important;margin:8px 0!important}
   html:root body.m67-stats main :is(.st41-board,.a42-grid,.viz-grid)>*{grid-column:1/-1!important;min-width:0!important;max-width:100%!important}
   html:root body.m67-stats main :is(.st41-head,.panel-head,.a42-top,.inc-title,.p48-heading){display:flex!important;flex-wrap:wrap!important;align-items:flex-start!important;justify-content:space-between!important;gap:6px!important;min-width:0!important;margin-bottom:9px!important}
   html:root body.m67-stats main :is(.st41-head,.panel-head,.a42-top,.inc-title,.p48-heading)>*{min-width:0!important;max-width:100%!important}
   html:root body.m67-stats main :is(.st41-head,.panel-head,.inc-title,.p48-heading)>div:first-child{flex:1 1 160px}
   html:root body.m67-stats main :is(.st41-head,.panel-head,.a42-top,.inc-title,.p48-heading) h2{font-size:16px!important;line-height:1.3!important;overflow-wrap:anywhere;margin:0!important}
   html:root body.m67-stats main :is(.st41-action,.a42-button,#incCsv,#peakMore,#peakExport,#incMore){width:auto!important;min-width:0!important;max-width:100%!important;min-height:40px!important;margin:2px 0!important;padding:7px 9px!important;line-height:1.2!important;white-space:normal!important;text-align:center!important;font-size:12px!important}
   html:root body.m67-stats main .st41-heatpanel .st41-head>div:nth-child(2){display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;align-items:center!important;gap:5px!important;width:100%!important;flex:1 1 100%}
   html:root body.m67-stats main :is(.st41-choice,#heatMetric){width:auto!important;min-width:0!important;max-width:100%!important;min-height:42px!important;padding:6px 8px!important;font-size:16px!important}
   html:root body.m67-stats main .peak-heat-label{display:flex!important;flex-wrap:wrap!important;gap:6px!important;align-items:center!important;min-width:0!important}
   /* Wide data stays legible, never stretches the page. */
   html:root body.m67-stats main :is(.st41-heat-scroll,.heat-scroll,.chart-scroll,.tablewrap,.p48-scroll,#st41-chart){
     display:block!important;min-width:0!important;max-width:100%!important;width:100%!important;overflow-x:auto!important;overscroll-behavior-x:contain;-webkit-overflow-scrolling:touch;box-sizing:border-box!important
   }
   html:root body.m67-stats main #st41-chart>.st41-chart{width:100%!important;min-width:640px!important;height:auto!important;min-height:0!important;max-height:none!important}
   html:root body.m67-stats main .chart-scroll>.chart{width:100%!important;min-width:560px!important;max-height:none!important;height:auto!important}
   html:root body.m67-stats main :is(.st41-chart,.chart) text{font-size:13px!important}
   html:root body.m67-stats main .st41-heat{min-width:548px!important;grid-template-columns:124px repeat(12,minmax(30px,1fr))!important;gap:3px!important}
   html:root body.m67-stats main .st41-heat .st41-station{white-space:normal!important;overflow-wrap:anywhere;line-height:1.2!important}
   html:root body.m67-stats main .st41-heat button.st41-cell{width:100%!important;min-width:0!important;min-height:30px!important;height:30px!important;padding:0!important}
   html:root body.m67-stats main .heat{min-width:605px!important}
   html:root body.m67-stats main .tablewrap>table{min-width:730px!important}
   html:root body.m67-stats main .st41-hero{display:flex!important;align-items:center!important;flex-wrap:wrap!important;gap:5px!important;font-size:27px!important;max-width:100%!important}
   html:root body.m67-stats main .st41-chip{margin-left:0!important;max-width:100%!important;white-space:normal!important}
   html:root body.m67-stats main :is(.st41-scale,.legend,.inc-legend){display:flex!important;flex-wrap:wrap!important;gap:5px 9px!important}
   html:root body.m67-stats main :is(.st41-row,.rankrow){display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:6px!important;align-items:center!important;min-width:0!important}
   html:root body.m67-stats main :is(.st41-row,.rankrow)>:first-child{min-width:0!important;white-space:normal!important;overflow-wrap:anywhere!important}
   html:root body.m67-stats main .st41-row{min-height:48px!important;padding:8px 0!important;text-align:left!important;white-space:normal!important}
   html:root body.m67-stats main .st41-row small{overflow-wrap:anywhere!important}
   html:root body.m67-stats main .st41-value{white-space:nowrap!important;font-size:16px!important}
   html:root body.m67-stats main .rankrow button{width:auto!important;max-width:100%!important;white-space:normal!important}
   html:root body.m67-stats main .a42-row{display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:7px!important;min-width:0!important}
   html:root body.m67-stats main .a42-row>*{min-width:0;overflow-wrap:anywhere}
   html:root body.m67-stats main .a42-hours{grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:9px 5px!important;row-gap:12px!important}
   html:root body.m67-stats main .a42-hour{font-size:11px!important}
   html:root body.m67-stats main .a42-column{height:57px!important}
   html:root body.m67-stats main .a42-compare{grid-template-columns:minmax(0,1fr)!important;gap:6px!important}
   html:root body.m67-stats main .a42-num{font-size:26px!important}
   html:root body.m67-stats main .p48-grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important}
   html:root body.m67-stats main .p48-grid>.p48-kpi:last-child{grid-column:1/-1}
   html:root body.m67-stats main .p48-kpi{min-width:0!important;padding:9px!important;overflow-wrap:anywhere}
   html:root body.m67-stats main .p48-kpi b{font-size:22px!important;line-height:1.25!important}
   html:root body.m67-stats main .p48-select{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:5px!important}
   html:root body.m67-stats main .p48-row{min-width:390px!important;grid-template-columns:minmax(115px,1.4fr) repeat(3,minmax(76px,1fr))!important;gap:5px!important}
   html:root body.m67-stats main .p48-row>*{min-width:0!important;overflow-wrap:anywhere}
   html:root body.m67-stats main .st41-detail{padding:0!important;min-width:0!important;max-width:100%!important}
   html:root body.m67-stats main .st41-detail>summary{min-height:44px!important;padding:10px 12px!important;white-space:normal!important;overflow-wrap:anywhere!important;line-height:1.35!important}
   html:root body.m67-stats main .st41-detail>.viz-grid{padding:0 8px 8px!important}
   html:root body.m67-stats main :is(.peak-trip summary,.peak-raw){display:grid!important;grid-template-columns:minmax(0,1fr) auto!important;gap:7px!important;padding:10px!important;min-width:0!important}
   html:root body.m67-stats main .peak-value{font-size:19px!important}
   html:root body.m67-stats main :is(.peak-trip summary,.peak-raw)>div{min-width:0!important;overflow-wrap:anywhere}
   html:root body.m67-stats main .inc-route{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:6px!important}
   html:root body.m67-stats main .inc-route>div:last-child{grid-column:1/-1}
   html:root body.m67-stats main .inc-stop{grid-template-columns:11px minmax(0,1fr) auto!important;gap:6px!important;min-width:0!important}
   html:root body.m67-stats main .inc-stop>div{min-width:0!important;overflow-wrap:anywhere}
   html:root body.m67-stats main .inc-sortbar{display:grid!important;grid-template-columns:minmax(0,1fr)!important;gap:4px!important;min-width:0!important}
   html:root body.m67-stats main .inc-sortbar select{max-width:100%!important;min-width:0!important;min-height:44px!important;font-size:16px!important}
   html:root body.m67-stats main .inc-rank .barrow{grid-template-columns:minmax(0,1.25fr) minmax(32px,1fr) auto!important;gap:5px!important;min-width:0!important}
   html:root body.m67-stats main .barrow>*{min-width:0!important;overflow-wrap:anywhere}
 }
 @media(max-width:360px){
   html:root body.m67-stats main :is(.surface,.st41-panel,.a42-card,#a48-patterns){padding:9px!important}
   html:root body.m67-stats main .st41-detail{padding:0!important}
   html:root body.m67-stats main .inc-filters{grid-template-columns:minmax(0,1fr)!important}
   html:root body.m67-stats main .st41-donut{width:72px!important;height:72px!important}
   html:root body.m67-stats main .st41-donut>span{width:55px!important;height:55px!important;font-size:16px!important}
 }
 `;document.head.append(style);
})();
