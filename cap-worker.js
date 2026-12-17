/* Adaptateur CAP Français, 17 décembre 2026. Licence GPL-3.0-only.
   Moteur Grammalecte 2.3.0 (Olivier R.), sources JS non modifiées.
   Voir README.txt, COPYING.txt et NOTICE-CAP.txt. */
'use strict';
importScripts('graphspell/helpers.js','graphspell/str_transform.js','graphspell/char_player.js','graphspell/lexgraph_fr.js','graphspell/ibdawg.js','graphspell/spellchecker.js','text.js','graphspell/tokenizer.js','fr/conj.js','fr/mfsp.js','fr/phonet.js','fr/thesaurus.js','fr/cregex.js','fr/gc_options.js','fr/gc_functions.js','fr/gc_rules.js','fr/gc_rules_graph.js','fr/gc_engine.js');
let spell;
function init(){
 if(spell)return;
 const base=new URL('.',self.location.href).href;
 const data=n=>{const x=helpers.loadFile(base+'fr/'+n);if(!x)throw Error('Ressource manquante : '+n);return x;};
 conj.init(data('conj_data.json'));phonet.init(data('phonet_data.json'));mfsp.init(data('mfsp_data.json'));
 thesaurus.init(data('thesaurus1_data.json'),data('thesaurus2_data.json'));
 gc_engine.load('JavaScript','aHSL',base+'graphspell/_dictionaries');
 const s=gc_engine.getSpellChecker();if(!s||!s.oMainDic||!gc_engine.oTokenizer)throw Error('Initialisation du dictionnaire impossible.');spell=s;
}
self.onmessage=e=>{const {id,text}=e.data;try{
 if(typeof text!=='string'||text.length>12000)throw Error('Texte invalide ou trop long (12 000 caractères maximum).');
 init();let offset=0;const issues=[];
 for(const line of text.split('\n')){
  if(line.trim()){
   const gr=gc_engine.parse(line,'FR',false,null,false);
   for(const g of gr){if(g.nStart>=0&&g.nEnd>=g.nStart&&g.nEnd<=line.length)issues.push({start:offset+g.nStart,end:offset+g.nEnd,kind:['typo','apos','esp','tab','nbsp','virg','poncfin','maj','liga','mapos'].includes(g.sType)?'Typographie':'Grammaire',message:g.sMessage,suggestions:[...new Set(g.aSuggestions||[])].slice(0,8),rule:g.sRuleId});}
   for(const s of spell.parseParagraph(line)){
    const suggestions=[];for(const batch of spell.suggest(s.sValue,5))suggestions.push(...batch);
    issues.push({start:offset+s.nStart,end:offset+s.nEnd,kind:'Orthographe',message:'Mot non reconnu par le dictionnaire. Vérifiez le contexte, les noms propres et les sigles.',suggestions:[...new Set(suggestions)].slice(0,8),rule:'SPELL'});
   }
  }offset+=line.length+1;
 }
 issues.sort((a,b)=>a.start-b.start||a.end-b.end);self.postMessage({id,issues,version:gc_engine.version});
}catch(err){self.postMessage({id,error:String(err.message||err)});}};
