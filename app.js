const $=s=>document.querySelector(s)
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
let state;try{state=JSON.parse(localStorage.getItem('windowkind-v1'))}catch{}state=state||{rooms:[{name:'Living room',facing:'West',light:'Soft',noise:'Quiet'},{name:'Bedroom',facing:'East',light:'Bright',noise:'Quiet'}],saved:[],logs:[],activeSession:null,completedSessions:[]}
state.activeSession=state.activeSession||null;state.completedSessions=state.completedSessions||[];let tab='today',activity='Reading',duration=30,day='Tomorrow',freeFrom='09:00',freeUntil='21:00'
const activities=['Reading','Deep work','Video call','Unwind'];const days=['Today','Tomorrow','In 2 days','In 3 days','In 4 days','In 5 days','In 6 days']
function persist(){try{localStorage.setItem('windowkind-v1',JSON.stringify(state))}catch{toast('Storage unavailable. Changes last for this visit.')}}function toast(t){$('#toast').textContent=t
$('#toast').style.display='block';setTimeout(()=>$('#toast').style.display='none',3000)}function modal(content){$('#modal').innerHTML=content
$('#dialog').showModal()}$('#close').onclick=()=>$('#dialog').close()
$('#dialog').addEventListener('click',e=>{if(e.target===$('#dialog'))$('#dialog').close()});
function parseTime(value){const [h,m]=value.split(':').map(Number);return h*60+m}
function formatTime(total){total=((total%1440)+1440)%1440;return String(Math.floor(total/60)).padStart(2,'0')+':'+String(total%60).padStart(2,'0')}
function freeMinutes(){let end=parseTime(freeUntil);if(end<=parseTime(freeFrom))end+=1440;return end-parseTime(freeFrom)}
function recommendations(){if(freeMinutes()<duration)return[];return state.rooms.filter(r=>r.available!==false).map((r,i)=>{let score=activity==='Deep work'?(r.noise==='Quiet'?92:71):activity==='Video call'?(r.light==='Bright'?94:77):activity==='Reading'?(r.light==='Soft'?96:82):(r.noise==='Quiet'?93:75)
if(duration>45&&i===0)score-=12;let start=parseTime(freeFrom)+(i%2)*30;if(start+duration>parseTime(freeFrom)+freeMinutes())start=parseTime(freeFrom)+freeMinutes()-duration;return{room:r.name,score,time:formatTime(start),light:r.light,noise:r.noise,why:activity==='Video call'?'Even light in front of you makes this a better setup for a call.':activity==='Deep work'?'A quieter stretch with less visual distraction fits focused work.':activity==='Unwind'?'A quiet corner and gentler light give you room to slow down.':'Soft daylight makes this a comfortable corner to settle into a book.'}}).sort((a,b)=>b.score-a.score)}
function render(){document.querySelectorAll('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===tab))
if(tab==='today')today();else if(tab==='rooms')rooms();else saved()}
function today(){
  const recs=recommendations(),best=recs[0],availableRooms=state.rooms.filter(r=>r.available!==false).length;
  const timeOptions=(step,selected,after=null)=>{
    const values=after===null?Array.from({length:1440/step},(_,i)=>({value:formatTime(i*step),label:formatTime(i*step)})):Array.from({length:1440/step-1},(_,i)=>{const total=parseTime(after)+(i+1)*step,value=formatTime(total);return{value,label:value+(total>=1440?' (+1 day)':'')}});
    return values.map(item=>'<option value="'+item.value+'" '+(item.value===selected?'selected':'')+'>'+item.label+'</option>').join('');
  };
  const suggestions=best?'<div class="label">YOUR BEST FIT</div><article class="card"><div class="scene"><span class="tag">✧ '+esc(best.light)+' light</span></div><div class="card-body"><div class="row"><h3>'+esc(best.room)+'</h3><span class="match">'+best.score+'% sample fit</span></div><p class="meta">'+day+' · '+best.time+' · '+duration+' min</p><div class="reason">✧ '+best.why+'</div><button class="primary" id="view-best">Explore this moment ↗</button></div></article><div class="section-title">Tap to explore another good corner <span>↓</span></div>'+recs.slice(1).map((r,i)=>'<button class="mini" style="width:100%;text-align:left;color:inherit" data-rec="'+(i+1)+'"><div class="row"><strong>'+esc(r.room)+'</strong><span class="match">'+r.score+'% sample fit</span></div><p>'+r.time+' · '+esc(r.light)+' light · '+esc(r.noise)+'</p></button>').join(''):availableRooms===0?'<p>All rooms are unchecked. Turn on a room in My rooms to include it in suggestions.</p>':'<p>That free window is shorter than your session. Adjust the times or session length.</p>';
  $('#screen').innerHTML='<div class="label">YOUR HOME, IN RHYTHM</div><h2>Find your good<br>moment.</h2><p class="sub">What would you like to make space for?</p><div class="label">WHEN ARE YOU FREE?</div><div class="chips" aria-label="Choose day">'+days.map(d=>'<button class="chip '+(day===d?'active':'')+'" aria-pressed="'+(day===d)+'" data-day="'+d+'">'+d+'</button>').join('')+'</div><div class="chips">'+activities.map(a=>'<button class="chip '+(activity===a?'active':'')+'" aria-pressed="'+(activity===a)+'" data-activity="'+a+'">'+a+'</button>').join('')+'</div><div class="controls schedule-controls"><div class="schedule-field"><label for="duration">Session length</label><div class="duration-field"><input id="duration" type="number" min="15" max="240" step="15" value="'+duration+'" aria-label="Available duration in minutes"><span>min</span></div></div><div class="schedule-field"><label for="free-from">Free from</label><select id="free-from" aria-label="Free from">'+timeOptions(30,freeFrom)+'</select></div><div class="schedule-field"><label for="free-until">Until</label><select id="free-until" aria-label="Until">'+timeOptions(30,freeUntil,freeFrom)+'</select></div><span class="note schedule-note">30-minute time steps · Until is always after Free from</span></div>'+suggestions+'<p class="note">Illustrative fit scores and forecasts. No live weather, sensors, or trained AI model are connected.</p>';
  document.querySelectorAll('[data-day]').forEach(b=>b.onclick=()=>{day=b.dataset.day;today()});
  document.querySelectorAll('[data-activity]').forEach(b=>b.onclick=()=>{activity=b.dataset.activity;today()});
  $('#duration').onchange=e=>{duration=Math.min(240,Math.max(15,Math.round((Number(e.target.value)||15)/15)*15));today()};
  $('#free-from').onchange=e=>{freeFrom=e.target.value;const gap=(parseTime(freeUntil)-parseTime(freeFrom)+1440)%1440;if(gap<30)freeUntil=formatTime(parseTime(freeFrom)+30);today()};
  $('#free-until').onchange=e=>{freeUntil=e.target.value;today()};
  if(best)$('#view-best').onclick=()=>detail(best);
  document.querySelectorAll('[data-rec]').forEach(b=>b.onclick=()=>detail(recs[Number(b.dataset.rec)]));
}
function detail(r){modal('<div class="label">YOUR '+activity.toUpperCase()+' MOMENT</div><h2>'+esc(r.room)+'</h2><p>'+day+' at '+r.time+' · '+duration+' minutes</p><span class="match">'+r.score+'% illustrative fit</span><div class="bars" aria-label="Illustrative daylight intensity from 8 AM to 6 PM">'+[25,40,65,90,80,60,45,25].map(n=>'<i style="height:'+n+'%"></i>').join('')+'</div><div class="scale"><span>08:00</span><span>Daylight rhythm · demo</span><span>18:00</span></div><h3>Why this fits</h3><p>'+r.why+' This sample ranks room conditions against your chosen activity and available time.</p><p class="note">Real predictions would learn from your room observations, time of day and past comfort ratings. Forecast uncertainty would be shown before planning.</p><button class="secondary" id="start-session">Start a session</button><button class="primary" id="save">Save this moment</button>')
$('#start-session').onclick=()=>startSession(r);$('#save').onclick=()=>{let key=r.room+activity+duration+r.time
if(!state.saved.some(s=>s.key===key)){state.saved.push({...r,key,activity,duration,day,freeFrom,freeUntil,id:Date.now(),feedback:null});persist()}$('#dialog').close();toast('Saved to My moments')}}
function rooms(){$('#screen').innerHTML='<div class="label">A HOME THAT GETS TO KNOW YOU</div><h2>Your little<br>ecosystem.</h2><p class="sub">Small observations help future forecasts learn your rooms.</p>'+state.rooms.map((r,i)=>'<article class="mini"><div class="row"><h3>'+esc(r.name)+'</h3><span class="match">'+esc(r.facing)+'</span></div><p>'+esc(r.light)+' light · '+esc(r.noise)+'</p><label class="availability-toggle"><input type="checkbox" data-availability="'+i+'" '+(r.available===false?'':'checked')+'><span>Available for suggestions</span></label><button class="textbtn" data-log="'+i+'">+ Log current conditions</button></article>').join('')+'<button id="add-room" class="secondary">+ Add a room</button><div class="section-title">Recent observations <span>'+state.logs.length+'</span></div>'+state.logs.slice(-3).reverse().map(l=>'<div class="mini"><strong>'+esc(l.room)+'</strong><p>'+esc(l.light)+' light · '+esc(l.noise)+' · '+esc(l.at)+'</p></div>').join('')+'<p class="note">Rooms without a check are left out of suggestions. Conditions stay in this browser; logging does not train a model.</p>'
$('#add-room').onclick=()=>{modal('<h2>A new corner.</h2><form id="room-form"><label for="name">Room name</label><input id="name" required maxlength="40" placeholder="e.g. Kitchen nook"><label for="facing">Window direction</label><select id="facing"><option>North</option><option>East</option><option>South</option><option>West</option><option>Not sure</option></select><p class="note">No camera or location access needed.</p><button class="primary">Add room</button></form>')
$('#room-form').onsubmit=e=>{e.preventDefault()
let name=$('#name').value.trim()
if(!name){$('#name').setCustomValidity('Enter a room name.')
$('#name').reportValidity()
$('#name').oninput=()=>$('#name').setCustomValidity('');return}state.rooms.push({name,facing:$('#facing').value,light:'Soft',noise:'Quiet',available:true});persist()
$('#dialog').close();rooms();toast('Room added with sample conditions')}}
document.querySelectorAll('[data-availability]').forEach(b=>b.onchange=()=>{let room=state.rooms[Number(b.dataset.availability)];room.available=b.checked;persist();rooms();toast(room.available?'Room included in suggestions':'Room hidden from suggestions')});document.querySelectorAll('[data-log]').forEach(b=>b.onclick=()=>log(Number(b.dataset.log)))}
function log(i){let r=state.rooms[i];modal('<div class="label">A QUICK CHECK-IN</div><h2>How is '+esc(r.name)+'?</h2><form id="log-form"><label for="light">Light right now</label><select id="light"><option>Soft</option><option>Bright</option><option>Dim</option></select><label for="noise">Sound right now</label><select id="noise"><option>Quiet</option><option>Some noise</option><option>Loud</option></select><p class="note">In the full app, repeated observations would teach the model your room’s daily rhythm.</p><button class="primary">Save observation</button></form>')
$('#light').value=r.light
$('#noise').value=r.noise
$('#log-form').onsubmit=e=>{e.preventDefault();r.light=$('#light').value;r.noise=$('#noise').value
state.logs.push({room:r.name,light:r.light,noise:r.noise,at:new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})});persist()
$('#dialog').close();rooms();toast('Observation saved')}}
function saved(){$('#screen').innerHTML='<div class="label">MAKE A LITTLE SPACE</div><h2>My moments.</h2><p class="sub">A small plan for a home that feels good.</p><p class="note">Saving keeps the plan here. It does not change recommendation scores yet.</p>'+(state.saved.length?state.saved.map((s,i)=>'<article class="mini"><div class="label">'+esc(s.day||'Tomorrow')+' · '+s.time+'</div><h3 style="margin-top:12px">'+esc(s.activity)+' in '+esc(s.room)+'</h3><p>'+s.duration+' minutes · '+esc(s.light)+' light</p>'+(s.feedback?'<span class="match">Feedback: '+esc(s.feedback)+'</span>':'<button class="primary" data-feedback="'+i+'">How did it feel?</button>')+'<button class="textbtn" style="display:block" data-remove="'+i+'">Remove moment</button></article>').join(''):'<div class="empty"><b>♡</b><h3>Something to look forward to.</h3><p class="sub">Choose an activity on Today and save a room-and-time suggestion here.</p><button class="primary" id="discover">Find a moment</button></div>')
if($('#discover'))$('#discover').onclick=()=>{tab='today';render()};if(state.completedSessions.length)$('#screen').insertAdjacentHTML('beforeend','<div class="section-title">Recent sessions</div>'+state.completedSessions.slice(-3).reverse().map(x=>'<article class="mini"><strong>'+esc(x.activity)+' · '+esc(x.room)+'</strong><p>'+esc(x.day||'Today')+' at '+esc(x.time||'—')+' · '+esc(x.duration)+' min</p><span class="match">'+esc(x.feedback||'Not rated yet')+'</span></article>').join(''))
document.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{state.saved.splice(Number(b.dataset.remove),1);persist();saved();toast('Moment removed')})
document.querySelectorAll('[data-feedback]').forEach(b=>b.onclick=()=>{let i=Number(b.dataset.feedback);modal('<div class="label">HELP YOUR HOME LEARN</div><h2>Did the moment fit?</h2><p>Your comfort rating would help personalize future recommendations.</p><div class="chips">'+['Just right','Too bright','Too noisy'].map(t=>'<button class="chip" data-rating="'+t+'">'+t+'</button>').join('')+'</div><p class="note">Demo feedback is saved locally. No model is trained.</p>')
document.querySelectorAll('[data-rating]').forEach(x=>x.onclick=()=>{state.saved[i].feedback=x.dataset.rating;persist()
$('#dialog').close();saved();toast('Thanks — feedback saved')})})}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;render()})
$('#about').onclick=()=>modal('<div class="label">MEET WINDOWKIND</div><h2>Your home has<br>a rhythm.</h2><p>Windowkind recommends a room and a time for reading, focused work, video calls or unwinding. It aims to learn the changing light and quiet of your own home.</p><h3>Try the prototype</h3><p>1. Choose an activity and duration on Today.<br>2. Explore and save a suggested moment.<br>3. Open My moments to leave feedback.<br>4. Add a room or log conditions in My rooms.</p><p class="note">This is a clickable mobile concept. All forecasts are illustrative. No accounts, notifications, external data, sensors, or AI training are connected. Changes stay in this browser.</p>');render();
// First-visit guide: explain the purpose and the sample fit score before exploration.
function showWelcome(){
  modal('<div class="label">A QUICK INTRODUCTION</div><h2>Find a room that fits your moment.</h2><p>Windowkind helps you choose a room and time for reading, focused work, video calls or unwinding, based on the light and quiet in your home.</p><ol class="welcome-steps"><li><span>Choose an activity and how much time you have.</span></li><li><span>Compare the suggested rooms and times.</span></li><li><span>Open a suggestion to see why it fits, then save it if you like.</span></li></ol><div class="welcome-note"><strong>About the fit score</strong><br>It compares sample room conditions with your activity — for example, quiet for focused work or soft light for reading. The scores are illustrative, not live predictions.</div><button class="primary" id="welcome-start">Sounds good — explore</button>');
  $('#welcome-start').onclick=()=>{try{localStorage.setItem('windowkind-welcome-seen','yes')}catch{};$('#dialog').close()};
}
document.addEventListener('DOMContentLoaded',()=>{
  $('#about').onclick=showWelcome;
  updateSessionBanner();try{if(localStorage.getItem('windowkind-welcome-seen')!=='yes')showWelcome()}catch{showWelcome()}
});
let sessionInterval=null;
function updateSessionBanner(){
  if(sessionInterval){clearInterval(sessionInterval);sessionInterval=null}
  const banner=$('#session-banner');if(!banner)return;
  const tick=()=>{
    const session=state.activeSession;
    if(!session){banner.hidden=true;return}
    const remaining=Math.max(0,Math.ceil((session.endsAt-Date.now())/1000));
    if(remaining===0){finishSession();return}
    const minutes=String(Math.floor(remaining/60)).padStart(2,'0');
    const seconds=String(remaining%60).padStart(2,'0');
    banner.hidden=false;
    const elapsed=Math.max(0,session.duration*60000-remaining*1000);
    const progress=Math.min(100,Math.round(elapsed/(session.duration*60000)*100));
    banner.innerHTML='<div class="session-main"><div><div class="label">FOCUS SESSION</div><strong>'+esc(session.activity)+' · '+esc(session.room)+'</strong></div><div class="session-clock">'+minutes+':'+seconds+'</div></div><div class="session-progress" role="progressbar" aria-label="Session progress" aria-valuenow="'+progress+'" aria-valuemin="0" aria-valuemax="100"><i style="width:'+progress+'%"></i></div><div class="session-actions"><span>'+progress+'% complete</span><button class="textbtn" id="end-session">Finish session</button></div>';
    $('#end-session').onclick=finishSession;
  };
  tick();if(state.activeSession)sessionInterval=setInterval(tick,1000);
}
function startSession(roomSuggestion){
  if(state.activeSession){toast('Finish your current session first');return}
  const now=Date.now();
  state.activeSession={room:roomSuggestion.room,activity,duration,day,time:roomSuggestion.time,startedAt:now,endsAt:now+duration*60000};
  persist();$('#dialog').close();render();toast('Session started');
}
function finishSession(){
  const session=state.activeSession;if(!session)return;
  state.activeSession=null;
  const completed={...session,endedAt:Date.now(),feedback:null};
  state.completedSessions.push(completed);persist();updateSessionBanner();
  modal('<div class="label">SESSION COMPLETE</div><h2>How did it feel?</h2><p>You spent '+completed.duration+' minutes on '+esc(completed.activity)+' in '+esc(completed.room)+'.</p><p>Your rating helps explain which room conditions work for you.</p><div class="chips">'+['Just right','Too bright','Too noisy','Could not focus'].map(r=>'<button class="chip" data-session-rating="'+r+'">'+r+'</button>').join('')+'</div><p class="note">This demo stores your rating in this browser. It does not train a model.</p>');
  document.querySelectorAll('[data-session-rating]').forEach(button=>button.onclick=()=>{completed.feedback=button.dataset.sessionRating;persist();$('#dialog').close();toast('Thanks — feedback saved')});
}
const renderWithoutSession=render;
render=function(){renderWithoutSession();updateSessionBanner()};
