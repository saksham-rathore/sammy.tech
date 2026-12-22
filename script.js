const root=document.documentElement;
const clock=document.getElementById('jakarta-time');
const languageButton=document.getElementById('language-toggle');
const languageLabel=document.getElementById('language-label');
const themeButton=document.getElementById('theme-toggle');
const themeSwitch=document.getElementById('theme-switch');

function updateClock(){clock.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit',hourCycle:'h23'}).format(new Date())}
function setLanguage(language){root.lang=language;languageLabel.textContent=language.toUpperCase();languageButton.setAttribute('aria-label',language==='en'?'Switch language to Indonesian':'Switch language to English');document.querySelectorAll('[data-en][data-id]').forEach(element=>{element.textContent=element.dataset[language]});localStorage.setItem('sammy-language',language)}
function setTheme(theme){root.dataset.theme=theme;themeButton.setAttribute('aria-pressed',String(theme==='dark'));themeButton.setAttribute('aria-label',theme==='dark'?'Switch to light mode':'Switch to dark mode');themeSwitch.setAttribute('aria-checked',String(theme==='dark'));document.querySelector('meta[name="theme-color"]').content=theme==='dark'?'#171a18':'#ffffff';localStorage.setItem('sammy-theme',theme)}

updateClock();setInterval(updateClock,15000);
document.getElementById('year').textContent=new Date().getFullYear();
setLanguage(localStorage.getItem('sammy-language')==='id'?'id':'en');
setTheme(localStorage.getItem('sammy-theme')==='dark'?'dark':'light');
languageButton.addEventListener('click',()=>setLanguage(root.lang==='en'?'id':'en'));
themeButton.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
themeSwitch.addEventListener('click',()=>setTheme(root.dataset.theme==='dark'?'light':'dark'));
