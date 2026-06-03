/* Longa Heart — Homepage (§4.1). Thai-first, mid-fi. */

const NAV = [
  ['หน้าแรก', '#'], ['แพทย์', '#about'], ['โปรแกรม', '#programs'],
  ['การรักษา', '#'], ['บทความ', '#'], ['ติดต่อ', '#contact'],
];

const Ph = ({ label, className, style }) => (
  <div className={`ph${className ? ' ' + className : ''}`} style={style}><span>{label}</span></div>
);

const GoldCheck = () => (
  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
    <path d="M5 11.4l3.4 3.4L17 6.2" stroke="#C3A24B" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const LineBtn = ({ label, light }) => (
  <button className={`btn ${light ? 'btn-cream' : 'btn-green'}`}>{label}</button>
);

/* ── Header ─────────────────────────────────────────────── */
const Header = () => {
  const [open, setOpen] = React.useState(false);
  const close = () => setOpen(false);
  return (
    <header className="s-head">
      <div className="bar">
        <a className="brand" href="#" onClick={close}>
          <img src="logo.png" alt="Longa Heart" />
          <b>LONGA HEART<small>HEALTH MEDICAL CENTER</small></b>
        </a>
        <nav className="menu">{NAV.map(([t, h]) => <a key={t} href={h}>{t}</a>)}</nav>
        <div className="navright">
          <span className="desk-cta"><LineBtn label="ปรึกษาแพทย์" /></span>
          <button className={`burger${open ? ' open' : ''}`} aria-label="เมนู" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
      <div className={`mobile-panel${open ? ' open' : ''}`}>
        {NAV.map(([t, h]) => <a key={t} href={h} onClick={close}>{t}</a>)}
        <div className="m-cta"><LineBtn label="ปรึกษาแพทย์" /></div>
      </div>
    </header>
  );
};

/* ── ① Hero + ② Trust ───────────────────────────────────── */
const Hero = () => (
  <>
    <section className="s-hero"><div className="wrap"><div className="grid">
      <div>
        <span className="eyebrow"><i></i>ศูนย์ดูแลหัวใจและหลอดเลือด · Erawan Bangkok</span>
        <h1>หัวใจแข็งแรง<br />สู่ชีวิตที่ยืนยาว <span className="beyond">#BEYOND100</span></h1>
        <p className="sub">ดูแลและรักษาโรคหัวใจและหลอดเลือด โดยไม่ต้องผ่าตัด ภายใต้การดูแลของแพทย์เฉพาะทางหัวใจ ประสบการณ์กว่า 40 ปี</p>
        <div className="cta">
          <LineBtn label="ปรึกษาแพทย์" />
          <a className="btn btn-outline" href="#programs">ดูโปรแกรมตรวจและรักษา</a>
        </div>
      </div>
      <div className="hero-art">
        <img className="hero-photo" src="doctor-hero.png" alt="นพ. รัตนพันธุ์ อินเจริญศักดิ์ — Longa Heart Health Medical Center" />
        <div className="chip">
          <div className="num">40<span>+</span></div>
          <div className="lbl">ปีของประสบการณ์ ดูแลหัวใจและหลอดเลือด</div>
        </div>
      </div>
    </div></div></section>

    <section className="s-trust"><div className="wrap"><div className="row">
      <div><div className="n">Board Certified</div><div className="l">Interventional Cardiology</div></div>
      <div><div className="n">Erawan Bangkok</div><div className="l">ชั้น 3</div></div>
      <div><div className="n">รักษาโดยไม่ต้องผ่าตัด</div><div className="l">ไม่มีแผล</div></div>
    </div></div></section>
  </>
);

/* ── ③ Promise ──────────────────────────────────────────── */
const PROMISE = [
  ['ไม่ต้องผ่าตัด', 'No surgery'],
  ['ไม่มีแผล', 'No incision or scar'],
  ['ไม่ต้องพักฟื้นนาน', 'No long recovery'],
  ['ดูแลโดยแพทย์เฉพาะทางหัวใจ', 'Supervised by a cardiologist'],
];
const WhyLonga = () => (
  <section className="s-promise"><div className="wrap">
    <div className="head">
      <span className="kicker">ทำไมต้อง Longa Heart · Why Longa Heart</span>
      <h2 className="h2">รักษาโรคหัวใจ โดยไม่ต้องผ่าตัด</h2>
      <p className="lead">แนวทางการดูแลและฟื้นฟูหลอดเลือด ภายใต้การดูแลของแพทย์เฉพาะทางหัวใจ — มุ่งเน้นการป้องกันและการรักษาที่อ่อนโยนต่อร่างกาย</p>
    </div>
    <div className="points">
      {PROMISE.map(([th, en]) => (
        <div className="point" key={en}>
          <div className="ic"><GoldCheck /></div>
          <h4>{th}</h4>
          <div className="en">{en}</div>
        </div>
      ))}
    </div>
  </div></section>
);

/* ── ④ Programs ─────────────────────────────────────────── */
const PROGRAMS = [
  { tag: 'Program 01', name: 'Performance Test', en: 'EST + VO₂ max',
    desc: 'เช็คร่างกายและหัวใจให้ชัวร์ ก่อนลงแข่งหรือเริ่มออกกำลังหนัก', price: '16,900' },
  { tag: 'Program 02', name: 'Race Ready', en: 'Advanced Screening',
    desc: 'โปรแกรมตรวจสุขภาพสำหรับนักกีฬาและผู้ออกกำลังกาย ครอบคลุมหัวใจ หลอดเลือด และร่างกาย', price: '37,900' },
  { tag: 'Program 03', name: 'Repair Plus 40', en: 'Non-surgical vessel care',
    desc: 'โรคหลอดเลือดหัวใจตีบ รักษาได้โดยไม่ต้องผ่าตัด — ซ่อมแซมฟื้นฟูหลอดเลือดและชะลอการลุกลามของโรค', price: '224,900' },
];
const Programs = () => (
  <section className="s-programs" id="programs"><div className="wrap">
    <div className="head">
      <div>
        <span className="kicker">โปรแกรมตรวจและรักษา · Programs &amp; Treatments</span>
        <h2 className="h2">เลือกการดูแลที่เหมาะกับหัวใจคุณ</h2>
      </div>
      <a className="textlink" href="#">ดูโปรแกรมทั้งหมด <span className="arr">→</span></a>
    </div>
    <div className="cards">
      {PROGRAMS.map((p) => (
        <article className="fcard" key={p.name}>
          <div className="in">
            <div className="ptag">{p.tag}</div>
            <h3>{p.name}<span className="en">{p.en}</span></h3>
            <p className="desc">{p.desc}</p>
            <div className="foot">
              <div>
                <div className="price-label">เริ่มต้น</div>
                <div className="price"><span className="cur">฿</span>{p.price}</div>
              </div>
              <a className="textlink" href="#">รายละเอียด <span className="arr">→</span></a>
            </div>
          </div>
        </article>
      ))}
    </div>
  </div></section>
);

/* ── ⑤ About Dr. Ing ────────────────────────────────────── */
const About = () => (
  <section className="s-about" id="about"><div className="wrap"><div className="grid">
    <div className="art"><img className="photo" src="dr-ing.png" alt="นพ. รัตนพันธุ์ อินเจริญศักดิ์" /></div>
    <div>
      <span className="kicker">เกี่ยวกับแพทย์ · About the doctor</span>
      <h2 className="h2">นพ.รัตนพันธุ์ อินเจริญศักดิ์</h2>
      <div className="role">“ด็อกเตอร์อิงค์ ลองก้าฮาร์ท” · แพทย์เฉพาะทางหัวใจและหลอดเลือด</div>
      <p className="bio">แพทย์ผู้เชี่ยวชาญเฉพาะทางด้านโรคหัวใจและหลอดเลือด สาขาอายุรศาสตร์ และอายุรศาสตร์โรคหัวใจ (Internal Medicine / Board Certified Cardiology and Interventional Cardiology) ด้วยประสบการณ์กว่า 40 ปี</p>
      <a className="btn btn-outline cta" href="#">รู้จักแพทย์</a>
    </div>
  </div></div></section>
);

/* ── ⑥ Warning signs ────────────────────────────────────── */
const WARN = [
  ['01', 'เจ็บแน่นหน้าอก เหมือนมีอะไรมาทับ', 'Chest tightness or pressure', 'warn-chest.png'],
  ['02', 'เจ็บร้าวไปแขนซ้าย ไหล่ คอ กราม หรือหลัง', 'Pain spreading to the left arm, shoulder, neck, jaw, or back', 'warn-radiating.png'],
  ['03', 'หายใจไม่อิ่ม เหนื่อยเร็วผิดปกติ', 'Shortness of breath, unusual fatigue', 'warn-breath.png'],
  ['04', 'เหงื่อออกมาก หน้ามืด ใจสั่น คล้ายจะเป็นลม', 'Heavy sweating, dizziness, palpitations, near-fainting', 'warn-dizzy.png'],
];
const Warnings = () => (
  <section className="s-warn"><div className="wrap">
    <div className="head" style={{ maxWidth: '42em' }}>
      <span className="kicker">ความรู้สุขภาพ · Health knowledge</span>
      <h2 className="h2 alert-h2">สัญญาณเตือน “หัวใจวายเฉียบพลัน”</h2>
      <p className="lead">รู้ทันอาการเหล่านี้ อาจช่วยชีวิตได้ — หากมีอาการ ควรพบแพทย์ทันที</p>
    </div>
    <div className="cards">
      {WARN.map(([no, th, en, img]) => (
        <article className="wcard" key={no}>
          <img className="illus" src={img} alt={en} />
          <div className="body">
            <div className="no">{no}</div>
            <h4>{th}</h4>
            <p>{en}</p>
          </div>
        </article>
      ))}
    </div>
    <div className="foot-note"><span className="heart"></span>Heart Attack ไม่ได้เกิดเฉพาะผู้สูงอายุ</div>
  </div></section>
);

/* ── ⑦ How it works ─────────────────────────────────────── */
const STEPS = [
  ['01', 'ปรึกษาแพทย์', 'เริ่มต้นพูดคุยอาการและความกังวลกับแพทย์เฉพาะทาง'],
  ['02', 'ตรวจประเมินเชิงลึก', 'ตรวจการทำงานของหัวใจและหลอดเลือดอย่างละเอียด'],
  ['03', 'วางแผนการดูแลเฉพาะบุคคล', 'ออกแบบแนวทางการดูแลที่เหมาะกับคุณโดยเฉพาะ'],
  ['04', 'ดูแลต่อเนื่อง', 'ติดตามผลและดูแลสุขภาพหัวใจในระยะยาว'],
];
const Steps = () => (
  <section className="s-steps"><div className="wrap">
    <div className="head" style={{ maxWidth: '36em' }}>
      <span className="kicker">ขั้นตอนการดูแล · How it works</span>
      <h2 className="h2">เส้นทางการดูแลหัวใจของคุณ</h2>
    </div>
    <div className="grid">
      {STEPS.map(([no, t, d]) => (
        <div className="step" key={no}>
          <div className="no">{no}</div>
          <h4>{t}</h4>
          <p>{d}</p>
        </div>
      ))}
    </div>
  </div></section>
);

/* ── ⑧ CTA band ─────────────────────────────────────────── */
const CtaBand = () => (
  <section className="s-cta"><div className="wrap">
    <h2>เริ่มต้นดูแลหัวใจของคุณวันนี้</h2>
    <p>ปรึกษาแพทย์ผ่าน LINE <span className="line">@longaheart</span></p>
    <div className="btn-wrap">
      <LineBtn label="ปรึกษาแพทย์" light />
      <a className="btn btn-outline" href="#programs" style={{ color: '#fff', borderColor: 'rgba(255,255,255,.5)' }}>ดูโปรแกรมทั้งหมด</a>
    </div>
  </div></section>
);

/* ── ⑨ Footer ───────────────────────────────────────────── */
const Footer = () => (
  <footer className="s-foot" id="contact"><div className="wrap">
    <div className="top">
      <div>
        <div className="brand"><img src="logo.png" alt="Longa Heart" /><b>LONGA HEART<small>HEALTH MEDICAL CENTER</small></b></div>
        <p className="blurb">ดูแลและรักษาโรคหัวใจและหลอดเลือด โดยไม่ต้องผ่าตัด ภายใต้การดูแลของแพทย์เฉพาะทางหัวใจ ประสบการณ์กว่า 40 ปี</p>
      </div>
      <div className="fcol">
        <h5>เมนู</h5>
        {NAV.map(([t, h]) => <a key={t} href={h}>{t}</a>)}
      </div>
      <div className="fcol">
        <h5>โปรแกรม</h5>
        <a href="#">Performance Test</a>
        <a href="#">Race Ready</a>
        <a href="#">Repair Plus 40</a>
        <a href="#">Vessel Rehabilitation</a>
      </div>
      <div className="contact">
        <h5>ติดต่อ</h5>
        <div><span className="lbl">ที่อยู่</span>Erawan Bangkok ชั้น 3<br />ถนนเพลินจิต กรุงเทพฯ 10330</div>
        <div><span className="lbl">โทร · LINE</span>099-986-8443 · @longaheart</div>
        <div><span className="lbl">เวลาทำการ</span>ทุกวัน 10:00–19:00 น.</div>
      </div>
    </div>
    <div className="bottom">
      <div className="socials">
        <a href="#" title="Facebook">FB</a>
        <a href="#" title="LINE">LINE</a>
        <a href="#" title="TikTok">TT</a>
      </div>
      <div className="legal">ให้บริการภาษาไทยและอังกฤษ · Thai &amp; English &nbsp;·&nbsp; © 2026 Longa Heart Health Medical Center</div>
    </div>
  </div></footer>
);

const Home = () => (
  <div className="site">
    <Header /><Hero /><WhyLonga /><Programs /><About /><Warnings /><Steps /><CtaBand /><Footer />
  </div>
);

ReactDOM.createRoot(document.getElementById('root')).render(<Home />);
