/* =========================================================
   app.js — routeur, i18n, moteur Markdown + LaTeX (KaTeX)
   KaTeX (maths), TikZJax (figures), Lucide (icônes) et Highlight.js (code)
   sont chargés depuis index.html.
   ========================================================= */
(function(){
'use strict';

const S = window.SITE;
const main = document.getElementById('main');
if(!S){ main.innerHTML = '<div class="wrap"><p class="noscript">content.js n’a pas pu être chargé. Vérifiez que index.html, styles.css, app.js et content.js sont dans le même dossier.</p></div>'; return; }

/* =========================================================
   1. i18n — libellés d’interface
   ========================================================= */
const UI = {
fr:{
  code:'fr', locale:'fr-FR', other:'en',
  nav:{home:'Accueil',projects:'Projets',articles:'Articles',problems:'Problèmes',contact:'Contact'},
  crumbHome:'Accueil',
  n:{project:n=>n+(n>1?' projets':' projet'),article:n=>n+(n>1?' articles':' article'),
     problem:n=>n+(n>1?' problèmes':' problème'),category:n=>n+(n>1?' catégories':' catégorie')},
  readTime:n=>n+' min de lecture',
  home:{recent:'Ajouté récemment',kinds:{article:'Article',problem:'Problème',project:'Projet'},
    edu:'Formation',skills:'Compétences',elsewhere:'Ailleurs',
    sub:'Élève-ingénieur à l’<a href="https://www.polytechnique.edu" target="_blank" rel="noopener">École Polytechnique</a>',
    contact:'Contact :',cv:'CV',email:'Email',
    seeking:'<b>Recherche de stage</b> · 3 mois en machine learning ou finance quantitative, entre juin et septembre 2027. N’hésitez pas à <a href="mailto:{email}">me contacter</a>.',
    news:'actualités',newArticle:'nouvel article :',newProblem:'nouveau problème :',
    projectsH:'projets',articlesH:'articles',problemsH:'problèmes',eduH:'formation',skillsH:'compétences',
    allProjects:'tous les projets',allArticles:'tous les articles',allProblems:'tous les problèmes',
    eduCols:['Établissement','Années','Détail'],
    top:'↑ Haut de page',theme:['Passer en thème clair','Passer en thème sombre'],
    doors:[
      'Les projets que j’ai réalisés, que ce soit pour les cours, parce que les outils n’existaient pas… ou simplement par curiosité. Parce qu’on apprend par la pratique !',
      'Des articles que j’écris sur ce que je trouve fascinant. Ils sont rangés par domaine : mathématiques, informatique, finance et physique.',
      'Une compilation des plus beaux exercices que j’ai rencontrés. Venez vous casser la tête sur des exercices pas toujours faciles !']},
  projects:{h1:'Projets',lead:'Vous trouverez ici une liste des projets que j’ai réalisés. Ces projets ont parfois été menés pour les cours, mais plus souvent ils l’ont été pour répondre à des besoins personnels. Vous trouverez pour la plupart des projets la motivation du projet, les fonctionnalités du produit final, les problèmes rencontrés et ce que j’ai appris lors de sa conception.<br><br>Comme la plupart des projets sont en libre accès sur mon GitHub, amusez-vous à les installer et à jouer avec !',
    sheet:'Fiche technique',links:'Liens',stack:'Techniques',prev:'Projet précédent',next:'Projet suivant'},
  articles:{h1:'Articles',lead:n=>'“Study hard what interests you the most in the most undisciplined, irreverent and original manner possible.” Feynman<br><br>Il y a actuellement '+n+' articles : bonne lecture !',
    allCats:'Toutes les catégories',prev:'Article précédent',next:'Article suivant'},
  problems:{h1:'Problèmes',lead:'Vous trouverez ici un recueil de problèmes et d’exercices, parmi les plus élégants et surprenants que j’ai rencontrés au cours de ma scolarité et de mes lectures personnelles.<br><br>Chacun vient avec un indice, puis une solution détaillée. Mais prenez le temps de chercher une solution, une piste tout du moins, pour que le problème vous soit utile et que vous en perceviez l’élégance. Mais surtout, prenez du plaisir à réfléchir à ces jolis problèmes… en somme, amusez-vous.',
    domain:'Domaine',theme:'Thème',search:'Rechercher un mot, un thème, un identifiant…',clear:'Effacer la recherche',
    results:(n,t)=>n+(n>1?' problèmes':' problème')+' sur '+t,none:'aucun résultat',reset:'Réinitialiser',
    empty:'Aucun problème ne correspond. Les filtres se cumulent : un problème doit porter <em>tous</em> les tags sélectionnés.',
    showAll:'Tout afficher',hint:'Indice',solution:'Solution complète',written:'rédigé le',
    difficulty:n=>'Difficulté '+n+' sur 3',all:'Tous les problèmes',prev:'Précédent',next:'Suivant'},
  contact:{h1:'Contact',
    lead:'Je suis à la recherche d\'un stage de trois mois en machine learning et finance quantitative entre juin 2027 et septembre 2027.',
    p:['N\'hésitez pas à me contacter pour toute question.'],
    copy:'Copier l’adresse',copied:'Copié',copyFail:'Copie impossible',
    elsewhere:'Ailleurs',recent:'Projets récents',avail:'Disponibilité',
    rows:[['Stage','À partir de juin 2027'],['Sujets','Intelligence Artificielle, Finance Quantitative'],['Lieu','France ou à l’étranger']]},
  nf:{eyebrow:'Erreur 404',h1:'Cette page n’existe pas',
    lead:'Le lien est peut-être ancien, ou l’adresse comporte une faute. Les sections du site sont accessibles depuis le menu.'},
  foot:{about:'Antoine THEOBALD--ROSA — Paris.',updated:'Dernière mise à jour : décembre 2026.'},
  pending:null,
  langLabel:'Passer en anglais'
},
en:{
  code:'en', locale:'en-GB', other:'fr',
  nav:{home:'Home',projects:'Projects',articles:'Articles',problems:'Problems',contact:'Contact'},
  crumbHome:'Home',
  n:{project:n=>n+' project'+(n>1?'s':''),article:n=>n+' article'+(n>1?'s':''),
     problem:n=>n+' problem'+(n>1?'s':''),category:n=>n+' categor'+(n>1?'ies':'y')},
  readTime:n=>n+' min read',
  home:{recent:'Recently added',kinds:{article:'Article',problem:'Problem',project:'Project'},
    edu:'Education',skills:'Skills',elsewhere:'Elsewhere',
    sub:'Engineering student at <a href="https://www.polytechnique.edu" target="_blank" rel="noopener">École Polytechnique</a>',
    contact:'Contact:',cv:'CV',email:'Email',
    seeking:'<b>Looking for an internship</b> · 3 months in machine learning or quantitative finance, between June and September 2027. Feel free to <a href="mailto:{email}">reach me</a>.',
    news:'news',newArticle:'new article:',newProblem:'new problem:',
    projectsH:'projects',articlesH:'articles',problemsH:'problems',eduH:'education',skillsH:'skills',
    allProjects:'all projects',allArticles:'all articles',allProblems:'all problems',
    eduCols:['School','Years','Details'],
    top:'↑ Back to top',theme:['Switch to light mode','Switch to dark mode'],
    doors: [
      "Projects I built for classes, for my own use, or just out of curiosity. I learn by building things.",
      "Articles about topics I find interesting, grouped into mathematics, computer science, finance and physics.",
      "Some of my favourite problems. Give them a try: a few are quite challenging!"
    ]},
  projects:{h1:'Projects',lead:'These are projects I built for classes or to solve problems of my own. I explain what I wanted to do, how the project works, what went wrong and what I learned.<br><br>Most are on GitHub. Feel free to download them and try them out.',
    sheet:'Tech sheet',links:'Links',stack:'Stack',prev:'Previous project',next:'Next project'},
  articles:{h1:'Articles',lead:n=>'“Study hard what interests you the most in the most undisciplined, irreverent and original manner possible.” Feynman<br><br>There are currently '+n+' articles: happy reading!',
    allCats:'All categories',prev:'Previous article',next:'Next article'},
  problems:{h1:'Problems',lead:'These are problems I enjoyed during my studies or found in my own reading.<br><br>Each has a hint and a full solution. Try working on it before opening either: even finding a starting point makes the solution more rewarding. Above all, have fun!',
    domain:'Field',theme:'Topic',search:'Search a word, a topic, an identifier…',clear:'Clear search',
    results:(n,t)=>n+' of '+t+' problem'+(t>1?'s':''),none:'no result',reset:'Reset',
    empty:'No problem matches. Filters combine: a problem must carry <em>all</em> selected tags.',
    showAll:'Show all',hint:'Hint',solution:'Full solution',written:'written on',
    difficulty:n=>'Difficulty '+n+' out of 3',all:'All problems',prev:'Previous',next:'Next'},
  contact:{h1:'Contact',
    lead:'I am looking for a three-month internship in machine learning and quantitative finance between June and September 2027.',
    p:['Feel free to get in touch if you have any questions.'],
    copy:'Copy address',copied:'Copied',copyFail:'Copy failed',
    elsewhere:'Elsewhere',recent:'Recent projects',avail:'Availability',
    rows:[['Internship','From June 2027'],['Topics','Artificial Intelligence, Finance'],['Location','Anywhere']]},
  nf:{eyebrow:'Error 404',h1:'This page does not exist',
    lead:'The link may be old, or the address has a typo. All sections are reachable from the menu.'},
  foot:{about:'Antoine THEOBALD--ROSA — Paris.',updated:'Last updated: December 2026.'},
  pending:'Pas encore traduit / Not translated yet: the text below is in French.',
  langLabel:'Switch to French'
}};

let LANG = (function(){
  try{
    const saved = localStorage.getItem('lang');
    if(saved === 'fr' || saved === 'en') return saved;
  }catch(e){ /* Le choix reste utilisable sans stockage navigateur. */ }
  return (navigator.language || 'fr').toLowerCase().startsWith('en') ? 'en' : 'fr';
})();
const T = () => UI[LANG];

/* Champ localisé : accepte une string, ou un objet {fr, en}. */
function loc(v){
  if(v == null) return '';
  if(typeof v === 'string') return v;
  return v[LANG] != null ? v[LANG] : v.fr;
}
/* Objet localisé avec repli champ par champ sur le français. */
function pick(o){ return Object.assign({}, o.fr, o[LANG] || {}); }
function isPending(o, field){ return LANG !== 'fr' && !(o[LANG] && o[LANG][field]); }

const tagLabel = id => (S.tags[id] ? loc(S.tags[id]) : id);
const catOf = id => S.cats.find(c => c.id === id);
const artsOf = id => S.articles.filter(a => a.cat === id).sort((a,b) => b.date.localeCompare(a.date));
const fmtDate = iso => new Date(iso + 'T12:00:00').toLocaleDateString(T().locale, {day:'numeric', month:'long', year:'numeric'});

/* =========================================================
   2. Moteur Markdown + LaTeX
   ========================================================= */
const esc = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');

/* Blocs TikZ extraits du Markdown, remplis par md(), consommés par mountTikz(). */
let TIKZ = [];

function tex(src, display){
  const clean = src.trim();
  if(window.katex){
    try{
      return katex.renderToString(clean, {
        displayMode: !!display, 
        throwOnError: false, 
        strict: false,
        macros: {
          '\\R': '\\mathbb{R}',
          '\\N': '\\mathbb{N}',
          '\\Z': '\\mathbb{Z}',
          '\\eps': '\\varepsilon',
          // Ajout des nouvelles macros avec argument (#1)
          '\\par': '\\left( #1 \\right)',
          '\\abs': '\\left| #1 \\right|',
          '\\norm': '\\left\\| #1 \\right\\|' 
        }
      });
    }catch(e){ /* tombe dans le repli */ }
  }
  return '<span class="tex-fallback' + (display ? ' tex-fallback--block' : '') + '">' + esc(clean) + '</span>';
}

/* Rendu en ligne : maths, gras, italique, code, liens. */
function inline(src){
  const m = [];
  let s = String(src).replace(/\\`/g, '`');
  s = s.replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => { m.push([t, true]); return '\u0001' + (m.length-1) + '\u0001'; });
  s = s.replace(/\$([^$\n]+?)\$/g,   (_, t) => { m.push([t, false]); return '\u0001' + (m.length-1) + '\u0001'; });
  s = s.replace(/`([^`]+)`/g, (_, c) => '<code>' + esc(c) + '</code>');
  s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  s = s.replace(/(^|[^*])\*([^*\n]+)\*/g, '$1<em>$2</em>');
  s = s.replace(/!\[([^\]]*)\]\(([^)\s]+)\)/g, (_, alt, src) =>
    '<img src="' + esc(src) + '" alt="' + esc(alt) + '" loading="lazy">'
  );
  s = s.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, href) =>
    '<a href="' + href + '"' + (/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '') + '>' + txt + '</a>');
  return s.replace(/\u0001(\d+)\u0001/g, (_, i) => tex(m[+i][0], m[+i][1]));
}


/* Rendu bloc : titres, listes, citations, code, figures, maths centrées. */
function md(src){
  if(!src) return '';
  let s = String(src).replace(/\r/g, '').replace(/\\`/g, '`');
   /* TikZ : ~~~tikz Légende optionnelle … ~~~   (1re ligne « %libs a,b » = librairies) */
  s = s.replace(/(?:```|~~~)[ \t]*tikz[ \t]*([^\n]*)\n([\s\S]*?)(?:```|~~~)/g, (_, cap, body) => {
    let libs = '';
    body = body.replace(/^\s*%libs[ \t]+([^\n]*)\n/, (_, l) => { libs = l.trim(); return ''; });
    TIKZ.push({ code: body.replace(/\s+$/, ''), cap: cap.trim(), libs: libs });
    return '\n\n\u0003' + (TIKZ.length - 1) + '\u0003\n\n';
  });
  const code = [];
  s = s.replace(/(?:```|~~~)[ \t]*([a-zA-Z0-9_-]*)[ \t]*\n([\s\S]*?)(?:```|~~~)/g, (_, lang, c) => {
    code.push({ lang: lang.trim(), src: c.replace(/\n$/, '') });
    return '\n\n\u0002' + (code.length - 1) + '\u0002\n\n';
  });

  const blocks = s.split(/\n{2,}/).map(b => b.trim()).filter(Boolean).map(b => {
    let mm;
    if((mm = b.match(/^\u0003(\d+)\u0003$/))){
      const t = TIKZ[+mm[1]];
      return '<figure class="tikz"><div class="tikz__slot" data-tikz="' + mm[1] + '"></div>' +
        (t.cap ? '<figcaption>' + inline(t.cap) + '</figcaption>' : '') + '</figure>';
    }
    if(/^<(div|ul|ol|table|figure|section|details|aside|pre|blockquote|iframe|h[1-6])\b/i.test(b)) return inline(b);
    if((mm = b.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      const src = mm[2];
      if(/^(https?:\/\/|\/|\.\/|\.\.\/)/.test(src)) {
        return '<figure><img src="' + esc(src) + '" alt="' + esc(mm[1]) + '">'
          + '<figcaption>' + inline(mm[1]) + '</figcaption></figure>';
      }
      if(/^fig:[a-z]+$/.test(src)) return figure(src.slice(4), inline(mm[1]));
    }
    if((mm = b.match(/^\u0002(\d+)\u0002$/))) {
      const it = code[+mm[1]];
      const cls = it.lang ? ' class="language-' + esc(it.lang) + '"' : '';
      return '<pre class="pre"><code' + cls + '>' + esc(it.src) + '</code></pre>';
    }
    if(/^###\s/.test(b))  return '<h3>' + inline(b.slice(4)) + '</h3>';
    if(/^##\s/.test(b))   return '<h2>' + inline(b.slice(3)) + '</h2>';
    if(/^>\s?/.test(b))   return '<blockquote>' + inline(b.replace(/^>\s?/gm, ' ').trim()) + '</blockquote>';
    if((mm = b.match(/^!\[([^\]]*)\]\((?:fig|thumb):([a-z]+)\)$/))) {
      return figure(mm[2], inline(mm[1]));
    }

    if((mm = b.match(/^!\[([^\]]*)\]\(([^)\s]+)\)$/))) {
      return '<figure><img src="' + esc(mm[2]) + '" alt="' + esc(mm[1]) + '" loading="lazy">' +
            '<figcaption>' + inline(mm[1]) + '</figcaption></figure>';
    }
    if(/^[-*]\s/.test(b)) return '<ul>' + listItems(b) + '</ul>';
    if(/^\d+[.)]\s/.test(b)) return '<ol>' + listItems(b) + '</ol>';
    if(/^\$\$[\s\S]+\$\$$/.test(b)) return tex(b.slice(2, -2), true);
    return '<p>' + inline(b) + '</p>';
  });
  return blocks.join('\n');
}
function listItems(block){
  const out = [];
  block.split('\n').forEach(line => {
    const m = line.match(/^\s*(?:[-*]|\d+[.)])\s+(.*)$/);
    if(m) out.push('<li>' + inline(m[1]) + '</li>');
    else if(out.length) out[out.length-1] = out[out.length-1].replace(/<\/li>$/, ' ' + inline(line.trim()) + '</li>');
  });
  return out.join('');
}
/* Titre nu, pour <title> et attributs */
const plain = s => String(s).replace(/\$[^$]*\$/g, '').replace(/[*`\\]/g, '').replace(/\s{2,}/g,' ').trim();

/* =========================================================
   3. Figures génératives (SVG déterministe, une par clé)
   ========================================================= */
const W = 168, H = 120;
const rng = seed => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };
const svg = inner => '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-hidden="true">' + inner + '</svg>';
const FIG = {
  dots(){ let o = '', r = rng(7);
    for(let y=0;y<7;y++) for(let x=0;x<10;x++){ const cx=14+x*15, cy=12+y*16, acc=r()>.82;
      o += '<circle cx="'+cx+'" cy="'+cy+'" r="'+(acc?3:1.6)+'" class="'+(acc?'fa':'fl')+'"/>'; }
    return svg(o + '<path d="M4 60 H164" class="l" stroke-width=".75" stroke-dasharray="2 4"/>'); },
  orbit(){ let o = '<circle cx="84" cy="60" r="4" class="fa"/>';
    [18,32,46].forEach(rr => { o += '<ellipse cx="84" cy="60" rx="'+(rr*1.5)+'" ry="'+rr+'" class="l" stroke-width=".8"/>'; });
    [[111,48],[46,69],[142,82],[22,42],[94,102]].forEach((p,i) =>
      o += '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="'+(i%2?2:2.8)+'" class="'+(i===0?'fa':'fl')+'"/>');
    return svg(o); },
  wave(){ let d='', a='';
    for(let x=0;x<=160;x+=2){ const y = 60 - 22*Math.sin(x/13)*Math.exp(-Math.pow((x-70)/60,2)) - 8*Math.sin(x/4.2);
      d += (x?'L':'M') + (x+4) + ' ' + y.toFixed(1) + ' '; }
    for(let x=0;x<=160;x+=2){ const y = 60 - 30*Math.exp(-Math.pow((x-52)/9,2)) - 19*Math.exp(-Math.pow((x-104)/7,2));
      a += (x?'L':'M') + (x+4) + ' ' + y.toFixed(1) + ' '; }
    return svg('<path d="M4 96 H164" class="l" stroke-width=".75"/><path d="'+d+'" class="l" stroke-width="1"/><path d="'+a+'" class="a" stroke-width="1.4"/>'); },
  tree(){ const o = [];
    const node = (x,y,r,acc) => o.push('<circle cx="'+x+'" cy="'+y+'" r="'+(r||2.6)+'" class="'+(acc?'fa':'fl')+'"/>');
    const edge = (a,b,c,d) => o.push('<path d="M'+a+' '+b+' L'+c+' '+d+'" class="l" stroke-width=".9"/>');
    [[84],[46,122],[26,66,102,142],[16,36,56,76,112,132]].forEach((row,i) =>
      row.forEach(x => node(x, 16+i*30, i===0?3.4:2.6, i===3)));
    edge(84,16,46,46); edge(84,16,122,46);
    edge(46,46,26,76); edge(46,46,66,76); edge(122,46,102,76); edge(122,46,142,76);
    edge(26,76,16,106); edge(26,76,36,106); edge(66,76,56,106); edge(66,76,76,106);
    edge(102,76,112,106); edge(142,76,132,106);
    return svg(o.join('')); },
  bars(){ let o = '', r = rng(19), hs = [];
    for(let i=0;i<13;i++) hs.push(8 + Math.pow(1-i/13,1.7)*72 + r()*6);
    hs.forEach((h,i) => o += '<rect x="'+(9+i*12)+'" y="'+(98-h)+'" width="6" height="'+h.toFixed(1)+'" class="'+(i<2?'fa':'fl')+'"/>');
    return svg(o + '<path d="M4 98 H164" class="l" stroke-width=".75"/>'); },
  cells(){ let o = '', r = rng(41);
    for(let y=0;y<8;y++) for(let x=0;x<12;x++){ const on = r()>.55, acc = on && r()>.72;
      o += on
        ? '<rect x="'+(8+x*13)+'" y="'+(8+y*13)+'" width="11" height="11" class="'+(acc?'fa':'fl')+'" opacity="'+(acc?1:.55)+'"/>'
        : '<rect x="'+(8+x*13)+'" y="'+(8+y*13)+'" width="11" height="11" class="l" stroke-width=".5"/>'; }
    return svg(o); }
};
const thumb = (value, alt = '') => {
  const isImage =
    typeof value === 'string' &&
    /^(https?:\/\/|\.?\.?\/|images\/)/.test(value);

  if (isImage) {
    return '<div class="thumb thumb--image">' +
      '<img src="' + esc(value) + '" alt="' + esc(alt) + '" loading="lazy">' +
      '</div>';
  }

  return '<div class="thumb">' + (FIG[value] || FIG.dots)() + '</div>';
};
const figure = (k, caption) =>
  '<figure><div class="shot"><div class="shot__bar"><b></b><b></b><b></b></div>' +
  '<div class="shot__body">' + (FIG[k] || FIG.dots)() + '</div></div>' +
  '<figcaption>' + caption + '</figcaption></figure>';

/* On recrée les <script type="text/tikz"> nœud par nœud : innerHTML seul
   n'est pas vu par l'observateur de TikZJax (le script est imbriqué). */
function mountTikz(){
  if(!TIKZ.length) return;
  document.querySelectorAll('.tikz__slot').forEach(slot => {
    const t = TIKZ[+slot.dataset.tikz];
    if(!t) return;
    const sc = document.createElement('script');
    sc.type = 'text/tikz';
    if(t.libs) sc.setAttribute('data-tikz-libraries', t.libs);
    sc.textContent = t.code;
    slot.textContent = '';
    slot.appendChild(sc);
  });
}

/* =========================================================
   4. Fragments réutilisables
   ========================================================= */
const crumbs = items => '<nav class="crumbs" aria-label="' + (LANG==='fr' ? 'Fil d’Ariane' : 'Breadcrumb') + '">' +
  items.map((it,i) => (i ? '<span aria-hidden="true">/</span>' : '') +
    (it[1] ? '<a href="'+it[1]+'">'+it[0]+'</a>' : '<span>'+it[0]+'</span>')).join('') + '</nav>';

const levelDots = n => '<span class="level" aria-label="' + T().problems.difficulty(n) + '">' +
  [1,2,3].map(i => '<b class="' + (i<=n ? 'on' : '') + '"></b>').join('') + '</span>';

const notice = () => T().pending
  ? '<div class="notice"><i data-lucide="languages"></i><p>' + T().pending +
    ' <a href="#" data-lang="fr">Lire en français →</a></p></div>'
  : '';

function pager(prev, next){
  if(!prev && !next) return '';
  const cell = (x, align) => x
    ? '<a href="'+x[2]+'" class="pager__'+align+'"><span class="eyebrow">'+x[0]+'</span><strong>'+inline(x[1])+'</strong></a>'
    : '<span></span>';
  return '<nav class="pager" aria-label="' + (LANG==='fr'?'Pages voisines':'Adjacent pages') + '">' +
    cell(prev,'left') + cell(next,'right') + '</nav>';
}

/* =========================================================
   5. Vues
   ========================================================= */
/* Icônes en ligne (pas de dépendance réseau pour l'en-tête). */
const ICON = {
  mail:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
  github:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.48 2 2 6.48 2 12.02c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0 1 12 6.84c.85 0 1.71.12 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86l-.01 2.75c0 .27.18.58.69.48A10.02 10.02 0 0 0 22 12.02C22 6.48 17.52 2 12 2z"/></svg>',
  linkedin:'<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>',
  file:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>',
  moon:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9z"/></svg>'
};
const social = kind => (S.profile.socials || []).find(s => (kind === 'cv' ? /\.pdf$/i : new RegExp(kind, 'i')).test(s.href));
const ext = href => /^https?:/.test(href) ? ' target="_blank" rel="noopener"' : '';
const shortDate = iso => {
  if(/^\d{4}$/.test(iso)) return iso;
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString(T().locale, {day:'numeric', month:'short', year:'numeric'}).toLowerCase();
};

function viewHome(){
  const p = S.profile, u = T().home;
  const gh = social('github'), li = social('linkedin'), cv = social('cv');
  const pills = [
    ['mailto:' + p.email, ICON.mail, u.email],
    gh && [gh.href, ICON.github, 'GitHub'],
    li && [li.href, ICON.linkedin, 'LinkedIn'],
    cv && [cv.href, ICON.file, u.cv]
  ].filter(Boolean).map(x => '<a class="pill" href="' + x[0] + '"' + ext(x[0]) + '>' + x[1] + x[2] + '</a>').join('');

  /* Bio : on retire la formule d'accueil, inutile pour un lecteur pressé. */
  const bio = loc(p.bio).slice(0, 2).map(x => x.replace(/^[^<]*<br>/, ''));

  /* Actualités : jalons du profil + derniers contenus datés. */
  const arts = [...S.articles].sort((a,b) => b.date.localeCompare(a.date));
  const probs = [...S.problems].sort((a,b) => b.date.localeCompare(a.date));
  const news = [
    ...arts.map(a => ({d:a.date, html:u.newArticle + ' <a href="#/articles/'+a.cat+'/'+a.slug+'">' + inline(pick(a).title) + '</a>'})),
    ...probs.map(q => ({d:q.date, html:u.newProblem + ' <a href="#/problemes/'+q.slug+'">' + inline(pick(q).title) + '</a>'})),
    ...(p.news || []).map(n => ({d:n.date, html:inline(loc(n.text))}))
  ].sort((a,b) => b.d.localeCompare(a.d)).slice(0, 5);

  const sec = (title, body, more) => '<section class="sec"><h2 class="sec__h">' + title + '</h2>' + body +
    (more ? '<a class="sec__more" href="' + more[0] + '">' + more[1] + '</a>' : '') + '</section>';

  return '<div class="wrap view">' +
    '<section class="intro">' +
      (p.photo ? '<div class="intro__photo"><img src="' + esc(p.photo) + '" alt="' + esc(p.first + ' ' + p.last) + '" width="144" height="144"></div>' : '') +
      '<div><h1>' + p.first + ' ' + p.last + '</h1>' +
        '<p class="intro__sub">' + u.sub + '</p>' +
        '<p class="intro__contact">' + u.contact + '</p><div class="pills">' + pills + '</div></div>' +
    '</section>' +
    '<div class="bio">' + bio.map(x => '<p>' + inline(x) + '</p>').join('') + '</div>' +
    '<p class="seeking">' + u.seeking.replace('{email}', p.email) + '</p>' +

    sec(u.news, '<ul class="news">' + news.map(n =>
      '<li><time>' + shortDate(n.d) + '</time><span>' + n.html + '</span></li>').join('') + '</ul>') +

    sec(u.projectsH, '<div class="cards">' + S.projects.slice(0, 4).map(pj => { const c = pick(pj);
      return '<a class="card" href="#/projets/' + pj.slug + '"><div class="card__top"><h3>' + inline(c.title) + '</h3>' +
        '<span class="card__year">' + pj.year + '</span></div><p>' + inline(c.blurb) + '</p>' +
        '<div class="techs">' + pj.tags.map(t => '<span class="tech">' + t.replace(/-/g,' ') + '</span>').join('') + '</div></a>';
    }).join('') + '</div>', ['#/projets', u.allProjects]) +

    sec(u.articlesH, '<ul class="posts">' + arts.slice(0, 3).map(a =>
      '<li><a href="#/articles/' + a.cat + '/' + a.slug + '"><b>' + inline(pick(a).title) + '</b><time>' + shortDate(a.date) + '</time></a></li>').join('') +
      '</ul>', ['#/articles', u.allArticles]) +

    sec(u.problemsH, '<ul class="posts">' + probs.slice(0, 3).map(q =>
      '<li><a href="#/problemes/' + q.slug + '"><b>' + inline(pick(q).title) + '</b><span>' + q.id + '</span></a></li>').join('') +
      '</ul>', ['#/problemes', u.allProblems]) +

    sec(u.eduH, '<div class="table-wrap"><table class="table"><thead><tr>' + u.eduCols.map(c => '<th>' + c + '</th>').join('') +
      '</tr></thead><tbody>' + p.formation.map(f => { const d = pick(f);
        return '<tr><td>' + d.t + '</td><td class="muted">' + f.y.replace(/^(\d{4})—\1$/, '$1') + '</td><td>' + d.s + '</td></tr>';
      }).join('') + '</tbody></table></div>') +

    sec(u.skillsH, '<div class="techs">' + p.skills.map(x => '<span class="tech">' + loc(x) + '</span>').join('') + '</div>') +
  '</div>';
}

function viewProjects(){
  const u = T().projects;
  return '<div class="wrap view">' + crumbs([[T().crumbHome,'#/'],[T().nav.projects]]) +
    '<header class="pagehead"><h1>'+u.h1+'</h1><p class="lead">'+u.lead+'</p></header>' +
    '<div class="rows stagger">' + S.projects.map((p,i) => { const c = pick(p);
      return '<a class="row row--project" href="#/projets/'+p.slug+'" style="--i:'+i+'">' + thumb(p.thumb, c.title) +
        '<div class="row__body"><div class="row__meta"><span class="year">'+p.year+'</span><span class="tag">'+c.status+'</span></div>' +
        '<h2>'+inline(c.title)+'</h2><p>'+inline(c.blurb)+'</p>' +
        '<div class="row__meta">' + p.tags.map(t => '<span class="tag">'+t+'</span>').join('') + '</div></div></a>';
    }).join('') + '</div></div>';
}

function viewProject(slug){
  const i = S.projects.findIndex(p => p.slug === slug);
  if(i < 0) return viewNotFound();
  const p = S.projects[i], c = pick(p), u = T().projects;
  const prev = S.projects[i-1], next = S.projects[i+1];
  const t = plain(c.title);

  // 1. On cherche uniquement le lien GitHub / Code source (on ignore les notes d'implémentation)
  const codeLink = c.links && c.links.find(l => /code/i.test(l[0]) || /github/i.test(l[1]));

  // 2. Bouton GitHub stylisé pour s'aligner parfaitement avec les badges (chips)
  const githubBtn = codeLink
    ? '<a class="btn btn--a btn--compact" href="' + codeLink[1] + '" target="_blank" rel="noopener">' +
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>' +
        inline(codeLink[0]) +
      '</a>'
    : '';

  // 3. Liste des tags
  const tagsHtml = (p.tags && p.tags.length)
    ? p.tags.map(x => '<span class="chip">' + x + '</span>').join('')
    : '';

  return '<div class="wrap view">' + crumbs([[T().crumbHome,'#/'],[T().nav.projects,'#/projets'],[t.length>34?t.slice(0,32)+'…':t]]) +
    '<header class="pagehead">' +
      '<div class="row__meta">' +
        '<span class="year">' + p.year + '</span>' +
        '<span class="tag">' + c.role + '</span>' +
        '<span class="tag">' + c.status + '</span>' +
      '</div>' +
      '<h1>' + inline(c.title) + '</h1>' +
      '<p class="lead">' + inline(c.lead) + '</p>' +
      // Les tags et le bouton Code source sont côte à côte sur la même ligne
      '<div class="chips project__links">' +
        tagsHtml +
        githubBtn +
      '</div>' +
    '</header>' +
    '<div class="detail">' + (isPending(p,'body') ? notice() : '') +
      '<article class="prose project__body">' + md(c.body) + '</article>' +
      '<div class="project__back"><a class="btn" href="#/projets">← ' + u.h1 + '</a></div>' +
    '</div>' +
    pager(prev && [u.prev, pick(prev).title, '#/projets/' + prev.slug], next && [u.next, pick(next).title, '#/projets/' + next.slug]) +
    '</div>';
}

function viewArticles(){
  const u = T().articles;
  return '<div class="wrap view">' + crumbs([[T().crumbHome,'#/'],[T().nav.articles]]) +
    '<header class="pagehead"><h1>'+u.h1+'</h1><p class="lead">'+u.lead(S.articles.length)+'</p></header>' +
    '<div class="rows stagger">' + S.cats.map((c,i) => { const d = pick(c), n = artsOf(c.id).length;
      return '<a class="cat" href="#/articles/'+c.id+'" style="--i:'+i+'"><h2>'+d.name+'</h2>' +
        '<span class="cat__count">'+T().n.article(n)+' &nbsp;→</span><p>'+inline(d.blurb)+'</p></a>';
    }).join('') + '</div></div>';
}

function viewCategory(id){
  const cat = catOf(id); if(!cat) return viewNotFound();
  const d = pick(cat), arts = artsOf(id);
  return '<div class="wrap view">' + crumbs([[T().crumbHome,'#/'],[T().nav.articles,'#/articles'],[d.name]]) +
    '<header class="pagehead"><h1>'+d.name+'</h1><p class="lead">'+inline(d.blurb)+'</p></header>' +
    '<div class="rows stagger">' + arts.map((a,i) => { const c = pick(a);
      return '<a class="row" href="#/articles/'+id+'/'+a.slug+'" style="--i:'+i+'"><div class="row__body">' +
        '<div class="row__meta"><span class="year">'+fmtDate(a.date)+'</span><span class="tag">'+T().readTime(a.read)+'</span></div>' +
        '<h2>'+inline(c.title)+'</h2><p>'+inline(c.blurb)+'</p></div></a>';
    }).join('') + '</div>' +
    '<div class="category__back"><a class="btn" href="#/articles">← '+T().articles.allCats+'</a></div></div>';
}

function viewArticle(catId, slug){
  const cat = catOf(catId); if(!cat) return viewNotFound();
  const arts = artsOf(catId), i = arts.findIndex(a => a.slug === slug);
  if(i < 0) return viewNotFound();
  const a = arts[i], c = pick(a), d = pick(cat), u = T().articles;
  const prev = arts[i-1], next = arts[i+1], t = plain(c.title);
  return '<div class="wrap view">' + crumbs([[T().crumbHome,'#/'],[T().nav.articles,'#/articles'],[d.name,'#/articles/'+catId],[t.length>30?t.slice(0,28)+'…':t]]) +
    '<header class="pagehead"><p class="eyebrow">'+d.name+' · '+fmtDate(a.date)+' · '+T().readTime(a.read)+'</p>' +
    '<h1>'+inline(c.title)+'</h1><p class="lead">'+inline(c.blurb)+'</p></header>' +
    '<div class="detail">' + (isPending(a,'body') ? notice() : '') +
      '<article class="prose">' + md(c.body) + '</article>' +
      '<div><a class="btn btn--a" href="#/articles/'+catId+'">← '+d.name+'</a></div></div>' +
    pager(prev && [u.prev, pick(prev).title, '#/articles/'+catId+'/'+prev.slug],
          next && [u.next, pick(next).title, '#/articles/'+catId+'/'+next.slug]) + '</div>';
}

/* ---------- problèmes : filtres ---------- */
const THEMES = [...new Set(S.problems.flatMap(p => p.tags))].filter(t => S.domains.indexOf(t) < 0).sort();
let F = {tags:new Set(), q:''};

function viewProblems(){
  const u = T().problems;
  return '<div class="wrap view">' + crumbs([[T().crumbHome,'#/'],[T().nav.problems]]) +
    '<header class="pagehead"><h1>'+u.h1+'</h1><p class="lead">'+u.lead+'</p></header>' +
    '<div class="filters">' +
      '<div class="search"><i data-lucide="search"></i>' +
        '<input id="q" type="search" placeholder="'+u.search+'" aria-label="'+u.search+'" value="'+F.q.replace(/"/g,'&quot;')+'">' +
        '<button id="qclear" type="button" aria-label="'+u.clear+'"'+(F.q?'':' hidden')+'><i data-lucide="x"></i></button></div>' +
      '<div class="filtergroup"><span class="eyebrow">'+u.domain+'</span>' + S.domains.map(fchip).join('') + '</div>' +
      '<div class="filtergroup"><span class="eyebrow">'+u.theme+'</span>' + THEMES.map(fchip).join('') + '</div>' +
    '</div><div id="plist-wrap">' + problemList() + '</div></div>';
}
const fchip = id => '<button class="fchip" type="button" data-tag="'+id+'" aria-pressed="'+F.tags.has(id)+'">' + tagLabel(id) + '</button>';

function haystack(p){
  const bits = [p.id, p.tags.join(' ')];
  ['fr','en'].forEach(l => { if(p[l]) bits.push(p[l].title || '', p[l].blurb || ''); });
  p.tags.forEach(t => { if(S.tags[t]) bits.push(S.tags[t].fr, S.tags[t].en); });
  return bits.join(' ').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}
function matches(p){
  if(![...F.tags].every(t => p.tags.indexOf(t) >= 0)) return false;
  if(!F.q) return true;
  return haystack(p).includes(F.q.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''));
}
function problemList(){
  const u = T().problems, list = S.problems.filter(matches), active = F.tags.size || F.q;
  let out = '<div class="resultline" role="status">' +
    (list.length ? u.results(list.length, S.problems.length) : u.none) +
    (active ? '<button id="reset" type="button">'+u.reset+'</button>' : '') + '</div>';
  if(!list.length){
    return out + '<div class="empty"><i data-lucide="search-x" width="26" height="26"></i><p>' + u.empty + '</p>' +
      '<button class="btn" id="reset2" type="button">' + u.showAll + '</button></div>';
  }
  return out + '<div class="plist stagger">' + list.map((p,i) => { const c = pick(p);
    return '<a class="prob" href="#/problemes/'+p.slug+'" style="--i:'+Math.min(i,8)+'">' +
      '<span class="prob__id">'+p.id+'</span><div><h2>'+inline(c.title)+'</h2>' +
      '<div class="prob__tags">' + p.tags.map(t => '<span class="tag">'+tagLabel(t)+'</span>').join('') + '</div></div>' +
      levelDots(p.level) + '</a>';
  }).join('') + '</div>';
}
function bindProblems(){
  const wrap = document.getElementById('plist-wrap');
  if(!wrap) return;
  const q = document.getElementById('q'), clear = document.getElementById('qclear');
  const refresh = () => { wrap.innerHTML = problemList(); icons(); bindReset(); };
  function bindReset(){
    ['reset','reset2'].forEach(id => { const el = document.getElementById(id); if(el) el.addEventListener('click', () => {
      F = {tags:new Set(), q:''}; q.value = ''; clear.hidden = true;
      document.querySelectorAll('.fchip').forEach(b => b.setAttribute('aria-pressed','false')); refresh();
    }); });
  }
  document.querySelectorAll('.fchip').forEach(b => b.addEventListener('click', () => {
    const t = b.dataset.tag;
    F.tags.has(t) ? F.tags.delete(t) : F.tags.add(t);
    b.setAttribute('aria-pressed', F.tags.has(t)); refresh();
  }));
  q.addEventListener('input', () => { F.q = q.value; clear.hidden = !F.q; refresh(); });
  clear.addEventListener('click', () => { F.q = ''; q.value = ''; clear.hidden = true; q.focus(); refresh(); });
  bindReset();
}

function viewProblem(slug){
  const i = S.problems.findIndex(p => p.slug === slug);
  if(i < 0) return viewNotFound();
  const p = S.problems[i], c = pick(p), u = T().problems;
  const prev = S.problems[i-1], next = S.problems[i+1];
  const disc = (label, html) => '<details class="disc"><summary><i data-lucide="chevron-right"></i>' + label +
    '</summary><div class="disc__in prose">' + md(html) + '</div></details>';
  return '<div class="wrap view">' + crumbs([[T().crumbHome,'#/'],[T().nav.problems,'#/problemes'],[p.id]]) +
    '<header class="pagehead"><div class="row__meta"><span class="prob__id">'+p.id+'</span>' + levelDots(p.level) +
      '<span class="tag">'+u.written+' '+fmtDate(p.date)+'</span></div>' +
      '<h1>'+inline(c.title)+'</h1><p class="lead">'+inline(c.blurb)+'</p>' +
      '<div class="chips">' + p.tags.map(t => '<span class="chip">'+tagLabel(t)+'</span>').join('') + '</div></header>' +
    '<div class="detail">' + (isPending(p,'statement') ? notice() : '') +
      '<article class="prose">' + md(c.statement) + '</article>' +
      '<div>' + disc(u.hint, c.hint) + disc(u.solution, c.solution) + '</div>' +
      '<div><a class="btn btn--a" href="#/problemes">← '+u.all+'</a></div></div>' +
    pager(prev && [u.prev, pick(prev).title, '#/problemes/'+prev.slug],
          next && [u.next, pick(next).title, '#/problemes/'+next.slug]) + '</div>';
}

function viewContact(){
  const u = T().contact, p = S.profile;
  return '<div class="wrap view">' + crumbs([[T().crumbHome,'#/'],[T().nav.contact]]) +
    '<header class="pagehead"><h1>'+u.h1+'</h1><p class="lead">'+u.lead+'</p></header>' +
    '<div class="contact"><div class="prose">' + u.p.map(x => '<p>'+inline(x)+'</p>').join('') +
      '<p class="btnrow contact__actions">' +
        '<a class="btn btn--a" href="mailto:'+p.email+'"><i data-lucide="mail"></i>'+p.email+'</a>' +
        '<button class="btn" id="copy" type="button"><span class="copy__icon" aria-hidden="true"><i data-lucide="copy"></i></span><span class="copy__label" role="status" aria-live="polite">'+u.copy+'</span></button></p></div>' +
    '<aside class="detail__rail contact__rail">' +
      '<section><h2>'+u.elsewhere+'</h2><div class="linklist">' +
        '<a href="https://github.com/AntoineTHEOBALDROSA" target="_blank" rel="noopener">GitHub<span aria-hidden="true">↗</span></a>' +
        '<a href="https://www.linkedin.com/in/antoine-theobald-rosa-696087381/" target="_blank" rel="noopener">LinkedIn<span aria-hidden="true">↗</span></a>' +
        '<a href="#/projets">'+u.recent+'<span aria-hidden="true">→</span></a></div></section>' +
      '<section><h2>'+u.avail+'</h2><dl class="kv">' +
        u.rows.map(r => '<div><dt>'+r[0]+'</dt><dd>'+r[1]+'</dd></div>').join('') + '</dl></section>' +
    '</aside></div></div>';
}
function bindContact(){
  const b = document.getElementById('copy');
  if(!b) return;
  let resetTimer;
  b.addEventListener('click', async () => {
    const label = b.querySelector('.copy__label'), holder = b.querySelector('.copy__icon');
    const u = T().contact;
    const setIcon = name => {
      holder.innerHTML = '<i data-lucide="'+name+'"></i>';
      icons();
    };
    clearTimeout(resetTimer);
    b.disabled = true;
    let copied = false;
    try{ await navigator.clipboard.writeText(S.profile.email); copied = true; }
    catch(e){ /* Afficher l’échec sans interrompre l’interface. */ }
    b.disabled = false;
    if(!b.isConnected) return;
    label.textContent = copied ? u.copied : u.copyFail;
    setIcon(copied ? 'check' : 'x');
    resetTimer = setTimeout(() => {
      if(!b.isConnected) return;
      label.textContent = u.copy;
      setIcon('copy');
    }, 1900);
  });
}

function viewNotFound(){
  const u = T().nf;
  return '<div class="wrap view"><header class="pagehead"><p class="eyebrow">'+u.eyebrow+'</p>' +
    '<h1>'+u.h1+'</h1><p class="lead">'+u.lead+'</p></header>' +
    '<div class="btnrow notfound__actions">' +
      '<a class="btn btn--a" href="#/">'+T().nav.home+'</a>' +
      '<a class="btn" href="#/projets">'+T().nav.projects+'</a>' +
      '<a class="btn" href="#/articles">'+T().nav.articles+'</a>' +
      '<a class="btn" href="#/problemes">'+T().nav.problems+'</a></div></div>';
}

/* =========================================================
   6. Chrome : nav, switch de langue, pied de page
   ========================================================= */
const NAVITEMS = [
  ['projects','#/projets'],['articles','#/articles'],['problems','#/problemes']
];
function currentTheme(){ return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'; }
function applyTheme(t){
  document.documentElement.dataset.theme = t;
  const hl = document.getElementById('hl-light'), hd = document.getElementById('hl-dark');
  if(hl) hl.disabled = t !== 'light';
  if(hd) hd.disabled = t === 'light';
  const b = document.getElementById('theme');
  if(b){
    const label = T().home.theme[t === 'light' ? 1 : 0];
    b.innerHTML = t === 'light' ? ICON.moon : ICON.sun;
    b.setAttribute('aria-label', label); b.title = label;
  }
}
function renderChrome(){
  const u = T(), cv = social('cv');
  document.getElementById('nav').innerHTML = NAVITEMS.map(n =>
    '<a href="'+n[1]+'" data-k="'+n[0]+'">'+u.nav[n[0]]+'</a>').join('') +
    (cv ? '<a href="'+cv.href+'" target="_blank" rel="noopener">CV</a>' : '');
  document.getElementById('lang').innerHTML = ['fr','en'].map(l =>
    '<button type="button" data-lang="'+l+'" aria-pressed="'+(l===LANG)+'" lang="'+l+'">'+l.toUpperCase()+'</button>').join('');
  document.getElementById('foot').innerHTML =
    '<span>© ' + new Date().getFullYear() + ' Antoine THEOBALD--ROSA</span>' +
    '<a href="#" id="totop">' + u.home.top + '</a>';
  document.documentElement.lang = LANG;
  applyTheme(currentTheme());
}
document.addEventListener('click', e => {
  if(e.target.closest('#theme')){
    const t = currentTheme() === 'light' ? 'dark' : 'light';
    try{ localStorage.setItem('theme', t); }catch(err){}
    applyTheme(t);
  } else if(e.target.closest('#totop')){
    e.preventDefault(); window.scrollTo({top:0, behavior:'smooth'});
  }
});
function setLang(l){
  if(l === LANG) return;
  LANG = l;
  try{ localStorage.setItem('lang', l); }catch(e){}
  renderChrome();
  route(true);
}
document.addEventListener('click', e => {
  const b = e.target.closest('[data-lang]');
  if(!b) return;
  e.preventDefault();
  setLang(b.dataset.lang);
});

/* =========================================================
   7. Routeur
   ========================================================= */
function icons(){ if(window.lucide && window.lucide.createIcons) window.lucide.createIcons(); }

function highlightCode(){
  if(window.hljs){
    document.querySelectorAll('pre code').forEach(el => hljs.highlightElement(el));
  }
}

let firstRender = true;
function route(keepScroll){
  TIKZ = [];
  const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean).map(decodeURIComponent);
  const sec = parts[0] || 'home';
  let html, key = sec === 'home' ? 'home' : null;

  if(sec === 'home'){ html = viewHome(); }
  else if(sec === 'projets'){ html = parts[1] ? viewProject(parts[1]) : viewProjects(); key = 'projects'; }
  else if(sec === 'articles'){ html = parts[2] ? viewArticle(parts[1], parts[2]) : (parts[1] ? viewCategory(parts[1]) : viewArticles()); key = 'articles'; }
  else if(sec === 'problemes'){ html = parts[1] ? viewProblem(parts[1]) : viewProblems(); key = 'problems'; }
  else if(sec === 'contact'){ html = viewContact(); key = 'contact'; }
  else { html = viewNotFound(); }

  main.dataset.section = key || '';
  main.innerHTML = html;
  document.querySelectorAll('.stagger').forEach(g =>
    [...g.children].forEach((c,i) => c.style.setProperty('--i', Math.min(i,10))));

  const h1 = main.querySelector('h1');
  document.title = 'Antoine THEOBALD--ROSA';
  document.querySelectorAll('#nav a').forEach(a =>
    a.dataset.k === key ? a.setAttribute('aria-current','page') : a.removeAttribute('aria-current'));

  icons(); mountTikz(); bindProblems(); bindContact(); highlightCode();
  if(!firstRender && !keepScroll) window.scrollTo(0,0);
  firstRender = false;
}

window.addEventListener('hashchange', () => route());
/* KaTeX arrive de façon asynchrone : on redessine la vue dès qu’il est prêt. */
document.addEventListener('katex:ready', () => route(true));

renderChrome();
route();
})();
