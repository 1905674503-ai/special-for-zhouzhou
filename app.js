const memories = [
 [7,'我们的第一次合照','us','这是我们的第一次合照。第一次，我们一起出现在同一张照片里。'],
 [9,'八分山的日落','us','我们一起去八分山看日落。照片留下了那天的晚霞，也留下了靠在一起的我们。'],
 [5,'提前跨年的我们','us','这是我们一起提前跨年时的蛋糕。和你一起，把平凡的一天过成了值得记住的日子。'],
 [35,'一起拼好的小小浪漫','us','快要分开的时候，我们一起拼了积木花，也一起去武汉天地拍了大头贴。花和照片，都留下了我们认真在一起的时刻。'],
 [4,'靠近一点的我们','us'],[33,'动物园里的小羊角','us','我们一起去动物园看小动物。你戴着这个羊角发箍特别好看，我想把这个样子好好留在相册里。'],[31,'收藏你的笑容','you'],
 [8,'同一个镜头里','us'],[14,'一个拥抱的距离','us'],
 [30,'你穿上了漂亮的裙子','us','那天，你穿上了漂亮的裙子。阳光下，我们一起留下了这张影子的合照。'],[11,'你和猫咪','you'],[21,'你笑我自恋的样子','us','一起吃饭时，你笑我自恋，捂着脸笑成了这样。现在再看这张照片，我还是会跟着笑起来。'],
 [6,'镜头里的你','you'],[10,'生活的小小片段','you'],[12,'课桌边的合照','us'],[13,'把冬天穿得暖暖的','you'],[15,'树荫下的你','you'],[16,'花开时留下的照片','us'],[17,'好好吃饭的日常','you'],[18,'笑成一团的我们','us'],[19,'吹一个小小的泡泡','us'],[20,'一起出门的日子','us'],
 [22,'一束淡紫色的花','flowers'],[23,'窗边的花开了','flowers'],[24,'换一种色调看花','flowers'],[25,'花也有自己的姿态','flowers'],[26,'一捧蓝紫色','flowers'],[27,'阳光里的粉色花朵','flowers'],[28,'把花留下来','flowers'],[29,'草地上的白裙子','you'],[32,'想收藏的日常','you'],[34,'我们的小小相片','us']
].map(([id,title,category,story])=>({id,title,category,story:story||''}));
let filter='all',limit=9,current=0;const gallery=document.querySelector('#gallery'),dialog=document.querySelector('#photo-dialog');
function selected(){return memories.filter(m=>filter==='all'||m.category===filter)}
function render(){gallery.replaceChildren();selected().slice(0,limit).forEach(m=>{const b=document.createElement('button');b.className='memory';b.setAttribute('aria-label','查看：'+m.title);const img=document.createElement('img');img.src=`assets/${m.id}.jpg`;img.alt=m.title;img.loading='lazy';const label=document.createElement('div');label.className='memory-label';label.append(document.createTextNode(m.title));const num=document.createElement('span');num.textContent=String(m.id).padStart(2,'0')+' ↗';label.append(num);b.append(img,label);b.addEventListener('click',()=>openPhoto(memories.indexOf(m)));gallery.append(b)});document.querySelector('#more').hidden=limit>=selected().length}
function openPhoto(i){current=(i+memories.length)%memories.length;const m=memories[current];document.querySelector('#large-photo').src=`assets/${m.id}.jpg`;document.querySelector('#large-photo').alt=m.title;document.querySelector('#photo-count').textContent=`我们的相册 / ${String(current+1).padStart(2,'0')} OF ${memories.length}`;document.querySelector('#photo-title').textContent=m.title;const story=document.querySelector('#photo-story');story.textContent=m.story;story.hidden=!m.story;if(!dialog.open)dialog.showModal()}
document.querySelectorAll('[data-filter]').forEach(b=>b.addEventListener('click',()=>{filter=b.dataset.filter;limit=9;document.querySelectorAll('[data-filter]').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render()}));
document.querySelector('#more').addEventListener('click',()=>{limit+=9;render()});document.querySelector('.close').addEventListener('click',()=>dialog.close());document.querySelector('#prev').addEventListener('click',()=>openPhoto(current-1));document.querySelector('#next').addEventListener('click',()=>openPhoto(current+1));dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});document.addEventListener('keydown',e=>{if(!dialog.open)return;if(e.key==='ArrowRight')openPhoto(current+1);if(e.key==='ArrowLeft')openPhoto(current-1)});
document.querySelector('#open-letter').addEventListener('click',function(){const letter=document.querySelector('#letter-content');letter.hidden=!letter.hidden;this.setAttribute('aria-expanded',String(!letter.hidden));this.querySelector('.envelope-hint').textContent=letter.hidden?'轻轻点开这封信':'把信轻轻收好';if(!letter.hidden)letter.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})});
const replies={yes:'谢谢你愿意和我一起慢慢来。我会珍惜这一次认真开始的机会。',time:'好，慢慢想。你不用为了照顾我的心情，急着给出答案。',talk:'我想认真听。开心的、委屈的、担心的，我们都可以慢慢说。'};
document.querySelectorAll('[data-answer]').forEach(b=>b.addEventListener('click',()=>{document.querySelector('#answer-message').textContent=replies[b.dataset.answer];if(b.dataset.answer==='yes'&&!matchMedia('(prefers-reduced-motion: reduce)').matches){for(let i=0;i<12;i++){const heart=document.createElement('span');heart.className='spark';heart.textContent='♡';heart.style.left=(25+Math.random()*50)+'vw';heart.style.top=(65+Math.random()*20)+'vh';document.body.append(heart);setTimeout(()=>heart.remove(),1900)}}}));render();
const bgm=document.querySelector('#bgm'),musicToggle=document.querySelector('#music-toggle'),musicStatus=document.querySelector('#music-status');
bgm.volume=0.35;
function updateMusic(){const playing=!bgm.paused;musicToggle.setAttribute('aria-pressed',String(playing));musicToggle.setAttribute('aria-label',(playing?'暂停':'播放')+'背景音乐：特别的人');musicToggle.textContent=playing?'Ⅱ 暂停音乐 · 特别的人':'♫ 开启音乐 · 特别的人';}
musicToggle.addEventListener('click',async()=>{stopAutoMusic();musicStatus.textContent='';if(!bgm.paused){bgm.pause();return;}try{await bgm.play();}catch{musicStatus.textContent='暂时未能播放，请再点一次试试。';updateMusic();}});
bgm.addEventListener('play',updateMusic);bgm.addEventListener('pause',updateMusic);bgm.addEventListener('error',()=>{musicStatus.textContent='音乐暂时无法加载，请稍后重试。';updateMusic();});

const wishText=document.querySelector('#wish-text'),wishStatus=document.querySelector('#wish-status');
try{wishText.value=localStorage.getItem('zhouzhou-wish')||'';}catch{}
wishText.addEventListener('input',()=>{try{localStorage.setItem('zhouzhou-wish',wishText.value);wishStatus.textContent='心愿已留在这个浏览器里。';}catch{wishStatus.textContent='当前浏览器无法保存草稿，可以收藏为图片。';}});
document.querySelector('#save-wish').addEventListener('click',()=>{
 const c=document.createElement('canvas');c.width=1000;c.height=1350;const ctx=c.getContext('2d');ctx.fillStyle='#f7f9fd';ctx.fillRect(0,0,c.width,c.height);ctx.strokeStyle='#cbd5e5';ctx.strokeRect(35,35,930,1280);ctx.strokeRect(45,45,910,1260);ctx.fillStyle='#68758b';ctx.font='20px Georgia';ctx.fillText('OUR LITTLE WISH CARD',85,120);ctx.fillStyle='#667e9e';ctx.font='42px SimSun,serif';ctx.fillText('周周和乖乖的心愿卡',85,205);
 function lines(text,y,size,color){ctx.font=size+'px Microsoft YaHei,sans-serif';ctx.fillStyle=color;for(const paragraph of text.split('\n')){let line='';for(const ch of paragraph){if(ctx.measureText(line+ch).width>830){ctx.fillText(line,85,y);y+=size*1.75;line='';}line+=ch;}ctx.fillText(line,85,y);y+=size*1.75;}return y;}
 let y=lines('我的心愿：和你一起承担困难，面对问题。\n把在乎变成每一天的行动。',300,27,'#68758b');y+=65;ctx.font='28px SimSun,serif';ctx.fillStyle='#667e9e';ctx.fillText('也想听听，你心里的愿望',85,y);y+=60;
 const content=wishText.value.trim()||'留一点空白，给我们一起写下的以后。';
 const expanded=[];ctx.font='27px Microsoft YaHei,sans-serif';for(const paragraph of content.split('\n')){let line='';for(const ch of paragraph){if(ctx.measureText(line+ch).width>830){expanded.push(line);line='';}line+=ch;}expanded.push(line);}
 const size=Math.min(27,610/Math.max(expanded.length,1)/1.75);lines(content,y,size,'#303b50');ctx.font='25px KaiTi,serif';ctx.fillStyle='#667e9e';ctx.fillText('写给以后，也写给我们。',85,1190);ctx.fillText('你的乖乖',765,1240);
 c.toBlob(blob=>{if(!blob){wishStatus.textContent='图片暂未生成，请重试。';return;}const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='周周和乖乖的心愿卡.png';a.click();setTimeout(()=>URL.revokeObjectURL(url),60000);wishStatus.textContent='心愿卡已生成，可以把它交给彼此。';},'image/png');
});

let autoMusicPending=true;
function stopAutoMusic(){autoMusicPending=false;document.removeEventListener('click',startMusicOnGesture,true);document.removeEventListener('touchend',startMusicOnGesture,true);document.removeEventListener('keydown',startMusicOnGesture,true);}
function startMusicOnGesture(event){if(!autoMusicPending||event.target.closest?.('#music-toggle'))return;bgm.play().then(()=>{musicStatus.textContent='';stopAutoMusic();}).catch(()=>{});}
document.addEventListener('click',startMusicOnGesture,true);document.addEventListener('touchend',startMusicOnGesture,{capture:true,passive:true});document.addEventListener('keydown',startMusicOnGesture,true);
bgm.addEventListener('play',stopAutoMusic,{once:true});
bgm.play().then(()=>{musicStatus.textContent='';stopAutoMusic();}).catch(()=>{if(autoMusicPending&&bgm.paused)musicToggle.textContent='♫ 轻触页面，听特别的人';});

// Spatial photo carousel: CSS 3D, gesture rotation, accessible controls.
const orbitScene=document.querySelector('.orbit-scene'),orbitRing=document.querySelector('#orbit-ring'),orbitToggle=document.querySelector('#orbit-toggle');
const orbitIds=[7,9,33,35,31,14,21,30];let orbitAngle=0,orbitRunning=!matchMedia('(prefers-reduced-motion: reduce)').matches,orbitVisible=true,orbitDragging=false,orbitLast=0,orbitDownX=0,orbitMoved=false,orbitPointer=null;
function paintOrbit(){orbitRing.style.transform='rotateX(-9deg) rotateY('+orbitAngle+'deg)';}
function syncOrbit(){orbitToggle.textContent=orbitRunning?'暂停旋转':'开始旋转';orbitToggle.setAttribute('aria-pressed',String(orbitRunning));}
orbitIds.forEach((id,i)=>{const m=memories.find(m=>m.id===id),card=document.createElement('button');card.className='orbit-card';card.style.setProperty('--angle',(i*45)+'deg');card.setAttribute('aria-label','放大照片：'+m.title);const img=document.createElement('img');img.src='assets/'+id+'.jpg';img.alt=m.title;img.draggable=false;const caption=document.createElement('span');caption.textContent=m.title;card.append(img,caption);card.addEventListener('click',e=>{if(orbitMoved){e.preventDefault();return;}openPhoto(memories.indexOf(m));});orbitRing.append(card);});
function orbitStep(time){const dt=Math.min(time-orbitLast,50);orbitLast=time;if(orbitRunning&&orbitVisible&&!orbitDragging&&!document.hidden&&!dialog.open&&!orbitScene.contains(document.activeElement)){orbitAngle+=dt*0.0045;paintOrbit();}requestAnimationFrame(orbitStep);}paintOrbit();syncOrbit();requestAnimationFrame(orbitStep);
new IntersectionObserver(entries=>{orbitVisible=entries[0].isIntersecting;},{threshold:0.05}).observe(orbitScene);
orbitToggle.addEventListener('click',()=>{orbitRunning=!orbitRunning;syncOrbit();});
function turnOrbit(delta){orbitRunning=false;orbitAngle+=delta;paintOrbit();syncOrbit();}
document.querySelector('#orbit-prev').addEventListener('click',()=>turnOrbit(45));document.querySelector('#orbit-next').addEventListener('click',()=>turnOrbit(-45));
orbitScene.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();turnOrbit(e.key==='ArrowLeft'?45:-45);}});
orbitScene.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;orbitPointer=e.pointerId;orbitDownX=e.clientX;orbitMoved=false;orbitDragging=true;orbitScene.classList.add('dragging');});
orbitScene.addEventListener('pointermove',e=>{if(!orbitDragging||e.pointerId!==orbitPointer)return;const delta=e.clientX-orbitDownX;if(!orbitMoved&&Math.abs(delta)<6)return;orbitMoved=true;orbitAngle+=delta*0.28;orbitDownX=e.clientX;paintOrbit();});
function releaseOrbit(){orbitDragging=false;orbitPointer=null;orbitScene.classList.remove('dragging');}
window.addEventListener('pointerup',releaseOrbit);window.addEventListener('pointercancel',releaseOrbit);window.addEventListener('blur',releaseOrbit);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',e=>{if(e.matches){orbitRunning=false;syncOrbit();}});
