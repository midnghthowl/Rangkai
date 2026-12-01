(()=>{
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const nav=$('#nav'),menu=$('#menu'),burger=$('#burger');
addEventListener('scroll',()=>nav.classList.toggle('s',scrollY>40),{passive:true});
burger.onclick=()=>{burger.classList.toggle('o');menu.classList.toggle('o')};
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{burger.classList.remove('o');menu.classList.remove('o')}));
const links=$$('#menu a:not(.btn-black)');
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(l=>l.classList.toggle('active',l.hash==='#'+e.target.id))}),{threshold:.4});
['home','services','product'].forEach(id=>spy.observe($('#'+id)));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.style.transitionDelay=e.target.dataset.d+'s';e.target.classList.add('in');
  setTimeout(()=>e.target.style.transitionDelay='',1200);io.unobserve(e.target)}),{threshold:.12});
$$('.rv').forEach((el,i)=>{el.dataset.d=(i%4)*.09;io.observe(el)});
$$('[data-mag]').forEach(b=>{
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.15}px,${(e.clientY-r.top-r.height/2)*.25}px)`});
  b.addEventListener('mouseleave',()=>b.style.transform='');
});
$$('.tilt').forEach(c=>{
  c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(900px) rotateY(${x*6}deg) rotateX(${-y*6}deg)`});
  c.addEventListener('mouseleave',()=>c.style.transform='');
});

// Halftone hero (static, drawn once, smooth gradient)
const cv=$('#halftone'),ctx=cv.getContext('2d');
const sm=(a,b,x)=>{x=Math.max(0,Math.min(1,(x-a)/(b-a)));return x*x*(3-2*x)};
const hs=(i,j)=>{const s=Math.sin(i*127.1+j*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,a=fx*fx*(3-2*fx),b=fy*fy*(3-2*fy);
  return hs(i,j)*(1-a)*(1-b)+hs(i+1,j)*a*(1-b)+hs(i,j+1)*(1-a)*b+hs(i+1,j+1)*a*b};
const fbm=(x,y)=>vn(x,y)*.5+vn(x*2.1+5,y*2.1+3)*.28+vn(x*4.3+9,y*4.3+7)*.15+vn(x*8.7+2,y*8.7+11)*.07;
const draw=()=>{
  const dpr=Math.min(devicePixelRatio||1,2),W=cv.clientWidth,H=cv.clientHeight,m=W<700,g=m?4.6:5.6,k=Math.SQRT1_2*g;
  cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);ctx.fillStyle='#80d8b0';
  const ra=m?.5:.34,rb=m?1.2:1.15,bx=m?.78:.6,by=m?.7:.66,br=m?.16:.25;
  ctx.beginPath();
  for(let s=0;s*k<H+g;s++){
    for(let d=s%2;d*k<W+g;d+=2){
      const x=d*k,y=s*k,u=x/W,v=y/H,nx=u*3.2,ny=v*2.1;
      const nA=fbm(nx,ny),nB=fbm(nx*1.7+20,ny*1.7+8);
      let f=Math.pow(sm(ra,rb,u+(nA-.5)*.32),1.15);
      f+=sm(.45,0,v)*sm(.2,.55,u)*nB*.4;
      const dist=Math.hypot((u-bx)*1.25,(v-by)*.85)+(nB-.5)*.16;
      f*=1-.95*sm(br,br*.08,dist);
      f+=(nB-.5)*.2*sm(.25,.7,u);
      f=Math.max(0,Math.min(1,f));
      const r=g*.74*Math.pow(f,.9);
      if(r>.3){ctx.moveTo(x+r,y);ctx.arc(x,y,r,0,6.2832)}
    }
  }
  ctx.fill();
};
draw();let rt;addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(draw,120)});
})();
