import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import { ArrowLeft, ArrowUpLeft, Menu, X, Sparkles, Gem, Send, Check, ChevronDown } from "lucide-react";
import "./style.css";

const pieces = [
  {id:1, name:"کریستال تراش‌خورده", en:"Cut Crystal", type:"کریستال", material:"شیشه با ضریب شکست و شفافیت بالا؛ گاهی دارای اکسید سرب و گاهی بدون سرب", traits:"درخشش چشمگیر، لبه‌های دقیق و شکست نور زیبا", use:"گیلاس، جام، گلدان و ظروف پذیرایی", care:"با دستمال نرم و شوینده ملایم تمیز شود؛ از ضربه و تغییر دمای ناگهانی دور بماند.", shape:"diamond"},
  {id:2, name:"بلور سودالایم", en:"Soda-lime Glass", type:"شیشه معمولی", material:"ترکیب سیلیس، کربنات سدیم و آهک", traits:"شفاف، کاربردی، اقتصادی و مناسب استفاده روزمره", use:"لیوان، پارچ، کاسه و ظروف خانگی", care:"از شوک حرارتی ناگهانی پرهیز شود؛ قابلیت شست‌وشو بسته به محصول متفاوت است.", shape:"vase"},
  {id:3, name:"شیشه بوروسیلیکات", en:"Borosilicate Glass", type:"شیشه مقاوم حرارتی", material:"شیشه سیلیکاتی حاوی اکسید بور", traits:"مقاومت بهتر در برابر تغییرات دما و وزن نسبتاً کم", use:"ظروف مخصوص نوشیدنی گرم، قوری و ظروف آزمایشگاهی", care:"مقاومت حرارتی به معنی ضدضربه بودن نیست؛ دستور سازنده را بررسی کنید.", shape:"jug"},
  {id:4, name:"کریستال بدون سرب", en:"Lead-free Crystal", type:"کریستال مدرن", material:"شیشه با ترکیبات جایگزین مانند اکسیدهای باریم یا روی", traits:"شفافیت و درخشش بالا بدون استفاده از سرب", use:"ظروف لوکس پذیرایی، گلدان و دکوری", care:"برای نگهداری طولانی، شست‌وشوی دستی و خشک‌کردن فوری پیشنهاد می‌شود.", shape:"bowl"},
  {id:5, name:"شیشه مورانو", en:"Murano Glass", type:"شیشه هنری دست‌ساز", material:"شیشه رنگی که با تکنیک‌های سنتی در کوره شکل می‌گیرد", traits:"رنگ‌های زنده، نقش‌های منحصربه‌فرد و جزئیات دست‌ساز", use:"مجسمه، گلدان، مهره و آثار دکوراتیو", care:"هر قطعه ممکن است ویژگی‌های منحصربه‌فرد داشته باشد؛ با احتیاط جابه‌جا شود.", shape:"art"},
  {id:6, name:"اپالین", en:"Opaline Glass", type:"شیشه مات و شیری", material:"شیشه با ظاهر نیمه‌شفاف یا مات و رنگ سفید شیری", traits:"پخش ملایم نور، ظاهر لطیف و سطح ابری", use:"ظروف دکوری، گلدان و ظروف سرو", care:"از اسکاچ زبر و مواد ساینده استفاده نشود.", shape:"opal"},
  {id:7, name:"بلور رنگی", en:"Colored Glass", type:"شیشه رنگی", material:"شیشه‌ای که رنگ آن با افزودن ترکیبات معدنی ایجاد می‌شود", traits:"طیف رنگی متنوع؛ از شفاف تا نیمه‌شفاف", use:"لیوان، گلدان، شمعدان و دکور", care:"برای حفظ ظاهر، از شوینده‌های ملایم استفاده شود.", shape:"colored"},
  {id:8, name:"شیشه پرس‌شده", en:"Pressed Glass", type:"شیشه قالبی", material:"شیشه شکل‌گرفته با فشار در قالب", traits:"نقوش تکرارشونده، فرم منظم و قیمت معمولاً مناسب‌تر", use:"کاسه، بشقاب، ظرف میوه و ظروف تزئینی", care:"لبه‌ها و قسمت‌های برجسته را هنگام شست‌وشو بررسی کنید.", shape:"pressed"}
];

function CrystalArt({shape="diamond", small=false}) {
  return <div className={`art art-${shape} ${small?"art-small":""}`} aria-hidden="true">
    <div className="art-glow"/><div className="crystal-shape"><i/><b/><em/></div>
    <span className="spark s1">✦</span><span className="spark s2">✧</span>
  </div>
}

function App(){
  const [selected,setSelected] = useState(null);
  const [menu,setMenu] = useState(false);
  const [sent,setSent] = useState(false);
  const [form,setForm] = useState({name:"",phone:"",item:"",message:""});
  const [filter,setFilter] = useState("همه");
  const categories=["همه","کریستال","شیشه معمولی","شیشه مقاوم حرارتی","شیشه هنری دست‌ساز","شیشه مات و شیری"];
  const shown=pieces.filter(p=>filter==="همه"||p.type===filter);
  const update=(e)=>setForm({...form,[e.target.name]:e.target.value});
  const submit=(e)=>{e.preventDefault();setSent(true);};
  return <div className="site">
    <header className="nav wrap">
      <a className="brand" href="#home"><span className="brand-mark"><Gem size={20}/></span><span>بلورینه<small>دنیای شفاف زیبایی</small></span></a>
      <button className="mobile-menu" onClick={()=>setMenu(!menu)} aria-label="باز کردن منو">{menu?<X/>:<Menu/>}</button>
      <nav className={menu?"nav-links open":"nav-links"}>
        <a onClick={()=>setMenu(false)} href="#home">خانه</a><a onClick={()=>setMenu(false)} href="#guide">راهنمای بلورها</a><a onClick={()=>setMenu(false)} href="#collection">گالری نمونه‌ها</a><a onClick={()=>setMenu(false)} href="#order">ثبت سفارش</a>
      </nav>
      <a className="nav-cta" href="#order">مشاوره و سفارش <ArrowUpLeft size={16}/></a>
    </header>

    <main>
      <section className="hero wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span/> دانشنامه و گالری بلور و شیشه</div>
          <h1>زیبایی، در <span>شفاف‌ترین</span><br/>جزئیات پنهان است.</h1>
          <p>از درخشش کریستال‌های تراش‌خورده تا لطافت شیشه‌های هنری؛ با دنیای متنوع بلوریجات آشنا شوید و تفاوت هر جنس را بهتر بشناسید.</p>
          <div className="hero-actions"><a className="btn-primary" href="#collection">مشاهده گالری <ArrowLeft size={17}/></a><a className="text-link" href="#guide">بیشتر درباره بلورها <ArrowLeft size={15}/></a></div>
          <div className="hero-note"><span className="note-line"/> انتخاب آگاهانه، زیبایی ماندگار</div>
        </div>
        <div className="hero-visual">
          <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
          <CrystalArt/>
          <div className="floating-tag"><Sparkles size={16}/><span>درخشش بی‌زمان<small>هنر در دل شفافیت</small></span></div>
          <div className="visual-index">01 <i/> 08</div>
        </div>
        <div className="hero-bottom"><span>SCROLL TO DISCOVER</span><div className="scroll-line"/></div>
      </section>

      <section className="intro-section" id="guide">
        <div className="wrap intro-grid">
          <div><div className="eyebrow"><span/> راهنمای کوتاه</div><h2>بلوریجات؛ فراتر از<br/><span>یک شیشه‌ی ساده</span></h2></div>
          <div className="intro-text"><p>واژه‌ی بلوریجات در بازار برای گروهی از ظروف شفاف، براق و تزئینی به‌کار می‌رود؛ اما همه‌ی آن‌ها از یک جنس ساخته نشده‌اند. ترکیب مواد اولیه و روش ساخت، روی شفافیت، وزن، درخشش و کاربرد هر قطعه اثر می‌گذارد.</p><p>برای شناخت بهتر، باید تفاوت شیشه‌ی معمولی، کریستال، شیشه‌ی مقاوم حرارتی و نمونه‌های هنری را بدانیم. در این راهنما با چند نوع پرکاربرد آشنا می‌شوید.</p><a className="text-link" href="#collection">آشنایی با نمونه‌ها <ArrowLeft size={15}/></a></div>
        </div>
        <div className="wrap facts">
          <div><strong>۰۱</strong><span>ترکیب مواد اولیه<br/>تعیین‌کننده‌ی ویژگی‌ها</span></div><div><strong>۰۲</strong><span>روش ساخت<br/>تأثیرگذار بر فرم و نقش</span></div><div><strong>۰۳</strong><span>کاربری درست<br/>برای ماندگاری بیشتر</span></div>
        </div>
      </section>

      <section className="collection wrap" id="collection">
        <div className="section-head"><div><div className="eyebrow"><span/> گالری شناخت بلوریجات</div><h2>هر قطعه، <span>داستانی از جنس نور</span></h2><p>روی هر نمونه کلیک کنید تا با جنس، ویژگی‌ها و کاربرد آن آشنا شوید.</p></div><div className="collection-count">08 <small>نمونه منتخب</small></div></div>
        <div className="filters">{categories.map(c=><button key={c} className={filter===c?"active":""} onClick={()=>setFilter(c)}>{c}</button>)}</div>
        <div className="cards">{shown.map((p,i)=><button className="piece-card" key={p.id} onClick={()=>setSelected(p)}>
          <div className="piece-image"><span className="piece-number">0{p.id}</span><CrystalArt shape={p.shape} small/><span className="view-detail">مشاهده مشخصات <ArrowLeft size={14}/></span></div>
          <div className="piece-info"><div><span className="piece-type">{p.type}</span><h3>{p.name}</h3><small>{p.en}</small></div><span className="round-arrow"><ArrowUpLeft size={17}/></span></div>
        </button>)}</div>
        {shown.length===0&&<p className="empty">نمونه‌ای در این دسته پیدا نشد.</p>}
      </section>

      <section className="care-section">
        <div className="wrap care-inner"><div className="care-icon"><Sparkles size={27}/></div><div><div className="eyebrow">نکته‌ی نگهداری</div><h2>درخشش بلور را <span>حفظ کنید.</span></h2><p>برای بیشتر ظروف بلوری، دستمال نرم، شوینده‌ی ملایم و خشک‌کردن پس از شست‌وشو انتخاب مناسبی است. همیشه دستور نگهداری سازنده را در اولویت قرار دهید.</p></div><a href="#order" className="btn-outline">راهنمای خرید <ArrowLeft size={16}/></a></div>
      </section>

      <section className="order-section wrap" id="order">
        <div className="order-copy"><div className="eyebrow"><span/> در ارتباط باشیم</div><h2>قطعه‌ی شفاف<br/><span>موردنظرتان را پیدا کنید.</span></h2><p>برای دریافت اطلاعات بیشتر، استعلام موجودی یا ثبت درخواست سفارش، فرم روبه‌رو را تکمیل کنید.</p><div className="contact-note"><Gem size={19}/><span>بلورینه<small>زیبایی در جزئیات معنا می‌شود.</small></span></div></div>
        <form className="order-form" onSubmit={submit}>
          {sent?<div className="success"><span><Check size={25}/></span><h3>درخواست شما ثبت شد.</h3><p>این فرم در نسخه‌ی نمایشی فقط پیام موفقیت نشان می‌دهد. برای دریافت سفارش واقعی باید به سامانه‌ی پیام یا ایمیل متصل شود.</p><button type="button" className="text-link" onClick={()=>{setSent(false);setForm({name:"",phone:"",item:"",message:""});}}>ثبت درخواست جدید</button></div>:<>
            <h3>فرم درخواست و سفارش</h3><p>اطلاعات خود را وارد کنید تا درخواستتان آماده‌ی پیگیری باشد.</p>
            <label>نام و نام خانوادگی<input name="name" value={form.name} onChange={update} placeholder="نام شما" required/></label>
            <label>شماره تماس<input name="phone" value={form.phone} onChange={update} placeholder="09xxxxxxxxx" inputMode="tel" required/></label>
            <label>نوع بلوریجات موردنظر<div className="select-wrap"><select name="item" value={form.item} onChange={update} required><option value="">انتخاب کنید</option>{pieces.map(p=><option key={p.id}>{p.name}</option>)}</select><ChevronDown size={16}/></div></label>
            <label>توضیحات بیشتر<textarea name="message" value={form.message} onChange={update} placeholder="تعداد، رنگ یا توضیحات دلخواه..." rows="3"/></label>
            <button className="btn-primary submit-btn" type="submit">ثبت درخواست <Send size={16}/></button>
            <small className="form-disclaimer">فرم نمایشی نمونه‌کار است و هنوز به سرویس ارسال سفارش متصل نشده.</small>
          </>}
        </form>
      </section>
    </main>
    <footer><div className="wrap footer-inner"><a className="brand" href="#home"><span className="brand-mark"><Gem size={18}/></span><span>بلورینه<small>دنیای شفاف زیبایی</small></span></a><span>طراحی‌شده برای نمایش هنر و ظرافت بلوریجات</span><a href="#home">بازگشت به بالا ↑</a></div></footer>

    {selected&&<div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="detail-modal" role="dialog" aria-modal="true" aria-label={selected.name} onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)} aria-label="بستن"><X/></button><div className="modal-art"><CrystalArt shape={selected.shape}/></div><div className="modal-content"><div className="eyebrow"><span/> شناسنامه‌ی بلور</div><span className="piece-type">{selected.type}</span><h2>{selected.name}</h2><small className="modal-en">{selected.en}</small><p className="modal-description">{selected.traits}</p><dl><div><dt>جنس و ترکیب</dt><dd>{selected.material}</dd></div><div><dt>ویژگی‌ها</dt><dd>{selected.traits}</dd></div><div><dt>کاربردهای رایج</dt><dd>{selected.use}</dd></div><div><dt>روش نگهداری</dt><dd>{selected.care}</dd></div></dl><a className="btn-primary" href="#order" onClick={()=>setSelected(null)}>درخواست این نمونه <ArrowLeft size={16}/></a></div></div></div>}
  </div>
}

createRoot(document.getElementById("root")).render(<App/>);
