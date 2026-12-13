import React,{useEffect,useRef,useState} from "react";
import{createRoot}from"react-dom/client";
import*as THREE from"three";
import{gsap}from"gsap";
import{ScrollTrigger}from"gsap/ScrollTrigger";
import Lenis from"lenis";
import{ArrowDown,ArrowLeft,ArrowUpLeft,ArrowUpRight,Plus,X,Menu,Check,Send,MoveUpRight}from"lucide-react";
import"./style.css";

gsap.registerPlugin(ScrollTrigger);

const products=[
{id:"01",name:"کریستال تراش‌خورده",en:"CUT CRYSTAL",type:"کریستال",material:"شیشه کریستالی با تراش‌های هندسی؛ ترکیب دقیق آن به سازنده و سری محصول بستگی دارد.",feature:"سطوح چندوجهی نور را در جهات مختلف بازتاب می‌دهند و درخشش چشمگیری می‌سازند.",use:"ظروف پذیرایی، گلدان، جام و قطعات دکوراتیو.",care:"با پارچه نرم و شوینده ملایم تمیز شود؛ از ضربه و تغییر ناگهانی دما دور بماند.",image:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1400&q=90"},
{id:"02",name:"کریستال بدون سرب",en:"LEAD-FREE CRYSTAL",type:"کریستال مدرن",material:"شیشه‌ای با ترکیبات جایگزین اکسید سرب؛ فرمول دقیق وابسته به تولیدکننده است.",feature:"شفافیت و درخشش بالا، بدون استفاده از اکسید سرب در فرمول ساخت.",use:"لیوان، ظروف سرو و دکوری‌های لوکس.",care:"راهنمای شست‌وشوی سازنده را بررسی کنید؛ همه مدل‌ها مناسب ماشین ظرف‌شویی نیستند.",image:"https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1400&q=90"},
{id:"03",name:"شیشه سودالایم",en:"SODA-LIME GLASS",type:"شیشه روزمره",material:"شیشه سیلیکاتی متداول با ترکیبات اصلی سیلیس، کربنات سدیم و آهک.",feature:"رایج، شفاف و اقتصادی؛ در بسیاری از ظروف روزمره استفاده می‌شود.",use:"لیوان، پارچ، کاسه و ظروف خانگی.",care:"از شوک حرارتی و ضربه محافظت شود.",image:"https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?auto=format&fit=crop&w=1400&q=90"},
{id:"04",name:"شیشه بوروسیلیکات",en:"BOROSILICATE GLASS",type:"شیشه مقاوم حرارتی",material:"شیشه سیلیکاتی حاوی اکسید بور.",feature:"در برابر تغییرات دما نسبت به شیشه معمولی مقاوم‌تر است؛ اما ضدضربه نیست.",use:"قوری، ظروف نوشیدنی گرم و ظروف آزمایشگاهی.",care:"از واردکردن ضربه و تغییر دمای خارج از محدوده توصیه‌شده خودداری شود.",image:"https://images.unsplash.com/photo-1602143407151-7111542de6e8?auto=format&fit=crop&w=1400&q=90"},
{id:"05",name:"شیشه هنری رنگی",en:"ART GLASS",type:"شیشه هنری",material:"شیشه رنگی که با روش‌های دستی یا صنعتی شکل داده و تزئین می‌شود.",feature:"رنگ، فرم و نقش‌های متنوع؛ هر قطعه هنری می‌تواند شخصیت بصری خاص خود را داشته باشد.",use:"گلدان، مجسمه و آثار دکوراتیو.",care:"برای قطعات دست‌ساز از شوینده ملایم و دستمال نرم استفاده کنید.",image:"https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=1400&q=90"},
{id:"06",name:"شیشه اپال",en:"OPAL GLASS",type:"شیشه تزئینی",material:"شیشه مات یا نیمه‌مات با ظاهر شیری که با فرایندهای خاص تولید می‌شود.",feature:"پخش ملایم نور و ظاهر نرم و یکدست.",use:"ظروف سرو، گلدان و لوازم دکوراتیو.",care:"از اسکاچ زبر و مواد ساینده استفاده نشود.",image:"https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1400&q=90"}
];

function DiamondScene({scrollRef}){
 const mount=useRef(null),groupRef=useRef(null);
 useEffect(()=>{
  const host=mount.current;if(!host)return;
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(34,host.clientWidth/host.clientHeight,.1,100);
  camera.position.set(0,0,8);
  const renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));
  renderer.setSize(host.clientWidth,host.clientHeight);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.35;
  host.appendChild(renderer.domElement);

  const group=new THREE.Group();groupRef.current=group;scene.add(group);
  const shape=new THREE.BufferGeometry();
  const vertices=[];
  const top=[0,1.8,0], tableY=.95, girdleY=.55, bottomY=-1.55;
  const ring=(radius,y,n,offset=0)=>Array.from({length:n},(_,i)=>[Math.cos(i*2*Math.PI/n+offset)*radius,y,Math.sin(i*2*Math.PI/n+offset)*radius]);
  const table=ring(.66,tableY,8,Math.PI/8), upper=ring(1.22,girdleY,8,0), lower=ring(1.0,girdleY-.08,8,Math.PI/8), culet=[0,bottomY,0];
  const tri=(a,b,c)=>vertices.push(...a,...b,...c);
  for(let i=0;i<8;i++){let j=(i+1)%8;tri(top,table[i],table[j]);tri(table[i],upper[i],upper[j]);tri(table[i],upper[j],table[j]);tri(upper[i],lower[i],lower[j]);tri(upper[i],lower[j],upper[j]);tri(lower[i],culet,lower[j]);}
  shape.setAttribute("position",new THREE.Float32BufferAttribute(vertices,3));shape.computeVertexNormals();
  const gem=new THREE.Mesh(shape,new THREE.MeshPhysicalMaterial({color:0xdafaff,metalness:.02,roughness:.035,transmission:.8,thickness:1.5,ior:2.1,clearcoat:1,clearcoatRoughness:0,side:THREE.DoubleSide,flatShading:true}));
  group.add(gem);
  const inner=new THREE.Mesh(new THREE.OctahedronGeometry(.34,0),new THREE.MeshBasicMaterial({color:0xffffff,wireframe:true,transparent:true,opacity:.42}));
  inner.position.y=.05;group.add(inner);
  const wire=new THREE.LineSegments(new THREE.EdgesGeometry(shape),new THREE.LineBasicMaterial({color:0xffffff,transparent:true,opacity:.45}));
  group.add(wire);
  const addLight=(color,intensity,pos)=>{const l=new THREE.PointLight(color,intensity,30);l.position.set(...pos);scene.add(l)};
  scene.add(new THREE.AmbientLight(0xd9f7ff,1.3));
  addLight(0xffffff,85,[4,5,5]);addLight(0x83d9ff,60,[-5,1,3]);addLight(0xffffff,55,[1,-4,-3]);
  const starGeo=new THREE.BufferGeometry(),starPos=[];
  for(let i=0;i<90;i++){starPos.push((Math.random()-.5)*12,(Math.random()-.5)*8,(Math.random()-.5)*5-2)}
  starGeo.setAttribute("position",new THREE.Float32BufferAttribute(starPos,3));
  const stars=new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xffffff,size:.025,transparent:true,opacity:.7}));
  scene.add(stars);
  let mx=0,my=0,frame=0;
  const move=e=>{const r=host.getBoundingClientRect();mx=((e.clientX-r.left)/r.width-.5)*.5;my=((e.clientY-r.top)/r.height-.5)*.35};
  host.addEventListener("pointermove",move);
  const resize=()=>{const w=host.clientWidth,h=host.clientHeight;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h)};
  const ro=new ResizeObserver(resize);ro.observe(host);
  const tick=()=>{frame=requestAnimationFrame(tick);group.rotation.y+=(mx-group.rotation.y)*.035;group.rotation.x+=(-my-group.rotation.x)*.035;group.rotation.y+=.002;inner.rotation.y-=.006;stars.rotation.y+=.0003;renderer.render(scene,camera)};
  tick();
  return()=>{cancelAnimationFrame(frame);ro.disconnect();host.removeEventListener("pointermove",move);renderer.dispose();shape.dispose();gem.material.dispose();inner.geometry.dispose();inner.material.dispose();wire.geometry.dispose();wire.material.dispose();starGeo.dispose();stars.material.dispose();host.removeChild(renderer.domElement)};
 },[]);
 return <div className="diamond-canvas" ref={mount} aria-label="الماس سه‌بعدی تعاملی"/>;
}

function App(){
 const [active,setActive]=useState(null),[filter,setFilter]=useState("همه"),[menu,setMenu]=useState(false),[sent,setSent]=useState(false);
 const [form,setForm]=useState({name:"",phone:"",product:"",message:""});
 const root=useRef(null);
 useEffect(()=>{
  const lenis=new Lenis({duration:1.25,smoothWheel:true});
  let raf;const rafFn=t=>{lenis.raf(t);raf=requestAnimationFrame(rafFn)};raf=requestAnimationFrame(rafFn);
  lenis.on("scroll",ScrollTrigger.update);
  const ctx=gsap.context(()=>{
   gsap.from(".hero-eyebrow,.hero-title,.hero-description,.hero-actions",{y:34,opacity:0,stagger:.13,duration:1.05,ease:"power3.out",delay:.15});
   gsap.to(".hero-copy",{yPercent:18,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
   gsap.to(".hero-visual",{yPercent:25,scale:.82,rotate:5,ease:"none",scrollTrigger:{trigger:".hero",start:"top top",end:"bottom top",scrub:1}});
   gsap.utils.toArray(".reveal").forEach(el=>gsap.from(el,{y:55,opacity:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 84%"}}));
   gsap.utils.toArray(".image-reveal").forEach(el=>gsap.fromTo(el,{clipPath:"inset(12% 8% 12% 8%)",scale:1.08},{clipPath:"inset(0% 0% 0% 0%)",scale:1,duration:1.25,ease:"power3.out",scrollTrigger:{trigger:el,start:"top 82%"}}));
   gsap.to(".story-crystal",{y:-60,rotate:8,ease:"none",scrollTrigger:{trigger:".story",start:"top bottom",end:"bottom top",scrub:1}});
   gsap.to(".gallery-backword",{xPercent:12,ease:"none",scrollTrigger:{trigger:".collection",start:"top bottom",end:"bottom top",scrub:1}});
  },root);
  return()=>{ctx.revert();cancelAnimationFrame(raf);lenis.destroy()};
 },[]);
 const categories=["همه",...new Set(products.map(p=>p.type))];
 const shown=products.filter(p=>filter==="همه"||p.type===filter);
 const onChange=e=>setForm({...form,[e.target.name]:e.target.value});
 return <div ref={root} className="app-shell">
  <header className="nav-wrap"><a className="brand" href="#home"><span className="brand-symbol">B<span>✧</span></span><span>BLORINE<small>THE CRYSTAL ATELIER</small></span></a><button className="menu-toggle" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button><nav className={menu?"main-nav open":"main-nav"}><a href="#story" onClick={()=>setMenu(false)}>جهان بلور</a><a href="#collection" onClick={()=>setMenu(false)}>کالکشن</a><a href="#knowledge" onClick={()=>setMenu(false)}>دانشنامه</a><a href="#contact" onClick={()=>setMenu(false)}>ارتباط</a></nav><a className="nav-action" href="#collection">ورود به گالری <MoveUpRight size={15}/></a></header>

  <section className="hero" id="home">
   <div className="hero-noise"></div><div className="hero-copy">
    <div className="hero-eyebrow"><span></span> A STUDY OF LIGHT & FORM <span>VOL. 01 / 2026</span></div>
    <h1 className="hero-title">زیبایی در<br/><em>شفاف‌ترین</em><br/>حالت خود.</h1>
    <p className="hero-description">از یک انعکاس کوچک تا شکوه یک تراش بی‌نقص؛ به جهان بلور خوش آمدی. اینجا هر قطعه، داستانی از نور و ظرافت دارد.</p>
    <div className="hero-actions"><a href="#collection" className="primary-link">کشف مجموعه <ArrowUpLeft size={17}/></a><span>گالری تخصصی بلوریجات و کریستال</span></div>
   </div>
   <div className="hero-visual"><div className="halo halo-a"></div><div className="halo halo-b"></div><DiamondScene/><div className="hero-caption"><span>01</span><span>THE PUREST FORM OF LIGHT</span></div><div className="vertical-word">CRYSTALLINE / OBJECTS</div></div>
   <div className="hero-footer"><span>SCROLL TO EXPLORE</span><span className="scroll-track"><i/></span><span>01 — 04</span></div>
  </section>

  <section className="manifesto" id="story">
   <div className="manifesto-head reveal"><span className="eyebrow">01 / THE ART OF CLARITY</span><h2>بلور فقط یک متریال نیست؛<br/><em>بازیِ نور و زمان است.</em></h2></div>
   <div className="manifesto-body"><div className="manifesto-text reveal"><p>شفافیت، تنها چیزی نیست که در یک قطعه بلوری می‌بینیم. ترکیب مواد، دمای ساخت، شیوه شکل‌دهی و حتی زاویه تراش، شخصیت نهایی آن را می‌سازد.</p><p>در این گالری، انواع شیشه و کریستال را از نزدیک می‌شناسیم؛ با تفاوت‌های واقعی‌شان، نه فقط با ظاهر درخشانشان.</p><a className="under-link" href="#knowledge">بیشتر درباره جنس بلورها <ArrowLeft size={16}/></a></div><div className="manifesto-visual image-reveal"><img src="https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=1600&q=90" alt="جزئیات ظرف شیشه‌ای شفاف"/><span>LIGHT / REFRACTION / DETAIL</span></div></div>
   <div className="manifesto-index"><span>01</span><span>FORM FOLLOWS LIGHT</span><span>BLORINE ATELIER</span></div>
  </section>

  <section className="story" id="knowledge">
   <div className="story-bg">CRYSTAL</div><div className="story-crystal"><img src="https://images.unsplash.com/photo-1603199506016-b9a594b593c0?auto=format&fit=crop&w=1000&q=90" alt="ظرف کریستالی"/></div>
   <div className="story-content reveal"><span className="eyebrow">02 / KNOW YOUR CRYSTAL</span><h2>هر شفافیتی،<br/><em>یکسان نیست.</em></h2><p>شیشه سودالایم برای استفاده روزمره شناخته‌شده است؛ بوروسیلیکات در برابر تغییرات دما مقاومت بیشتری دارد؛ و کریستال‌های تراش‌خورده با بازی نور، جلوه‌ای متفاوت می‌سازند.</p><a className="under-link" href="#collection">ورود به دانشنامه تصویری <ArrowLeft size={16}/></a></div>
  </section>

  <section className="collection" id="collection">
   <div className="collection-top"><div className="reveal"><span className="eyebrow">03 / OBJECTS WITH A STORY</span><h2>آرشیو <em>بلورینه</em></h2><p>هر تصویر را انتخاب کن تا شناسنامه و ویژگی‌های آن را ببینی.</p></div><span className="collection-count">SELECTED OBJECTS<br/>2026 — 06</span></div>
   <div className="gallery-backword">TRANSPARENT</div>
   <div className="filters">{categories.map(c=><button key={c} onClick={()=>setFilter(c)} className={filter===c?"selected":""}>{c}</button>)}</div>
   <div className="object-grid">{shown.map((p,i)=><button className="object-card" key={p.id} onClick={()=>setActive(p)}><div className="object-image"><img src={p.image} alt={p.name} loading="lazy"/><span className="object-number">{p.id}</span><span className="object-open">مشاهده شناسنامه <ArrowUpLeft size={17}/></span></div><div className="object-info"><div><small>{p.en}</small><h3>{p.name}</h3><span>{p.type}</span></div><i><Plus size={19}/></i></div></button>)}</div>
   <div className="collection-bottom"><span>CURATED GLASS & CRYSTAL OBJECTS</span><span>۰۶ / ۰۶</span></div>
  </section>

  <section className="care">
   <div className="care-image image-reveal"><img src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=1500&q=90" alt="ظروف شیشه‌ای دکوراتیو"/></div>
   <div className="care-copy reveal"><span className="eyebrow">04 / PRESERVE THE BEAUTY</span><h2>درخشش را<br/><em>حفظ کن.</em></h2><p>برای مراقبت از بیشتر ظروف بلوری، دستمال نرم و شوینده ملایم انتخاب مناسبی است. تغییر ناگهانی دما و ضربه می‌تواند به شیشه آسیب بزند. دستورالعمل اختصاصی سازنده را همیشه در اولویت قرار بده.</p><a href="#contact" className="under-link">برای انتخاب بهتر راهنمایی بگیر <ArrowLeft size={16}/></a></div>
  </section>

  <section className="contact" id="contact">
   <div className="contact-copy reveal"><span className="eyebrow">05 / LET'S MAKE IT PERSONAL</span><h2>دنبال قطعه‌ای<br/><em>خاص هستی؟</em></h2><p>برای دریافت اطلاعات بیشتر یا ثبت درخواست، مشخصاتت را وارد کن.</p><div className="contact-mark">B<span>✧</span></div></div>
   <form className="contact-form reveal" onSubmit={e=>{e.preventDefault();setSent(true)}}>
    {sent?<div className="sent-state"><Check size={36}/><h3>درخواست آماده شد.</h3><p>این فرم در نسخه نمونه‌کار نمایشی است؛ برای دریافت واقعی سفارش باید به سرویس ارسال اطلاعات متصل شود.</p><button type="button" onClick={()=>setSent(false)}>ثبت درخواست دیگر</button></div>:<><label>نام و نام خانوادگی<input required name="name" value={form.name} onChange={onChange} placeholder="نام شما"/></label><label>شماره تماس<input required name="phone" inputMode="tel" value={form.phone} onChange={onChange} placeholder="شماره تماس"/></label><label>محصول موردنظر<select name="product" value={form.product} onChange={onChange}><option value="">انتخاب از آرشیو</option>{products.map(p=><option key={p.id} value={p.name}>{p.name}</option>)}</select></label><label>توضیحات<textarea rows="3" name="message" value={form.message} onChange={onChange} placeholder="درخواست یا پرسشت را بنویس..."/></label><button className="submit-btn">ارسال درخواست <Send size={16}/></button><small>فرم نمایشی نمونه‌کار — اتصال به سامانه سفارش در مرحله بعد</small></>}
   </form>
  </section>
  <footer><a className="brand" href="#home"><span className="brand-symbol">B<span>✧</span></span><span>BLORINE<small>THE CRYSTAL ATELIER</small></span></a><span>ساخته‌شده برای دیدن زیبایی در جزئیات.</span><a href="#home">بازگشت به بالا ↑</a></footer>
  {active&&<div className="modal-layer" onClick={()=>setActive(null)}><article className="detail-modal" onClick={e=>e.stopPropagation()}><button className="close-modal" onClick={()=>setActive(null)}><X/></button><div className="detail-photo"><img src={active.image} alt={active.name}/><span>{active.id} / OBJECT ARCHIVE</span></div><div className="detail-copy"><span className="eyebrow">MATERIAL STUDY / {active.id}</span><small>{active.type}</small><h2>{active.name}</h2><i>{active.en}</i><p>{active.feature}</p><dl><div><dt>جنس و ترکیب</dt><dd>{active.material}</dd></div><div><dt>ویژگی شاخص</dt><dd>{active.feature}</dd></div><div><dt>کاربردها</dt><dd>{active.use}</dd></div><div><dt>روش نگهداری</dt><dd>{active.care}</dd></div></dl><a href="#contact" className="primary-link" onClick={()=>setActive(null)}>درخواست اطلاعات <ArrowLeft size={16}/></a></div></article></div>}
 </div>
}
createRoot(document.getElementById("root")).render(<App/>);
