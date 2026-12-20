import {readFileSync, writeFileSync, mkdirSync, copyFileSync} from 'node:fs';
import {join,dirname} from 'node:path';
import {RESEARCH_LIBRARY} from '../src/data/researchLibrary.js';
import {ARCHITECTURES,ARCH_KEYS} from '../src/data/architecture.js';
const out='dist',base=readFileSync(join(out,'index.html'),'utf8'),site='https://vpilot.org';
const escaped=(s)=>String(s).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const pages=[{path:'/resources',title:'Cybersecurity Research & Architecture Guides | V Pilot',description:'Explore original architecture research, threat-informed CyberOps guides, application security assurance, ISMS governance and NPDI vs VDI.'},
  {path:'/architecture',title:'Enterprise Cybersecurity Product Architecture | V Pilot',description:'Four independent cybersecurity products with optional evidence exchange and customer-governed decisions.'},
  ...ARCH_KEYS.filter(x=>x!=='portfolio').map(x=>({path:`/architecture/${x}`,title:`${ARCHITECTURES[x].label} | V Pilot`,description:ARCHITECTURES[x].intro})),
  ...RESEARCH_LIBRARY.map(x=>({path:`/resources/articles/${x.slug}`,title:`${x.title} | V Pilot Research`,description:x.summary,article:x}))];
for(const page of pages){
 const url=site+page.path, title=escaped(page.title),desc=escaped(page.description);
 let html=base.replace(/<title>[^<]*<\/title>/i,`<title>${title}</title>`);
 html=html.replace(/<meta\s+name="description"\s+content="[^"]*"\s*\/?\s*>/i,`<meta name="description" content="${desc}">`);
 // Replace or insert canonical and OG properties with route-specific metadata.
 html=html.replace(/<link\s+rel="canonical"[^>]*>/ig,'');
 for(const property of ['og:type','og:title','og:description','og:url']) html=html.replace(new RegExp(`<meta\\s+property="${property}"[^>]*>`, 'ig'),'');
 for(const name of ['twitter:card','twitter:title','twitter:description']) html=html.replace(new RegExp(`<meta\\s+name="${name}"[^>]*>`, 'ig'),'');
 const ld=page.article?{'@context':'https://schema.org','@type':'TechArticle',headline:page.article.title,description:page.article.summary,mainEntityOfPage:url,author:{'@type':'Organization',name:'V Pilot Cyber Solutions LLP'},publisher:{'@type':'Organization',name:'V Pilot Cyber Solutions LLP'}}:{'@context':'https://schema.org','@type':'WebPage',name:page.title,description:page.description,url};
 const head=`<link rel="canonical" href="${url}"><meta property="og:type" content="${page.article?'article':'website'}"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image"><script type="application/ld+json">${JSON.stringify(ld).replaceAll('<','\u003c')}</script>`;
 html=html.replace('</head>',`${head}</head>`);
 const target=join(out,page.path.slice(1),'index.html');mkdirSync(dirname(target),{recursive:true});writeFileSync(target,html);
}
copyFileSync(join(out,'index.html'),join(out,'404.html'));
console.log(`Generated ${pages.length} route-specific HTML head documents plus SPA 404 fallback`);
