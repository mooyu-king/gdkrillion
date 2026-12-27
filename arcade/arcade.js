(()=>{
 const data=[{"title":"WWE Krillion","path":"/wwe-krillion/","cover":"/wwe-krillion/gdkrillion-wwe-cover.webp","hook":"Beat the twenty second clock"},{"title":"Blox Fruits Krillion","path":"/blox-fruits-krillion/","cover":"/blox-fruits-krillion/gdkrillion-blox-cover.webp","hook":"Read a name under pressure"},{"title":"Kpop Krillion","path":"/kpop-krillion/","cover":"/arcade/kpop-krillion/gdkrillion-kpop-krillion-cover.webp","source":"https://kpopkrillion.app","entry":"/practice/","hook":"Read the cue before you type","drill":[["Mark the target","Name a BTS member’s solo record. What are you typing?","A record title","A member’s name","0","Record is the object. The member identifies whose music qualifies."],["Reverse the cue","Who made Golden? Pick the artist.","Golden","Jung Kook","1","Who asks for a person. Golden is already in the prompt."]]},{"title":"Siege Krillion","path":"/siege-krillion/","cover":"/winter/gdkrillion-siege-krillion-cover.webp","source":"https://siegekrillion.net","entry":"/partner/","hook":"Tempo practice"},{"title":"Gym Krillion","path":"/gym-krillion/","cover":"/arcade/gym-krillion/gdkrillion-gym-krillion-cover.webp","source":"https://gymkrillion.online","entry":"/play/","hook":"Read equipment in three beats","drill":[["Read the clue","Which clue points to a jump rope?","A cord passing underfoot","A rope anchored at a wall","0","Look for a complete loop under the feet."],["Second turn","What matters most when two ropes look alike?","The color of the handles","How the rope is used","1","A wave and a skip require different equipment."]]},{"title":"Liftillion","path":"/liftillion/","cover":"/arcade/liftillion/gdkrillion-liftillion-cover.webp","source":"https://gymkrillion.online","entry":"/play-lift/","hook":"Read the lift from its starting position","drill":[["Read the clue","Which clue suggests a deadlift?","A bar starting on the floor","A bench beneath the shoulders","0","The start on the floor distinguishes this pair."],["Second turn","The question names the bar and asks for a movement. What goes in the box?","Barbell","Deadlift","1","The prompt gives the object and asks for the action."]]},{"title":"Doomsday Quiz","path":"/doomsday-quiz/","cover":"/arcade/doomsday-quiz/gdkrillion-doomsday-quiz-cover.webp","source":"https://doomsdayquiz.games","entry":"/play/","hook":"Practice a clean seven-clue run","drill":[["Read the clue","A question starts with Who plays. Which name fits?","A performer","A location","0","Cast questions ask for the credited performer."],["Second turn","Which phrase asks for a fictional identity?","Who portrays the hero?","Which character appears?","1","Look at the noun following which."]]}],host=location.hostname,home=()=>location.pathname==='/',select=s=>document.querySelector(s)
document.addEventListener('keydown',e=>{if(e.key==='Escape')for(const m of document.querySelectorAll('details[open]')){m.open=false;m.querySelector('summary')?.focus()}})
 addEventListener('pageshow',()=>document.querySelectorAll('.rec-more').forEach(m=>m.open=false))
  const player=select('.arc-player')
 if(!player)return
 const installer=select('header #install-app,header #install-open,header #install-button')
 if(installer){
 let prompt=null
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();prompt=e})
 installer.addEventListener('click',async()=>{
 if(prompt){const ready=prompt;prompt=null;try{await ready.prompt();return}catch{}}
 let box=select('#arc-install')
 if(!box){
 box=document.createElement('dialog');box.id='arc-install';box.setAttribute('aria-labelledby','arc-install-heading')
 box.innerHTML='<h2 id="arc-install-heading">Keep this game handy</h2><p>On iPhone or iPad, open Share in Safari and choose Add to Home Screen. On Android, look for Install app or Add to Home screen in your browser menu. On a computer, bookmark this page if installation is unavailable.</p><form method="dialog"><button>Close</button></form>'
 document.body.append(box)
 }
 box.showModal()
 })
 }
 const current=data.find(g=>g.path===location.pathname||g.path===location.pathname+'/')
 const open=select('#arc-open'),back=select('#arc-back'),zoom=select('#arc-zoom'),msg=select('#arc-status'),box=select('.arc-window')
 let frame,timer,deadline
 function stop(){clearInterval(timer);clearTimeout(deadline)}
 function reset(){stop();delete player.dataset.ready;player.classList.remove('arc-full');if(document.fullscreenElement===player)document.exitFullscreen().catch(()=>{});sync();frame?.remove();frame=null;box.classList.remove('arc-running');open.hidden=false;back.hidden=true;msg.textContent='';open.focus({preventScroll:true})}
 window.addEventListener('message',e=>{
 if(!frame||e.source!==frame.contentWindow||e.origin!==current.source||e.data!=='game-ready')return
 stop();msg.textContent='';player.dataset.ready='yes'
 })
 open.disabled=false
 open.onclick=()=>{
 stop();frame?.remove();delete player.dataset.ready
 frame=document.createElement('iframe');frame.title=current.title;frame.allowFullscreen=true;frame.referrerPolicy='strict-origin-when-cross-origin'
 if(matchMedia('(max-width:700px),(max-height:480px)').matches&&!document.fullscreenElement){player.classList.add('arc-full');sync()}
 frame.src=current.source+(open.dataset.entry||current.entry||'/play/');delete open.dataset.entry;box.classList.add('arc-running');open.hidden=true;back.hidden=false;box.append(frame);msg.textContent='Opening game…';if(!player.classList.contains('arc-full'))box.scrollIntoView({block:'center',behavior:'instant'})
 timer=setInterval(()=>frame?.contentWindow?.postMessage('check-game',current.source),350)
 deadline=setTimeout(()=>{reset();msg.textContent='The game did not respond. Try again or open the official site.';open.querySelector('span').textContent='Try again'},35000)
 }
 const daily=select('#arc-daily');if(daily)daily.onclick=()=>{open.dataset.entry='/play-daily/';open.click()}
 back.onclick=reset
 zoom.onclick=async()=>{if(document.fullscreenElement){await document.exitFullscreen();return}
 if(player.classList.contains('arc-full'))player.classList.remove('arc-full')
 else try{await player.requestFullscreen()}catch{player.classList.add('arc-full')}
 sync()}
 function sync(){zoom.querySelector('span').textContent=document.fullscreenElement||player.classList.contains('arc-full')?'Exit':'Full screen'}
 document.addEventListener('fullscreenchange',sync)
 document.addEventListener('keydown',e=>{if(e.key==='Escape'){player.classList.remove('arc-full');sync()}})
 const drill=select('.arc-drill'),buttons=[...drill.querySelectorAll('button[data-answer]')]
 let q=0,hits=0
 function question(){const step=current.drill[q];drill.querySelector('h3').textContent=step[1];drill.querySelector('small').textContent=step[0].toUpperCase()+' · '+(q+1)+' / 2';buttons.forEach((b,i)=>{b.disabled=false;b.querySelector('span').textContent=step[i+2]});drill.querySelector('output').textContent='';drill.querySelector('.arc-next').hidden=true}
 buttons.forEach((b,i)=>b.onclick=()=>{const step=current.drill[q],ok=i==step[4];if(ok)hits++;buttons.forEach(a=>a.disabled=true);const next=drill.querySelector('.arc-next');next.hidden=false;next.textContent=q?'↻ Practice again':'Next decision →';drill.querySelector('output').textContent=(ok?'Correct. ':'Try a different approach. ')+step[5]+'  Score '+hits+' / 2'})
 drill.querySelector('.arc-next').onclick=()=>{q=1-q;if(!q)hits=0;question();buttons[0].focus()}
 question()
})();