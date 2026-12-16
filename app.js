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
  nav:{home:'Accueil',blog:'Blog',research:'Recherche',projects:'Projets',contact:'Contact'},
  crumbHome:'Accueil',
  n:{project:n=>n+(n>1?' projets':' projet'),article:n=>n+(n>1?' articles':' article')},
  readTime:n=>n+' min de lecture',
  home:{edu:'Formation',skills:'Compétences',elsewhere:'Ailleurs',
    sub:'Élève-ingénieur à l’<a href="https://www.polytechnique.edu" target="_blank" rel="noopener">École Polytechnique</a><br>Compétiteur ICAIC 2026',
    contact:'Contact :',cv:'CV',email:'Email',
    seeking:'<b>Recherche de stage</b> · 3 mois en machine learning ou finance quantitative, entre juin et septembre 2027. N’hésitez pas à <a href="mailto:{email}">me contacter</a>.',
    news:'actualités',newArticle:'nouvel article :',
    projectsH:'projets',blogH:'blog',eduH:'formation',skillsH:'compétences',
    nnForward:'▶ forward',nnBack:'◀ backprop',nnDone:'convergé ✓',
    allProjects:'tous les projets',allArticles:'tous les articles',
    eduCols:['Établissement','Années','Détail'],
    top:'↑ Haut de page',theme:['Passer en thème clair','Passer en thème sombre']},
  projects:{h1:'Projets',lead:'Des projets menés pour les cours ou pour répondre à des besoins personnels. Pour chacun : la motivation, le fonctionnement, les difficultés rencontrées et ce que j’en ai appris. La plupart sont en libre accès sur GitHub.',
    all:'tous',source:'Source',abstract:'Résumé',toc:'Sommaire',contents:n=>'sommaire · '+n+(n>1?' sections':' section'),
    prev:'plus récent',next:'plus ancien',empty:'Aucun projet dans cette catégorie.'},
  blog:{h1:'Blog',lead:'“Study hard what interests you the most in the most undisciplined, irreverent and original manner possible.” — Feynman<br><br>Des articles sur ce que je trouve fascinant : mathématiques, informatique, finance et physique.',
    prev:'Article précédent',next:'Article suivant',all:'Tous les articles'},
  research:{h1:'Recherche',lead:'Publications, prépublications et travaux de recherche.',
    empty:'Rien pour l’instant — les premiers travaux arrivent bientôt.'},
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
  nav:{home:'Home',blog:'Blog',research:'Research',projects:'Projects',contact:'Contact'},
  crumbHome:'Home',
  n:{project:n=>n+' project'+(n>1?'s':''),article:n=>n+' post'+(n>1?'s':'')},
  readTime:n=>n+' min read',
  home:{edu:'Education',skills:'Skills',elsewhere:'Elsewhere',
    sub:'Engineering student at <a href="https://www.polytechnique.edu" target="_blank" rel="noopener">École Polytechnique</a><br>ICAIC 2026 Competitor',
    contact:'Contact:',cv:'CV',email:'Email',
    seeking:'<b>Looking for an internship</b> · 3 months in machine learning or quantitative finance, between June and September 2027. Feel free to <a href="mailto:{email}">reach me</a>.',
    news:'news',newArticle:'new post:',
    projectsH:'projects',blogH:'blog',eduH:'education',skillsH:'skills',
    nnForward:'▶ forward',nnBack:'◀ backprop',nnDone:'converged ✓',
    allProjects:'all projects',allArticles:'all posts',
    eduCols:['School','Years','Details'],
    top:'↑ Back to top',theme:['Switch to light mode','Switch to dark mode']},
  projects:{h1:'Projects',lead:'Projects I built for classes or to solve problems of my own. For each one: why I built it, how it works, what went wrong and what I learned. Most are on GitHub.',
    all:'all',source:'Source',abstract:'Abstract',toc:'Table of contents',contents:n=>'contents · '+n+' section'+(n>1?'s':''),
    prev:'newer',next:'older',empty:'No project in this category.'},
  blog:{h1:'Blog',lead:'“Study hard what interests you the most in the most undisciplined, irreverent and original manner possible.” — Feynman<br><br>Posts about things I find fascinating: mathematics, computer science, finance and physics.',
    prev:'Previous post',next:'Next post',all:'All posts'},
  research:{h1:'Research',lead:'Publications, preprints and research work.',
    empty:'Nothing yet — first papers coming soon.'},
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

  const bio = loc(p.bio);

  /* Actualités : jalons du profil + derniers articles du blog. */
  const arts = postsSorted();
  const news = [
    ...arts.map(a => ({d:a.date, html:u.newArticle + ' <a href="#/blog/'+a.slug+'">' + inline(pick(a).title) + '</a>'})),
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

    sec(u.blogH, '<ul class="posts">' + arts.slice(0, 3).map(a =>
      '<li><a href="#/blog/' + a.slug + '"><b>' + inline(pick(a).title) + '</b><time>' + shortDate(a.date) + '</time></a></li>').join('') +
      '</ul>', ['#/blog', u.allArticles]) +

    sec(u.eduH, '<div class="table-wrap"><table class="table"><thead><tr>' + u.eduCols.map(c => '<th>' + c + '</th>').join('') +
      '</tr></thead><tbody>' + p.formation.map(f => { const d = pick(f);
        return '<tr><td>' + d.t + '</td><td class="muted">' + f.y.replace(/^(\d{4})—\1$/, '$1') + '</td><td>' + d.s + '</td></tr>';
      }).join('') + '</tbody></table></div>') +

    sec(u.skillsH, '<div class="nn" id="nn"><canvas class="nn__cv" aria-hidden="true"></canvas><canvas class="nn__cv" aria-hidden="true"></canvas><div class="nn__layers">' +
      p.skills.map((g, k) => '<div class="nn__layer skill--' + (k % 4 + 1) + '" aria-label="' + esc(loc(g.cat)) + '"><div class="nn__nodes">' +
        g.items.map(x => '<button type="button" class="nn__node" data-k="' + esc(typeof x === 'string' ? x : x.fr) + '">' +
          loc(x) + '<i class="nn__act"></i></button>').join('') + '</div></div>').join('') + '</div>' +
      '<div class="nn__bar"><span class="nn__stats"></span><span class="nn__btns">' +
        '<button type="button" data-act="forward">' + u.nnForward + '</button>' +
        '<button type="button" data-act="back">' + u.nnBack + '</button></span></div></div>') +
  '</div>';
}

/* ---------- projets ---------- */
const techs = list => (list || []).map(t => '<span class="tech">' + esc(t.replace(/-/g,' ')) + '</span>').join('');
const codeLinkOf = c => c.links && c.links.find(l => /code|source/i.test(l[0]) || /github/i.test(l[1]));
const sourceBtn = (href, label) => '<a class="btn btn--compact" href="' + href + '" target="_blank" rel="noopener">' +
  ICON.github + '<span>' + label + '</span></a>';

function viewProjects(filter){
  const u = T().projects;
  const cats = [];
  S.projects.forEach(p => { if(p.cat && cats.indexOf(p.cat) < 0) cats.push(p.cat); });
  const count = c => S.projects.filter(p => p.cat === c).length;
  const active = cats.indexOf(filter) >= 0 ? filter : null;
  const list = S.projects.filter(p => !active || p.cat === active);
  const chip = (href, label, n, on) => '<a class="fchip" href="' + href + '"' + (on ? ' aria-current="true"' : '') + '>' +
    label + '<span class="fchip__n">' + n + '</span></a>';

  return '<div class="wrap view">' +
    '<header class="pagehead"><h1>'+u.h1+'</h1><p class="lead">'+u.lead+'</p>' +
      '<nav class="filterbar" aria-label="' + (LANG==='fr'?'Catégories':'Categories') + '">' +
        chip('#/projets', u.all, S.projects.length, !active) +
        cats.map(c => chip('#/projets?c=' + encodeURIComponent(c), c, count(c), c === active)).join('') +
      '</nav></header>' +
    (list.length ? '<div class="plist stagger">' + list.map(p => { const c = pick(p), code = codeLinkOf(c);
      return '<article class="pitem">' +
        '<span class="pitem__year">' + p.year + '</span>' +
        '<div class="pitem__body">' +
          '<div class="pitem__head"><h2><a href="#/projets/' + p.slug + '">' + inline(c.title) + '</a></h2>' +
            (code ? sourceBtn(code[1], u.source) : '') + '</div>' +
          '<p>' + inline(c.blurb) + '</p>' +
          '<div class="techs">' + (p.cat ? '<a class="hashtag" href="#/projets?c=' + encodeURIComponent(p.cat) + '">#' + p.cat + '</a>' : '') +
            techs(p.tags) + '</div>' +
        '</div></article>';
    }).join('') + '</div>' : '<p class="empty-note">' + u.empty + '</p>') +
  '</div>';
}

function viewProject(slug){
  const i = S.projects.findIndex(p => p.slug === slug);
  if(i < 0) return viewNotFound();
  const p = S.projects[i], c = pick(p), u = T().projects;
  const prev = S.projects[i-1], next = S.projects[i+1];

  const links = (c.links || []).map(l => {
    const gh = /github/i.test(l[1]);
    return '<a class="btn btn--compact" href="' + l[1] + '"' + ext(l[1]) + '>' + (gh ? ICON.github : ICON.file) + '<span>' + inline(l[0]) + '</span></a>';
  }).join('');

  const nav = (x, label, cls) => x
    ? '<a class="older__link ' + cls + '" href="#/projets/' + x.slug + '"><span class="eyebrow">' + label + '</span>' + inline(pick(x).title) + '</a>'
    : '';

  return '<div class="wrap wrap--wide view">' +
    '<header class="pagehead project__head">' +
      '<h1>' + inline(c.title) + '</h1>' +
      '<div class="project__meta">' +
        '<div class="project__tags"><span class="year">' + p.year + '</span>' +
          (p.cat ? '<span class="dot">·</span><a class="hashtag hashtag--bare" href="#/projets?c=' + encodeURIComponent(p.cat) + '">#' + p.cat + '</a>' : '') +
          '<span class="dot">·</span><span class="techs">' + techs(p.tags) + '</span></div>' +
        '<div class="btnrow">' + links + '</div>' +
      '</div>' +
      '<div class="abstract"><span class="eyebrow">' + u.abstract + '</span><p>' + inline(c.lead) + '</p></div>' +
    '</header>' +
    '<div class="project__layout">' +
      '<div class="detail">' + (isPending(p,'body') ? notice() : '') +
        '<article class="prose project__body">' + md(c.body) + '</article>' +
      '</div>' +
      '<aside class="toc" id="toc" hidden><p class="toc__h">' + u.toc + '</p><ol></ol></aside>' +
    '</div>' +
    ((prev || next) ? '<nav class="older">' + nav(prev, '← ' + u.prev, 'older__prev') + nav(next, u.next + ' →', 'older__next') + '</nav>' : '') +
  '</div>';
}

/* Sommaire du projet : construit depuis les ## et ### du texte, section active surlignée. */
let tocObserver = null;
/* Titre du sommaire : on garde le rendu KaTeX visible, pas sa copie MathML/LaTeX. */
function headingText(h){
  const c = h.cloneNode(true);
  c.querySelectorAll('.katex-mathml, annotation').forEach(x => x.remove());
  return c.innerHTML.trim();
}
function bindToc(){
  if(tocObserver){ tocObserver.disconnect(); tocObserver = null; }
  const toc = document.getElementById('toc');
  if(!toc) return;
  const heads = [...document.querySelectorAll('.project__body > h2, .project__body > h3')];
  if(heads.length < 2) return;
  let n = 0;
  toc.querySelector('ol').innerHTML = heads.map((h, i) => {
    h.id = 'sec-' + i;
    const lvl2 = h.tagName === 'H2';
    if(lvl2) n++;
    return '<li class="' + (lvl2 ? 'toc__l2' : 'toc__l3') + '"><a href="#" data-sec="' + h.id + '">' +
      (lvl2 ? '<span class="toc__n">' + String(n).padStart(2,'0') + '</span>' : '') +
      '<span>' + headingText(h).replace(/^\d+[.)]\s*/, '') + '</span></a></li>';
  }).join('');
  toc.hidden = false;
  const links = toc.querySelectorAll('a[data-sec]');
  links.forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    document.getElementById(a.dataset.sec).scrollIntoView({behavior:'smooth', block:'start'});
  }));
  if('IntersectionObserver' in window){
    const setActive = id => links.forEach(a => a.classList.toggle('on', a.dataset.sec === id));
    tocObserver = new IntersectionObserver(entries => {
      entries.forEach(en => { if(en.isIntersecting) setActive(en.target.id); });
    }, {rootMargin:'-70px 0px -70% 0px'});
    heads.forEach(h => tocObserver.observe(h));
  }
}

/* ---------- blog ---------- */
const postsSorted = () => [...S.articles].sort((a,b) => b.date.localeCompare(a.date));
const catTag = a => { const c = catOf(a.cat); return c ? '<span class="hashtag hashtag--bare">#' + esc(pick(c).name.toLowerCase()) + '</span>' : ''; };

function viewBlog(){
  const u = T().blog, posts = postsSorted();
  const years = [...new Set(posts.map(a => a.date.slice(0,4)))];
  return '<div class="wrap view">' +
    '<header class="pagehead"><h1>'+u.h1+'</h1><p class="lead">'+u.lead+'</p></header>' +
    years.map(y => { const ps = posts.filter(a => a.date.startsWith(y));
      return '<section class="yeargroup"><h2 class="yeargroup__h">' + y + '<span>' + T().n.article(ps.length) + '</span></h2>' +
        '<div class="postlist stagger">' + ps.map(a => { const c = pick(a);
          return '<a class="post" href="#/blog/' + a.slug + '">' +
            '<div class="post__top"><h3>' + inline(c.title) + '</h3><time>' + shortDate(a.date) + '</time></div>' +
            '<div class="post__meta"><span>' + T().readTime(a.read) + '</span>' + catTag(a) + '</div></a>';
        }).join('') + '</div></section>';
    }).join('') +
  '</div>';
}

function viewPost(slug){
  const posts = postsSorted(), i = posts.findIndex(a => a.slug === slug);
  if(i < 0) return viewNotFound();
  const a = posts[i], c = pick(a), u = T().blog, cat = catOf(a.cat);
  const prev = posts[i+1], next = posts[i-1];
  return '<div class="wrap view">' +
    '<header class="pagehead"><p class="eyebrow">' + (cat ? pick(cat).name + ' · ' : '') + fmtDate(a.date) + ' · ' + T().readTime(a.read) + '</p>' +
    '<h1>'+inline(c.title)+'</h1><p class="lead">'+inline(c.blurb)+'</p></header>' +
    '<div class="detail">' + (isPending(a,'body') ? notice() : '') +
      '<article class="prose">' + md(c.body) + '</article>' +
      '<div><a class="btn btn--a" href="#/blog">← '+u.all+'</a></div></div>' +
    pager(prev && [u.prev, pick(prev).title, '#/blog/'+prev.slug],
          next && [u.next, pick(next).title, '#/blog/'+next.slug]) + '</div>';
}

/* ---------- recherche ---------- */
function viewResearch(){
  const u = T().research, papers = S.research || [];
  return '<div class="wrap view">' +
    '<header class="pagehead"><h1>'+u.h1+'</h1><p class="lead">'+u.lead+'</p></header>' +
    (papers.length ? '<div class="postlist">' + papers.map(r => { const c = pick(r);
      return '<div class="paper"><div class="post__top"><h3>' + inline(c.title) + '</h3>' +
        '<span class="paper__links">' + (r.links || []).map(l => '<a href="' + l[1] + '"' + ext(l[1]) + '>[' + l[0] + ']</a>').join(' ') +
        ' <time>' + r.year + '</time></span></div>' +
        (r.authors ? '<p class="paper__authors">' + r.authors + '</p>' : '') +
        (r.venue ? '<p class="paper__venue">' + r.venue + '</p>' : '') + '</div>';
    }).join('') + '</div>'
    : '<p class="empty-note">' + u.empty + '</p>') +
  '</div>';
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
      '<a class="btn" href="#/blog">'+T().nav.blog+'</a>' +
      '<a class="btn" href="#/recherche">'+T().nav.research+'</a></div></div>';
}

/* =========================================================
   6. Chrome : nav, switch de langue, pied de page
   ========================================================= */
const NAVITEMS = [
  ['blog','#/blog'],['research','#/recherche'],['projects','#/projets']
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

/* ---------- compétences : un petit réseau de neurones ----------
   Chaque groupe de skills est une couche (langages → outils → domaines), reliée seulement
   à la couche suivante par les liens de S.profile.skillLinks.
   Survol : le signal part du neurone. forward : passe avant complète.
   backprop : une époque d'entraînement ; les poids convergent vers leur vraie valeur.
   Rendu économe : les fils sont dessinés une fois sur un canvas fixe (redessiné seulement
   quand un poids ou le survol change) ; un second canvas ne porte que les impulsions, et la
   boucle d'animation s'arrête dès que plus rien ne bouge. */
let skillsCleanup = null;
function mountSkills(){
  if(skillsCleanup){ skillsCleanup(); skillsCleanup = null; }
  const box = document.getElementById('nn');
  if(!box) return;
  const u = T().home;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [cvW, cvP] = box.querySelectorAll('canvas');
  const cw = cvW.getContext('2d'), cp = cvP.getContext('2d');
  const stats = box.querySelector('.nn__stats');
  const layersEl = [...box.querySelectorAll('.nn__layer')];

  /* Neurones et arêtes (couche n → couche n+1 uniquement). */
  const layers = layersEl.map((L, l) => [...L.querySelectorAll('.nn__node')].map(el =>
    ({el, l, key:el.dataset.k, x:0, y:0, hw:0, act:0, shown:-1, out:[], inc:[]})));
  const nodes = layers.flat();
  const byKey = {};
  nodes.forEach(n => byKey[n.key] = n);
  const hash = str => { let h = 2166136261; for(const c of str){ h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return (h >>> 0) / 4294967296; };
  const edges = [];
  for(const [ka, kb, wt] of S.profile.skillLinks || []){
    let a = byKey[ka], b = byKey[kb];
    if(!a || !b) continue;
    if(a.l > b.l) [a, b] = [b, a];
    if(b.l - a.l !== 1) continue;
    /* Avant entraînement, poids faibles et brouillés ; la backprop les amène à leur vraie valeur. */
    const e = {a, b, w0:.08 + hash(ka + kb) * .3, target:wt == null ? 1 : wt, w:0, hot:0};
    e.w = e.w0; a.out.push(e); b.inc.push(e); edges.push(e);
  }

  /* Entraînement : époque et loss. */
  const LOSS0 = .842;
  let epoch = 0, loss = LOSS0;
  const progress = () => 1 - loss / LOSS0;
  function showStats(){
    stats.innerHTML = 'epoch <b>' + epoch + '</b> · loss <b>' + loss.toFixed(3) + '</b>' +
      (loss < .02 ? ' · <span class="nn__ok">' + u.nnDone + '</span>' : '');
  }
  showStats();

  let colors = [], back = '';
  function readColors(){
    colors = layersEl.map(L => getComputedStyle(L).getPropertyValue('--sk').trim() || '#888');
    back = getComputedStyle(box).getPropertyValue('--bad').trim();
  }

  /* Géométrie. */
  let W = 0, H = 0, dpr = 1, wiresDirty = true;
  function layout(){
    const r = box.getBoundingClientRect();
    dpr = Math.min(1.5, devicePixelRatio || 1);
    W = r.width; H = r.height;
    for(const [cv, c] of [[cvW, cw], [cvP, cp]]){
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    for(const n of nodes){
      const q = n.el.getBoundingClientRect();
      n.x = q.left - r.left + q.width / 2; n.y = q.top - r.top + q.height / 2; n.hw = q.width / 2;
    }
    for(const e of edges){
      const x0 = e.a.x + e.a.hw, x3 = e.b.x - e.b.hw, xm = (x0 + x3) / 2;
      e.g = [x0, e.a.y, xm, e.a.y, xm, e.b.y, x3, e.b.y];
    }
    wiresDirty = true; drawWires();
  }
  function at(e, t){
    const [x0, y0, x1, y1, x2, y2, x3, y3] = e.g, m = 1 - t;
    return [m*m*m*x0 + 3*m*m*t*x1 + 3*m*t*t*x2 + t*t*t*x3, m*m*m*y0 + 3*m*m*t*y1 + 3*m*t*t*y2 + t*t*t*y3];
  }

  /* Fils : redessinés seulement quand quelque chose a changé. */
  let hover = null;
  function drawWires(){
    if(!wiresDirty) return;
    wiresDirty = false;
    cw.clearRect(0, 0, W, H);
    for(const e of edges){
      const [x0, y0, x1, y1, x2, y2, x3, y3] = e.g;
      cw.beginPath(); cw.moveTo(x0, y0); cw.bezierCurveTo(x1, y1, x2, y2, x3, y3);
      const grad = cw.createLinearGradient(x0, 0, x3, 0);
      grad.addColorStop(0, colors[e.a.l]); grad.addColorStop(1, colors[e.b.l]);
      cw.strokeStyle = grad;
      cw.globalAlpha = Math.min(1, .14 + .5 * e.w + .5 * e.hot);
      cw.lineWidth = .6 + 2 * e.w + 1.2 * e.hot;
      cw.stroke();
    }
    cw.globalAlpha = 1;
  }
  /* Rapproche poids et surbrillance de leur cible ; dit s'il reste du mouvement. */
  function settleWires(k){
    const p = progress();
    let moving = false;
    for(const e of edges){
      const goal = e.w0 + (e.target - e.w0) * p, hot = hover && (e.a === hover || e.b === hover) ? 1 : 0;
      const dw = goal - e.w, dh = hot - e.hot;
      if(Math.abs(dw) > .003 || Math.abs(dh) > .01){
        e.w += dw * k; e.hot += dh * Math.min(1, k * 2.5);
        moving = wiresDirty = true;
      } else if(e.w !== goal || e.hot !== hot){
        e.w = goal; e.hot = hot; wiresDirty = true;
      }
    }
    return moving;
  }

  /* Impulsions. */
  let pulses = [], raf = 0, visible = false, last = 0, idleTimer = 0, pulsesDrawn = false;
  function send(e, dir, strength, then, delay){
    if(still){ then && then(); return; }
    pulses.push({e, dir, s:strength, t0:performance.now() + (delay || 0), dur:560 + Math.random() * 140, then});
    wake();
  }
  function fire(n, dir, strength, delay, chain){
    setTimeout(() => { n.act = Math.max(n.act, strength); wake(); }, still ? 0 : delay || 0);
    for(const e of dir > 0 ? n.out : n.inc){
      const s = strength * (.35 + .65 * e.w);
      if(s < .18) continue;
      send(e, dir, s, () => {
        const m = dir > 0 ? e.b : e.a;
        m.act = Math.min(1, Math.max(m.act, s));
        if(chain && !m.fired){ m.fired = true; fire(m, dir, Math.min(1, s * 1.25), 0, chain); }
      }, delay);
    }
  }
  const clearFired = () => nodes.forEach(n => n.fired = false);

  function forwardPass(){
    clearFired();
    nodes.filter(n => !n.inc.length).forEach((n, i) => { n.fired = true; fire(n, 1, 1, i * 70 + n.l * 450, true); });
  }
  function backprop(){
    if(loss < .02){ epoch = 0; loss = LOSS0; showStats(); wake(); return; }
    clearFired();
    nodes.filter(n => !n.out.length).forEach((n, i) => { n.fired = true; fire(n, -1, 1, i * 70, true); });
    setTimeout(() => {
      epoch++;
      loss = loss < .05 ? loss * .2 : loss * (.42 + Math.random() * .12);
      if(loss < .02) loss = .004 + Math.random() * .01;
      showStats(); wake();
    }, still ? 0 : 900);
  }

  function frame(now){
    raf = 0;
    const dt = Math.min(.05, (now - (last || now)) / 1000); last = now;
    const wiresMoving = settleWires(still ? 1 : 1 - Math.exp(-dt * 5));
    drawWires();

    /* Impulsions : on n'efface et ne redessine ce canvas que s'il y a quelque chose dessus. */
    if(pulses.length || pulsesDrawn){
      cp.clearRect(0, 0, W, H);
      pulsesDrawn = false;
      pulses = pulses.filter(q => {
        const t = (now - q.t0) / q.dur;
        if(t < 0) return true;
        if(t >= 1){ q.then && q.then(); return false; }
        const tt = q.dir > 0 ? t : 1 - t;
        cp.fillStyle = q.dir > 0 ? colors[q.e.a.l] : back;
        for(let k = 2; k >= 0; k--){
          const [x, y] = at(q.e, Math.max(0, Math.min(1, tt - q.dir * k * .04)));
          cp.globalAlpha = q.s * (k ? .3 / k : 1);
          cp.beginPath(); cp.arc(x, y, k ? 2 : 3, 0, 6.283); cp.fill();
        }
        pulsesDrawn = true;
        return true;
      });
      cp.globalAlpha = 1;
    }

    /* Neurones : activation quantifiée (peu de recalculs de style). */
    let fading = false;
    const decay = Math.exp(-dt * 2.2);
    for(const n of nodes){
      if(n !== hover) n.act = n.act < .04 ? 0 : n.act * decay;
      if(n.act && n !== hover) fading = true;
      const a = Math.round(n.act * 20) / 20;
      if(a !== n.shown){
        n.shown = a;
        n.el.style.setProperty('--a', a);
        n.el.lastChild.textContent = a >= .1 ? a.toFixed(2) : '';
      }
    }
    if(visible && (pulses.length || pulsesDrawn || wiresMoving || fading)) raf = requestAnimationFrame(frame);
    else last = 0;
  }
  function wake(){ if(!raf && visible) raf = requestAnimationFrame(frame); }

  /* Bruit de fond : un signal faible de temps en temps (minuterie, pas de boucle continue). */
  function idle(){
    idleTimer = setTimeout(idle, 1100 + Math.random() * 1200);
    if(still || !visible || hover || document.hidden || pulses.length > 6) return;
    const e = edges[Math.floor(Math.random() * edges.length)];
    send(e, 1, .3 + .4 * e.w, () => { e.b.act = Math.max(e.b.act, .2 + .4 * e.w); });
  }

  function enter(e){
    const n = nodes.find(n => n.el === e.target.closest('.nn__node'));
    if(!n || n === hover) return;
    hover = n; n.act = 1; clearFired();
    fire(n, 1, .9, 0, false); fire(n, -1, .9, 0, false);
    wake();
  }
  function leave(e){
    if(hover && !hover.el.contains(e.relatedTarget)){ hover = null; wake(); }
  }
  function onClick(e){
    const act = e.target.closest('[data-act]')?.dataset.act;
    if(act === 'forward') forwardPass();
    else if(act === 'back') backprop();
    else {
      const n = nodes.find(n => n.el === e.target.closest('.nn__node'));
      if(n){ clearFired(); n.fired = true; fire(n, 1, 1, 0, true); fire(n, -1, 1, 0, true); }
    }
    wake();
  }

  readColors(); layout();
  const ro = new ResizeObserver(layout); ro.observe(box);
  const mo = new MutationObserver(() => { readColors(); wiresDirty = true; drawWires(); });
  mo.observe(document.documentElement, {attributes:true, attributeFilter:['data-theme']});
  const io = new IntersectionObserver(([en]) => {
    visible = en.isIntersecting;
    if(visible){ if(!box.dataset.seen){ box.dataset.seen = 1; setTimeout(forwardPass, 300); } wake(); }
  }, {threshold:.2});
  io.observe(box);
  document.fonts && document.fonts.ready.then(layout);
  idle();

  box.addEventListener('pointerover', enter);
  box.addEventListener('pointerout', leave);
  box.addEventListener('click', onClick);

  skillsCleanup = () => { cancelAnimationFrame(raf); clearTimeout(idleTimer); ro.disconnect(); mo.disconnect(); io.disconnect(); pulses = []; visible = false; };
}

let firstRender = true;
function route(keepScroll){
  TIKZ = [];
  const raw = location.hash.replace(/^#\/?/, '').split('?');
  const parts = raw[0].split('/').filter(Boolean).map(decodeURIComponent);
  const query = new URLSearchParams(raw[1] || '');
  const sec = parts[0] || 'home';
  let html, key = sec === 'home' ? 'home' : null;

  if(sec === 'home'){ html = viewHome(); }
  else if(sec === 'projets'){ html = parts[1] ? viewProject(parts[1]) : viewProjects(query.get('c')); key = 'projects'; }
  else if(sec === 'blog'){ html = parts[1] ? viewPost(parts[1]) : viewBlog(); key = 'blog'; }
  else if(sec === 'recherche'){ html = viewResearch(); key = 'research'; }
  /* Anciennes adresses #/articles/<cat>/<slug> : redirigées vers le blog. */
  else if(sec === 'articles'){ location.replace('#/blog' + (parts[2] ? '/' + parts[2] : '')); return; }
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

  icons(); mountTikz(); bindToc(); bindContact(); highlightCode(); mountSkills();
  if(!firstRender && !keepScroll) window.scrollTo(0,0);
  firstRender = false;
}

window.addEventListener('hashchange', () => route());
/* KaTeX arrive de façon asynchrone : on redessine la vue dès qu’il est prêt. */
document.addEventListener('katex:ready', () => route(true));

renderChrome();
route();
})();
