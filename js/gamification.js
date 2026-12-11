(() => {
 const KEY='farhad-portfolio-progress';let data;try{data=JSON.parse(localStorage.getItem(KEY))||{};}catch{data={};}
 data.xp=Number(data.xp)||0;data.pages=Array.isArray(data.pages)?data.pages:[];data.projects=Array.isArray(data.projects)?data.projects:[];data.badges=Array.isArray(data.badges)?data.badges:[];
 const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data));}catch{}};
 const toast=(message)=>{const el=document.getElementById('toast');if(!el)return;el.textContent=message;el.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove('show'),2600);};
 const badge=(id,label)=>{if(!data.badges.includes(id)){data.badges.push(id);toast('Achievement unlocked: '+label+' 🏅');}};
 const page=location.pathname.split('/').pop()||'index.html';if(!data.pages.includes(page)){data.pages.push(page);data.xp+=10;toast('+'+10+' XP · Page explored');}
 if(data.pages.includes('index.html')&&data.pages.includes('about.html')&&data.pages.includes('projects.html'))badge('explorer','Explorer');
 if(document.querySelector('[data-theme-toggle]')){document.querySelector('[data-theme-toggle]').addEventListener('click',()=>{data.xp+=5;badge('night-owl','Theme traveller');save();render();});}
 function render(){const level=Math.floor(data.xp/100)+1;const progress=data.xp%100;const label=document.getElementById('xp-label');const fill=document.getElementById('xp-fill');if(label)label.textContent='LVL '+level+' · '+data.xp+' XP';if(fill)fill.style.width=progress+'%';save();}
 window.FarhadProgress={addXP(amount,message){data.xp+=amount;if(message)toast('+'+amount+' XP · '+message);save();render();},exploreProject(id){if(!data.projects.includes(id)){data.projects.push(id);data.xp+=20;toast('+20 XP · Project explored');}if(data.projects.length>=3)badge('curious','Curious');save();render();},secret(){data.xp+=25;badge('secret-agent','Secret Agent');toast('+25 XP · Secret found!');save();render();},getData(){return {...data};}};render();
})();
