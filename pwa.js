(()=>{const status=document.getElementById('offlineStatus'),button=document.getElementById('installExam');let promptEvent=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();promptEvent=e;button.hidden=false});
button.addEventListener('click',async()=>{if(!promptEvent)return;const e=promptEvent;promptEvent=null;button.hidden=true;try{await e.prompt();await e.userChoice}catch{status.textContent='Utilise le menu du navigateur pour installer.'}});
window.addEventListener('appinstalled',()=>{button.hidden=true;status.textContent='Application installée.'});
if(location.protocol==='file:'){status.textContent='Mode fichier : le contenu fonctionne localement. Pour installer, utilise un hébergement HTTPS.';return}
if(!('serviceWorker' in navigator)||!window.isSecureContext){status.textContent='Installation et cache indisponibles dans ce contexte.';return}
const dead=setTimeout(()=>{if(!navigator.serviceWorker.controller)status.textContent='Cache en préparation ou indisponible. Réessaie après actualisation.'},8000);
function ready(){clearTimeout(dead);status.textContent='Cache hors connexion actif. Installation via le menu du navigateur si proposée.'}
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(navigator.serviceWorker.controller)ready()});
navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{if(navigator.serviceWorker.controller)ready()}).catch(()=>{clearTimeout(dead);status.textContent='Cache non activé : vérifie la connexion et les fichiers du site.'});
})();