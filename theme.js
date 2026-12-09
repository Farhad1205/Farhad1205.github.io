(() => {
 const root=document.documentElement; const button=document.querySelector('[data-theme-toggle]');
 const stored=localStorage.getItem('farhad-theme');
 function setTheme(theme){root.dataset.theme=theme;if(button){button.textContent=theme==='light'?'☾ Dark':'☀ Light';button.setAttribute('aria-pressed',String(theme==='light'));}}
 setTheme(stored==='light'?'light':'dark');
 button?.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';setTheme(next);localStorage.setItem('farhad-theme',next);window.dispatchEvent(new CustomEvent('themechange',{detail:next}));});
 const year=document.getElementById('year');if(year)year.textContent=new Date().getFullYear();
})();
