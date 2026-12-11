
/* Cap Français - Angélique BOULLE - Projet personnel */
(() => {
"use strict";

const exercices = [
[1,"Accueil des familles",
"Nous accusons réçeption de votre demande. Les documents nécessaire son disponibles.",
"Nous accusons réception de votre demande. Les documents nécessaires sont disponibles.",
"Réception : pas de cédille devant e. Nécessaires : accord au pluriel. Sont : verbe être."],

[1,"Inscriptions scolaires",
"Les inscriptions débute lundi. Chaque famille doivent fournir un justificatif récente.",
"Les inscriptions débutent lundi. Chaque famille doit fournir un justificatif récent.",
"Accord du sujet et du verbe. Justificatif est masculin."],

[1,"Restauration scolaire",
"Votre réservation à été enregistré. Les repas sont facturé.",
"Votre réservation a été enregistrée. Les repas sont facturés.",
"A : auxiliaire avoir. Accord des participes passés avec être."],

[1,"Organisation du service",
"Les agents dispose des informations utile. Merci de vérifié vos horaires.",
"Les agents disposent des informations utiles. Merci de vérifier vos horaires.",
"Accords au pluriel. Après de, employer l’infinitif."],

[2,"Réponse à une famille",
"Les pièces que vous avez transmis ont été enregistré. Nous restons a votre disposition.",
"Les pièces que vous avez transmises ont été enregistrées. Nous restons à votre disposition.",
"Accord avec le COD placé avant avoir. Accord avec être. À est une préposition."],

[2,"Courriel à la direction",
"A la suite de notre entretien, je vous transmet les documents que j’ai préparé.",
"À la suite de notre entretien, je vous transmets les documents que j’ai préparés.",
"Accent sur À. Je transmets prend un s. Accord avec le COD documents placé avant."],

[2,"Compte rendu de réunion",
"Les responsables se sont réunis afin d’organisé les prochaines échéance. Les décisions seront intégré au tableau.",
"Les responsables se sont réunis afin d’organiser les prochaines échéances. Les décisions seront intégrées au tableau.",
"Infinitif après afin de. Accords au féminin pluriel."],

[2,"Ressources humaines",
"Les demandes de remplacement ont été recensé. Les horaires leurs seront communiquer.",
"Les demandes de remplacement ont été recensées. Les horaires leur seront communiqués.",
"Accord avec être. Le pronom leur est invariable."],

[3,"Pilotage budgétaire",
"Les dépenses engagé ont été rapproché des crédits ouverts. Les anomalies que nous avons relevé nécessite une analyse.",
"Les dépenses engagées ont été rapprochées des crédits ouverts. Les anomalies que nous avons relevées nécessitent une analyse.",
"Accords avec dépenses. Accord avec le COD anomalies placé avant. Verbe au pluriel."],

[3,"Note administrative",
"Bien que les délais sont contraints, il faut que les procédures soient harmonisé avant d’être diffuser.",
"Bien que les délais soient contraints, il faut que les procédures soient harmonisées avant d’être diffusées.",
"Bien que commande le subjonctif. Accord des participes passés avec procédures."],

[3,"Management",
"Les agentes se sont parlées. Elles se sont réparties les tâches. Les informations qu’elles se sont transmis sont utiles.",
"Les agentes se sont parlé. Elles se sont réparti les tâches. Les informations qu’elles se sont transmises sont utiles.",
"Parler à quelqu’un : pas d’accord. Réparti : COD après. Transmises : COD avant."],

[3,"Préparation au concours B",
"Si les agents disposaient d’un outil partagé, ils pourront mieux coordonner leurs activités. Les indicateurs retenu devront être actualiser.",
"Si les agents disposaient d’un outil partagé, ils pourraient mieux coordonner leurs activités. Les indicateurs retenus devront être actualisés.",
"Si + imparfait : conditionnel présent. Accords au masculin pluriel."]
];

const niveaux = {
1:"Fondamentaux",
2:"Consolidation",
3:"Perfectionnement"
};

const esc = s => String(s).replace(/[&<>"']/g,c=>({
"&":"&amp;","<":"&lt;",">":"&gt;",
'"':"&quot;","'":"&#39;"
}[c]));

const cle = "cap-francais-textes-v1";
let resultats = [];
try {
resultats = JSON.parse(localStorage.getItem(cle)||"[]");
if(!Array.isArray(resultats)) resultats=[];
} catch(e){ resultats=[]; }

function bouton(texte,action){
return `<button class="secondary" data-ct="${action}">${esc(texte)}</button>`;
}

function afficherListe(){
set(pageTitle(
"Entraînement pratique",
"Textes à corriger",
"Repérez les fautes et améliorez vos écrits administratifs."
)+`
<div class="panel">
<h2>12 exercices progressifs</h2>
<p>Orthographe, grammaire, conjugaison et accords.</p>
<p>${resultats.length} tentative(s) enregistrée(s).</p>
${bouton("Exporter mes résultats","export")}
</div>
`+[1,2,3].map(n=>`
<div class="section">
<h2>${niveaux[n]}</h2>
<div class="grid">
${exercices.map((x,i)=>({x,i}))
.filter(o=>o.x[0]===n)
.map(({x,i})=>`
<div class="panel">
<h3>${esc(x[1])}</h3>
<p>${resultats.some(r=>r.id===i)?"Déjà réalisé":"À réaliser"}</p>
${bouton("Commencer","open:"+i)}
</div>`).join("")}
</div></div>`).join(""));
}

function ouvrir(i){
const x=exercices[i];
set(bouton("← Tous les exercices","list")+
`<div class="section">
${pageTitle(niveaux[x[0]],x[1],"Corrigez les fautes sans modifier le sens.")}
</div>
<div class="panel">
<h2>Texte à corriger</h2>
<div class="model">${esc(x[2])}</div>
</div>
<div class="panel section">
<h2>Votre correction</h2>
<textarea id="ctinput" spellcheck="false"
style="min-height:200px">${esc(x[2])}</textarea>
<div class="row section">
${bouton("Vérifier ma correction","grade:"+i)}
${bouton("Afficher le corrigé","model:"+i)}
${bouton("Recommencer","open:"+i)}
</div>
<div id="ctresult"></div>
</div>`);
}

function corrige(i){
const x=exercices[i];
return `<div class="section">
<h3>Texte corrigé</h3>
<div class="model">${esc(x[3])}</div>
<h3>Explications grammaticales</h3>
<p>${esc(x[4])}</p>
</div>`;
}

function tokens(s){
return s.normalize("NFC").replace(/[’‘]/g,"'")
.match(/[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*|[^\s]/gu)||[];
}

function verifier(i){
const v=document.querySelector("#ctinput").value.trim();
const out=document.querySelector("#ctresult");
if(!v||v.length>3000){
out.textContent="Saisissez un texte de 1 à 3 000 caractères.";
return;
}
const a=tokens(exercices[i][3]);
const b=tokens(v);
const r=align(a,b);
const score=Math.max(0,Math.round((a.length-r.distance)*100/a.length));
resultats.unshift({
id:i,
titre:exercices[i][1],
date:new Date().toLocaleDateString("fr-FR"),
score
});
resultats=resultats.slice(0,200);
try {
localStorage.setItem(cle,JSON.stringify(resultats));
}catch(e){}

out.innerHTML=`<div class="feedback section">
<h2>${score} % de conformité</h2>
<p>${r.distance} différence(s) avec le texte de référence.</p>
<p>Ce résultat compare les textes et ne constitue pas une note officielle de français.</p>
<p>${r.out.map(x=>
x.type==="ok"?
`<span class="wordgood">${esc(x.ref)}</span>`:
x.type==="replace"?
`<span class="wordbad">${esc(x.user)} → ${esc(x.ref)}</span>`:
x.type==="miss"?
`<span class="wordmiss">[Ajouter : ${esc(x.ref)}]</span>`:
`<span class="wordbad">${esc(x.user)} (en trop)</span>`
).join(" ")}</p>
${corrige(i)}
</div>`;
}

function exporter(){
const rows=[
["Date","Exercice","Conformité (%)"],
...resultats.map(r=>[r.date,r.titre,r.score])
];
dl("cap-francais-corrections.csv",
"\ufeff"+rows.map(r=>r.map(x=>
'"'+String(x).replace(/"/g,'""')+'"'
).join(";")).join("\n"),
"text/csv;charset=utf-8");
}

const ancienGo=go;

go=function(v){
if(v!=="textCorrection")return ancienGo(v);
clearInterval(timer);
timer=null;
stopDict();
view="textCorrection";
nav();
document.querySelector("#sidebar").classList.remove("open");
afficherListe();
window.scrollTo(0,0);
};

const groupe=NAV.find(x=>x[0]==="Mise en pratique");

if(groupe&&!groupe[1].some(x=>x[0]==="textCorrection")){
const position=groupe[1].findIndex(x=>x[0]==="writing");
groupe[1].splice(position+1,0,
["textCorrection","✓","Textes à corriger"]);
}

document.querySelector("#content").addEventListener("click",e=>{
const el=e.target.closest("[data-ct]");
if(!el)return;
const [action,param]=el.dataset.ct.split(":");
const i=Number(param);
if(action==="list")afficherListe();
else if(action==="open")ouvrir(i);
else if(action==="grade")verifier(i);
else if(action==="model"){
document.querySelector("#ctresult").innerHTML=corrige(i);
}
else if(action==="export")exporter();
});

nav();
})();
