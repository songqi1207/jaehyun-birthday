const $ = s => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
let toastTimer;
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3000)}
function confetti(){if(reduced)return;const colors=['#a17cbd','#f1a9c5','#eac65e','#c7a7e3','#e49baf'];for(let i=0;i<85;i++){const bit=document.createElement('i');bit.className='confetti';bit.style.cssText=`left:${Math.random()*100}%;background:${colors[i%colors.length]};--duration:${2+Math.random()*2}s;--drift:${(Math.random()-.5)*250}px;animation-delay:${Math.random()*.7}s;border-radius:${i%3===0?'50%':'1px'}`;$('#confetti').append(bit);setTimeout(()=>bit.remove(),5000)}}
const today=new Date();const age=today.getFullYear()-2003-((today.getMonth()<11||(today.getMonth()===11&&today.getDate()<4))?1:0);$('#age').textContent=age;$('.birthday-art').setAttribute('aria-label',`분홍색 생일 케이크와 별, ${age}살 생일 장식`);
let blown=false;$('#blow').addEventListener('click',()=>{blown=!blown;$('.wish-cake').classList.toggle('blown',blown);$('#blow').textContent=blown?'촛불 다시 켜기':'소원 빌고 촛불 끄기';$('#candle-copy').textContent=blown?'마음에 품은 소원들이 하나씩 이루어지길.':'소원을 다 빌었다면 촛불을 꺼 줘.';if(blown){confetti();toast('재현아, 생일 축하해! 소원이 모두 이루어지길 ♡')}});
$('#open-letter').addEventListener('click',()=>$('#letter').showModal());$('#close-letter').addEventListener('click',()=>$('#letter').close());$('#letter').addEventListener('click',e=>{if(e.target===$('#letter')){const r=$('#letter').getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)$('#letter').close()}});
document.querySelectorAll('.wish').forEach(button=>button.addEventListener('click',()=>{const on=button.getAttribute('aria-pressed')!=='true';button.setAttribute('aria-pressed',String(on));button.querySelector('.wish-state').textContent=on?'축복이 밝혀졌어 ♡':'축복 밝히기 ＋';const remaining=document.querySelectorAll('.wish[aria-pressed="false"]').length;$('#wish-progress').textContent=remaining?`아직 ${remaining}개의 축복이 너의 빛을 기다려.`:'모든 축복이 밝혀졌어. 이 행복이 모두 너에게 닿길.';if(!remaining)confetti()}));
$('#celebrate-again').addEventListener('click',()=>{confetti();toast('오늘의 행복을 너에게 조금 더 보낼게 ✨')});
$('#share').addEventListener('click',async()=>{const text='명재현, 생일 축하해! 2003.12.04, 너답게 빛나고 다정함에 둘러싸여 매일 행복하길. ♡';try{await navigator.clipboard.writeText(text+'\n'+location.href);toast('축하 메시지와 링크를 복사했어 ♡')}catch{toast('길게 눌러 복사해 줘: 재현아, 생일 축하해! 매일 행복하길 ♡')}});
let audio,playing=false,melodyTimer,voices=[];
const notes=[[0,0.3],[0,0.15],[2,0.45],[0,0.45],[5,0.45],[4,0.8],[0,0.3],[0,0.15],[2,0.45],[0,0.45],[7,0.45],[5,0.8],[0,0.3],[0,0.15],[12,0.45],[9,0.45],[5,0.45],[4,0.45],[2,0.8],[10,0.3],[10,0.15],[9,0.45],[5,0.45],[7,0.45],[5,1]];
function playMelody(){let t=audio.currentTime+.1;notes.forEach(([n,d])=>{const oscillator=audio.createOscillator(),gain=audio.createGain();oscillator.type='sine';oscillator.frequency.value=261.63*2**(n/12);gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.13,t+.02);gain.gain.exponentialRampToValueAtTime(.001,t+d*.9);oscillator.connect(gain);gain.connect(audio.destination);oscillator.start(t);oscillator.stop(t+d);voices.push(oscillator);oscillator.onended=()=>{voices=voices.filter(v=>v!==oscillator);oscillator.disconnect();gain.disconnect()};t+=d});melodyTimer=setTimeout(()=>{if(playing)playMelody()},(t-audio.currentTime+1.5)*1000)}
$('#sound').addEventListener('click',async()=>{try{if(!audio)audio=new(window.AudioContext||window.webkitAudioContext)();if(!playing){await audio.resume();playing=true;playMelody()}else{playing=false;clearTimeout(melodyTimer);voices.forEach(v=>{try{v.stop()}catch{}});voices=[]}$('#sound').setAttribute('aria-pressed',String(playing));$('#sound span').textContent=playing?'멜로디 멈추기':'멜로디 재생'}catch{toast('이 브라우저에서는 멜로디를 재생할 수 없어')}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&playing)$('#sound').click()});

const photoCards=[...document.querySelectorAll('.photo-card')];
const photoViewer=$('#photo-viewer');
let photoIndex=0,swipeStart=null;
function showPhoto(index){
  photoIndex=(index+photoCards.length)%photoCards.length;
  const image=photoCards[photoIndex].querySelector('img');
  $('#large-photo').src=image.getAttribute('src');
  $('#large-photo').alt=image.alt;
  $('#photo-caption').textContent=image.alt;
  $('#photo-count').textContent=`${photoIndex+1} / ${photoCards.length}`;
}
photoCards.forEach((card,index)=>card.addEventListener('click',()=>{showPhoto(index);photoViewer.showModal();document.body.classList.add('viewing-photo')}));
$('#close-photo').addEventListener('click',()=>photoViewer.close());
photoViewer.addEventListener('close',()=>{document.body.classList.remove('viewing-photo');photoCards[photoIndex].focus({preventScroll:true})});
$('#previous-photo').addEventListener('click',()=>showPhoto(photoIndex-1));
$('#next-photo').addEventListener('click',()=>showPhoto(photoIndex+1));
photoViewer.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'){event.preventDefault();showPhoto(photoIndex-1)}if(event.key==='ArrowRight'){event.preventDefault();showPhoto(photoIndex+1)}});
photoViewer.addEventListener('click',event=>{if(event.target===photoViewer)photoViewer.close()});
const photoStage=$('.photo-stage');
photoStage.addEventListener('touchstart',event=>{if(event.touches.length===1)swipeStart={x:event.touches[0].clientX,y:event.touches[0].clientY};else swipeStart=null},{passive:true});
photoStage.addEventListener('touchend',event=>{if(!swipeStart||!event.changedTouches.length)return;const dx=event.changedTouches[0].clientX-swipeStart.x,dy=event.changedTouches[0].clientY-swipeStart.y;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5)showPhoto(photoIndex+(dx<0?1:-1));swipeStart=null},{passive:true});
