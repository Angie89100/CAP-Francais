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
  const bank = Object.entries(groups).flatMap(([domain, rows]) => rows.map(([parts, faults, correction, rule]) => ({domain, parts:parts.split('|'), faults, correction, rule})));
  const title = 'Évaluation CAP – 1 000 points';
  const id = 'capEvaluation';
  const level = n => n >= 900 ? 'Expert' : n >= 700 ? 'Administratif supérieur' : n >= 500 ? 'Professionnel' : n >= 300 ? 'Technique' : 'Fondamentaux';
  const score = (hits, total) => Math.round(1000 * hits / total);
  const same = (a,b) => Array.isArray(a) && a.length === b.length && b.every(i => a.includes(i));
  let session = null, clock = null;
  const stop = () => { clearInterval(clock); clock = null; };
  const histories = () => state.history.filter(h => h.title === title && h.total === bank.length);
  function menu() {
    const h = histories(), latest = h[0], best = h.length ? Math.max(...h.map(x => score(x.score,x.total))) : null;
    set(pageTitle('Positionnement indépendant',title,'Repérez tous les segments fautifs. Certaines phrases ne comportent aucune faute.')+`<div class="hero"><h2>Mesurez votre maîtrise du français professionnel</h2><p>50 phrases originales · 30 minutes · 20 points par phrase entièrement correcte. Pas de pénalité négative. Correction après la dernière question.</p>${button('Commencer l’évaluation',"window.capEval.start()")}</div><div class="stats"><div class="stat"><b>${latest?score(latest.score,latest.total):'—'}</b><span>Dernier score / 1 000</span></div><div class="stat"><b>${best===null?'—':best}</b><span>Meilleur score / 1 000</span></div><div class="stat"><b>${h.length}</b><span>Évaluations réalisées</span></div><div class="stat"><b>700</b><span>Objectif administratif indicatif</span></div></div><div class="panel"><h2>Barème interne</h2><p>0–299 : Fondamentaux · 300–499 : Technique · 500–699 : Professionnel · 700–899 : Administratif supérieur · 900–1 000 : Expert.</p><p class="muted">Évaluation pédagogique non officielle, inspirée du principe de repérage des fautes et des seuils publics du Certificat Voltaire. Aucun lien avec cet organisme ; le score n’est ni équivalent ni prédictif de sa certification. La rédaction libre et le vocabulaire font l’objet d’autres activités du site.</p></div><div class="panel section"><h2>Historique</h2>${h.length?'<div class="tablewrap"><table><thead><tr><th>Date</th><th>Score</th><th>Niveau</th></tr></thead><tbody>'+h.map(x=>'<tr><td>'+E(x.date)+'</td><td>'+score(x.score,x.total)+' / 1 000</td><td>'+level(score(x.score,x.total))+'</td></tr>').join('')+'</tbody></table></div>':'<p>Aucune évaluation terminée.</p>'}<p class="muted">Les mêmes 50 phrases sont mélangées à chaque passage. Une progression peut donc refléter aussi leur mémorisation. Historique conservé avec les autres résultats CAP Français.</p></div>`);
  }
  function start() {
    stop(); session={qs:shuffle(bank), answers:[], index:0, selected:[], noFault:false, end:Date.now()+30*60000, finished:false};
    render(); clock=setInterval(tick,250);
  }
  function tick() {
    if (!session || session.finished) return;
    const left=Math.max(0,Math.ceil((session.end-Date.now())/1000)), el=document.getElementById('capEvalClock');
    if(el) el.textContent=String(Math.floor(left/60)).padStart(2,'0')+':'+String(left%60).padStart(2,'0');
    if(!left) finish();
  }
  function render() {
    const s=session, q=s.qs[s.index];
    set(`<div class="quiz"><div class="spread"><div><div class="eyebrow">${E(title)}</div><h2>Phrase ${s.index+1} / ${s.qs.length}</h2></div><span class="chip" id="capEvalClock">30:00</span>${button('Quitter',"go('capEvaluation')",'secondary')}</div>${progress(pct(s.index,s.qs.length))}<div class="panel"><p>Choisissez tous les segments contenant une faute, ou « Aucune faute ».</p><div class="row" style="margin:20px 0">${q.parts.map((p,i)=>`<button class="${s.selected.includes(i)?'':'secondary'}" aria-pressed="${s.selected.includes(i)}" onclick="window.capEval.select(${i})" style="font-size:18px">${E(p)}</button>`).join('')}</div><button class="option ${s.noFault?'selected':''}" aria-pressed="${s.noFault}" onclick="window.capEval.none()">Aucune faute</button><div class="row section"><button ${!s.noFault&&!s.selected.length?'disabled':''} onclick="window.capEval.next(false)">Valider</button>${button('Passer sans répondre','window.capEval.next(true)','secondary')}</div></div></div>`); tick();
  }
  function select(i) { if(!session||session.finished)return; const s=session;s.noFault=false;s.selected=s.selected.includes(i)?s.selected.filter(x=>x!==i):[...s.selected,i];render(); }
  function none() { if(!session||session.finished)return;session.selected=[];session.noFault=true;render(); }
  function next(skip) { const s=session;if(!s||s.finished)return;if(Date.now()>=s.end){finish();return}if(!skip&&!s.noFault&&!s.selected.length)return;s.answers[s.index]=skip?null:[...s.selected];s.index++;s.selected=[];s.noFault=false;if(s.index>=s.qs.length)finish();else render(); }
  function finish() {
    const s=session;if(!s||s.finished)return;s.finished=true;stop();
    const correct=s.qs.map((q,i)=>same(s.answers[i],q.faults)), hits=correct.filter(Boolean).length, total=s.qs.length, points=score(hits,total), answered=s.answers.filter(Array.isArray).length;
    const stats=Object.keys(groups).map(domain=>({domain,total:s.qs.filter(q=>q.domain===domain).length,hits:s.qs.filter((q,i)=>q.domain===domain&&correct[i]).length}));
    state.history.unshift({title,date:day(),score:hits,total,answered});state.history=state.history.slice(0,200);save();
    const weakest=[...stats].sort((a,b)=>a.hits/a.total-b.hits/b.total).filter(x=>x.hits<x.total).slice(0,2);
    set(pageTitle('Bilan individuel',title,'Score pédagogique et correction détaillée.')+`<div class="panel"><div class="bigscore">${points} / 1 000</div><h2>${level(points)}</h2>${progress(points/10)}<p>${hits} phrases correctes sur ${total} · ${answered} réponses · ${total-answered} non répondues.</p><p>${points>=700?'Objectif indicatif de 700 points atteint.':'Encore '+(700-points)+' points pour atteindre l’objectif indicatif de 700.'}</p><p class="muted">Score interne, non assimilable au résultat officiel du Certificat Voltaire.</p><div class="row">${button('Historique et nouvel essai',"go('capEvaluation')")}${button('Imprimer mon bilan','window.print()','secondary')}</div></div><div class="panel section"><h2>Résultats par compétence</h2>${stats.map(x=>`<div class="barrow"><span>${E(x.domain)}</span>${progress(pct(x.hits,x.total))}<strong>${x.hits*20}/200</strong></div>`).join('')}<h3>Priorités de révision</h3><p>${weakest.length?weakest.map(x=>E(x.domain)).join(' · '):'Tous les domaines sont réussis sur cette série.'}</p><div class="row">${button('Cours et fiches',"go('lessons')",'secondary')}${button('Méthode J',"go('capMethodeJ')",'secondary')}${button('Révisions automatiques',"go('capRepetition')",'secondary')}</div></div><div class="panel section"><h2>Correction complète</h2>${s.qs.map((q,i)=>`<div class="erroritem"><span class="${correct[i]?'right':'wrongtext'}"><strong>${correct[i]?'✓ +20':'✗ 0'} points</strong></span> ${tag(q.domain)}<p>${q.parts.map((p,j)=>q.faults.includes(j)?'<span class="wordbad">'+E(p)+'</span>':E(p)).join(' ')}</p><p class="muted">Votre réponse : ${!Array.isArray(s.answers[i])?'Non répondue':s.answers[i].length?s.answers[i].map(j=>E(q.parts[j])).join(' / '):'Aucune faute'}</p><strong>${E(q.correction)}</strong><br>${E(q.rule)}</div>`).join('')}</div>`);window.scrollTo(0,0);
  }
  const previousGo=go;
  go=function(v){if(session&&!session.finished){if(!confirm('Quitter l’évaluation en cours ? Le résultat ne sera pas enregistré.'))return;session=null;}stop();if(v!==id)return previousGo(v);clearInterval(timer);timer=null;stopDict();view=v;nav();document.querySelector('#sidebar').classList.remove('open');menu();window.scrollTo(0,0);};
  const group=NAV.find(g=>g[0]==='Mise en pratique')||NAV[0]; const examIndex=group[1].findIndex(x=>x[0]==='exam');group[1].splice(examIndex+1,0,[id,'◎','Évaluation / 1 000']);
  window.capEval={start,select,none,next};
  nav();
})();
