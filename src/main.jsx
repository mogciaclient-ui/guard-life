import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowDown, ArrowRight, Clock3, MapPin, Menu, Phone, ShieldCheck, X } from 'lucide-react';
import './styles.css';

const InstagramIcon = ({ size = 20 }) => <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>;

const Placeholder = ({ label, className = '' }) => (
  <div className={`placeholder ${className}`} role="img" aria-label={`${label}のプレースホルダー`}>
    <span>IMAGE</span><strong>{label}</strong>
  </div>
);

const SectionTitle = ({ en, children, light = false }) => (
  <div className={`section-title ${light ? 'light' : ''}`}>
    <div className="eyebrow"><span />{en}</div>
    <h2>{children}</h2>
  </div>
);

function App() {
  const [open, setOpen] = useState(false);
  const nav = [['私たちの仕事', '#work'], ['働く魅力', '#benefits'], ['仕事を知る', '#day'], ['募集要項', '#jobs']];
  const close = () => setOpen(false);

  return <>
    <header className="header">
      <a className="logo" href="#top" aria-label="GUARD.LIFE 採用トップ">
        <span className="logo-mark">G</span><span><b>GUARD.LIFE</b><small>RECRUITING SITE</small></span>
      </a>
      <nav className={open ? 'nav open' : 'nav'} aria-label="メインナビゲーション">
        {nav.map(([label, href]) => <a key={href} href={href} onClick={close}>{label}<small>{label === '募集要項' ? 'JOBS' : 'ABOUT'}</small></a>)}
        <a className="nav-instagram" href="https://www.instagram.com/guardlife_security/" target="_blank" rel="noreferrer" onClick={close} aria-label="GUARD.LIFE公式Instagramを開く"><InstagramIcon size={19}/><span>Instagram</span></a>
        <a className="nav-entry" href="#entry" onClick={close}>応募する <ArrowRight size={18}/></a>
      </nav>
      <button className="menu" onClick={() => setOpen(!open)} aria-label="メニューを開く">{open ? <X/> : <Menu/>}</button>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <p className="hero-kicker">GUARD.LIFE RECRUIT 2026</p>
          <h1>守る仕事が、<br/><em>自分を強くする。</em></h1>
          <p className="hero-lead">特別な経験はいらない。<br/>必要なのは、誰かの役に立ちたいという気持ちだけ。</p>
          <div className="hero-actions">
            <a href="#jobs" className="button primary">募集要項を見る <ArrowRight size={18}/></a>
            <a href="#work" className="text-link">私たちを知る <ArrowDown size={16}/></a>
          </div>
        </div>
        <div className="hero-visual">
          <Placeholder label="警備スタッフ メインビジュアル" />
          <div className="hero-badge"><ShieldCheck/><span>九州3県で<br/><b>仲間を募集中</b></span></div>
        </div>
        <div className="hero-side">PROTECTING DAILY LIFE <span>—</span> FUKUOKA / SAGA / NAGASAKI</div>
      </section>

      <section className="message wrap" id="work">
        <div className="message-grid">
          <SectionTitle en="OUR MISSION">当たり前の日常を、<br/>いちばん近くで守る。</SectionTitle>
          <div className="message-body">
            <p className="large">交通誘導、施設警備、通信インフラ工事。<br/>私たちの仕事は、街がいつも通り動くために欠かせない仕事です。</p>
            <p>目立たないかもしれない。でも、誰かが必ず必要としている。ひとつの現場を無事に終えたとき、仲間から「ありがとう」と声をかけられたとき、自分の仕事が暮らしを支えていることを実感できます。</p>
          </div>
        </div>
        <div className="image-collage">
          <Placeholder label="現場で働くスタッフ" className="collage-main"/>
          <Placeholder label="チームの集合写真" className="collage-sub"/>
          <div className="collage-caption"><b>GUARD THE FUTURE.</b><span>九州の未来を、仲間と守る。</span></div>
        </div>
      </section>

      <section className="numbers">
        <div className="wrap">
          <p className="numbers-intro">数字で見る GUARD.LIFE</p>
          <div className="number-grid">
            {[['03','県','活動エリア'],['90','%','未経験スタート'],['365','日','安定した仕事量'],['18–70','歳','幅広い年代が活躍']].map(([n,u,t]) => <div className="number" key={t}><strong>{n}</strong><i>{u}</i><span>{t}</span></div>)}
          </div>
          <small>※数値はデザイン確認用の仮データです。公開前に実数へ差し替えてください。</small>
        </div>
      </section>

      <section className="benefits wrap" id="benefits">
        <SectionTitle en="WHY GUARD.LIFE">ここなら、安心して<br/>一歩を踏み出せる。</SectionTitle>
        <div className="benefit-grid">
          {[
            ['01','未経験からプロへ','入社後の研修と現場でのサポートで、警備が初めての方も安心。資格取得も会社がバックアップします。','研修風景'],
            ['02','安定した仕事量','通信インフラ関連の現場を中心に、年間を通して安定。長く腰を据えて働ける環境です。','交通誘導の現場'],
            ['03','自分らしい働き方','正社員・アルバイト・学生まで歓迎。週の勤務日数や希望エリアも気軽に相談できます。','スタッフの笑顔']
          ].map(([no,title,txt,img]) => <article className="benefit" key={no}>
            <Placeholder label={img}/><div className="benefit-copy"><span>{no}</span><h3>{title}</h3><p>{txt}</p></div>
          </article>)}
        </div>
      </section>

      <section className="day" id="day">
        <div className="day-wrap wrap">
          <div className="day-intro">
            <div className="day-copy">
              <SectionTitle en="ONE DAY" light>安全をつなぐ、<br/>一日のリズム。</SectionTitle>
              <p>交通誘導スタッフの場合</p>
              <span>仲間と声を掛け合いながら、<br/>メリハリを持って働きます。</span>
            </div>
            <div className="day-photo">
              <Placeholder label="交通誘導スタッフの勤務風景" />
              <div className="day-photo-label"><small>WORK SCENE</small><b>今日も、無事に終える。</b></div>
            </div>
          </div>
          <div className="day-schedule">
            {[
              ['01','08:00','集合・朝礼','一日の流れと安全事項をチームで確認。'],
              ['02','08:30','警備スタート','車両や歩行者を安全に誘導します。'],
              ['03','12:00','お昼休憩','しっかり休んで午後に備えます。'],
              ['04','13:00','午後の業務','状況を共有しながら安全第一で進行。'],
              ['05','17:00','業務終了','現地で報告を済ませて、お疲れさま。']
            ].map(([no,time,title,txt],i) => <article className={`day-card ${i === 1 || i === 3 ? 'active' : ''}`} key={time}>
              <span className="day-number">{no}</span><time>{time}</time><div className="day-card-line"/><h3>{title}</h3><p>{txt}</p>
            </article>)}
          </div>
        </div>
      </section>

      <section className="jobs wrap" id="jobs">
        <SectionTitle en="OPEN POSITIONS">募集中の仕事。</SectionTitle>
        <div className="job-list">
          {[
            ['交通誘導警備スタッフ','正社員 / アルバイト','福岡・佐賀・長崎','道路工事や通信工事の現場で、車両・歩行者の安全を守ります。'],
            ['施設警備スタッフ','正社員 / アルバイト','佐賀県内','施設内の巡回・出入管理など、安心できる環境を支えます。']
          ].map(([title,type,place,txt],i) => <article className="job" key={title}>
            <div className="job-no">0{i+1}</div><div className="job-main"><div className="tags"><span>{type}</span><span>未経験歓迎</span></div><h3>{title}</h3><p>{txt}</p></div>
            <div className="job-meta"><span><MapPin size={16}/>{place}</span><span><Clock3 size={16}/>シフト相談可</span></div><a href="#entry" aria-label={`${title}に応募`}><ArrowRight/></a>
          </article>)}
        </div>
        <div className="requirements">
          <h3>募集要項</h3>
          <dl>
            {[
              ['応募資格','18歳以上（警備業法による）／経験・学歴不問'],
              ['給与','月給・日給は勤務地・雇用形態により異なります'],
              ['勤務時間','8:00〜17:00（現場により変動あり）'],
              ['待遇','社会保険完備、制服・車両貸与、資格取得支援、交通費支給'],
              ['勤務地','福岡県・佐賀県・長崎県の各現場']
            ].map(([dt,dd]) => <div key={dt}><dt>{dt}</dt><dd>{dd}</dd></div>)}
          </dl>
          <p className="provisional">※募集内容はプレースホルダーです。正式な条件に差し替えてください。</p>
        </div>
      </section>

      <section className="instagram-section">
        <div className="instagram-inner wrap">
          <div className="instagram-copy">
            <div className="instagram-icon"><InstagramIcon size={24}/></div>
            <div><p>FOLLOW OUR INSTAGRAM</p><h2>現場の空気を、<br/>もっと身近に。</h2></div>
          </div>
          <p className="instagram-note">働くスタッフの姿や日々の現場など、<br/>GUARD.LIFEのリアルを発信しています。</p>
          <a className="instagram-link" href="https://www.instagram.com/guardlife_security/" target="_blank" rel="noreferrer"><span><small>OFFICIAL ACCOUNT</small>@guardlife_security</span><ArrowRight/></a>
        </div>
      </section>

      <section className="entry" id="entry">
        <div className="entry-inner wrap">
          <p className="entry-en">START YOUR NEW CAREER</p>
          <h2>あなたの一歩を、<br/>私たちは待っています。</h2>
          <p>まずは話を聞いてみたい、という方も歓迎です。<br/>仕事内容や働き方について、気軽にご相談ください。</p>
          <div className="entry-buttons">
            <a className="button white" href="mailto:recruit@example.com">応募フォームへ <ArrowRight size={18}/></a>
            <a className="phone" href="tel:0952378848"><Phone size={18}/><span><small>受付 8:30–17:00</small>0952-37-8848</span></a>
          </div>
        </div>
      </section>
    </main>

    <footer>
      <div className="footer-top wrap"><a className="logo footer-logo" href="#top"><span className="logo-mark">G</span><span><b>GUARD.LIFE</b><small>RECRUITING SITE</small></span></a><p>暮らしの安全を支えるプロフェッショナル。</p><a className="footer-instagram" href="https://www.instagram.com/guardlife_security/" target="_blank" rel="noreferrer"><InstagramIcon size={18}/><span><small>Instagram</small>@guardlife_security</span><ArrowRight size={16}/></a></div>
      <div className="footer-bottom wrap"><span>© 2026 GUARD.LIFE Co., Ltd.</span><a href="#top">PAGE TOP ↑</a></div>
    </footer>
  </>;
}

createRoot(document.getElementById('root')).render(<App />);
