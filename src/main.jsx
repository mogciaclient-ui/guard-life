import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const BASE = import.meta.env.BASE_URL;
const img = (name) => `${BASE}lp/${name}.jpg`;
const INSTAGRAM_URL = 'https://www.instagram.com/guardlife_security/';

const Icon = ({ children, size = 24, className = '', strokeWidth = 1.8 }) => (
  <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
);
const IconCap = (p) => <Icon {...p}><path d="M12 3 2 8l10 5 10-5-10-5Z" /><path d="M6 10.5V16c3 2 9 2 12 0v-5.5" /></Icon>;
const IconCalendar = (p) => <Icon {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></Icon>;
const IconPerson = (p) => <Icon {...p}><circle cx="12" cy="8" r="4" /><path d="M4 21c1-4 4-6 8-6s7 2 8 6" /></Icon>;
const IconYen = (p) => <Icon {...p}><circle cx="12" cy="12" r="9" /><path d="M14.5 9.5c-.5-1-1.4-1.5-2.5-1.5-1.5 0-2.5.8-2.5 2s1 1.6 2.5 2 2.5.8 2.5 2-1 2-2.5 2c-1.1 0-2-.5-2.5-1.5M12 6.5V8M12 16v1.5" /></Icon>;
const IconPin = (p) => <Icon {...p}><path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></Icon>;
const IconShield = (p) => <Icon {...p}><path d="M12 2 20 5v7c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V5Z" /><path d="m9 12 2 2 4-4" /></Icon>;
const IconTruck = (p) => <Icon {...p}><path d="M3 16V8h11v8M14 11h4l3 3v2h-7" /><circle cx="7" cy="17" r="2" /><circle cx="17" cy="17" r="2" /></Icon>;
const IconTrain = (p) => <Icon {...p}><rect x="5" y="3" width="14" height="14" rx="3" /><path d="M5 11h14M8 21l2-4M16 21l-2-4" /></Icon>;
const IconPhone = (p) => <Icon {...p}><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2Z" /></Icon>;
const IconMenu = (p) => <Icon {...p}><path d="M4 7h16M4 12h16M4 17h16" /></Icon>;
const IconClose = (p) => <Icon {...p}><path d="M6 6l12 12M18 6 6 18" /></Icon>;

const Label = ({ children }) => <div className="label en">{children}</div>;

const REASONS = [
  { n: '01', title: '未経験からプロへ', text: '入社後の研修と現場でのサポートで、警備が初めての方も安心。資格取得も会社がバックアップします', photo: 'g165', alt: 'コーンを指さして安全確認' },
  { n: '02', title: '仕事が年間を通して途切れない', text: '通信工事などの現場が年間を通してあり、季節に左右されにくく安定して働けます', photo: 'g80', alt: '現場に並んだカラーコーン' },
  { n: '03', title: '自分らしい働き方', text: '正社員・アルバイト・学生まで歓迎。週の勤務日数や希望エリアも気軽に相談できます', photo: 'g202', alt: '現場で作業するスタッフ' },
];
const SCHEDULE = [
  ['08:00', '集合・朝礼', '一日の流れと安全事項をチームで確認'],
  ['08:30', '警備スタート', '車両や歩行者を安全に誘導します'],
  ['12:00', 'お昼休憩', 'しっかり休んで午後に備えます'],
  ['13:00', '午後の業務', '状況を共有しながら安全第一で進行'],
  ['17:00', '業務終了', '現地で報告を済ませて、お疲れさま'],
];
const MODELS = [
  { name: 'Aさん', meta: '入社1年目・未経験', range: '20.8〜22.5万円', left: '35%', width: '21%', filled: false },
  { name: 'Bさん', meta: '入社1〜3年目', range: '22.0〜24.5万円', left: '50%', width: '31%', filled: true },
];
const PERKS = [
  [IconShield, '社会保険完備'], [IconTruck, '制服・車両貸与'], [IconCap, '資格取得支援'], [IconTrain, '交通費支給'],
];
const JOBS = [
  { n: '01', title: '交通誘導警備スタッフ', text: '道路工事や通信工事の現場で、車両・歩行者の安全を守ります', photo: 'g162', alt: '交通誘導の現場' },
  { n: '02', title: '雑踏警備スタッフ', text: 'イベント会場などで来場者を案内し、混雑や事故を防ぎます', photo: 'g154', alt: '現場に立つ警備員' },
];
const REQUIREMENTS = [
  ['応募資格', '18歳以上（警備業法による）／経験・学歴不問'],
  ['給与', '警備経験者は年齢に関係なく日給15,000円'],
  ['勤務時間', '8:00〜17:00（現場により変動あり）'],
  ['待遇', '社会保険完備、制服・車両貸与、資格取得支援、交通費支給'],
  ['勤務地', '福岡県・佐賀県・長崎県の各現場'],
];

function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="header">
      <a className="brand" href="#top" aria-label="GUARD.LIFE 採用トップ">
        <img src={`${BASE}guard-life-logo.jpg`} alt="" width="303" height="209" />
        <span><b className="en">GUARD.LIFE</b><small>RECRUITING SITE</small></span>
      </a>
      <nav className={open ? 'nav open' : 'nav'} aria-label="メインナビゲーション">
        <a href="#mission" onClick={close}>私たちについて</a>
        <a href="#why" onClick={close}>働く魅力</a>
        <a href="#salary" onClick={close}>給与</a>
        <a href="#jobs" onClick={close}>募集要項</a>
        <a className="btn btn-primary nav-entry" href="#entry" onClick={close}>応募する →</a>
      </nav>
      <button className="menu" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'メニューを閉じる' : 'メニューを開く'}>
        {open ? <IconClose size={26} /> : <IconMenu size={26} />}
      </button>
    </header>
  );
}

function AgeBadge() {
  return (
    <div className="age-badge" aria-label="年齢不問">
      <div className="age-badge-inner">
        <span className="en">AGE FREE</span>
        <small>年齢不問</small>
      </div>
    </div>
  );
}

function LandingPage({ theme }) {
  return (
    <div className={`lp ${theme}`} id="top">
      <Header />

      <section className="hero">
        <img className="hero-photo" src={img('g161')} alt="交通誘導の現場" />
        <div className="hero-shade" />
        <div className="hero-shade-bottom" />
        <div className="hz hero-hz" />
        <div className="hero-vertical">PROTECTING DAILY LIFE — FUKUOKA / SAGA / NAGASAKI</div>
        <div className="hero-circle">
          <div className="en">3 AREAS</div>
          <div>九州3県で<br />仲間を募集中</div>
        </div>
        <div className="wrap hero-inner">
          <div className="outline-text hero-outline en" aria-hidden="true">GUARD</div>
          <div className="hero-copy">
            <div className="chip">● GUARD.LIFE RECRUIT 2026</div>
            <h1>雨でも警備は<br /><span className="accent">止まらない</span></h1>
            <p className="lead">交通誘導・雑踏警備で、地域の安全を守る<br />年間を通して仕事があり、安定して働けます</p>
            <div className="btn-row">
              <a className="btn btn-primary btn-lg" href="#jobs">募集要項を見る　→</a>
              <a className="btn btn-outline btn-lg" href="#mission">私たちを知る　↓</a>
            </div>
          </div>
        </div>
      </section>

      <div className="hz band-hz" />
      <div className="marquee"><div className="en">GUARD THE FUTURE ✦ 九州の未来を、仲間と守る ✦ GUARD THE FUTURE ✦ 九州の未来を、仲間と守る ✦ GUARD THE FUTURE ✦</div></div>
      <div className="hz band-hz" />

      <section id="mission" className="wrap mission">
        <div className="mission-copy">
          <div className="outline-text en mission-outline">OUR MISSION</div>
          <h2>当たり前の日常を、<br />いちばん近くで守る</h2>
          <p>交通誘導・雑踏警備で、街の日常を守ります。道路工事や通信工事の現場では車両と歩行者を、イベント会場では来場者を安全に誘導します</p>
          <p>目立たないかもしれない。でも、誰かが必ず必要としている。ひとつの現場を無事に終えたとき、仲間から「ありがとう」と声をかけられたとき、自分の仕事が暮らしを支えていることを実感できます</p>
        </div>
        <div className="mission-photo">
          <div className="frame" />
          <img src={img('g153')} alt="現場で打ち合わせする警備員と作業員" />
          <div className="tag">WORK SCENE</div>
        </div>
      </section>

      <section className="numbers photo-section">
        <img className="bg-photo" src={img('g148')} alt="" aria-hidden="true" />
        <div className="bg-shade" />
        <div className="outline-text en deco-numbers" aria-hidden="true">NUMBERS</div>
        <div className="stars" aria-hidden="true">✦ ✦ ✦</div>
        <div className="hz numbers-hz" />
        <div className="wrap section-pad">
          <div className="section-head">
            <div><Label>BY THE NUMBERS</Label><h2 className="h-small">数字で見る GUARD.LIFE</h2></div>
            <p className="muted">季節を問わず現場があり、<br />年間を通して安定して働けます</p>
          </div>
          <div className="grid-3 number-grid">
            <div className="glass-card number-card"><IconCalendar size={40} className="card-icon" /><div className="card-label">年間稼働日数</div><div><span className="big-num en">285</span><span className="unit">日</span></div></div>
            <div className="glass-card number-card"><IconYen size={40} className="card-icon" /><div className="card-label">経験者の日給</div><div><span className="big-num en big-num-s">15,000</span><span className="unit">円</span></div></div>
            <div className="glass-card number-card"><IconPin size={40} className="card-icon" /><div className="card-label">勤務エリア</div><div><span className="big-num en">3</span><span className="unit">県</span></div><div className="sub">福岡・佐賀・長崎</div></div>
          </div>
        </div>
      </section>

      <section id="why" className="why">
        <div className="dots" aria-hidden="true" />
        <div className="outline-text en deco-why" aria-hidden="true">WHY GUARD.LIFE</div>
        <div className="wrap section-pad-lg rel">
          <div className="section-head">
            <div><Label>WHY GUARD.LIFE</Label><h2>ここなら、安心して<br />一歩を踏み出せる</h2></div>
            <div className="side-mark"><span aria-hidden="true">✦</span><span className="en">3 REASONS</span><i /></div>
          </div>
          <div className="grid-3 reason-grid">
            {REASONS.map((r) => (
              <article className="reason-card" key={r.n}>
                <div className="photo-wrap"><img src={img(r.photo)} alt={r.alt} /><div className="num-tag en">{r.n}</div></div>
                <div className="reason-body"><h3>{r.title}</h3><p>{r.text}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="oneday">
        <div className="wrap oneday-inner">
          <div className="oneday-copy">
            <div className="label en label-inherit">ONE DAY</div>
            <h2>安全をつなぐ、<br />一日のリズム</h2>
            <p>交通誘導スタッフの場合<br />仲間と声を掛け合いながら、メリハリを持って働きます</p>
            <img src={img('g163')} alt="段取りを確認する警備員" />
          </div>
          <ol className="timeline">
            {SCHEDULE.map(([time, title, text]) => (
              <li key={time}><div className="en time">{time}</div><div><div className="tl-title">{title}</div><div className="tl-text">{text}</div></div></li>
            ))}
          </ol>
        </div>
      </section>

      <section id="salary" className="salary photo-section">
        <img className="bg-photo" src={img('g150')} alt="" aria-hidden="true" />
        <div className="bg-shade strong" />
        <div className="outline-text en deco-salary" aria-hidden="true">SALARY</div>
        <div className="stars stars-bottom" aria-hidden="true">✦ ✦ ✦</div>
        <div className="wrap section-pad-lg rel">
          <div className="section-head">
            <div><Label>SALARY GUIDE</Label><h2>給与・モデル月収</h2></div>
            <div className="side-mark"><span aria-hidden="true">✦</span><span className="en">DAILY WAGE</span><i /></div>
          </div>
          <div className="salary-row">
            <div className="wage-card">
              <IconYen size={160} strokeWidth={1.2} className="wage-deco" />
              <div className="wage-chip">警備経験者</div>
              <div className="wage-lead">経験者は年齢に関係なく</div>
              <div className="wage-num"><span className="unit-l">日給 </span><span className="en">15,000</span><span className="unit-l"> 円</span></div>
              <AgeBadge />
              <div className="hz wage-hz" />
            </div>
            <div className="model-col">
              {MODELS.map((m) => (
                <div className="glass-card model-card" key={m.name}>
                  <div className="model-top">
                    <div className="model-who">
                      <div className={m.filled ? 'avatar filled' : 'avatar'}><IconPerson size={26} /></div>
                      <div><div className="model-name">{m.name}</div><div className="sub">{m.meta}</div></div>
                    </div>
                    <div className="model-pay"><div className="sub">モデル月収</div><div className="pay">{m.range}</div></div>
                  </div>
                  <div className="bar"><span style={{ left: m.left, width: m.width }} /></div>
                </div>
              ))}
              <p className="note">※月22日勤務と各種手当を想定したモデル月収（総支給額）です</p>
            </div>
          </div>
          <div className="perk-grid">
            {PERKS.map(([I, label]) => <div className="glass-card perk" key={label}><I size={32} className="acc" /><span>{label}</span></div>)}
          </div>
        </div>
      </section>

      <section id="jobs" className="jobs">
        <div className="wrap section-pad">
          <Label>OPEN POSITIONS</Label>
          <h2>募集中の仕事</h2>
          <div className="grid-2 job-grid">
            {JOBS.map((j) => (
              <article className="job-card" key={j.n}>
                <div className="photo-wrap"><img src={img(j.photo)} alt={j.alt} /><div className="num-tag en">{j.n}</div></div>
                <div className="job-body">
                  <div className="tags"><span className="tag-line">正社員 / アルバイト</span><span className="tag-fill">未経験歓迎</span></div>
                  <h3>{j.title}</h3>
                  <p>{j.text}</p>
                  <div className="sub">福岡・佐賀・長崎 ／ シフト相談可</div>
                </div>
              </article>
            ))}
          </div>
          <dl className="req">
            {REQUIREMENTS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
          <p className="note">※募集内容はプレースホルダーです。正式な条件に差し替えてください</p>
        </div>
      </section>

      <section id="instagram" className="insta">
        <div className="hz band-hz-s" />
        <div className="wrap section-pad insta-inner">
          <div className="insta-copy">
            <Label>FOLLOW OUR INSTAGRAM</Label>
            <h2>現場の空気を、<br />もっと身近に</h2>
            <p className="muted-lg">働くスタッフの姿や日々の現場など、<br />GUARD.LIFEのリアルを発信しています</p>
            <div className="insta-account">
              <img src={`${BASE}lp/instagram.png`} alt="Instagram" width="72" height="72" />
              <div><div className="sub tracking">OFFICIAL ACCOUNT</div><div className="account">@guardlife_security</div></div>
            </div>
            <a className="btn btn-primary btn-lg" href={INSTAGRAM_URL} target="_blank" rel="noreferrer">Instagramをフォローする　→</a>
          </div>
          <div className="insta-embed">
            <div className="embed-label">Instagram埋め込みエリア（ウィジェットをここに設置）</div>
            {/* TODO: Instagram埋め込みウィジェットに差し替え */}
            <div className="embed-grid">
              {[1, 2, 3, 4, 5, 6].map((n) => <div className="embed-slot" key={n}>投稿 {n}</div>)}
            </div>
          </div>
        </div>
      </section>

      <section id="entry" className="entry photo-section">
        <img className="bg-photo" src={img('g164')} alt="現場の警備員と作業員" />
        <div className="bg-shade" />
        <div className="wrap entry-inner">
          <div className="label en entry-label">START YOUR NEW CAREER</div>
          <h2 className="entry-title">あなたの一歩を、<br />私たちは待っています</h2>
          <p className="muted-lg">まずは話を聞いてみたい、という方も歓迎です<br />仕事内容や働き方について、気軽にご相談ください</p>
          <a className="phone-btn" href="tel:0952378848">
            <IconPhone size={32} strokeWidth={2} />
            <span><small>電話で応募・相談　平日 8:30–17:00</small><b className="en">0952-37-8848</b></span>
          </a>
          <div className="entry-insta">Instagram <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer">@guardlife_security</a> で現場の空気を発信中</div>
        </div>
      </section>
      <div className="hz band-hz-s" />
      <footer className="footer"><span className="en">GUARD.LIFE</span><span>© GUARD.LIFE All Rights Reserved.</span></footer>
    </div>
  );
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '');
  const isWhite = path.endsWith('/white');
  if (isWhite) document.title = '採用情報｜GUARD.LIFE（白）';
  return <LandingPage theme={isWhite ? 'white' : 'dark'} />;
}

createRoot(document.getElementById('root')).render(<App />);
