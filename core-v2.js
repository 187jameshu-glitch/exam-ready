/* Exam Ready 2.0 : logique locale, sans dépendance ni requête réseau. */
const DEFAULT_PROFILE = Object.freeze({name:'',examDate:'',minutes:25,days:[1,2,4,5]});
function normalizeProfile(p) {
 const d = typeof p?.examDate==='string' && /^\d{4}-\d{2}-\d{2}$/.test(p.examDate) && !Number.isNaN(Date.parse(p.examDate)) && new Date(p.examDate+'T00:00:00Z').toISOString().slice(0,10)===p.examDate ? p.examDate : '';
 const days = Array.isArray(p?.days)? [...new Set(p.days.filter(x=>Number.isInteger(x)&&x>=0&&x<=6))].sort():DEFAULT_PROFILE.days.slice();
 return {name:typeof p?.name==='string'?p.name.trim().slice(0,40):'',examDate:d,minutes:[15,25,40,60].includes(p?.minutes)?p.minutes:25,days:days.length?days:DEFAULT_PROFILE.days.slice()};
}
function dateKey(d=new Date()) {return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
function daysRemaining(date,today=new Date()) {if(!date)return null;return Math.round((Date.parse(date)-Date.parse(dateKey(today)))/86400000)}
function wordCount(s) {return (String(s||'').trim().match(/[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu)||[]).length}
function writingSignals(text) {
 const t=String(text||'').trim(),n=wordCount(t);
 return {n,lengthOK:n>=60,greeting:/^(bonjour|salut|cher|chère|madame|monsieur|coucou|bonsoir)/i.test(t),closing:/(à bientôt|a bientot|cordialement|bien à vous|bonne journée|à très vite|amicalement|merci)/i.test(t),connectors:[...new Set((t.match(/\b(?:parce que|puis|ensuite|mais|donc|aussi|alors|enfin|car)\b/gi)||[]).map(x=>x.toLowerCase()))],questions:(t.match(/\?/g)||[]).length};
}
function practiceOrder(data,allLessons) {
 const counts=Object.fromEntries(['reading','listening','writing','speaking'].map(s=>[s,allLessons.filter(l=>l.skill===s&&data.done?.[l.id]).length]));
 return [...allLessons].sort((a,b)=>{
 const priority=l=>(data.mistakes?.[l.id]?.length||0)*100+(!data.done?.[l.id]?50:0)-counts[l.skill]*2;
 return priority(b)-priority(a);
 });
}
function buildPlan(profile,data,allLessons,today=new Date()) {
 const p=normalizeProfile(profile),remaining=daysRemaining(p.examDate,today);
 if(remaining!==null&&remaining<=0)return [];
 const order=practiceOrder(data,allLessons),pool=order.slice(),dates=[];
 for(let i=0;i<Math.min(14,remaining??14);i++){
  const d=new Date(today.getFullYear(),today.getMonth(),today.getDate()+i,12);
  if(!p.days.includes(d.getDay()))continue;
  const items=[];let used=0;
  if(pool.length){const first=pool.findIndex(l=>l.time<=p.minutes);if(first>=0){const l=pool.splice(first,1)[0];items.push(l);used+=l.time}}
  // Diversité quotidienne : alterner les compétences, puis compléter.
  const preferred=['listening','writing','reading','speaking'][(dates.length)%4];
  while(pool.length && items.length<3){
   let idx=pool.findIndex(l=>l.skill===preferred&&l.time+used<=p.minutes-3&&!items.some(x=>x.skill===l.skill));
   if(idx<0)idx=pool.findIndex(l=>l.time+used<=p.minutes-3&&!items.some(x=>x.skill===l.skill));
   if(idx<0)break;
   const l=pool.splice(idx,1)[0];items.push(l);used+=l.time;
  }
  const vocabMinutes=Math.min(3,p.minutes-used);dates.push({date:dateKey(d),items,vocabMinutes,minutes:used+vocabMinutes});
 }
 return dates;
}
function feedbackHtml(text){
 const f=writingSignals(text);
 if(!f.n)return '<p class="muted">Écris ton texte pour obtenir des repères de relecture.</p>';
 return '<ul class="signal-list"><li>'+ (f.lengthOK?'✓':'À travailler :')+' '+f.n+' mots sur 60 minimum</li><li>'+ (f.greeting?'✓ Formule d’ouverture repérée':'Vérifie si une formule d’ouverture est nécessaire.')+'</li><li>'+ (f.closing?'✓ Formule de fin ou remerciement repéré':'Pense à une formule de fin si le sujet le demande.')+'</li><li>'+f.connectors.length+' connecteur(s) différent(s) repéré(s). Essaie « puis », « parce que » ou « mais ».</li></ul>';
}
function renderPlan(){
 const p=normalizeProfile(store.profile), plan=buildPlan(p,store,lessons),labels=['Dim','Lun','Mar','Mer','Jeu','Ven','Sam'];
 root.innerHTML='<div class="exercise"><button class="secondary crumb" data-home>← Accueil</button><h1>Mon programme de révision</h1>'+thai('แผนการทบทวนส่วนตัว')+'<article class="card"><h2>Mes préférences</h2><form id="planForm"><div class="form-grid"><label>Prénom (facultatif)<input maxlength="40" id="pName" value="'+esc(p.name)+'"></label><label>Date de mon examen<input type="date" id="pExam" value="'+esc(p.examDate)+'"></label><label>Temps disponible par jour<select id="pMinutes">'+[15,25,40,60].map(n=>'<option value="'+n+'" '+(n===p.minutes?'selected':'')+'>'+n+' min</option>').join('')+'</select></label></div><fieldset><legend>Jours de révision</legend><div class="days">'+labels.map((n,i)=>'<label><input type="checkbox" name="pDays" value="'+i+'" '+(p.days.includes(i)?'checked':'')+'> '+n+'</label>').join('')+'</div></fieldset><button type="submit" class="primary">Enregistrer mon programme</button></form></article><div class="section-title"><h2>Mes prochaines séances</h2><span class="muted">14 jours maximum</span></div>'+ (plan.length?plan.map(x=>'<article class="card plan-day"><div class="section-title"><h3>'+new Date(x.date+'T12:00:00').toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})+'</h3><span class="muted">≈ '+x.minutes+' min</span></div>'+x.items.map(l=>'<button class="lesson" data-open="'+l.id+'"><span><strong>'+esc(l.title)+'</strong><small>'+esc(skills.find(s=>s.id===l.skill).name)+' · '+l.time+' min</small></span><span>→</span></button>').join('')+(x.vocabMinutes?'<button class="lesson" data-plan-vocab><span><strong>Vocabulaire et révision libre</strong><small>'+x.vocabMinutes+' min</small></span><span>→</span></button>':'')+'</article>').join(''):'<p class="card">La date d’examen est passée ou aujourd’hui. Modifie-la pour préparer un nouveau planning.</p>')+'<p class="muted">Le planning est recalculé selon tes résultats ; les erreurs récentes sont prioritaires. Il propose des séances, pas une garantie de réussite.</p>'+footer()+'</div>';
}
function renderAccount(){
 root.innerHTML='<div class="exercise"><button class="secondary crumb" data-home>← Accueil</button><h1>Compte et données</h1>'+thai('บัญชีและข้อมูลการเรียน')+'<article class="card"><h2>Mode local</h2><p><strong>Actif — sans connexion</strong></p><p>Les réponses, préférences et résultats restent sur cet appareil dans ton navigateur. Aucune inscription et aucun serveur ne sont nécessaires.</p><div class="actions"><button class="primary" data-home>Gérer mes sauvegardes</button></div></article><article class="card plan-day"><h2>Compte Google et synchronisation</h2><p>Non activés. Aucun compte distant n’est créé, et aucune donnée n’est envoyée. Pour transférer ta progression, exporte-la puis importe-la sur l’autre appareil.</p><p class="muted">Une future activation nécessitera un projet Supabase dédié, une configuration OAuth Google, des règles d’accès privées et des tests de connexion réels.</p></article><article class="card plan-day"><h2>Confidentialité</h2><p>Les sauvegardes JSON contiennent tes réponses et tes préférences : conserve-les dans un endroit privé. La suppression des données du navigateur peut effacer tes progrès. Le site d’hébergement peut traiter les données techniques habituelles de connexion.</p><p>Exam Ready est indépendant et n’est pas affilié à France Éducation international. Aucun paiement, publicité ou abonnement n’est actuellement proposé.</p></article>'+footer()+'</div>';
}
function dashboardHtml(){
 const n=count(),p=normalizeProfile(store.profile),next=practiceOrder(store,lessons)[0],r=daysRemaining(p.examDate),errors=Object.values(store.mistakes).flat().length;
 return '<div class="dashboard"><div class="today-card"><div class="today-icon">◷</div><div><h2>'+ (p.name?'Bonjour '+esc(p.name)+' !':'Ton prochain entraînement')+'</h2><p>'+ (r===null?'Renseigne ta date d’examen pour organiser tes révisions.':r>0?'J−'+r+' avant ton examen.':r===0?'Ton examen est aujourd’hui.':'Date d’examen passée : tu peux choisir une nouvelle date.')+'</p><p class="muted">'+(errors?'Priorité : revoir les erreurs.':'Continue avec les compétences les moins pratiquées.')+'</p><div class="actions"><button class="primary" data-open="'+next.id+'">'+esc(next.title)+' →</button><button class="secondary" id="plan">Mon planning</button></div></div></div><div class="metric-grid"><article class="card"><span class="muted">Exercices</span><strong>'+n+'/'+lessons.length+'</strong><div class="mini-progress"><i style="width:'+n/lessons.length*100+'%"></i></div></article><article class="card"><span class="muted">À revoir</span><strong>'+errors+'</strong><button class="text-btn" id="dashMistakes">Carnet d’erreurs →</button></article><article class="card"><span class="muted">Cartes acquises</span><strong>'+store.known.length+'/'+vocab.length+'</strong><div class="mini-progress"><i style="width:'+store.known.length/vocab.length*100+'%"></i></div></article></div></div>';
}
