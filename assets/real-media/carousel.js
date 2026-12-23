
(function(){
 const root=document.querySelector('#fresh-from-the-smoker');
 if(!root)return;
 const slides=[...root.querySelectorAll('.fresh-slide')], dots=[...root.querySelectorAll('.fresh-dots button')], videos=[...root.querySelectorAll('.fresh-slide video')], toggle=root.querySelector('.fresh-toggle'), controls=root.querySelector('.fresh-controls'), stage=root.querySelector('.fresh-stage');
 let index=0, visible=false, timer=0, running=!window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 function stop(){clearTimeout(timer);timer=0;videos.forEach(v=>v.pause());}
 function run(){
   stop();
   if(!visible||document.hidden||!running)return;
   const video=videos[index];
   if(!video.getAttribute('src'))video.src=video.dataset.src;
   video.play().catch(()=>{});
   timer=setTimeout(()=>select(index+1),15000);
 }
 function select(n){
   stop();index=(n+slides.length)%slides.length;
   slides.forEach((slide,i)=>slide.hidden=i!==index);
   dots.forEach((dot,i)=>dot.setAttribute('aria-current',i===index?'true':'false'));
   const video=videos[index];
   if(video.readyState){try{video.currentTime=0;}catch(e){}}
   run();
 }
 function updateToggle(){toggle.textContent=running?'Pause':'Play';toggle.setAttribute('aria-label',running?'Pause videos':'Play videos');}
 root.querySelector('.fresh-prev').addEventListener('click',()=>select(index-1));
 root.querySelector('.fresh-next').addEventListener('click',()=>select(index+1));
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>select(i)));
 toggle.addEventListener('click',()=>{running=!running;updateToggle();run();});
 videos.forEach((video,i)=>video.addEventListener('ended',()=>{if(index===i&&visible&&running&&!document.hidden)select(index+1);}));
 document.addEventListener('visibilitychange',run);
 let touchX=0,touchY=0;
 stage.addEventListener('touchstart',e=>{touchX=e.changedTouches[0].clientX;touchY=e.changedTouches[0].clientY;},{passive:true});
 stage.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-touchX,dy=e.changedTouches[0].clientY-touchY;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5)select(index+(dx<0?1:-1));},{passive:true});
 controls.hidden=false;updateToggle();
 if('IntersectionObserver' in window){
   new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;run();},{threshold:.25}).observe(root);
 }else{visible=true;run();}
})();