/* Arbitre — première version fonctionnelle */
const $=id=>document.getElementById(id);
const storeKey='arbitre_archive_v1', prefsKey='arbitre_prefs_v1';
const CATEGORIES=[
["À la manière de…","Improvisation inspirée d’un style particulier. Voir l’annexe pour des exemples."],
["Accessoire imposé","L’équipe se voit imposer un accessoire qui devra être au cœur de l’improvisation. Il ne peut pas être joué comme un interprète supplémentaire."],
["Alter ego","En mixte, chaque équipe présente un solo en même temps, sans interaction entre les interprètes."],
["Ambiance musicale","Les interprètes s’inspirent de la musique pour déterminer l’ambiance et le genre."],
["Au pied de la lettre","Une équipe présente l’expression au sens propre, l’autre au sens figuré."],
["Auditive","Improvisation uniquement sonore. Aucun geste ou expression corporelle volontaire."],
["Avec aparté","Un interprète s’adresse parfois directement au public."],
["Avec effet de chœur","Les interprètes ajoutent des effets de chœur pour appuyer leurs improvisations en comparée."],
["Avec ellipse","Les interprètes effectuent des sauts dans le temps."],
["Banc de parc","Dans un même lieu, les interprètes rencontrent un personnage à la fois au signal de l’arbitre."],
["Bibliothèque","Les interprètes utilisent exclusivement des passages tirés d’un extrait littéraire."],
["Bye-bye","En alternance, les équipes présentent trois courtes capsules inspirées d’improvisations du match."],
["Caméléon","Un interprète par équipe incarne de trois à cinq personnages différents."],
["Caméléon dégénérative","À intervalles réguliers, des interprètes quittent la scène, mais leurs personnages restent."],
["Caméra de surveillance","Trois duos présentent en alternance de courtes improvisations sur ce que l’on pourrait voir dans des caméras."],
["Carré hollandais","Deux interprètes par équipe forment un carré; chaque rotation révèle la suite des histoires."],
["Carte blanche","Les équipes choisissent librement catégorie, thème et nombre d’interprètes, sous contrainte de temps."],
["Chantée ou comédie musicale","Improvisation chantée du début à la fin."],
["Comparée au carré","Chaque équipe présente deux improvisations comparées sur le même thème."],
["Compléter le thème","Les équipes doivent compléter le thème proposé par l’arbitre."],
["Conférence de presse","Un interprète improvise une conférence de presse solo, puis l’équipe adverse pose des questions."],
["Création de personnages","Un interprète prépare un personnage avec accessoires et costumes, puis le présente seul."],
["Croisée","En mixte, au sifflet, les interprètes échangent leurs personnages."],
["Débat","Sous forme de débat, les équipes présentent des arguments sur un sujet imposé."],
["Début de la fin","En comparée, les équipes commencent par la fin de l’histoire puis jouent ce qui y a mené."],
["Défi à l’autre équipe","En comparée, une équipe impose un défi à l’autre."],
["Défi des coachs","En comparée, le coach impose un défi à sa propre équipe."],
["Dégénérative","La même improvisation est rejouée quatre fois, de plus en plus rapidement."],
["Déjà vu","Une courte improvisation mixte est reprise dans un autre style ou une autre catégorie."],
["Déjà vu musicale","Une improvisation libre est reprise en s’adaptant à une ambiance musicale imposée."],
["Doublage","Un interprète mime pendant qu’une autre personne prête sa voix au personnage."],
["Doublage vidéo","Les interprètes refont les voix d’une scène de film ou de série."],
["Dramatique","Style théâtral axé sur l’émotion et la vraisemblance."],
["Écrit par / Joué par","Une équipe écrit une improvisation qui sera jouée par un autre groupe."],
["Effet papillon","Une improvisation suivante s’inspire d’un élément précis de la précédente."],
["Éléphant dans la pièce","Une improvisation implique tous les membres d’une équipe avec des registres opposés."],
["Entrevue / Entrevue groupée","Une équipe reçoit ou donne une entrevue à l’autre équipe."],
["Exagération","La même improvisation est reprise trois fois en exagérant les gestes, la voix ou l’histoire."],
["Fin alternative","L’improvisation est reprise avec au moins deux fins différentes."],
["Fresque","Les interprètes forment une scène immobile que l’arbitre anime progressivement."],
["Freudienne","Une équipe présente un événement léger vu par un enfant puis ses effets plus tard."],
["Fusillade","Catégorie sans caucus : groupée, mixte ou solo."],
["Huis clos","Lieu fermé où les personnages règlent un problème; aucune entrée ni sortie."],
["Journal intime","Chaque équipe présente un journal intime puis intègre un personnage."],
["Poétique","Langage soutenu et ambiance poétique, sans obligation de rimes."],
["Point de vue","En mixte, deux interprètes par équipe donnent leur version d’une même histoire."],
["Pop-corn","En comparée, les six interprètes sont en boule; au signal, certains se lèvent pour une courte scène."],
["Poursuite alternative","Les équipes se relaient en poursuivant l’histoire de manière cohérente."],
["Quick-change / Changement de sens","Au sifflet, l’interprète reprend sa dernière phrase en changeant son sens."],
["Quoi ne pas dire, quoi ne pas faire","Les interprètes proposent de courtes présentations de ce qu’il ne faut pas faire dans un contexte."],
["Réécrire l’histoire","Revivre un événement historique en changeant certains détails."],
["Relais","Au sifflet, un interprète figé est remplacé par un coéquipier."],
["Rencontre de personnages","En mixte, des interprètes préparent puis présentent leurs personnages."],
["Répondeur","Une situation initiale est suivie d’appels successifs de l’équipe adverse."],
["Retour de personnage","En comparée, le personnage principal est un personnage secondaire déjà joué."],
["Rimée","Les interprètes improvisent en rimes."],
["Sans bridge ni chorus","Les interprètes s’inspirent de la musique ambiante."],
["Sans paroles","Les interprètes n’utilisent pas de mots ni de langage inventé."],
["Sans thème ni caucus","En mixte, l’improvisation commence immédiatement après la lecture de la carte."],
["Septième interprète","Un objet est traité comme un interprète supplémentaire."],
["Situation de départ imposée","L’arbitre donne une situation de départ que les interprètes poursuivent."],
["Tag-team","L’interprète choisit le moment de son remplacement par une tape dans la main."],
["Taxi et ses dérivés","Une situation est installée puis trois clients de l’équipe adverse entrent à tour de rôle."],
["Triathlon","Un interprète change de style à chaque minute."],
["Triplex","Trois étages sont joués par des duos mixtes."],
["Vidéoclip","Les équipes choisissent une musique et improvisent dessus."],
["Vidéoway","Trois duos en mixte incarnent chacun une chaîne de télévision."],
["Zapping","À chaque coup de sifflet, les interprètes figent et commencent une nouvelle scène."],
["Zones d’émotions","La scène est divisée en zones associées à une émotion."],
["Zones d’époque","La scène est divisée en zones associées à une époque."]
];
/* Sous-ensemble de titres réellement visibles sur la page A de Dramaction.
   Importer une banque complète au format JSON/CSV pourra compléter ce premier lot. */
const THEMES=["À demain","À la ferme","À la soupe","À la vapeur","Alerte rouge","Anniversaire","Après l’école","Après la tempête","Arrêt sur image","Au grand air","Au restaurant","Autour du feu","Au fil de l’eau","Au bout du rouleau","Au pied du mur","Au rayon des jouets","Aventure","Attention danger","Amitié","Amour et amitié","Ambiance","Ailleurs","Apéritif","Arbre à soleils","Art de la rue","Assis ou debout","Attaque frontale","Attente","Au cœur du tabou","Au pays des merveilles"];
const PENALTIES=["Retard de jeu","Nombre illégal d’interprètes","Accessoire illégal","Procédure illégale","Cabotinage","Rudesse","Refus de personnages","Obstruction (majeure)","Mauvaise conduite / conduite antisportive","Décrochage","Manque d’écoute","Confusion","Non-respect de la carte","Cliché","Langage abusif"];
let match=null, activeTimer=null, timerInterval=null, breakInterval=null, currentSeconds=0, timerRunning=false, breakSeconds=600, breakRunning=false, editingPenalty=null;
function show(id){document.querySelectorAll('.screen').forEach(s=>s.classList.remove('active'));$(id).classList.add('active');$('headerScore').classList.toggle('hidden',!['match','intermission'].includes(id));}
function fmt(s){s=Math.max(0,Math.ceil(s));return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`}
function readArchive(){try{return JSON.parse(localStorage.getItem(storeKey)||'[]')}catch{return []}}
function saveArchive(a){localStorage.setItem(storeKey,JSON.stringify(a))}
function pick(arr,used=[]){let choices=arr.filter(x=>!used.includes(x));if(!choices.length)choices=arr;return choices[Math.floor(Math.random()*choices.length)]}
function durationPlan(total,count){let available=Math.max(count*60,(total-10-3)*60);let each=Math.floor((available/count)/30)*30;return Math.min(360,Math.max(60,each))}
function makeImprov(no,nature,type,duration,category=null,theme=null,form=null){return {id:crypto.randomUUID(),no,nature,type,duration,category,theme,form,winner:null,subthemes:form==='Mixte'||form==='Solo'?Array.from({length:6},(_,i)=>({theme:pick(THEMES),team:form==='Solo'?(i%2?'B':'A'):'A/B'})):[],penalties:[],done:false}}
function generate(){
 const a=$('teamA').value.trim()||'Équipe A',b=$('teamB').value.trim()||'Équipe B',count=Number($('improCount').value),total=Number($('totalMinutes').value)||90;
 const regCount=count-1, libre=Math.round(regCount*.6),cat=regCount-libre,usedCats=[],usedThemes=[],dur=durationPlan(total,count);
 const opening=$('openingFusillade').value;
 const impros=[makeImprov(1,'Fusillade','Catégorie',opening==='Groupée'?dur:360,'Fusillade',pick(THEMES),opening)];
 let nature=$('firstNature').value;
 for(let i=0;i<regCount;i++){
   const type=i<libre?'Libre':'Catégorie'; // ratio exact, then shuffle below
   const category=type==='Catégorie'?pick(CATEGORIES,usedCats):null;
   if(category)usedCats.push(category);
   const theme=pick(THEMES,usedThemes);usedThemes.push(theme);
   impros.push(makeImprov(i+2,nature,type,dur,category,theme));
   nature=nature==='Mixte'?'Comparée':'Mixte';
 }
 const regular=impros.slice(1);regular.sort(()=>Math.random()-.5);
 // Restore nature alternation after shuffling categories/types.
 nature=$('firstNature').value;regular.forEach(x=>{x.nature=nature;nature=nature==='Mixte'?'Comparée':'Mixte'});
 impros.splice(1,regular.length,...regular);
 impros.forEach((x,i)=>{x.period=i<Math.ceil(impros.length/2)?1:2});
 match={id:crypto.randomUUID(),date:new Date().toISOString(),teamA:a,teamB:b,colorA:$('colorA').value,colorB:$('colorB').value,totalMinutes:total,impros,scoreA:0,scoreB:0,penaltyPoints:{A:0,B:0},playerPenalty:{},flipWinner:null,periodFlip:{},stars:null,started:false,finished:false,intermissionUsed:false,activeIndex:0,createdAt:new Date().toISOString()};
 match.impros[0].form=opening;match.impros[0].category=["Fusillade","Cette catégorie se déroule sans caucus. Groupée : toute l’équipe improvise ensemble. Mixte : une personne de chaque équipe improvise sur un thème donné. Solo : une seule personne improvise."];match.impros[0].subthemes=opening==='Groupée'?[]:Array.from({length:6},(_,i)=>({theme:pick(THEMES),team:opening==='Solo'?(i%2?'B':'A'):'A/B'}));
 match.impros[0].duration=opening==='Groupée'?dur:60;
 match.activeIndex=0;match.startAt=null;activeTimer=match.impros[0].id;currentSeconds=match.impros[0].duration;show('match');renderMatch();flipPanel(true);
}
function flipPanel(open){$('flipPanel').classList.toggle('hidden',!open)}
function setFlip(team){if(!match)return;match.flipWinner=team;match.periodFlip[match.impros[match.activeIndex]?.period||1]=team;flipPanel(false);match.started=true;match.startAt=match.startAt||Date.now();renderMatch()}
function scoreRecalc(){let a=0,b=0;match.impros.forEach(x=>{if(x.winner==='A')a++;if(x.winner==='B')b++});for(const t of ['A','B']){const pts=match.penaltyPoints[t]||0;if(t==='A')b+=Math.floor(pts/3);else a+=Math.floor(pts/3)}match.scoreA=a;match.scoreB=b}
function renderMatch(){
 if(!match)return;scoreRecalc();$('headA').textContent=match.teamA;$('headB').textContent=match.teamB;$('scoreA').textContent=match.scoreA;$('scoreB').textContent=match.scoreB;
 $('sideA').textContent=match.teamA;$('sideB').textContent=match.teamB;$('sideScoreA').textContent=match.scoreA;$('sideScoreB').textContent=match.scoreB;
 $('plannedDuration').textContent=`${match.totalMinutes} min`;const end=new Date(Date.now()+remainingPlan()*1000);$('estimatedEnd').textContent=end.toLocaleTimeString('fr-CA',{hour:'2-digit',minute:'2-digit'});
 $('matchStatus').textContent=match.started?'Match en cours':'En attente du lancer de puck';
 $('pacingList').innerHTML='';
 let period=0;
 match.impros.forEach((x,i)=>{
  if(x.period!==period){period=x.period;const h=document.createElement('h3');h.className='period-title';h.textContent=`PÉRIODE ${period}`;$('pacingList').append(h)}
  const wrap=document.createElement('article');wrap.className='pacing-row '+(i===match.activeIndex?'current ':'')+(x.done?'done':'');
  const head=document.createElement('div');head.className='row-head';head.innerHTML=`<div class="number">${i+1}</div><div><div class="row-title">${x.nature} · ${x.type}${x.form?' · Fusillade '+x.form:''}</div><div class="row-meta">${x.category?.[0]||'Libre'} · ${x.duration/60} min · ${x.winner?`Point : ${x.winner}`:'À jouer'}</div></div><span class="pill">${x.done?'Terminée':i===match.activeIndex?'En cours':'Ouvrir'}</span>`;
  head.onclick=()=>{if(timerRunning&&activeTimer!==x.id){if(!confirm('Le chronomètre est en cours. Ouvrir une autre improvisation ?'))return;pauseTimer()}match.activeIndex=i;currentSeconds=x.duration;activeTimer=x.id;renderMatch()};
  wrap.append(head);
  if(i===match.activeIndex){const detail=document.createElement('div');detail.className='row-detail';detail.innerHTML=`
   <div class="row"><span class="pill">${x.nature}</span><span class="pill">${x.type}</span><span class="pill">${x.duration/60} min</span></div>
   ${x.category?`<div class="category-desc"><strong>${esc(x.category[0])}</strong><br>${esc(x.category[1])}<div class="toolbar"><button class="small" data-cat>Changer la catégorie</button></div></div>`:''}
   ${x.theme?`<div class="big-theme">${esc(x.theme)}</div><button class="small ghost" data-theme>Changer le thème</button>`:''}
   ${x.subthemes?.length?`<h3>Passages et thèmes</h3>${x.subthemes.map((s,j)=>`<div class="subpass"><strong>${j+1}.</strong><span>${esc(s.theme)}</span><button class="small" data-sub="${j}">Changer</button></div>`).join('')}`:''}
   <div class="field"><label>Durée de cette improvisation (minutes)</label><input data-duration type="number" min="0.5" max="10" step="0.5" value="${x.duration/60}"></div>
   <div class="timer" data-timer>${fmt(i===match.activeIndex?currentSeconds:x.duration)}</div>
   <div class="timer-controls"><button class="primary" data-start>Démarrer</button><button data-pause>Pause</button><button data-reset>Réinitialiser</button></div>
   <h3>Vote</h3><div class="vote"><button class="team-button team-a ${x.winner==='A'?'selected':''}" data-vote="A">${esc(match.teamA)}</button><button class="team-button team-b ${x.winner==='B'?'selected':''}" data-vote="B">${esc(match.teamB)}</button></div>
   <div class="row"><strong>Pénalités</strong><button class="small" data-addpen>+ Ajouter une pénalité</button></div>
   <div data-penalties>${x.penalties.map((p,j)=>penaltyHTML(p,j)).join('')}</div>
   <div class="toolbar"><button class="primary" data-next>Impro suivante →</button></div>`;
   wrap.append(detail);bindDetail(wrap,x,i);
  }
  $('pacingList').append(wrap);
 });
 updateClockDisplays();
}
function penaltyHTML(p,j){return `<div class="panel"><div class="field"><label>Équipe</label><select data-pteam="${j}"><option ${p.team==='A'?'selected':''} value="A">A</option><option ${p.team==='B'?'selected':''} value="B">B</option></select></div><div class="field"><label>Joueur</label><input data-pplayer="${j}" value="${esc(p.player)}" placeholder="Nom du joueur"></div><div class="field"><label>Pénalité</label><select data-pname="${j}">${PENALTIES.map(n=>`<option ${p.name===n?'selected':''}>${n}</option>`).join('')}</select></div><div class="field"><label>Gravité</label><select data-pseverity="${j}"><option value="mineure" ${p.severity==='mineure'?'selected':''}>Mineure — 1 point</option><option value="majeure" ${p.severity==='majeure'?'selected':''}>Majeure — 2 points</option></select></div><button class="small danger" data-delpen="${j}">Supprimer</button></div>`}
function bindDetail(w,x,i){
 w.querySelector('[data-start]').onclick=()=>startTimer(x);
 w.querySelector('[data-pause]').onclick=pauseTimer;
 w.querySelector('[data-reset]').onclick=()=>{pauseTimer();currentSeconds=x.duration;updateClockDisplays()};
 w.querySelector('[data-next]').onclick=()=>{pauseTimer();x.done=true;if(i<match.impros.length-1){match.activeIndex=i+1;currentSeconds=match.impros[i+1].duration;activeTimer=match.impros[i+1].id}else{match.activeIndex=i}renderMatch()};
 w.querySelectorAll('[data-vote]').forEach(b=>b.onclick=()=>{x.winner=b.dataset.vote;x.done=true;renderMatch()});
 const dur=w.querySelector('[data-duration]');dur.onchange=()=>{x.duration=Math.max(30,Number(dur.value)*60);if(activeTimer===x.id&&!timerRunning)currentSeconds=x.duration;renderMatch()};
 const th=w.querySelector('[data-theme]');if(th)th.onclick=()=>{x.theme=pick(THEMES,match.impros.flatMap(z=>[z.theme,...(z.subthemes||[]).map(s=>s.theme)]));renderMatch()};
 const cat=w.querySelector('[data-cat]');if(cat)cat.onclick=()=>{let used=match.impros.map(z=>z.category?.[0]).filter(Boolean);let c=pick(CATEGORIES,used);x.category=c;x.theme=pick(THEMES,match.impros.map(z=>z.theme).filter(Boolean));renderMatch()};
 w.querySelectorAll('[data-sub]').forEach(b=>b.onclick=()=>{const j=Number(b.dataset.sub);x.subthemes[j].theme=pick(THEMES,match.impros.flatMap(z=>[z.theme,...(z.subthemes||[]).map(s=>s.theme)]));renderMatch()});
 w.querySelector('[data-addpen]').onclick=()=>{x.penalties.push({team:'A',player:'',name:PENALTIES[0],severity:'mineure'});renderMatch()};
 x.penalties.forEach((p,j)=>{
  w.querySelector(`[data-pteam="${j}"]`).onchange=e=>{p.team=e.target.value;applyPenalties();renderMatch()};
  w.querySelector(`[data-pplayer="${j}"]`).onchange=e=>{p.player=e.target.value;applyPenalties()};
  w.querySelector(`[data-pname="${j}"]`).onchange=e=>p.name=e.target.value;
  w.querySelector(`[data-pseverity="${j}"]`).onchange=e=>{p.severity=e.target.value;applyPenalties();renderMatch()};
  w.querySelector(`[data-delpen="${j}"]`).onclick=()=>{x.penalties.splice(j,1);applyPenalties();renderMatch()};
 });
}
function applyPenalties(){
 match.penaltyPoints={A:0,B:0};match.playerPenalty={};
 match.impros.forEach(x=>x.penalties.forEach(p=>{let v=p.severity==='majeure'?2:1;match.penaltyPoints[p.team]+=v;let key=p.team+'|'+p.player.trim();if(p.player.trim())match.playerPenalty[key]=(match.playerPenalty[key]||0)+v}));
 for(const [key,v] of Object.entries(match.playerPenalty)){if(v>=3&&!match.expelled?.includes(key)){if(confirm(`${key.split('|')[1]} atteint ${v} points de pénalité. Confirmer son expulsion ?`)){match.expelled=match.expelled||[];match.expelled.push(key)}}}
 scoreRecalc();
}
function remainingPlan(){return match.impros.slice(match.activeIndex).reduce((s,x,i)=>s+(i===0?Math.max(0,currentSeconds):x.duration),0)+(match.intermissionUsed?0:600)}
function startTimer(x){if(timerRunning)return;match.started=true;activeTimer=x.id;if(currentSeconds<=0)currentSeconds=x.duration;timerRunning=true;timerInterval=setInterval(()=>{currentSeconds--;updateClockDisplays();if(currentSeconds>0&&(currentSeconds%60===0||[30,10,5].includes(currentSeconds))){beep(currentSeconds<=5?3:currentSeconds<=10?2:1);if(currentSeconds<=10)navigator.vibrate?.(currentSeconds<=5?[180,70,180]:[120])}if(currentSeconds<=0){pauseTimer();x.done=true;beep(4);navigator.vibrate?.([350,120,350,120,350]);renderMatch()}},1000)}
function pauseTimer(){timerRunning=false;if(timerInterval)clearInterval(timerInterval);timerInterval=null}
function updateClockDisplays(){const t=fmt(currentSeconds);$('sideClock').textContent=t;$('headClock').textContent=t;const el=document.querySelector('[data-timer]');if(el)el.textContent=t}
function beep(level=1){try{const c=new AudioContext(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=level>=3?1040:level===2?900:780;g.gain.value=level>=3?.2:level===2?.14:.08;o.start();o.stop(c.currentTime+(level>=3?.28:.16))}catch{}}
function esc(s){return String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function finish(){pauseTimer();match.finished=true;show('end');scoreRecalc();$('finalScore').textContent=`${match.teamA} ${match.scoreA} — ${match.scoreB} ${match.teamB}`;$('winnerText').textContent=match.scoreA===match.scoreB?'Égalité — prolongation à compléter':match.scoreA>match.scoreB?`${match.teamA} remporte le match`:`${match.teamB} remporte le match`}
function reportText(){
 const stars={A:$('starA').value,B:$('starB').value,ref:$('starRef').value,refTeam:$('starRefTeam').value};
 let lines=[`ARBITRE — RAPPORT DE MATCH`,`Date : ${new Date(match.date).toLocaleString('fr-CA')}`,`${match.teamA} c. ${match.teamB}`,`Score final : ${match.scoreA} — ${match.scoreB}`,''];
 match.impros.forEach((x,i)=>{lines.push(`IMPRO ${i+1} — Période ${x.period}`,`Nature : ${x.nature}`,`Type : ${x.type}`,`Catégorie : ${x.category?.[0]||'Libre'}`,`Thème : ${x.theme||''}`,`Durée : ${fmt(x.duration)}`,`Résultat : ${x.winner||'Non votée'}`);if(x.subthemes?.length)x.subthemes.forEach((s,j)=>lines.push(`Passage ${j+1} (${s.team}) : ${s.theme}`));x.penalties.forEach(p=>lines.push(`Pénalité ${p.severity} — ${p.team} — ${p.player} — ${p.name}`));lines.push('')});
 lines.push('ÉTOILES',`Étoile A : ${stars.A} (joueur de ${match.teamB})`,`Étoile B : ${stars.B} (joueur de ${match.teamA})`,`Étoile arbitre : ${stars.ref} (${stars.refTeam})`);
 return lines.join('\n');
}
function download(){const blob=new Blob([reportText()],{type:'text/plain;charset=utf-8'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`${new Date(match.date).toISOString().slice(0,10)}_${slug(match.teamA)}_vs_${slug(match.teamB)}.txt`;a.click();URL.revokeObjectURL(url)}
function slug(s){return s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/gi,'-').replace(/^-|-$/g,'')}
function archiveCurrent(){match.stars={A:$('starA').value,B:$('starB').value,ref:$('starRef').value,refTeam:$('starRefTeam').value};const arr=readArchive();arr.unshift({...match,report:reportText(),archivedAt:new Date().toISOString()});saveArchive(arr);alert('Match enregistré dans les archives.')}
function renderArchive(){const q=$('archiveSearch').value.toLowerCase();const arr=readArchive().filter(m=>(m.teamA+m.teamB+m.date).toLowerCase().includes(q));$('archiveList').innerHTML=arr.length?arr.map(m=>`<div class="archive-item"><div><strong>${esc(m.teamA)} ${m.scoreA} — ${m.scoreB} ${esc(m.teamB)}</strong><div class="subtle">${new Date(m.date).toLocaleDateString('fr-CA')}</div></div><div class="row"><button class="small" data-open="${m.id}">Voir TXT</button><button class="small danger" data-delete="${m.id}">Supprimer</button></div></div>`).join(''):'<p class="muted">Aucun match archivé.</p>';
 $('archiveList').querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{const m=arr.find(x=>x.id===b.dataset.open);const blob=new Blob([m.report||'Rapport non disponible'],{type:'text/plain'}),url=URL.createObjectURL(blob);window.open(url,'_blank')});
 $('archiveList').querySelectorAll('[data-delete]').forEach(b=>b.onclick=()=>{if(confirm('Supprimer définitivement ce match des archives ?')){saveArchive(readArchive().filter(x=>x.id!==b.dataset.delete));renderArchive()}})}
$('newMatch').onclick=()=>show('setup');$('generatePacing').onclick=generate;$('homeBtn').onclick=()=>{if(match&&!match.finished&&match.started&&!confirm('Quitter le match en cours ? Les données ne seront pas récupérables après fermeture.'))return;show('home')};
$('openArchive').onclick=()=>{show('archive');renderArchive()};$('archiveSearch').oninput=renderArchive;$('flipBtn').onclick=()=>flipPanel(true);$('flipA').onclick=()=>setFlip('A');$('flipB').onclick=()=>setFlip('B');
$('intermissionBtn').onclick=()=>{pauseTimer();breakSeconds=600;show('intermission');$('breakClock').textContent='10:00'};
$('breakStart').onclick=()=>{if(breakRunning)return;breakRunning=true;breakInterval=setInterval(()=>{breakSeconds--; $('breakClock').textContent=fmt(breakSeconds);if(breakSeconds<=0){clearInterval(breakInterval);breakRunning=false;beep();navigator.vibrate?.([300,100,300])}},1000)};
$('breakPause').onclick=()=>{clearInterval(breakInterval);breakRunning=false};$('breakEnd').onclick=()=>{clearInterval(breakInterval);breakRunning=false;match.intermissionUsed=true;match.activeIndex=match.impros.findIndex(x=>x.period===2);if(match.activeIndex<0)match.activeIndex=0;currentSeconds=match.impros[match.activeIndex].duration;show('match');flipPanel(true);renderMatch()};
$('finishMatch').onclick=()=>{if(confirm('Terminer le match et passer aux étoiles ?'))finish()};$('downloadReport').onclick=download;$('saveArchive').onclick=archiveCurrent;$('backHome').onclick=()=>show('home');
$('fullscreen').onclick=$('quickFull').onclick=()=>{if(!document.fullscreenElement)document.documentElement.requestFullscreen?.();else document.exitFullscreen?.()};
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
