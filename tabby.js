(() => {
const faceRows=['.k.....k.','.kk...kk.','.kckkkck.','kocooocok','koooooook','kokoookok','kokoookok','kooccoook','.kkkckkk.'];
const fur= {o:'#ffdb87',s:'#e19647',k:'#57302a',c:'#fff4cf'};
const side=[
'k.....k..','kk...kk..','kckkkck..','koosoook.','ksoooook.','koookook.','koookockk','kooooccck','.kkkkkkk.']
const seat=['..kkkkk..','.kocccok.','ksocccosk','koocccook','kokoookok','kskokoksk','kckokokck','.kkckckk.','..kk.kk..']
const nap=['.....kkkkkk.....','...kkosoosokk...','..koooosooosok..','.ksooooooooosok.','.koookkkkkooook.','ksookccccckooosk','kookccccccckoook','kookccccccckoosk','kookccccccckoook','.koookkkkkooosk.','.ksoooooooosook.','..kkoosooosokk..','....kkkkkkkk....']
function render(c,pose,t=0,flip=false){
 const g=c.getContext('2d'), colors={...fur,p:'#ff448c',h:'#ff9dc3',a:'#70363644',w:'#fff'};
 g.clearRect(0,0,24,22);g.save()
 if(flip){g.translate(24,0);g.scale(-1,1)}
 function put(rows,x,y){
 rows.forEach((r,j)=>[...r].forEach((v,i)=>{if(colors[v]){g.fillStyle=colors[v];g.fillRect(i+x,j+y,1,1)}}))}
 const phase=Math.floor(t/130)%4,step=[1,0,-1,0][phase],lift=phase%2
 put(['.aaaaaaaaaaaaaa.','aaaaaaaaaaaaaaaa','..aaaaaaaaaaaa..'],4,19)
 if(pose==='sit'){
 const face=faceRows.slice(),x=7
 if(t%3300>3080)face.splice(-4,2,'koooooook','kkkoookkk')
 put(seat,7,12)
 put(face,x,12-face.length);put(['k'],11,10)
 put(['kpphppk','.kkckk.'],8,11)
 put(['kk','kk'],x-1,8);put(['kk','kk'],x+face[0].length-1,8)
 put(['..kk','.kck','kok.','kk..'],13,12)
 }else if(pose==='walk'){
 const y=9+lift
 put(['.kkk','kcck','kok.','ksk.','kok.','kok.','.kok','..kkk'],step>0?0:1,y-6)
 for(let x of [5,13]){
 put(['ksk','ksk','kskk','kkkk'],x-step,16-lift)
 put(['kok','kok','kcck','kkkk'],x+2+step,17)}
 put(['.kkkkkkkkkkkk.','koosoosoosookk','ksoooooooooook','kooooooooooook','koooooooocccok','ksoooooocccokk','.kkkkkkkkkkk..'],4,y+1)
 put(side,15,y-5)

 put(['ccccc'],9,y+5)
 put(['kp','kpp','.kphk','..kkk'],14,y+1)
 put(['kk'],22,y);put(['kk'],22,y+2)
 }else{
 const up=Math.sin(t/550)>0?1:0
 put(nap,4,8-up)
 put(['k.....k','kkkkkkk','koosook','koooook','kkkokkk','kockcok','.kkkkk.'],6,11)
 put(['kp','kp','kh','kp'],13,13)
 put(['..kkkkkkkkk..','.kccooosoook.','..kkkkkkkkk..'],5,17)

 put(['ccccc'],9,18)
 }
 g.restore()
}
const cat = document.getElementById('tabby');
const canvas = cat.querySelector('canvas');
let heartTimer;
cat.addEventListener('click', () => {
  clearTimeout(heartTimer);
  cat.classList.add('loved');
  heartTimer = setTimeout(() => cat.classList.remove('loved'), 1900);
});
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let visible = true, timer, elapsed = 0;
function draw() {
  const style = getComputedStyle(cat);
  const distance = cat.parentElement.clientWidth - cat.clientWidth -
    parseFloat(style.left) - cat.parentElement.clientWidth * 0.03;
  const t = elapsed % 15800;
  let fraction = 0, pose = 'sit';
  if (t >= 11600) {
    pose = 'walk';
    fraction = (15800 - t) / 4200;
  } else if (t >= 6500) {
    pose = 'sleep';
    fraction = 1;
  } else if (t >= 2300) {
    pose = 'walk';
    fraction = (t - 2300) / 4200;
  }
  cat.style.transform = 'translateX(' + Math.round(distance * fraction) + 'px)';
  render(canvas,cat.classList.contains('loved') ? 'sit' : pose,t,t >= 11600);
}
function refresh() {
  clearInterval(timer);
  if (reduced.matches) elapsed = 0;
  draw();
  if (visible && !reduced.matches) timer = setInterval(() => {
    if (!cat.classList.contains('loved')) elapsed += 50;
    draw();
  },50);
}
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  refresh();
}).observe(cat);
reduced.addEventListener('change', refresh);
refresh();
})();
