import React, { useState } from "react";
import "./App.css";

const products = [
  { id: 1, title: "کاسه بلوری سلطنتی", subtitle: "تراش ظریف و درخشش چشم‌نواز", type: "بلور دست‌تراش", material: "شیشه کریستالی شفاف", use: "پذیرایی و دکور", image: "/images/product-bowl.jpg" },
  { id: 2, title: "گیلاس بلوری کلاسیک", subtitle: "انتخابی برای لحظه‌های خاص", type: "بلور شفاف", material: "کریستال بدون رنگ", use: "پذیرایی", image: "/images/product-glass.jpg" },
  { id: 3, title: "گلدان بلوری فاخر", subtitle: "ترکیب هنر، ظرافت و اصالت", type: "بلور تراش‌دار", material: "شیشه کریستالی", use: "دکور منزل و هدیه", image: "/images/product-vase.jpg" },
  { id: 4, title: "شکلات‌خوری بلوری", subtitle: "جزئیاتی درخشان برای میز شما", type: "بلور پایه‌دار", material: "شیشه شفاف تراش‌دار", use: "پذیرایی", image: "/images/product-candy.jpg" },
  { id: 5, title: "مجسمه قو", subtitle: "هنری ماندگار برای دکور", type: "بلور تزئینی", material: "کریستال شفاف", use: "دکور و هدیه", image: "/images/product-swan.jpg" },
];

const gallery = [
  "/images/gallery-chandelier.jpg",
  "/images/gallery-bowl.jpg",
  "/images/gallery-decor.jpg",
  "/images/gallery-diamond.jpg",
];

function DiamondMark({ small = false }) {
  return <span className={`diamond-mark ${small ? "small" : ""}`}>◇</span>;
}

export default function App() {
  const [selected, setSelected] = useState(null);
  const [email, setEmail] = useState("");
  const [notice, setNotice] = useState("");

  const submitNewsletter = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNotice("از همراهی شما سپاسگزاریم؛ به‌زودی با خبرهای بلورینه همراهتان هستیم.");
    setEmail("");
  };

  return (
    <div className="site" dir="rtl">
      <header className="header">
        <a className="brand" href="#home" aria-label="بلورینه">
          <DiamondMark />
          <span className="brand-name">BLORINE</span>
          <span className="brand-sub">Crystal Elegance</span>
        </a>
        <nav className="nav">
          <a className="active" href="#home">خانه</a>
          <a href="#products">محصولات</a>
          <a href="#about">درباره ما</a>
          <a href="#gallery">گالری</a>
          <a href="#faq">سؤالات متداول</a>
          <a href="#contact">تماس با ما</a>
        </nav>
        <div className="header-actions">
          <button aria-label="جستجو">⌕</button>
          <button aria-label="علاقه‌مندی‌ها">♡</button>
          <button aria-label="سبد خرید">🛒</button>
          <a className="account" href="#contact">ورود / عضویت</a>
        </div>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-glow" />
          <div className="hero-copy">
            <p className="eyebrow"><span /> زیبایی در شفافیت، هنر در جزئیات</p>
            <h1>بلورینه</h1>
            <p className="hero-description">ترکیبی از ظرافت، اصالت و درخشش بی‌پایان</p>
            <a className="glow-button" href="#products">← <span>مشاهده محصولات</span></a>
          </div>
          <div className="hero-object">
            <img src="/images/hero-crystal.jpg" alt="الماس بلوری درخشان" />
          </div>
          <div className="scroll-hint"><span className="mouse">⌄</span><small>اسکرول کنید</small></div>
        </section>

        <section className="benefits" aria-label="مزایای خرید">
          <div><DiamondMark /><span><b>کیفیت بی‌نظیر</b><small>درخشش ماندگار</small></span></div>
          <i />
          <div><span className="line-icon">♢</span><span><b>ضمانت اصالت کالا</b><small>اطمینان در خرید</small></span></div>
          <i />
          <div><span className="line-icon">♧</span><span><b>ارسال سریع</b><small>به سراسر کشور</small></span></div>
          <i />
          <div><span className="line-icon">♧</span><span><b>پشتیبانی حرفه‌ای</b><small>در تمام مراحل</small></span></div>
        </section>

        <section className="products section" id="products">
          <div className="section-title"><span /> <h2>محصولات ما</h2> <DiamondMark small /><span /></div>
          <div className="product-grid">
            {products.map((item) => (
              <button className="product-card" key={item.id} onClick={() => setSelected(item)}>
                <img src={item.image} alt={item.title} />
                <span className="heart">♡</span>
                <span className="product-overlay"><b>{item.title}</b><span className="arrow">←</span></span>
              </button>
            ))}
          </div>
        </section>

        <section className="about section" id="about">
          <div className="about-image"><img src="/images/about-crystal.jpg" alt="اثر هنری بلوری" /></div>
          <div className="about-copy">
            <div className="section-title right"><span /><h2>درباره بلورینه</h2><DiamondMark small /></div>
            <p>بلورینه، نمادی از هنر و اصالت در دنیای بلور است. ما با بهره‌گیری از بهترین مواد اولیه و طراحی‌های چشم‌نواز، محصولاتی ماندگار و خاص را برای شما فراهم می‌کنیم.</p>
            <a className="glow-button" href="#contact">← <span>بیشتر بدانید</span></a>
          </div>
        </section>

        <section className="lower section">
          <div className="gallery-block" id="gallery">
            <div className="section-title"><span /><h2>گالری تصاویر</h2><DiamondMark small /><span /></div>
            <div className="gallery-grid">
              {gallery.map((image, i) => <button key={image} onClick={() => setSelected({ title: "گالری بلورینه", image, subtitle: "نمایی از مجموعه آثار بلوری بلورینه" })}><img src={image} alt={`گالری بلورینه ${i + 1}`} /></button>)}
            </div>
          </div>
          <div className="gift-card">
            <img src="/images/gift-box.jpg" alt="بسته هدیه لوکس" />
            <div><h3>هدیه‌ای خاص</h3><p>برای لحظه‌های خاص شما...</p><a className="glow-button" href="#contact">← <span>ثبت سفارش هدیه</span></a></div>
          </div>
        </section>

        <section className="newsletter section" id="contact">
          <div><h2>با ما همراه باشید</h2><p>برای دریافت تازه‌ترین محصولات و خبرهای بلورینه، ایمیل خود را وارد کنید.</p></div>
          <form onSubmit={submitNewsletter}>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="ایمیل شما..." required />
            <button type="submit">عضویت</button>
          </form>
          {notice && <p className="notice">{notice}</p>}
        </section>
      </main>

      <footer className="footer" id="faq">
        <a className="brand footer-brand" href="#home"><DiamondMark /><span className="brand-name">BLORINE</span><span className="brand-sub">Crystal Elegance</span></a>
        <div className="socials"><a href="#contact">◎</a><a href="#contact">➤</a><a href="#contact">◉</a></div>
        <nav><a href="#home">خانه</a><a href="#products">محصولات</a><a href="#about">درباره ما</a><a href="#gallery">گالری</a><a href="#contact">تماس با ما</a></nav>
        <p>زیبایی، همیشه ماندگار است... <DiamondMark small /></p>
        <small className="copyright">© 2026 Blorine. All rights reserved.</small>
      </footer>

      {selected && (
        <div className="modal-backdrop" onClick={() => setSelected(null)}>
          <div className="product-modal" onClick={(e) => e.stopPropagation()}>
            <button className="close" onClick={() => setSelected(null)}>×</button>
            <img src={selected.image} alt={selected.title} />
            <div><p className="eyebrow">شناسه محصول بلورینه</p><h2>{selected.title}</h2><p>{selected.subtitle}</p>
              <dl><dt>جنس</dt><dd>{selected.material || "بلور شفاف تزئینی"}</dd><dt>نوع</dt><dd>{selected.type || "اثر تزئینی بلوری"}</dd><dt>کاربرد</dt><dd>{selected.use || "دکور و هدیه"}</dd></dl>
              <a className="glow-button" href="#contact" onClick={() => setSelected(null)}>← <span>درخواست سفارش</span></a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
