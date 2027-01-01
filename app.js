const series = [
  {name:'World',color:'#D4AF37',text:'Daily global news and international affairs.'},
  {name:'Health',color:'#34D399',text:'Health, wellness and prevention.'},
  {name:'History',color:'#C78E50',text:'The past and the forces that shaped today.'},
  {name:'Money',color:'#E5BC54',text:'Finance, business and the economy.'},
  {name:'Tech',color:'#60A5FA',text:'AI, innovation and the future of work.'},
  {name:'Science',color:'#A78BFA',text:'Discoveries, nature and how things work.'},
  {name:'Africa',color:'#F59A42',text:'The people, stories and future of Africa.'},
  {name:'Mind',color:'#F472B6',text:'Psychology, thinking and human behavior.'}
];
const videos = [
{
  "id": "world-20270101",
  "category": "World",
  "title": "World news briefing — January 1, 2027",
  "description": "New Year celebrations, Russia–Ukraine truce allegations, Taiwan and China’s New Year addresses, and Britain’s generational tobacco sales ban. Source-attributed editorial motion graphics and AI narration.",
  "date": "Jan 1, 2027",
  "duration": "0:50",
  "lang": "English",
  "sources": [
    "https://www.reuters.com/world/china/world-welcome-2027-with-fireworks-hopes-peace-2026-12-31/",
    "https://www.reuters.com/world/europe/russia-kills-six-violation-ceasefire-ukraine-says-2027-01-01/",
    "https://apnews.com/article/fa20009cd3acf4046fdb10996effae67",
    "https://www.reuters.com/business/healthcare-pharmaceuticals/britain-becomes-first-europe-enforce-generational-tobacco-sales-ban-2027-01-01/"
  ]
},
{
  "id": "africa-20270101",
  "category": "Africa",
  "title": "AfCFTA: Can Africa Build One Trading Market?",
  "description": "What the African Continental Free Trade Area aims to achieve, why trading began in 2021, and why tariff schedules and rules of origin matter. Original motion diagrams and AI-assisted narration.",
  "date": "Jan 1, 2027",
  "duration": "0:49",
  "lang": "English",
  "sources": [
    "https://opendata.pap.au.int/akn/aa-au/act/agreement/2018/african-continental-free-trade-area/eng%402018-03-21",
    "https://www.eac.int/trade/international-trade/trade-agreements/african-continental-free-trade-area-afcfta-agreement",
    "https://au.int/sites/default/files/newsevents/conceptnotes/39605-cn-concept_note_start_of_trading_english_1.pdf",
    "https://www.kra.go.ke/helping-tax-payers/faqs/the-african-continental-free-trade-area-afcfta"
  ]
},
{
  "id": "world-20261230",
  "category": "World",
  "title": "World news briefing — December 30, 2026",
  "description": "A December 30 global briefing on the prisoner exchange, UN experts' response to Cuba strikes, Ukraine winter infrastructure and Greece's social media restrictions. Original editorial illustrations and AI narration.",
  "date": "Dec 30, 2026",
  "duration": "0:52",
  "lang": "English",
  "sources": [
    "https://www.investing.com/news/world-news/russian-air-attack-strikes-buildings-in-kyiv-mayor-says-5106894",
    "https://www.reuters.com/world/americas/un-experts-condemn-us-military-strikes-cuba-2026-12-30/",
    "https://www.reuters.com/world/russia-launches-around-55-missiles-350-drones-ukraine-zelenskiy-says-2026-12-30/",
    "https://apnews.com/article/09d77cffc61021a46990db45742bf9c9"
  ]
},
{
  "id": "history-20261230",
  "category": "History",
  "title": "The Railroad That Transformed America",
  "description": "How the first transcontinental railroad shortened cross-country travel, the Pacific Railway Act, the Golden Spike and the impact on communities and Indigenous lands. Original illustrations and AI narration.",
  "date": "Dec 30, 2026",
  "duration": "0:50",
  "lang": "English",
  "sources": [
    "https://www.archives.gov/milestone-documents/pacific-railway-act",
    "https://www.nps.gov/articles/getaway-gosp.htm",
    "https://guides.loc.gov/pacific-railway-act/introduction",
    "https://guides.loc.gov/railroads/transcontinental-railroad",
    "https://www.nps.gov/gosp/learn/historyculture/indigenous-people.htm"
  ]
},
{
  "id": "world-20261227",
  "category": "World",
  "title": "World news briefing — December 27",
  "description": "Cameroon concert tragedy, Serbia election projection, renewed strikes in Lebanon and shipping attacks. Source-attributed reporting; AI-generated editorial illustrations and narration.",
  "date": "Dec 27, 2026",
  "duration": "0:49",
  "lang": "English",
  "sources": [
    "https://www.investing.com/news/world-news/at-least-21-dead-in-crowd-crush-at-rappers-concert-in-cameroon-5104201",
    "https://www.aljazeera.com/news/2026/12/27/serbias-student-backed-saicic-projected-to-win-presidential-election",
    "https://www.reuters.com/podcasts/israel-strikes-lebanon-serbian-elections-us-data-centers-2026-12-27/",
    "https://apnews.com/article/mideast-israel-gaza-yemen-saudi-iran-27-december-2026-06b9ffa293c44917b64384025629e09f"
  ]
},
{
  "id": "mind-20261227",
  "category": "Mind",
  "title": "Before giving advice, try active listening",
  "description": "Three practical communication habits: reflect, ask open questions and check what support someone wants. Original animated illustrations and AI narration.",
  "date": "Dec 27, 2026",
  "duration": "0:47",
  "lang": "English",
  "sources": [
    "https://stars.library.ucf.edu/scopus2010/9657/",
    "https://ggia.berkeley.edu/practice/active_listening"
  ]
},
  {
    "id": "world-20261226",
    "category": "World",
    "title": "World news briefing — December 26",
    "description": "Four developments from Gaza, Nigeria, Kashmir and Myanmar. Source-attributed reporting and original editorial illustrations; AI-assisted narration.",
    "date": "Dec 26, 2026",
    "duration": "0:57",
    "lang": "English",
    "sources": [
      "https://www.reuters.com/world/middle-east/israeli-strikes-gaza-kill-eight-people-palestinian-officials-say-2026-12-26/",
      "https://www.reuters.com/world/africa/christmas-crowd-crush-kills-least-20-northern-nigeria-governor-says-2026-12-26/",
      "https://www.reuters.com/world/india/avalanche-falling-boulder-kill-seven-indian-kashmir-after-heavy-snowfall-2026-12-26/",
      "https://www.reuters.com/world/china/myanmars-military-backed-leader-visit-china-ahead-peace-conference-2026-12-26/"
    ]
  },
  {
    "id": "science-20261226",
    "category": "Science",
    "title": "Why does the Moon change shape?",
    "description": "Reflected sunlight, changing perspective and a 29.5-day cycle. Original animated diagrams and AI-assisted narration.",
    "date": "Dec 26, 2026",
    "duration": "0:52",
    "lang": "English",
    "sources": [
      "https://science.nasa.gov/moon/moon-phases/"
    ]
  },
  {
    "id": "world-20261225",
    "category": "World",
    "title": "World news briefing — December 25",
    "description": "Christmas Day archive: Pope Leo’s appeal, disputed Ukraine ceasefire violations, US–China AI chip restrictions and Kinshasa flooding. AI-generated illustrations, not event footage.",
    "date": "Dec 25, 2026",
    "duration": "0:50",
    "lang": "English",
    "sources": [
      "https://apnews.com/article/4af28768a48ee51e052a2bcdfdc97d3e",
      "https://www.reuters.com/world/europe/pope-leo-sounds-alarm-about-ai-christmas-sermon-2026-12-25/",
      "https://www.reuters.com/world/europe/several-people-injured-strikes-ukraines-zaporizhzhia-authorities-say-2026-12-25/",
      "https://apnews.com/article/b2d225c16d8643a3b0d788f915843cb0",
      "https://www.reuters.com/world/trump-sign-chip-export-controls-into-law-soon-nbc-news-reports-2026-12-24/",
      "https://www.reuters.com/world/africa/floods-kill-115-congos-capital-this-week-health-ministry-report-shows-2026-12-24/",
      "https://apnews.com/article/91d8e043e8760a68902b659ddaf03b6e"
    ]
  },
  {
    "id": "africa-20261225",
    "category": "Africa",
    "title": "Africa’s Great Green Wall: more than trees",
    "description": "Land restoration and community resilience across the Sahel. The 2030 figures are targets, not completed achievements. Original illustrations and AI-assisted narration.",
    "date": "Dec 25, 2026",
    "duration": "0:58",
    "lang": "English",
    "sources": [
      "https://www.unccd.int/our-work/ggwi",
      "https://www.unccd.int/resources/publications/great-green-wall-implementation-status-and-way-ahead-2030",
      "https://www.fao.org/in-action/forest-landscape-restoration-mechanism/un-decade/world-restoration-flagships/great-green-wall/"
    ]
  },
  {
    "id": "world-20261224",
    "category": "World",
    "title": "World news briefing — December 24",
    "description": "Christmas Eve archive: Ukraine ceasefire, the US–China trade truce, UN caretaker leadership and Bethlehem celebrations. AI-generated illustrations, not event footage.",
    "date": "Dec 24, 2026",
    "duration": "0:55",
    "lang": "English",
    "sources": [
      "https://www.reuters.com/world/europe/us-monitor-christmas-ceasefire-ukraine-kyiv-says-2026-12-24/",
      "https://www.reuters.com/world/china/us-china-agree-6-month-extension-busan-trade-pact-2026-12-23/",
      "https://www.un.org/en/desa-en/un-general-assembly-appoints-catherine-pollard-caretaker-secretary-general",
      "https://apnews.com/article/33ce245cdd17082c8544603ff3b6232a",
      "https://abcnews.com/International/wireStory/thousands-gather-christmas-bethlehem-cautious-hope-139163997",
      "https://apnews.com/article/35c0c1d24eaae230333cc930de3d7061"
    ]
  },
  {
    "id": "santa-origins",
    "category": "History",
    "title": "The origins of Santa Claus",
    "description": "From Saint Nicholas and Sinterklaas to poetry and illustration: how a Christmas tradition evolved. AI-assisted animated illustrations and narration.",
    "date": "Dec 24, 2026",
    "duration": "1:00",
    "lang": "English",
    "sources": [
      "https://www.history.com/articles/santa-claus",
      "https://www.coca-colacompany.com/about-us/history/haddon-sundblom-and-the-coca-cola-santas"
    ],
    "extra": [
      "World"
    ]
  },
  {
    "id": "tech-20261224",
    "category": "Tech",
    "title": "Passkeys: the future beyond passwords",
    "description": "How passkeys use a signed proof instead of a shared password, and why account recovery still matters. AI-assisted illustrations and narration.",
    "date": "Dec 24, 2026",
    "duration": "0:58",
    "lang": "English",
    "sources": [
      "https://fidoalliance.org/passkeys/",
      "https://support.google.com/accounts/answer/13548313?hl=en",
      "https://www.cisa.gov/sites/default/files/2024-12/guidance-mobile-communications-best-practices.pdf"
    ]
  },
  {
    "id": "world-20261223",
    "category": "World",
    "title": "World news briefing — December 23",
    "description": "Archive briefing: Ukraine ahead of the holiday ceasefire, China’s proposed mineral curbs, Portugal’s cyber alert and Starship recovery. Original illustrations and AI-assisted narration.",
    "date": "Dec 23, 2026",
    "duration": "0:53",
    "lang": "English",
    "sources": [
      "https://www.reuters.com/world/europe/russia-launches-heavy-missile-attack-ukraine-hours-before-christmas-ceasefire-2026-12-23/",
      "https://www.reuters.com/world/china/china-weighs-broader-rare-earth-export-curbs-showdown-over-us-chip-bill-sources-2026-12-23/",
      "https://live.euronext.com/en/financial-news/portugal-puts-cyber-crisis-office-alert-ai-driven-attacks-surge",
      "https://ca.finance.yahoo.com/news/spacex-aims-cap-starship-flight-100521517.html",
      "https://www.spacex.com/launches/starship-flight-16/",
      "https://uk.marketscreener.com/news/portugal-puts-cyber-crisis-office-on-alert-as-ai-driven-attacks-surge-ce7959dadd8df72d"
    ]
  },
  {
    "id": "bbc-licence-fr",
    "category": "World",
    "title": "La redevance BBC : pourquoi fait-elle polémique ?",
    "description": "Édition du 22 décembre 2026 : règles de la TV Licence, débats et projet de réforme. Le tarif annoncé pour la réforme est distingué du tarif en vigueur. Illustrations et narration assistées par IA.",
    "date": "Dec 22, 2026",
    "duration": "2:00",
    "lang": "Français",
    "sources": [
      "https://www.gov.uk/find-licences/tv-licence",
      "https://www.tvlicensing.co.uk/do-you-need-a-licence/what-can-i-watch-without",
      "https://www.gov.uk/government/news/cost-of-tv-licence-fee-set-for-202627",
      "https://www.gov.uk/government/news/first-cut-to-licence-fee-in-history-brings-price-down-for-millions-of-households",
      "https://hansard.parliament.uk/commons/2026-12-09/debates/FA09A317-9170-4BA5-968E-8FCF883DCE67/BBCFunding"
    ]
  },
  {
    "id": "world-20261222",
    "category": "World",
    "title": "World news briefing — Dec 22",
    "description": "Four international developments: UN leadership, U.S.–South Korea talks, Nigeria–Niger crossings and Ukraine power cuts. Original illustrations and AI-assisted narration.",
    "date": "Dec 22, 2026",
    "duration": "0:50",
    "lang": "English"
  },
  {
    "id": "health-20261222",
    "category": "Health",
    "title": "High blood pressure: the silent danger",
    "description": "Why hypertension often goes unnoticed, its long-term risks and what can help manage it. General health education, not individual medical advice.",
    "date": "Dec 22, 2026",
    "duration": "0:47",
    "lang": "English"
  },
  {
    "id": "world-20261220",
    "category": "World",
    "title": "World news briefing — Dec 20",
    "description": "Four international developments from Syria, France, the Middle East and Australia. Original illustrations and AI-assisted narration.",
    "date": "Dec 20, 2026",
    "duration": "0:58",
    "lang": "English"
  },
  {
    "id": "mind-20261220",
    "category": "Mind",
    "title": "Why we overthink when we care about someone",
    "description": "Understand rumination, worry and how to separate facts from assumptions. General educational information, not diagnosis.",
    "date": "Dec 20, 2026",
    "duration": "0:53",
    "lang": "English"
  },
  {
    "id": "world-1219",
    "category": "World",
    "title": "World news briefing — Dec 19",
    "description": "Four international developments covering North Korea, Lebanon, Gaza and France.",
    "date": "Dec 19, 2026",
    "duration": "0:47",
    "lang": "English"
  },
  {
    "id": "science-sun",
    "category": "Science",
    "title": "If the Sun disappeared, you wouldn’t know for 8 minutes",
    "description": "A science thought experiment about light, gravity and Earth’s survival.",
    "date": "Dec 19, 2026",
    "duration": "0:50",
    "lang": "English"
  },
  {
    "id": "world-1218",
    "category": "World",
    "title": "World news briefing — Dec 18",
    "description": "A quick roundup of international developments.",
    "date": "Dec 18, 2026",
    "duration": "0:49",
    "lang": "English"
  },
  {
    "id": "tech-ai",
    "category": "Tech",
    "title": "Is AI coming for your job?",
    "description": "What AI exposure means for workers and the future of work.",
    "date": "Dec 18, 2026",
    "duration": "0:58",
    "lang": "English"
  },
  {
    "id": "oil-medicine",
    "category": "Science",
    "title": "From petroleum to medicine",
    "description": "How petroleum-derived materials can play a role in pharmaceutical production.",
    "date": "Dec 17, 2026",
    "duration": "0:57",
    "lang": "English"
  },
  {
    "id": "money-creation",
    "category": "Money",
    "title": "Where does money come from?",
    "description": "An illustrated explainer on banks, lending and money creation.",
    "date": "Dec 17, 2026",
    "duration": "0:48",
    "lang": "English"
  },
  {
    "id": "eco",
    "category": "Africa",
    "extra": [
      "Money"
    ],
    "title": "L’ECO : une nouvelle monnaie africaine ?",
    "description": "Les enjeux de la monnaie commune et de la souveraineté en Afrique de l’Ouest.",
    "date": "Dec 16, 2026",
    "duration": "1:40",
    "lang": "Français"
  },
  {
    "id": "world-1216",
    "category": "World",
    "title": "World news briefing — Dec 16",
    "description": "A look back at the global news briefing from December 16.",
    "date": "Dec 16, 2026",
    "duration": "1:00",
    "lang": "English"
  }
];
const $ = id => document.getElementById(id);
let active = 'All';
const search = $('search'), grid = $('video-grid'), dialog = $('watch-dialog'), player = $('player');
const matchingCategory = (video, category) => category === 'All' || video.category === category || (video.extra || []).includes(category);
function renderFilters() {
  $('filters').innerHTML = ['All',...series.map(s=>s.name)].map(name=>'<button class="filter'+(active===name?' active':'')+'" data-filter="'+name+'" aria-pressed="'+(active===name)+'">'+(name==='All'?'All videos':name)+'</button>').join('');
}
function renderVideos() {
  const q=search.value.trim().toLowerCase();
  const filtered=videos.filter(v=>matchingCategory(v,active)&&(!q||[v.title,v.category,v.description,v.date,v.lang,...(v.extra||[])].join(' ').toLowerCase().includes(q)));
  $('results-info').textContent=filtered.length+' '+(filtered.length===1?'video':'videos')+(active==='All'?'':' · '+active+' IN 60');
  grid.innerHTML=filtered.map(v=>{
    const c=series.find(s=>s.name===v.category);
    return '<button class="video-card" data-watch="'+v.id+'" style="--series-color:'+c.color+'" aria-label="Watch '+v.title.replaceAll('"','&quot;')+'"><div class="thumb"><img loading="lazy" alt="" src="assets/'+v.id+'-thumb.webp"><span class="play-circle"><span class="play-triangle"></span></span><span class="duration">'+v.duration+'</span></div><div class="card-body"><div class="card-meta"><span class="cat">'+v.category+' IN 60</span><span class="dot"></span><span>'+v.date+'</span></div><h3>'+v.title+'</h3><p>'+v.description+'</p>'+(v.lang==='English'?'':'<span class="language">'+v.lang+'</span>')+'</div></button>';
  }).join('');
  $('empty').hidden=filtered.length>0;
  $('empty-message').textContent=q?'Try a different search or explore all videos.':'There are no published '+active+' episodes in this collection yet. Explore the other IN 60 series.';
}
function chooseCategory(c,scroll=false){
  active=c;search.value='';renderFilters();renderVideos();
  document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===c));
  if(scroll) $('library').scrollIntoView({behavior:'smooth'});
}
$('series-grid').innerHTML=series.map(s=>{
  const n=videos.filter(v=>matchingCategory(v,s.name)).length;
  return '<button class="series-card" data-series="'+s.name+'" style="--series-color:'+s.color+'"><img src="assets/'+s.name.toLowerCase()+'-logo.webp" alt=""><h3>'+s.name.toUpperCase()+' IN 60</h3><p>'+s.text+'</p><span>'+(n?n+' '+(n===1?'episode':'episodes'):'Coming soon')+'</span></button>';
}).join('');
let current=null;
let previousFocus=null;
function openVideo(id,updateHash=true) {
  const v=videos.find(v=>v.id===id); if(!v) return;
  previousFocus=document.activeElement;
  current=v;
  $('player-series').textContent=v.category.toUpperCase()+' IN 60';
  $('player-title').textContent=v.title;
  $('player-description').textContent=v.description;
  const sourceBox=$('player-sources');
  if(sourceBox){
    sourceBox.replaceChildren();
    for(const value of v.sources||[]){
      try{
        const url=new URL(typeof value==='string'?value:value.url);
        if(url.protocol!=='https:')continue;
        const link=document.createElement('a');
        link.href=url.href;link.target='_blank';link.rel='noopener noreferrer';
        link.textContent=url.hostname.replace(/^www\./,'');
        sourceBox.append(link,document.createTextNode(' '));
      }catch{}
    }
    sourceBox.hidden=!sourceBox.childNodes.length;
  }
  $('player-meta').textContent=v.date+' • '+v.duration+' • '+v.lang;
  $('player-status').textContent='';
  player.poster='assets/'+v.id+'-poster.webp';
  player.src='assets/'+v.id+'.mp4';
  if(!dialog.open) dialog.showModal();
  document.body.style.overflow='hidden';
  if(updateHash) history.replaceState(null,'','#watch='+v.id);
}
function closePlayer(){ if(dialog.open) dialog.close(); }
dialog.addEventListener('close',()=>{
  player.pause();player.removeAttribute('src');player.load();current=null;
  document.body.style.overflow='';
  if(location.hash.startsWith('#watch=')) history.replaceState(null,'','#library');
  previousFocus?.focus({preventScroll:true});
});
dialog.addEventListener('click',e=>{if(e.target===dialog) closePlayer()});
$('close-player').addEventListener('click',closePlayer);
$('share-video').addEventListener('click',async()=>{
 if(!current) return;
 const link=new URL(location.href);link.hash='watch='+current.id;
 try{await navigator.clipboard.writeText(link.href);$('player-status').textContent='Video link copied.'}
 catch{ $('player-status').textContent='Copy the link from your browser address bar.'; }
});
player.addEventListener('error',()=>{if(current)$('player-status').textContent='The video could not load. Please close and reopen it.'});
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-watch],[data-filter],[data-series],[data-nav],.search-trigger');
 if(!button)return;
 if(button.dataset.watch){openVideo(button.dataset.watch);return}
 if(button.dataset.filter){chooseCategory(button.dataset.filter);return}
 if(button.dataset.series){chooseCategory(button.dataset.series,true);return}
 if(button.dataset.nav){e.preventDefault();chooseCategory(button.dataset.nav,true);return}
 if(button.classList.contains('search-trigger')){$('library').scrollIntoView({behavior:'smooth'});search.focus({preventScroll:true})}
});
$('reset-filter').addEventListener('click',()=>chooseCategory('All'));
search.addEventListener('input',renderVideos);
function handleHash(){const value=location.hash;if(value.startsWith('#watch='))openVideo(value.slice(7),false);}
window.addEventListener('hashchange',handleHash);
chooseCategory('All');handleHash();

