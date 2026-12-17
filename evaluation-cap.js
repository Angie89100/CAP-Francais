/* CAP Français — évaluation pédagogique indépendante, barème interne sur 1 000. */
(function () {
  'use strict';
  if (typeof NAV === 'undefined' || typeof go !== 'function' || NAV.some(g => g[1].some(x => x[0] === 'capEvaluation'))) return;
  // Domaine, trois segments sélectionnables, indices fautifs, phrase corrigée, règle.
  const groups = {
    'Accords': [
      ['Les dossiers|sont complet|depuis lundi.',[1],'Les dossiers sont complets depuis lundi.','L’attribut s’accorde avec le sujet.'],
      ['Les demandes|reçues hier|seront traitées demain.',[],'Les demandes reçues hier seront traitées demain.','Les accords au féminin pluriel sont corrects.'],
      ['Les agents|ont transmis|les pièces demandé.',[2],'Les agents ont transmis les pièces demandées.','Demandées s’accorde avec pièces.'],
      ['La directrice|et son adjoint|prépare la réunion.',[2],'La directrice et son adjoint préparent la réunion.','Deux sujets coordonnés commandent le pluriel.'],
      ['Les décisions|que nous avons prises|sont définitives.',[],'Les décisions que nous avons prises sont définitives.','Le COD que, reprenant décisions, précède avoir.'],
      ['Les courriers|qu’elle a envoyé|sont classés.',[1],'Les courriers qu’elle a envoyés sont classés.','Le COD placé avant avoir impose l’accord.'],
      ['Les agentes|se sont parlées|avant la réunion.',[1],'Les agentes se sont parlé avant la réunion.','Parler à quelqu’un : se est COI, pas d’accord.'],
      ['Les deux équipes|se sont réparti|les dossiers.',[],'Les deux équipes se sont réparti les dossiers.','Le COD suit le participe ; pas d’accord.'],
      ['Des consignes|précise|ont été affiché.',[1,2],'Des consignes précises ont été affichées.','Adjectif et participe passif s’accordent avec consignes.'],
      ['Les familles|sont arrivées|à l’heure.',[],'Les familles sont arrivées à l’heure.','Avec être, le participe s’accorde avec le sujet.']
    ],
    'Homophones': [
      ['Le service|à reçu|votre demande.',[1],'Le service a reçu votre demande.','A est le verbe avoir ; on peut dire avait.'],
      ['Ces documents|sont disponibles|sur le portail.',[],'Ces documents sont disponibles sur le portail.','Ces est un déterminant démonstratif ; sont est le verbe être.'],
      ['Les agents|on terminé|leur permanence.',[1],'Les agents ont terminé leur permanence.','Ont est le verbe avoir au pluriel.'],
      ['Veuillez préciser|ou vous souhaitez|retirer le document.',[1],'Veuillez préciser où vous souhaitez retirer le document.','Où indique ici le lieu.'],
      ['Elle a consulté|ses notes|avant de répondre.',[],'Elle a consulté ses notes avant de répondre.','Ses indique la possession.'],
      ['Il s’est engagé|a répondre|dans les délais.',[1],'Il s’est engagé à répondre dans les délais.','À est une préposition devant l’infinitif.'],
      ['Ont vous informera|dès que|le dossier sera complet.',[0],'On vous informera dès que le dossier sera complet.','On est un pronom sujet.'],
      ['Ce document|est prêt|à être signé.',[],'Ce document est prêt à être signé.','Ce accompagne document ; est est le verbe être.'],
      ['Le responsable|et présent|dans sont bureau.',[1,2],'Le responsable est présent dans son bureau.','Est est un verbe ; son est un déterminant possessif.'],
      ['S’il manque|une pièce,|nous vous contacterons.',[],'S’il manque une pièce, nous vous contacterons.','S’il est la contraction de si il.']
    ],
    'Conjugaison': [
      ['Vous pouvez|transmettre|le formulaire.',[],'Vous pouvez transmettre le formulaire.','Après pouvoir, le second verbe reste à l’infinitif.'],
      ['Nous vous|remercion|pour votre réponse.',[1],'Nous vous remercions pour votre réponse.','Au présent, nous remercions se termine par -ons.'],
      ['Demain, je|vous enverrais|le compte rendu.',[1],'Demain, je vous enverrai le compte rendu.','Dans cette annonce sans condition, le futur convient.'],
      ['Il faut que|vous soyez|présent à la réunion.',[],'Il faut que vous soyez présent à la réunion.','Il faut que commande le subjonctif.'],
      ['Si nous avions|plus de temps,|nous pourrons approfondir.',[2],'Si nous avions plus de temps, nous pourrions approfondir.','Si + imparfait : conditionnel présent pour la conséquence hypothétique.'],
      ['Veuillez|complété|le document.',[1],'Veuillez compléter le document.','Veuillez est suivi d’un infinitif.'],
      ['Les agents|prennent connaissance|de la note.',[],'Les agents prennent connaissance de la note.','Prendre au présent : ils prennent.'],
      ['Bien que le délai|est court,|nous traiterons la demande.',[1],'Bien que le délai soit court, nous traiterons la demande.','Bien que commande le subjonctif.'],
      ['Nous|feront le point|quand vous reviendrer.',[1,2],'Nous ferons le point quand vous reviendrez.','Futur : nous ferons, vous reviendrez.'],
      ['Pourriez-vous|nous adresser|un justificatif ?',[],'Pourriez-vous nous adresser un justificatif ?','Le conditionnel exprime ici la politesse.']
    ],
    'Orthographe lexicale': [
      ['Nous accusons|réception|de votre courrier.',[],'Nous accusons réception de votre courrier.','Réception s’écrit avec un seul p.'],
      ['Le service|est disponnible|cet après-midi.',[1],'Le service est disponible cet après-midi.','Disponible s’écrit avec un seul n.'],
      ['Cette démarche|est obligatoir|pour les candidats.',[1],'Cette démarche est obligatoire pour les candidats.','Obligatoire se termine par -oire.'],
      ['Le personnel|a accès|aux informations utiles.',[],'Le personnel a accès aux informations utiles.','Personnel prend deux n ; accès prend un accent grave.'],
      ['Le responsable|a vérifié|les renseignemments.',[2],'Le responsable a vérifié les renseignements.','Renseignement ne prend qu’un m.'],
      ['Le rendez-vous|est fixé|au lendemmain.',[2],'Le rendez-vous est fixé au lendemain.','Lendemain ne prend qu’un m.'],
      ['Le dossier|contient|les justificatifs nécessaires.',[],'Le dossier contient les justificatifs nécessaires.','Nécessaire : un c, deux s.'],
      ['Une réclamation|a été adressée|au secrétairiat.',[2],'Une réclamation a été adressée au secrétariat.','Secrétariat s’écrit sans i après r.'],
      ['L’acceuil|est assuré|par le personel.',[0,2],'L’accueil est assuré par le personnel.','Accueil : u avant e ; personnel : deux n.'],
      ['Nous organisons|une réunion|de coordination.',[],'Nous organisons une réunion de coordination.','Coordination prend deux o.']
    ],
    'Syntaxe et écrits professionnels': [
      ['Nous vous prions|de bien vouloir|nous répondre.',[],'Nous vous prions de bien vouloir nous répondre.','Construction correcte : prier quelqu’un de faire quelque chose.'],
      ['La question|dont nous en parlons|sera examinée demain.',[1],'La question dont nous parlons sera examinée demain.','Dont remplace déjà un complément introduit par de.'],
      ['C’est un dossier|auquel nous nous intéressons|depuis plusieurs mois.',[],'C’est un dossier auquel nous nous intéressons depuis plusieurs mois.','S’intéresser à : auquel convient.'],
      ['Le document|que je fais référence|est annexé au courrier.',[1],'Le document auquel je fais référence est annexé au courrier.','Faire référence à : auquel remplace à ce document.'],
      ['L’agente|pallie à cette difficulté|en proposant une solution.',[1],'L’agente pallie cette difficulté en proposant une solution.','Pallier est transitif direct.'],
      ['Nous vous remercions|de votre aide|et de votre disponibilité.',[],'Nous vous remercions de votre aide et de votre disponibilité.','Les deux compléments sont parallèles.'],
      ['Le service|a convenu d’une date|avec les familles.',[],'Le service a convenu d’une date avec les familles.','Convenir de quelque chose avec quelqu’un est correct.'],
      ['L’objectif consiste|à identifier les besoins|et de proposer des solutions.',[2],'L’objectif consiste à identifier les besoins et à proposer des solutions.','Les deux infinitifs dépendent de consiste à.'],
      ['Le formulaire|que vous avez besoin|est accessible en ligne.',[1],'Le formulaire dont vous avez besoin est accessible en ligne.','Avoir besoin de : dont remplace de ce formulaire.'],
      ['Le service|se renseigne sur les délais|avant de répondre.',[],'Le service se renseigne sur les délais avant de répondre.','La construction se renseigner sur est correcte.']
    ]
  };
  // 50 phrases initiales + 950 variantes à partir de 50 structures contrôlées.
  const contexts = [
    ['dossier','demande','inscription'],['courrier','réponse','réunion'],['rapport','note','formation'],['document','pièce','consultation'],['formulaire','fiche','procédure'],['tableau','liste','commission'],['projet','proposition','concertation'],['budget','dépense','préparation'],['planning','mission','organisation'],['contrat','convention','négociation'],['compte rendu','synthèse','séance'],['justificatif','attestation','vérification'],['règlement','décision','publication'],['protocole','direction','coordination'],['courriel','information','communication'],['calendrier','échéance','planification'],['bilan','analyse','évaluation'],['guide','consigne','présentation'],['délai','date','validation']
  ];
  const plural = n => n==='compte rendu'?'comptes rendus':n==='tableau'?'tableaux':n+'s';
  const templates = {
    'Accords': [
      ([m,f])=>[`Les ${plural(m)}|sont complet|depuis lundi.`,1,'sont complets','L’attribut s’accorde avec le sujet masculin pluriel.','nom'],
      ([m,f])=>[`Les ${plural(f)}|ont été transmis|au service.`,1,'ont été transmises','Avec être, le participe passé s’accorde avec le sujet.','ppetre'],
      ([m,f])=>[`Les ${plural(f)}|que nous avons reçu|sont disponibles.`,1,'que nous avons reçues','Le COD féminin pluriel précède avoir.','ppavoir'],
      ([m,f])=>[`Le ${m} et la ${f}|est disponible|au secrétariat.`,1,'sont disponibles','Deux sujets coordonnés par et commandent le pluriel.','sujet'],
      ([m,f])=>[`Les nouvelles|${plural(f)}|sont prêt.`,2,'sont prêtes','Accord au féminin pluriel.','nom'],
      ([m,f])=>[`Les agents|ont classés|les ${plural(m)}.`,1,'ont classé','Avec avoir, pas d’accord avec un COD placé après.','ppavoir'],
      ([m,f])=>[`La ${f}|et ses annexes|a été archivée.`,2,'ont été archivées','Le sujet composé est féminin pluriel.','sujet'],
      ([m,f])=>[`Les ${plural(m)}|ci-jointe|sont accessibles.`,1,'ci-joints','Ci-joint après le nom s’accorde.','accordsplus'],
      ([m,f])=>[`Chaque ${m}|doivent|être vérifié.`,1,'doit','Chaque introduit un sujet singulier.','sujet'],
      ([m,f])=>[`Elles se sont|téléphonées|au sujet du ${m}.`,1,'téléphoné','Téléphoner à quelqu’un : se est COI.','pronominaux']
    ],
    'Homophones': [
      ([m,f])=>[`L’agente|à transmis|le ${m}.`,1,'a transmis','A est le verbe avoir : avait transmis.','homophones'],
      ([m,f])=>[`Le ${m}|et disponible|au secrétariat.`,1,'est disponible','Est peut être remplacé par était.','homophones'],
      ([m,f])=>[`Les agents|son prêts|à examiner le ${m}.`,1,'sont prêts','Sont est le verbe être.','homophones'],
      ([m,f])=>[`Les agents|on reçu|la ${f}.`,1,'ont reçu','Ont est le verbe avoir.','homophones'],
      ([m,f])=>[`Précisez le lieu|ou sera présenté|le ${m}.`,1,'où sera présenté','Où indique le lieu.','homophones'],
      ([m,f])=>[`L’agente|ce prépare|à examiner la ${f}.`,1,'se prépare','Se est le pronom du verbe pronominal.','homophones'],
      ([m,f])=>[`Nous|leurs transmettons|le ${m}.`,1,'leur transmettons','Le pronom leur devant un verbe est invariable.','homophones2'],
      ([m,f])=>[`Regardez|ses ${plural(m)}-ci|avant la réunion.`,1,`ces ${plural(m)}-ci`,'Ces désigne les objets montrés.','homophones2'],
      ([m,f])=>[`L’agente|c’est chargée|du ${m}.`,1,'s’est chargée','S’est accompagne le verbe pronominal.','homophones2'],
      ([m,f])=>[`Quel que soit|la ${f},|nous répondrons.`,0,'Quelle que soit','Quel que s’accorde avec le sujet féminin singulier.','homophones2']
    ],
    'Conjugaison': [
      ([m,f])=>[`Veuillez|consulté|le ${m}.`,1,'consulter','Après veuillez, on utilise l’infinitif.','infinitif'],
      ([m,f])=>[`Vous|faisez|le point sur la ${f}.`,1,'faites','Vous faites : présent de faire.','present'],
      ([m,f])=>[`Je|répond|à votre question sur le ${m}.`,1,'réponds','Je réponds prend un s.','present'],
      ([m,f])=>[`Il faut que vous|vérifiez|la ${f} avant de signer.`,1,'vérifiiez','Il faut que commande le subjonctif.','subjonctif'],
      ([m,f])=>[`Si vous aviez le temps,|vous consulterez|le ${m}.`,1,'vous consulteriez','Si + imparfait appelle ici le conditionnel.','futur'],
      ([m,f])=>[`Nous|finisons|le ${m}.`,1,'finissons','Finir : nous finissons.','present'],
      ([m,f])=>[`Nous|pouvont|examiner la ${f}.`,1,'pouvons','Nous pouvons : présent de pouvoir.','present'],
      ([m,f])=>[`Bien que le ${m}|est prêt,|il faut le relire.`,1,'soit prêt,','Bien que commande le subjonctif.','subjonctif'],
      ([m,f])=>[`Je vous invite|à vérifié|le ${m}.`,1,'à vérifier','Après à, le verbe est ici à l’infinitif.','infinitif'],
      ([m,f])=>[`Chaque jour à cette époque,|nous vérifions|la ${f}.`,1,'nous vérifiions','L’imparfait de vérifier à nous comporte deux i.','temps']
    ],
    'Orthographe lexicale': [
      ([m,f])=>[`Le ${m}|est disponnible|au service.`,1,'est disponible','Disponible s’écrit avec un seul n.','typographie'],
      ([m,f])=>[`La ${f}|nécessite un dévelopement|complémentaire.`,1,'nécessite un développement','Développement comporte deux p.','typographie'],
      ([m,f])=>[`Le ${m}|a été transmis|au secrétairiat.`,2,'au secrétariat','Secrétariat s’écrit sans i après r.','typographie'],
      ([m,f])=>[`Le ${m}|sera vérifié|par un professionel.`,2,'par un professionnel','Professionnel comporte deux n.','typographie'],
      ([m,f])=>[`Le ${m}|doit respecter|le réglement.`,2,'le règlement','Règlement prend un accent grave.','typographie'],
      ([m,f])=>[`La ${f}|fait l’objet|d’un acceuil personnalisé.`,2,'d’un accueil personnalisé','Accueil : u avant e.','typographie'],
      ([m,f])=>[`Le ${m}|est conservé|dans les archieves.`,2,'dans les archives','Archives s’écrit sans e après i.','typographie'],
      ([m,f])=>[`La ${f}|est traitée|avec efficasité.`,2,'avec efficacité','Efficacité s’écrit avec un c.','typographie'],
      ([m,f])=>[`Le ${m}|requiert|une autorisation écritte.`,2,'une autorisation écrite','Écrite ne comporte qu’un t.','typographie'],
      ([m,f])=>[`La ${f}|nécessite|une vériffication.`,2,'une vérification','Vérification ne comporte qu’un f.','typographie']
    ],
    'Syntaxe et écrits professionnels': [
      ([m,f])=>[`Le ${m}|dont nous en parlons|est accessible.`,1,'dont nous parlons','Dont remplace déjà le complément en de.','syntaxe'],
      ([m,f])=>[`Le ${m}|que nous avons besoin|est accessible.`,1,'dont nous avons besoin','Avoir besoin de.','syntaxe'],
      ([m,f])=>[`Nous accusons réception|à votre message|au sujet du ${m}.`,1,'de votre message','Accuser réception de.','courriel'],
      ([m,f])=>[`Il s’agit|à vérifier|le ${m}.`,1,'de vérifier','S’agir de.','syntaxe'],
      ([m,f])=>[`L’agente|s’intéresse de|la ${f}.`,1,'s’intéresse à','S’intéresser à.','syntaxe'],
      ([m,f])=>[`Nous|avons reçu aucun|des ${plural(m)} attendus.`,1,'n’avons reçu aucun','La négation écrite comporte ne et aucun.','syntaxe'],
      ([m,f])=>[`Le ${m},|sera examiné|demain.`,0,`Le ${m}`,'Pas de virgule entre sujet et verbe.','ponctuation'],
      ([m,f])=>[`Le ${m}|auquel je me réfère|à été archivé.`,2,'a été archivé','Le verbe avoir a ne prend pas d’accent.','homophones'],
      ([m,f])=>[`Nous souhaitons|vous informer à|la ${f} prévue.`,1,'vous informer de','Informer quelqu’un de quelque chose.','courriel'],
      ([m,f])=>[`Merci|de transmettre le ${m}|et à compléter la ${f}.`,2,`et de compléter la ${f}.`,'Les compléments de merci doivent être coordonnés avec de.','syntaxe']
    ]
  };
  const domainCourses = {'Accords':['nom','sujet','ppetre','ppavoir','pronominaux','accordsplus'],'Homophones':['homophones','homophones2'],'Conjugaison':['present','temps','futur','subjonctif','imperatif','infinitif'],'Orthographe lexicale':['typographie'],'Syntaxe et écrits professionnels':['syntaxe','ponctuation','courriel','lexique','cohesion','notes']};
  const domains=Object.keys(groups);
  const oldCourses=[['nom','ppetre','nom','sujet','ppavoir','ppavoir','pronominaux','pronominaux','ppetre','ppetre'],['homophones','homophones','homophones','homophones','homophones2','homophones','homophones','homophones','homophones','homophones'],['infinitif','present','futur','subjonctif','futur','infinitif','present','subjonctif','futur','futur'],Array(10).fill('typographie'),['courriel','syntaxe','syntaxe','syntaxe','syntaxe','courriel','syntaxe','syntaxe','syntaxe','syntaxe']];
  const bank=Object.entries(groups).flatMap(([domain,rows],di)=>rows.map(([parts,faults,correction,rule],i)=>({id:`o${di}-${i}`,domain,family:i,parts:parts.split('|'),faults,correction,rule,course:oldCourses[di][i]})));
  domains.forEach((domain,di)=>templates[domain].forEach((fn,ti)=>contexts.forEach((ctx,ci)=>{
    const [raw,idx,fix,rule,course]=fn(ctx);
    const elide=t=>t.replace(/\b([Ll])a (?=attestation|information|échéance|analyse)/g,(_,l)=>l+'’');
    const wrong=elide(raw).split('|'), corrected=wrong.map((v,i)=>i===idx?elide(fix):v);
    const clean=(ci+ti)%4===0 || wrong[idx]===fix;
    bank.push({id:`v${di}-${ti}-${ci}`,domain,family:ti,parts:clean?corrected:wrong,faults:clean?[]:[idx],correction:corrected.join(' '),rule,course});
  })));
  const title='Évaluation CAP – 1 000 points', id='capEvaluation', KEY2='cap-francais-academie-v2';
  const level=n=>n>=900?'Expert':n>=700?'Administratif supérieur':n>=500?'Professionnel':n>=300?'Technique':'Fondamentaux';
  const score=(h,n)=>n?Math.round(h*1000/n):0, same=(a,b)=>Array.isArray(a)&&a.length===b.length&&b.every(i=>a.includes(i));
  const today=()=>day(), plus=n=>{let d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('sv-SE')};
  const empty=()=>({runs:[],review:{},lab:{},goal:700,name:''});
  let extra=empty(), session=null, clock=null, storage2=true, practiceQ=null;
  try {const x=JSON.parse(localStorage.getItem(KEY2)||'null');if(x&&typeof x==='object'){extra={...empty(),...x};if(!Array.isArray(extra.runs))extra.runs=[];if(!extra.review||typeof extra.review!=='object')extra.review={};if(!extra.lab||typeof extra.lab!=='object')extra.lab={};if(![500,700,900,1000].includes(extra.goal))extra.goal=700;}}catch(e){storage2=false;}
  const persist=()=>{try{localStorage.setItem(KEY2,JSON.stringify(extra));storage2=true;}catch(e){storage2=false;}};
  const stop=()=>{clearInterval(clock);clock=null;};
  const history=()=>state.history.filter(h=>h.title===title&&h.total===50);
  const current=()=>extra.runs[0]||null;
  const due=()=>Object.entries(extra.review).filter(([id,r])=>r&&r.due<=today()&&bank.some(q=>q.id===id));
  const revise=(q,ok)=>{let r=extra.review[q.id];if(!r&&!ok){extra.review[q.id]={step:0,due:plus(1),misses:1};}else if(r){if(!ok)extra.review[q.id]={step:0,due:plus(1),misses:(r.misses||0)+1};else{let step=Math.min(5,r.step+1);extra.review[q.id]={...r,step,due:plus([1,3,7,15,30,30][step])};}}};
  const choose=()=>shuffle(domains.flatMap(d=>Array.from({length:10},(_,i)=>shuffle(bank.filter(q=>q.domain===d&&q.family===i))[0])));
  const navButton=(label,v)=>button(label,`go('${v}')`,'secondary');
  const pctRun=(run,d)=>run?.stats?.find(x=>x.domain===d)?.hits*10;
  const showGoal=()=>`<label for="capGoal">Objectif personnel</label><select id="capGoal" onchange="window.capV2.goal(this.value)">${[500,700,900,1000].map(n=>`<option value="${n}" ${extra.goal===n?'selected':''}>${n} points</option>`).join('')}</select>`;
  function trend(){const h=history().slice(0,12).reverse();if(h.length<2)return '<p class="muted">Deux évaluations au minimum pour tracer la progression.</p>';let pts=h.map((x,i)=>[35+i*270/(h.length-1),115-score(x.score,x.total)*.1]);return `<svg viewBox="0 0 340 145" role="img" aria-label="Évolution des scores sur mille" style="width:100%;max-width:560px"><path d="M35 15V115H305" fill="none" stroke="#9db5c4"/><path d="M35 ${115-extra.goal*.1}H305" stroke="#b48b44" stroke-dasharray="4 4"/><polyline points="${pts.map(p=>p.join(',')).join(' ')}" stroke="#116e70" stroke-width="2.5" fill="none"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#116e70"><title>${E(h[i].date)} : ${score(h[i].score,h[i].total)}</title></circle>`).join('')}<g font-size="10" fill="currentColor"><text x="3" y="18">1000</text><text x="9" y="68">500</text><text x="23" y="118">0</text><text x="35" y="138">${E(h[0].date)}</text><text x="305" y="138" text-anchor="end">${E(h.at(-1).date)}</text></g></svg><p class="muted">Trait pointillé : objectif personnel. Les anciennes et nouvelles séries ne sont pas strictement équivalentes.</p>`;}
  function competency(run=current()){return domains.map(d=>{let v=pctRun(run,d);return `<div class="barrow"><span>${E(d)}</span>${progress(Number.isFinite(v)?v:0)}<strong>${Number.isFinite(v)?v+' %':'—'}</strong></div>`;}).join('');}
  function priority(){let run=current();return run?[...run.stats].sort((a,b)=>a.hits-b.hits).filter(x=>x.hits<10).slice(0,2):[];}
  function recommendations(){let weak=priority();if(!weak.length)return '<p>Effectuez une évaluation pour obtenir vos priorités de travail.</p>';return weak.map(x=>`<div class="erroritem"><strong>${E(x.domain)} — ${x.hits*10} %</strong><p>${E(domainCourses[x.domain].map(k=>lesson(k)?.title).filter(Boolean).join(' · '))}</p><div class="row">${button('Cours ciblé',`openLesson('${domainCourses[x.domain][0]}')`,'secondary')}${button('Exercices ciblés',`window.capV2.target('${domains.indexOf(x.domain)}')`,'soft')}</div></div>`).join('')+`<div class="row section">${button('Programmer les cours prioritaires dans la méthode J','window.capV2.planJ()','secondary')}</div>`;}
  function dashboard(){const h=history(), latest=h[0], now=latest?score(latest.score,latest.total):null, first=h.length?score(h.at(-1).score,h.at(-1).total):null;set(`<div class="hero"><div class="eyebrow">Angélique BOULLE · Académie numérique · Projet personnel</div><h1>CAP Français<br>Académie numérique des compétences linguistiques et administratives</h1><p>Apprendre · S’évaluer · Consolider · Rédiger</p><div class="row">${button('Lancer une évaluation',"go('capEvaluation')")}${button('Mon passeport',"go('capPassport')",'secondary')}</div></div><div class="stats"><div class="stat"><b>${now===null?'—':now+' / 1 000'}</b><span>Dernier score indicatif</span></div><div class="stat"><b>${extra.goal}</b><span>Objectif personnel</span></div><div class="stat"><b>${now===null?'—':(now-first>0?'+':'')+(now-first)}</b><span>Écart depuis la première évaluation</span></div><div class="stat"><b>${due().length}</b><span>Erreurs d’évaluation à réviser</span></div></div><div class="grid"><div class="panel"><h2>Mes compétences évaluées</h2>${competency()}${showGoal()}</div><div class="panel"><h2>Évolution du score</h2>${trend()}${navButton('Historique détaillé','capEvaluation')}</div></div><div class="panel section"><h2>Mon plan de progression personnalisé</h2>${recommendations()}<div class="row section">${navButton('Réviser mes erreurs','capAdaptive')}${navButton('Méthode J','capMethodeJ')}${navButton('Révisions automatiques','capRepetition')}</div></div><div class="panel section"><h2>Suivi des exercices historiques</h2><p>${allStats().correct} / ${allStats().total} questions maîtrisées · ${Object.keys(state.read).length} chapitre(s) lu(s) · ${pending().length} erreur(s) à reprendre.</p><div class="row">${navButton('Mes résultats','progress')}${navButton('Test de positionnement','diagnostic')}${navButton('Entraînement','practice')}${navButton('Mes erreurs','errors')}</div></div><div class="section"><h2>Mes espaces de travail</h2><div class="grid">${[['capEvaluation','Évaluation / 1 000','1 000 phrases et variantes ; 50 par session'],['lessons','Cours et fiches','Règles, exercices et cours approfondis'],['capLab','Laboratoire des écrits administratifs','Mises en situation et grilles de rédaction'],['capPassport','Passeport numérique','Bilan initial, actuel et cible'],['dictation','Dictées audio','Écouter et transcrire'],['capAdaptive','Carnet intelligent','Erreurs et répétition espacée']].map(([v,t,d])=>`<div class="panel"><h3>${E(t)}</h3><p>${E(d)}</p>${navButton('Ouvrir',v)}</div>`).join('')}</div></div><p class="notice">${storage2?'Données conservées localement dans ce navigateur.':'Stockage indisponible : exportez vos résultats.'} Scores pédagogiques indépendants, non certifiants.</p>`);}
  function menu(){let h=history(), latest=h[0], best=h.length?Math.max(...h.map(x=>score(x.score,x.total))):null;set(pageTitle('Positionnement indépendant',title,'Repérez tous les segments fautifs. Certaines phrases ne comportent aucune faute.')+`<div class="hero"><h2>Évaluation des compétences linguistiques</h2><p>50 phrases tirées de 1 000 phrases et variantes contrôlées · 30 minutes · 20 points par phrase entièrement correcte.</p>${button('Commencer l’évaluation','window.capV2.start()')}</div><div class="stats"><div class="stat"><b>${latest?score(latest.score,latest.total):'—'}</b><span>Dernier score / 1 000</span></div><div class="stat"><b>${best===null?'—':best}</b><span>Meilleur score</span></div><div class="stat"><b>${h.length}</b><span>Évaluations terminées</span></div><div class="stat"><b>${extra.goal}</b><span>Objectif</span></div></div><div class="panel"><h2>Barème interne</h2><p>0–299 Fondamentaux · 300–499 Technique · 500–699 Professionnel · 700–899 Administratif supérieur · 900–1 000 Expert.</p><p class="muted">Non officiel, non équivalent au Certificat Voltaire. Les variantes partagent des structures grammaticales et ne constituent pas 1 000 règles distinctes.</p>${showGoal()}</div><div class="panel section"><h2>Historique</h2>${trend()}${h.length?`<div class="tablewrap"><table><thead><tr><th>Date</th><th>Score</th><th>Niveau</th></tr></thead><tbody>${h.map(x=>`<tr><td>${E(x.date)}</td><td>${score(x.score,x.total)} / 1 000</td><td>${level(score(x.score,x.total))}</td></tr>`).join('')}</tbody></table></div>`:'<p>Aucune évaluation terminée.</p>'}</div>`);}
  function start(){stop();session={qs:choose(),answers:[],index:0,selected:[],noFault:false,end:Date.now()+30*60000,finished:false};render();if(!session.finished)clock=setInterval(tick,250);}
  function tick(){if(!session||session.finished)return;const left=Math.max(0,Math.ceil((session.end-Date.now())/1000)),el=document.getElementById('capEvalClock');if(el)el.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');if(!left)finish();}
  function render(){const s=session,q=s.qs[s.index];set(`<div class="quiz"><div class="spread"><h2>Phrase ${s.index+1} / 50</h2><span class="chip" id="capEvalClock">30:00</span>${navButton('Quitter',id)}</div>${progress(pct(s.index,50))}<div class="panel"><p>Identifiez tous les segments fautifs, ou choisissez « Aucune faute ».</p><div class="row" style="margin:20px 0">${q.parts.map((p,i)=>`<button class="${s.selected.includes(i)?'':'secondary'}" aria-pressed="${s.selected.includes(i)}" onclick="window.capV2.select(${i})" style="font-size:18px">${E(p)}</button>`).join('')}</div><button class="option ${s.noFault?'selected':''}" aria-pressed="${s.noFault}" onclick="window.capV2.none()">Aucune faute</button><div class="row section"><button ${!s.noFault&&!s.selected.length?'disabled':''} onclick="window.capV2.next(false)">Valider</button>${button('Passer sans répondre','window.capV2.next(true)','secondary')}</div></div></div>`);tick();}
  function select(i){if(!session||session.finished)return;let s=session;s.noFault=false;s.selected=s.selected.includes(i)?s.selected.filter(x=>x!==i):[...s.selected,i];render();}
  function none(){if(!session||session.finished)return;session.selected=[];session.noFault=true;render();}
  function next(skip){let s=session;if(!s||s.finished)return;if(Date.now()>=s.end){finish();return}if(!skip&&!s.noFault&&!s.selected.length)return;s.answers[s.index]=skip?null:[...s.selected];s.index++;s.selected=[];s.noFault=false;if(s.index>=50)finish();else render();}
  function finish(){let s=session;if(!s||s.finished)return;s.finished=true;stop();const correct=s.qs.map((q,i)=>same(s.answers[i],q.faults)),hits=correct.filter(Boolean).length,points=hits*20,answered=s.answers.filter(Array.isArray).length;const stats=domains.map(domain=>({domain,hits:s.qs.filter((q,i)=>q.domain===domain&&correct[i]).length,total:10}));s.qs.forEach((q,i)=>{if(!correct[i]||extra.review[q.id])revise(q,correct[i]);});extra.runs.unshift({date:today(),score:points,stats,answered});extra.runs=extra.runs.slice(0,200);persist();state.history.unshift({title,date:today(),score:hits,total:50,answered});state.history=state.history.slice(0,200);save();set(pageTitle('Bilan individuel',title,'Score pédagogique et correction détaillée.')+`<div class="panel"><div class="bigscore">${points} / 1 000</div><h2>${level(points)}</h2>${progress(points/10)}<p>${hits}/50 réponses correctes · ${answered} réponses · ${50-answered} non répondues.</p><p>${points>=extra.goal?'Objectif atteint.':(extra.goal-points)+' points pour atteindre votre objectif.'}</p><div class="row">${navButton('Passeport','capPassport')}${navButton('Carnet d’erreurs','capAdaptive')}${button('Imprimer','window.print()','secondary')}</div></div><div class="panel section"><h2>Compétences</h2>${competency()}${recommendations()}</div><div class="panel section"><h2>Correction complète</h2>${s.qs.map((q,i)=>`<div class="erroritem"><strong class="${correct[i]?'right':'wrongtext'}">${correct[i]?'✓ +20':'✗ 0'} points</strong> ${tag(q.domain)}<p>${q.parts.map((p,j)=>q.faults.includes(j)?'<span class="wordbad">'+E(p)+'</span>':E(p)).join(' ')}</p><p>Votre réponse : ${!Array.isArray(s.answers[i])?'Non répondue':s.answers[i].length?s.answers[i].map(j=>E(q.parts[j])).join(' / '):'Aucune faute'}</p><strong>${E(q.correction)}</strong><br>${E(q.rule)} <div class="row">${button('Cours associé',`openLesson('${q.course}')`,'soft')}</div></div>`).join('')}</div>`);window.scrollTo(0,0);}
  function adaptive(){let records=Object.entries(extra.review).map(([k,r])=>({q:bank.find(q=>q.id===k),r})).filter(x=>x.q&&x.r).sort((a,b)=>a.r.due.localeCompare(b.r.due));set(pageTitle('Répétition espacée','Carnet intelligent des erreurs','Révisions individuelles issues de l’évaluation. Calendrier complémentaire de la méthode J.')+`<div class="panel"><h2>${due().length} révision(s) due(s)</h2><p>Après une erreur : J+1. Après une réussite de révision : 3, 7, 15, puis 30 jours. Une nouvelle erreur remet la question à J+1.</p>${button('Réviser les échéances','window.capV2.review()',due().length?'':'secondary')}${recommendations()}</div><div class="panel section"><h2>Calendrier des erreurs</h2>${records.map(({q,r})=>`<div class="erroritem"><strong>${E(q.domain)}</strong> · ${E(q.rule)}<br><span class="muted">Échéance ${E(r.due)} · palier ${r.step}/5 · ${r.misses||0} erreur(s)</span><div class="row">${button('Réviser',`window.capV2.review('${q.id}')`,'secondary')}${button('Cours',`openLesson('${q.course}')`,'soft')}</div></div>`).join('')||'<p>Aucune erreur enregistrée.</p>'}</div>`);}
  function review(qid){const q=bank.find(x=>x.id===(qid||due()[0]?.[0]));if(!q){adaptive();return}practiceQ={q,selected:[],none:false};practiceRender();}
  function practiceRender(){let {q,selected,none}=practiceQ;set(pageTitle('Mémorisation active','Révision ciblée','Identifiez les segments fautifs.')+`<div class="panel"><div class="row">${q.parts.map((p,i)=>`<button class="${selected.includes(i)?'':'secondary'}" onclick="window.capV2.pick(${i})">${E(p)}</button>`).join('')}</div><button class="option ${none?'selected':''}" onclick="window.capV2.pick(-1)">Aucune faute</button><button ${!none&&!selected.length?'disabled':''} onclick="window.capV2.grade()">Corriger</button></div>`);}
  function pick(i){let p=practiceQ;if(!p)return;if(i<0){p.selected=[];p.none=true}else{p.none=false;p.selected=p.selected.includes(i)?p.selected.filter(x=>x!==i):[...p.selected,i]}practiceRender();}
  function grade(){let p=practiceQ;if(!p||(!p.none&&!p.selected.length))return;let ok=same(p.selected,p.q.faults);revise(p.q,ok);persist();set(pageTitle('Correction',ok?'Bonne réponse':'À consolider','')+`<div class="panel"><h2>${E(p.q.correction)}</h2><p>${E(p.q.rule)}</p><p>Prochaine échéance : ${E(extra.review[p.q.id]?.due||'—')}</p><div class="row">${navButton('Carnet','capAdaptive')}${button('Cours',`openLesson('${p.q.course}')`,'secondary')}</div></div>`);practiceQ=null;}
  const labCases=[
    ['Courriel à une famille','Relation aux usagers','Une famille conteste une facture de restauration scolaire. Le contrôle n’est pas terminé. Répondez sans promettre de remboursement.','Bonjour,\nNous accusons réception de votre contestation relative à la facturation de la restauration scolaire. Votre demande est en cours de vérification auprès du service concerné. Nous vous informerons des suites dès que les éléments nécessaires auront été réunis.\nCordialement,'],
    ['Relance de pièces','Gestion administrative','Il manque un justificatif de domicile et une pièce d’identité. Le dossier doit être complété avant le 15 janvier.','Bonjour,\nAprès examen de votre dossier, deux pièces restent à fournir : un justificatif de domicile et une pièce d’identité. Nous vous invitons à les transmettre avant le 15 janvier afin de poursuivre l’instruction de votre demande.\nCordialement,'],
    ['Courriel à la hiérarchie','Communication interne','Un retard de traitement est constaté. Sur 80 demandes, 12 restent à instruire. Proposez un point de suivi sans attribuer de responsabilité.','Objet : Suivi des demandes en attente\nMadame, Monsieur,\nSur les 80 demandes reçues, 12 restent à instruire. Afin de prévenir un allongement des délais, je propose un point de suivi hebdomadaire et une priorisation des dossiers les plus anciens.\nJe reste à votre disposition.\nCordialement,'],
    ['Note administrative','Concours B','Données fictives : 120 dossiers reçus, 18 incomplets, 12 relances effectuées. Rédigez une note : constat, enjeu et proposition.','Objet : Suivi des dossiers incomplets\nConstat : 18 des 120 dossiers reçus sont incomplets ; 12 relances ont été effectuées.\nEnjeu : garantir la continuité de l’instruction et la maîtrise des délais.\nProposition : établir un suivi hebdomadaire des pièces manquantes et relancer en priorité les dossiers encore sans réponse.'],
    ['Compte rendu de réunion','Coordination','Le principe d’un tableau partagé est validé. La cellule administrative prépare une maquette pour le 20 janvier ; la direction valide avant diffusion. Prochain point le 27 janvier.','Objet : Compte rendu – tableau de suivi partagé\nDécision : le principe du tableau partagé est validé.\nAction : la cellule administrative prépare une maquette pour le 20 janvier. La direction valide le document avant diffusion.\nProchain point : 27 janvier.'],
    ['Note d’aide à la décision','Concours A','Deux options fictives : maintenir un suivi papier ou tester un tableau numérique partagé. Présentez les avantages, risques et une proposition d’expérimentation.','Objet : Modalités de suivi des demandes\nLe suivi papier présente l’avantage d’une prise en main immédiate, mais limite le partage et la traçabilité. Le tableau numérique facilite la coordination et les indicateurs, sous réserve de droits d’accès adaptés et d’une mise à jour régulière.\nIl est proposé de tester un tableau partagé avec un groupe restreint, puis d’évaluer son usage avant toute généralisation.'],
    ['Réponse à une réclamation','Neutralité administrative','Un usager critique le délai de réponse. Le service a reçu la demande mais aucune décision n’est encore prise. Rédigez un message neutre.','Bonjour,\nNous avons pris connaissance de votre message relatif au délai de traitement de votre demande. Celle-ci a bien été reçue et demeure en cours d’instruction. Nous reviendrons vers vous dès que nous disposerons des éléments nécessaires.\nNous vous remercions de votre compréhension.\nCordialement,'],
    ['Synthèse et priorisation','Pilotage administratif','Données fictives : 40 appels, 25 dossiers, 6 échéances aujourd’hui. Présentez les priorités, les limites des données et une organisation proposée.','Les six échéances du jour doivent être identifiées et traitées en priorité, en tenant compte de leur nature et de leur caractère contraignant. Les 25 dossiers sont ensuite classés selon leur urgence et leur complétude. Les 40 appels constituent un volume à prendre en compte, sans permettre à eux seuls d’évaluer le temps nécessaire. Il est proposé de répartir les tâches et d’effectuer un point de suivi en fin de journée.'],
    ['Consigne d’équipe','Management','Une nouvelle procédure de classement entre en vigueur lundi. Demandez aux agents de vérifier la complétude avant archivage et de signaler les anomalies.','Bonjour,\nÀ compter de lundi, merci de vérifier la complétude des dossiers avant leur archivage conformément à la nouvelle procédure. Toute anomalie doit être signalée au référent afin de permettre sa régularisation. Un point de suivi pourra être organisé après la première semaine d’application.\nCordialement,'],
    ['Argumentaire de concours','Concours B et A','En 150 à 200 mots, expliquez comment un tableau de bord peut améliorer le service rendu aux usagers. Présentez les enjeux, limites et propositions.','Un tableau de bord permet de rendre visibles les délais, les dossiers en attente et les échéances. Il facilite la priorisation et contribue à améliorer la continuité du service. Son efficacité dépend toutefois de la qualité des données, de la simplicité des indicateurs et du respect de la confidentialité. Il est proposé de définir les indicateurs avec les agents, d’expérimenter le dispositif puis d’évaluer ses effets sur les délais et la qualité du suivi. Ce modèle est un plan rédigé à développer pour atteindre le volume demandé.']
  ];
  const criteria=['Respect de la consigne et des faits','Objet, structure et logique','Accords et orthographe relus','Conjugaison et syntaxe vérifiées','Ton neutre, clair et professionnel','Suites ou propositions précises et adaptées'];
  const labData=i=>extra.lab[i]||{draft:'',checks:[],model:false};
  function lab(){set(pageTitle('Français administratif','Laboratoire des écrits administratifs','Entraînez-vous sur des situations professionnelles fictives : rédigez, comparez et autoévaluez votre production.')+`<div class="panel"><p>Chaque exercice possède un corrigé indicatif et une grille de six critères. L’autoévaluation ne constitue pas une correction automatique de votre texte. N’utilisez pas de données confidentielles.</p>${navButton('Ateliers historiques','writing')}${navButton('Textes à corriger','textCorrection')}</div><div class="grid section">${labCases.map(([t,c,p],i)=>`<article class="panel"><span class="tag">${E(c)}</span><h3>${E(t)}</h3><p>${E(p)}</p><p class="muted">${labData(i).draft?'Brouillon enregistré':'À réaliser'} · ${labData(i).checks.length}/6 critères déclarés</p>${button('Ouvrir',`window.capV2.openLab(${i})`)}</article>`).join('')}</div>`);}
  function openLab(i){let c=labCases[i],r=labData(i);if(!c)return;set(pageTitle(c[1],c[0],c[2])+`<div class="row">${navButton('Tous les exercices','capLab')}</div><div class="panel section"><label for="capDraft"><strong>Votre rédaction</strong></label><textarea id="capDraft" spellcheck="true" style="min-height:240px" oninput="window.capV2.draft(${i},this.value)">${E(r.draft)}</textarea><p class="muted" id="capWordCount">${wordCount(r.draft)} mots</p><div class="row">${button('Comparer au modèle',`window.capV2.model(${i})`,'secondary')}</div><div id="capLabModel">${r.model?`<h3 class="section">Proposition de rédaction</h3><div class="model">${E(c[3])}</div>`:''}</div></div><div class="panel section"><h2>Grille d’autoévaluation</h2><p>Vérifiez chaque critère après relecture. Le résultat est déclaratif.</p>${criteria.map((x,k)=>`<label class="checkrow"><input type="checkbox" ${r.checks.includes(k)?'checked':''} onchange="window.capV2.check(${i},${k},this.checked)">${E(x)}</label>`).join('')}<strong id="capLabScore">${r.checks.length}/6 critères déclarés</strong></div>`);}
  const wordCount=s=>String(s||'').trim().split(/\s+/).filter(Boolean).length;
  function draft(i,v){let r=labData(i);extra.lab[i]={...r,draft:String(v).slice(0,100000)};persist();let x=$('#capWordCount');if(x)x.textContent=wordCount(v)+' mots';}
  function model(i){let r=labData(i);extra.lab[i]={...r,model:true};persist();$('#capLabModel').innerHTML=`<h3 class="section">Proposition de rédaction</h3><div class="model">${E(labCases[i][3])}</div>`;}
  function check(i,k,checked){let r=labData(i);if(!r.draft.trim()){alert('Rédigez d’abord votre texte.');openLab(i);return;}let checks=[...new Set(checked?[...r.checks,k]:r.checks.filter(x=>x!==k))];extra.lab[i]={...r,checks};persist();$('#capLabScore').textContent=checks.length+'/6 critères déclarés';}
  const masteryLevel=p=>!Number.isFinite(p)?'Non évalué':p<30?'1 — Initiation':p<70?'2 — Application':p<90?'3 — Maîtrise':'4 — Expertise';
  function passport(){const first=extra.runs.at(-1),last=current(),h=history(),l=Object.values(extra.lab).filter(x=>x.draft?.trim()),checks=l.reduce((a,x)=>a+(x.checks?.length||0),0);set(pageTitle('Référentiel individuel','Passeport numérique des compétences linguistiques','Bilan de positionnement et de progression · CAP Français')+`<div class="panel"><label for="capName">Nom du titulaire (facultatif, stocké localement)</label><input id="capName" type="text" value="${E(extra.name)}" oninput="window.capV2.name(this.value)" placeholder="Votre nom"><p class="muted">Bilan édité le ${E(today())} · Projet personnel d’Angélique BOULLE</p><div class="stats"><div class="stat"><b>${h.length?score(h.at(-1).score,h.at(-1).total):'—'}</b><span>Score initial</span></div><div class="stat"><b>${h.length?score(h[0].score,h[0].total):'—'}</b><span>Score actuel</span></div><div class="stat"><b>${extra.goal}</b><span>Objectif global / 1 000</span></div><div class="stat"><b>${l.length}/${labCases.length}</b><span>Écrits commencés</span></div></div><div class="tablewrap"><table><thead><tr><th>Compétence</th><th>Initial</th><th>Actuel</th><th>Niveau actuel</th><th>Cible indicative</th></tr></thead><tbody>${domains.map(d=>{let a=pctRun(first,d),b=pctRun(last,d);return `<tr><td>${E(d)}</td><td>${Number.isFinite(a)?a+' %':'—'}</td><td>${Number.isFinite(b)?b+' %':'—'}</td><td>${masteryLevel(b)}</td><td>${extra.goal/10} %</td></tr>`}).join('')}</tbody></table></div><p class="muted">Niveaux internes : initiation &lt;30 %, application 30–69 %, maîtrise 70–89 %, expertise ≥90 %. Les résultats par domaine ne sont disponibles qu’après une évaluation version 2.0.</p></div><div class="panel section"><h2>Écrits administratifs : autoévaluation</h2><p>${l.length?checks+' critères déclarés sur '+(l.length*6)+' pour '+l.length+' production(s) commencée(s).':'Aucune production enregistrée dans le laboratoire.'}</p><p class="muted">Ces critères ne sont pas inclus dans le score linguistique et ne sont pas vérifiés par un correcteur.</p></div><div class="panel section"><h2>Plan de développement individuel</h2>${recommendations()}<p>${due().length} révision(s) d’évaluation due(s).</p></div><div class="row section">${button('Imprimer / Enregistrer en PDF','window.print()')}${button('Exporter le passeport CSV','window.capV2.exportPassport()','secondary')}${button('Exporter les données V2','window.capV2.backup()','secondary')}</div><p class="notice">Document pédagogique individuel, sans certification officielle ni équivalence avec le Certificat Voltaire. Les scores ne mesurent pas la rédaction libre.</p>`);}
  function exportPassport(){let a=extra.runs.at(-1),b=current();let rows=[['Compétence','Initial (%)','Actuel (%)','Niveau actuel','Cible (%)'],...domains.map(d=>{let x=pctRun(a,d),y=pctRun(b,d);return [d,Number.isFinite(x)?x:'',Number.isFinite(y)?y:'',masteryLevel(y),extra.goal/10]})];dl('cap-francais-passeport.csv','\ufeff'+rows.map(row=>row.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(';')).join('\n'),'text/csv;charset=utf-8');}
  function planJ(){let weak=priority();if(!weak.length)return;const ids=[...new Set(weak.flatMap(x=>domainCourses[x.domain].slice(0,2)))];go('capMethodeJ');let n=0;for(let k of ids){let el=document.querySelector(`button[data-j="start"][data-j-id="${k}"]`);if(el){el.click();n++;}}let msg=document.createElement('p');msg.className='feedback';msg.textContent=n?n+' cours prioritaires programmés à J0.':'Les cours prioritaires sont déjà programmés, terminés ou indisponibles.';root.prepend(msg);}
  function target(di){let d=domains[Number(di)];if(!d)return;let qs=bank.filter(q=>q.domain===d);const q=shuffle(qs.filter(q=>!extra.review[q.id]||extra.review[q.id].due<=today()))[0]||shuffle(qs)[0];review(q.id);}
  const previousGo=go;
  const routes={home:dashboard,capEvaluation:menu,capAdaptive:adaptive,capLab:lab,capPassport:passport};
  go=function(v){if(session&&!session.finished){if(!confirm('Quitter l’évaluation en cours ? Le résultat ne sera pas enregistré.'))return;session=null;}stop();if(!routes[v])return previousGo(v);clearInterval(timer);timer=null;stopDict();view=v;nav();$('#sidebar').classList.remove('open');routes[v]();window.scrollTo(0,0);};
  const group=NAV.find(g=>g[0]==='Mise en pratique')||NAV[0];group[1].splice(group[1].findIndex(x=>x[0]==='exam')+1,0,[id,'◎','Évaluation / 1 000'],['capLab','▧','Laboratoire des écrits administratifs']);
  const follow=NAV.find(g=>g[0]==='Suivi et ressources')||NAV[NAV.length-1];follow[1].unshift(['capPassport','◇','Passeport numérique'],['capAdaptive','↻','Carnet intelligent']);
  const learning=NAV.find(g=>g[0]==='Votre parcours')||NAV[0]; // accès visible dès le haut du menu
  const idx=group[1].findIndex(x=>x[0]===id);if(idx>=0)learning[1].splice(1,0,group[1].splice(idx,1)[0]);
  document.title='CAP Français — Académie numérique des compétences linguistiques et administratives';
  const brand=$('.brand strong');if(brand)brand.textContent='CAP Français';const sub=$('.brand > span');if(sub)sub.textContent='Académie numérique des compétences';const small=$('.brand small');if(small)small.textContent='LINGUISTIQUE ET ADMINISTRATIVE';const foot=$('.sidefoot');if(foot?.firstChild?.nodeType===3)foot.firstChild.nodeValue='Édition 2.0 · Décembre 2026';
  const css=document.createElement('style');css.textContent='#sidebar{align-self:start;top:0}.hero h1{max-width:950px}#content .panel{min-width:0}#content .barrow{grid-template-columns:minmax(105px,1fr) minmax(50px,2fr) 55px}@media(max-width:850px){#sidebar.open{top:0;height:100dvh}.hero h1{font-size:26px}}@media print{#content input{border:0}.hero{background:white!important;color:#172b3b!important}.hero p{color:#172b3b!important}}';document.head.appendChild(css);
  window.capV2={start,select,none,next,review,pick,grade,target,planJ,openLab,draft,model,check,exportPassport,goal:v=>{extra.goal=Number(v);persist();go(view)},name:v=>{extra.name=String(v).slice(0,150);persist()},backup:()=>dl('cap-francais-v2-donnees.json',JSON.stringify(extra,null,2),'application/json'),info:{version:'2.0',bank:bank.length,domains:domains.length}};
  window.capEval={start,select,none,next};
  nav();go('home');
})();

/* CAP Français — 2.1 : navigation accordéon accessible */
(function(){
  'use strict';
  if(typeof NAV==='undefined'||typeof nav!=='function'||window.capAccordion)return;
  const key='cap-francais-navigation-v1';
  const defaults=['Votre parcours'];
  let opened=new Set(defaults), lastView=null;
  try {const saved=JSON.parse(localStorage.getItem(key)||'null');if(Array.isArray(saved))opened=new Set(saved.filter(x=>typeof x==='string'));}catch(e){}
  function persist(){try{localStorage.setItem(key,JSON.stringify([...opened]));}catch(e){}}
  const baseNav=nav;
  nav=function(){
    const sidebar=document.querySelector('#sidebar');
    const container=document.querySelector('#nav');
    if(!container)return baseNav();
    const scroll=sidebar?.scrollTop||0;
    baseNav();
    if(lastView!==view){
      const active=NAV.find(g=>g[1].some(x=>x[0]===view));
      if(active){opened.add(active[0]);persist();}
      lastView=view;
    }
    const labels=[...container.children].filter(el=>el.classList.contains('navlabel'));
    labels.forEach((label,i)=>{
      const name=label.textContent.trim();
      const group=document.createElement('section');group.className='cap-nav-group';
      const toggle=document.createElement('button');toggle.type='button';toggle.className='cap-menu-toggle';
      const title=document.createElement('span');title.textContent=name;
      const arrow=document.createElement('span');arrow.className='cap-menu-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='▾';
      const panel=document.createElement('div');panel.className='cap-menu-panel';panel.id='cap-menu-panel-'+i;
      toggle.setAttribute('aria-controls',panel.id);toggle.append(title,arrow);
      let next=label.nextElementSibling;
      while(next&&!next.classList.contains('navlabel')){const sibling=next.nextElementSibling;panel.appendChild(next);next=sibling;}
      group.append(toggle,panel);label.replaceWith(group);
      if(panel.querySelector('button.active'))group.classList.add('cap-nav-active');
      const sync=()=>{const isOpen=opened.has(name);toggle.setAttribute('aria-expanded',String(isOpen));panel.hidden=!isOpen;};
      toggle.addEventListener('click',()=>{if(opened.has(name))opened.delete(name);else opened.add(name);persist();sync();});
      sync();
    });
    if(sidebar)sidebar.scrollTop=scroll;
  };
  const css=document.createElement('style');css.textContent=`
    #sidebar .cap-nav-group{border-top:1px solid #ffffff20;margin-top:8px;padding-top:5px}
    #sidebar .cap-nav-group:first-child{margin-top:14px;border-top:0}
    #sidebar .cap-menu-toggle{display:flex;align-items:center;justify-content:space-between;gap:8px;width:100%;margin:0;padding:12px 10px;color:#dce8f0;background:transparent;font-size:12px;line-height:1.35;letter-spacing:.55px;font-weight:750;text-transform:uppercase;text-align:left;border-radius:7px;min-height:44px}
    #sidebar .cap-menu-toggle:hover{background:#24445a;color:white}
    #sidebar .cap-menu-arrow{flex:none;color:#e5b55f;font-size:16px;transition:transform .15s ease}
    #sidebar .cap-menu-toggle[aria-expanded="false"] .cap-menu-arrow{transform:rotate(-90deg)}
    #sidebar .cap-menu-panel[hidden]{display:none!important}
    #sidebar .cap-menu-panel{padding-bottom:5px}
    #sidebar .cap-nav-active>.cap-menu-toggle{color:#e5b55f}
    #sidebar .cap-menu-panel>button{min-height:40px}
    @media(prefers-reduced-motion:reduce){#sidebar .cap-menu-arrow{transition:none}}
  `;document.head.appendChild(css);
  const foot=document.querySelector('.sidefoot');if(foot?.firstChild?.nodeType===3)foot.firstChild.nodeValue=foot.firstChild.nodeValue.replace('Édition 2.0','Édition 2.1');
  if(window.capV2?.info)window.capV2.info.version='2.1';
  window.capAccordion={version:'2.1'};
  nav();
})();

/* CAP Français — 2.2 : navigation fixe, recherche des modules et adaptation mobile */
(function(){
  'use strict';
  if(typeof NAV==='undefined'||typeof nav!=='function'||!window.capAccordion||window.capNavigation22)return;
  const sidebar=document.querySelector('#sidebar'), menu=document.querySelector('#nav');
  const mobile=document.querySelector('#mobilemenu'), brand=sidebar?.querySelector('.brand');
  if(!sidebar||!menu||!mobile||!brand)return;
  const small=brand.querySelector('small'), sub=brand.querySelector(':scope > span');
  if(small)small.textContent='ACADÉMIE NUMÉRIQUE';
  if(sub)sub.textContent='Développement des compétences linguistiques et administratives';
  const tagline=document.createElement('span');tagline.className='cap22-tagline';tagline.textContent='Apprendre · S’évaluer · Progresser';
  if(sub)sub.after(tagline);
  const close=document.createElement('button');close.type='button';close.className='cap22-close';close.textContent='×';close.setAttribute('aria-label','Fermer le menu');brand.append(close);
  const search=document.createElement('div');search.className='cap22-search';search.setAttribute('role','search');search.setAttribute('aria-label','Recherche des fonctionnalités');
  const label=document.createElement('label');label.htmlFor='cap22-query';label.className='sr';label.textContent='Rechercher une fonctionnalité';
  const input=document.createElement('input');input.type='search';input.id='cap22-query';input.placeholder='Rechercher un outil…';input.autocomplete='off';input.setAttribute('aria-controls','cap22-results');
  const clear=document.createElement('button');clear.type='button';clear.className='cap22-clear';clear.textContent='×';clear.setAttribute('aria-label','Effacer la recherche');clear.hidden=true;
  const field=document.createElement('div');field.className='cap22-field';field.append(label,input,clear);
  const count=document.createElement('p');count.className='cap22-count';count.setAttribute('role','status');count.setAttribute('aria-live','polite');
  search.append(field,count);menu.before(search);
  const results=document.createElement('div');results.id='cap22-results';results.className='cap22-results nav';results.setAttribute('aria-label','Résultats de recherche');results.hidden=true;menu.after(results);
  const overlay=document.createElement('div');overlay.className='cap22-overlay';overlay.hidden=true;sidebar.before(overlay);
  const narrow=window.matchMedia('(max-width: 900px)');
  mobile.setAttribute('aria-controls','sidebar');
  function syncMobile(){const active=narrow.matches&&sidebar.classList.contains('open');overlay.hidden=!active;mobile.setAttribute('aria-expanded',String(active));document.body.classList.toggle('cap22-menu-open',active);}
  function closeMobile(focus){sidebar.classList.remove('open');syncMobile();if(focus&&narrow.matches)mobile.focus();}
  close.addEventListener('click',()=>closeMobile(true));overlay.addEventListener('click',()=>closeMobile(true));
  new MutationObserver(syncMobile).observe(sidebar,{attributes:true,attributeFilter:['class']});
  narrow.addEventListener('change',()=>{sidebar.classList.remove('open');syncMobile();});syncMobile();
  const normalize=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();
  const aliases={home:'accueil pilotage score objectifs',capEvaluation:'test voltaire orthographe niveau points 1000',diagnostic:'niveau initial diagnostic',lessons:'lecon regle grammaire orthographe',practice:'quiz exercice qcm',capMethodeJ:'memoire calendrier repetition espacee',capMulti:'visuel auditif audio apprentissage',capRepetition:'revision automatique repetition',capConjugueur:'verbe temps conjugaison',capCartes:'schema mindmap visuel',capDico:'difficulte orthographe',capDictionnaire:'definition mot',capSynonymes:'antonyme vocabulaire',capLexique:'vocabulaire administratif definition',capVocabulaire:'mots memoire vocabulaire',dictation:'dictee son ecoute audio',writing:'courrier texte redaction',textCorrection:'faute correction texte',exam:'concours simulation test',capLab:'courriel note rapport synthese ecrits concours',flash:'memoire carte flashcard',capPassport:'bilan competence attestation pdf',capAdaptive:'erreur revision personnalisee',errors:'faute erreur correction',progress:'score resultat historique',plan:'programme objectif',tools:'export import sauvegarde restaurer'};
  function resetSearch(focus=false){input.value='';filter();if(focus)input.focus();}
  function filter(){
    const q=normalize(input.value), terms=q.split(' ').filter(Boolean);
    clear.hidden=!input.value;menu.hidden=!terms.length?false:true;results.hidden=!terms.length;results.replaceChildren();
    if(!terms.length){count.textContent='';return;}
    let matches=0;
    for(const [section,items] of NAV){const found=items.filter(([id,ico,title])=>{const hay=normalize(title+' '+section+' '+(aliases[id]||''));return terms.every(t=>hay.includes(t));});if(!found.length)continue;
      const heading=document.createElement('div');heading.className='cap22-result-heading';heading.textContent=section;results.append(heading);
      for(const [id,ico,title] of found){matches++;const b=document.createElement('button');b.type='button';if(id===view)b.className='active';const symbol=document.createElement('span');symbol.className='ico';symbol.setAttribute('aria-hidden','true');symbol.textContent=ico;const text=document.createElement('span');text.textContent=title;b.append(symbol,text);b.addEventListener('click',()=>{resetSearch();go(id);});results.append(b);}
    }
    count.textContent=matches+' résultat'+(matches===1?'':'s');
    if(!matches){const p=document.createElement('p');p.className='cap22-empty';p.textContent='Aucun outil trouvé. Essayez un autre mot.';results.append(p);}
  }
  input.addEventListener('input',filter);input.addEventListener('search',filter);clear.addEventListener('click',()=>resetSearch(true));
  input.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key==='ArrowDown'){const first=results.querySelector('button');if(first){e.preventDefault();if(e.key==='Enter')first.click();else first.focus();}}});
  document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(input.value&&sidebar.contains(document.activeElement)){resetSearch(true);e.preventDefault();}else if(narrow.matches&&sidebar.classList.contains('open')){closeMobile(true);e.preventDefault();}});
  const previousNav=nav;let lastView=view;
  nav=function(){const scroll=menu.scrollTop,changed=view!==lastView;previousNav();if(changed){lastView=view;resetSearch();}else if(input.value)filter();menu.scrollTop=scroll;if(changed&&!menu.hidden){const active=menu.querySelector('button.active');if(active){const a=active.getBoundingClientRect(),m=menu.getBoundingClientRect();if(a.bottom>m.bottom)menu.scrollTop+=a.bottom-m.bottom+8;else if(a.top<m.top)menu.scrollTop-=m.top-a.top+8;}}};
  const css=document.createElement('style');css.textContent=`
    #sidebar{position:fixed;inset:0 auto 0 0;width:260px;height:100vh;height:100dvh;max-height:100dvh;overflow:hidden;display:flex;flex-direction:column;z-index:30;padding:20px 13px 15px;box-shadow:none;align-self:start}
    #shell{grid-template-columns:260px minmax(0,1fr)}#shell>main{grid-column:2;min-width:0}
    #sidebar .brand{position:relative;flex:0 0 auto;padding:0 10px 14px}#sidebar .brand small{color:#e5b55f;letter-spacing:1.3px}#sidebar .brand>span{display:block;line-height:1.45}#sidebar .brand .cap22-tagline{margin-top:7px;font-size:10px;color:#e5b55f}#sidebar .personal-signature{margin-top:10px}
    #sidebar #nav,#sidebar .cap22-results{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#668092 transparent;padding-right:3px}
    #sidebar [hidden]{display:none!important}#sidebar .sidefoot{flex:0 0 auto;margin-top:8px;padding:8px 10px 0;border-top:1px solid #ffffff20;font-size:10px}
    #sidebar .cap22-search{flex:0 0 auto;padding:11px 3px 3px}#sidebar .cap22-field{display:flex;align-items:center;gap:4px;border:1px solid #748d9f;border-radius:8px;background:#1d3a53;padding:0 5px 0 0}#sidebar .cap22-field:focus-within{outline:2px solid #e5b55f;outline-offset:2px}
    #sidebar #cap22-query{flex:1;min-width:0;width:100%;border:0;background:transparent;color:#fff;padding:10px;font-size:13px;border-radius:8px;outline:none}#sidebar #cap22-query::placeholder{color:#b5c8d6}#sidebar #cap22-query::-webkit-search-cancel-button{display:none}
    #sidebar .cap22-clear,#sidebar .cap22-close{background:transparent;color:#e5b55f;font-size:23px;line-height:1;padding:5px 8px;min-width:30px}#sidebar .cap22-close{display:none;position:absolute;top:-3px;right:-5px}#sidebar .cap22-count{color:#b5c8d6;font-size:11px;margin:3px 2px 0;min-height:0}#sidebar .cap22-count:empty{display:none}
    #sidebar .cap22-result-heading{padding:9px 10px 2px;font-size:10px;color:#e5b55f;text-transform:uppercase;letter-spacing:.7px}#sidebar .cap22-empty{padding:10px;color:#b5c8d6;font-size:13px}
    #sidebar .cap-nav-group:first-child{margin-top:5px}#sidebar .cap-menu-panel>button,#sidebar .cap22-results>button{min-height:40px;line-height:1.4;overflow-wrap:anywhere}
    .cap22-overlay{position:fixed;inset:0;background:#0b1c2bcc;z-index:29}.cap22-overlay[hidden]{display:none!important}
    @media(min-width:901px){#mobilemenu{display:none}}
    @media(max-width:900px){#shell{display:block}#shell>main{width:100%;min-width:0}#sidebar{display:none;width:min(320px,calc(100vw - 24px));height:100vh;height:100dvh;max-height:100dvh;padding:18px 13px 12px;box-shadow:8px 0 25px #0003}#sidebar.open{display:flex;top:0;height:100vh;height:100dvh}#sidebar .cap22-close{display:block}#sidebar .brand{padding-right:32px}#mobilemenu{display:inline-block}body.cap22-menu-open{overflow:hidden}#shell>main>header{position:sticky;top:0;z-index:15;padding:10px 16px}#content{padding:20px 16px 40px}.headright{display:none}.filters{grid-template-columns:1fr}.stats{grid-template-columns:repeat(2,minmax(0,1fr))}}
    @media(max-width:500px){#content .grid{grid-template-columns:minmax(0,1fr)}#content .stats{gap:8px}#content .stat{padding:12px}#content .stat b{font-size:23px;overflow-wrap:anywhere}#content .panel{padding:15px}#content .hero{padding:18px}#content .hero h1{font-size:24px}#content .barrow{gap:6px;grid-template-columns:minmax(90px,1fr) minmax(30px,1fr) 48px}}
    @media(max-height:520px){#sidebar .brand{padding-bottom:6px}#sidebar .brand .cap22-tagline,#sidebar .sidefoot{display:none}#sidebar .brand>span{font-size:11px}#sidebar .personal-signature{margin-top:5px}#sidebar .cap22-search{padding-top:5px}}
    @media print{#sidebar,.cap22-overlay,#mobilemenu{display:none!important}#shell{display:block}#shell>main{width:100%}#shell>main>header{display:none!important}}
  `;document.head.append(css);
  const foot=sidebar.querySelector('.sidefoot');if(foot?.firstChild?.nodeType===3)foot.firstChild.nodeValue=foot.firstChild.nodeValue.replace('Édition 2.1','Édition 2.2');
  if(window.capV2?.info)window.capV2.info.version='2.2';window.capAccordion.version='2.2';window.capNavigation22={version:'2.2'};nav();
})();
