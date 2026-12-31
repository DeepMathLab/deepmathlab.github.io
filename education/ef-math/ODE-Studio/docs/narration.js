// Native MP4 sound follows the browser's play, speed, seek and volume controls.
function connectNarration(video,box,cues,lines){
 const caption=video.nextElementSibling;
 function sync(){
  const i=cues.findIndex(([a,b])=>a<=video.currentTime && video.currentTime<b);
  lines.forEach((line,k)=>line.classList.toggle('active',i===k));
  caption.hidden=i<0 || (video.currentTime===0 && video.paused);
  if(i>=0 && caption.textContent!==cues[i][2])caption.textContent=cues[i][2];
 }
 function volume(){box.checked=!video.muted && video.volume>0}
 video.muted=!box.checked;
 box.onchange=()=>{
  video.muted=!box.checked;
  if(box.checked && video.volume===0)video.volume=1;
 };
 video.addEventListener('volumechange',volume);
 const events=['playing','timeupdate','seeked','ended'];
 events.forEach(event=>video.addEventListener(event,sync));
 return ()=>{
  events.forEach(event=>video.removeEventListener(event,sync));
  video.removeEventListener('volumechange',volume);
  box.onchange=null;
 };
}
