import React, { useState } from 'react';
import './App.css';



const translations = {
  en: {
    skills: "Skills", projects: "Projects", hireMe: "Hire me",
    heroTitle: "Creative thinker Minimalism lover",
    heroDesc: "Hi, I’m Almila. I’m a full-stack developer. If you are looking for a Developer who to craft solid and scalable frontend products with great user experiences. Let’s shake hands with me.",
    profile: "Profile", aboutMe: "About Me", birthday: "Doğum tarihi", city: "İkamet Şehri", education: "Eğitim Durumu", role: "Tercih Ettiği Rol",
    footerTitle: "Let’s work together on your next product.", langBtn: "TÜRKÇE’YE GEÇ"
  },
  tr: {
    skills: "Yetenekler", projects: "Projeler", hireMe: "Beni işe al",
    heroTitle: "Yaratıcı düşünür Minimalizm tutkunu",
    heroDesc: "Merhaba, ben Almila. Full-stack yazılımcıyım. Harika kullanıcı deneyimlerine sahip, sağlam ve ölçeklenebilir ön uç ürünleri oluşturacak bir geliştirici arıyorsanız, el sıkışalım.",
    profile: "Profil", aboutMe: "Hakkımda", birthday: "Doğum tarihi", city: "İkamet Şehri", education: "Eğitim Durumu", role: "Tercih Ettiği Rol",
    footerTitle: "Bir sonraki projeniz üzerinde birlikte çalışalım.", langBtn: "SWITCH TO ENGLISH"
  }
};

function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [lang, setLang] = useState('en');
  const t = translations[lang];

  return (
    <div className={`app-wrapper ${isDarkMode ? 'dark-mode' : ''}`}>
      
      {/* HEADER & HERO SECTION */}
      <div className="section-white">
        <div className="container">
          <header className="header">
            <div className="top-nav">
              <div className="mode-toggle" onClick={() => setIsDarkMode(!isDarkMode)}>
                <div className="toggle-track">
                  <div className="toggle-thumb"></div>
                </div>
                <span className="mode-text">{isDarkMode ? 'LIGHT MODE' : 'DARK MODE'}</span>
              </div>
              <span className="sep">|</span>
              <button className="lang-toggle" onClick={() => setLang(lang === 'en' ? 'tr' : 'en')}>
                {t.langBtn}
              </button>
            </div>
            
            <nav className="main-nav">
              <div className="logo-circle">A</div>
              <div className="nav-links">
                <a href="#skills">{t.skills}</a>
                <a href="#projects">{t.projects}</a>
                <button className="hire-btn-outline">{t.hireMe}</button>
              </div>
            </nav>
          </header>

          <section className="hero">
            <div className="hero-content">
              <div className="name-badge">
                <div className="line"></div>
                <span>Almila Su</span>
              </div>
              <h1>{t.heroTitle}</h1>
              <p className="hero-p">{t.heroDesc}</p>
              <div className="hero-btns">
                <button className="btn-filled">{t.hireMe}</button>
                <button className="btn-outline-icon">Github</button>
                <button className="btn-outline-icon">Linkedin</button>
              </div>
            </div>
            <div className="hero-img-box">
              <img src="/bir.png" alt="Hero" />
            </div>
          </section>
        </div>
      </div>

      {/* SKILLS SECTION */}
      <div className="section-white">
        <div className="container">
          <section id="skills" className="skills-section">
            <h2 className="section-h2">{t.skills}</h2>
            <div className="skills-grid">
              <div className="skill-card">
                <h3>Java Script</h3>
                <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              </div>
              <div className="skill-card">
                <h3>React.Js</h3>
                <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              </div>
              <div className="skill-card">
                <h3>Node.Js</h3>
                <p>Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
              </div>
            </div>
          </section>
          <hr className="divider" />
        </div>
      </div>

      {/* PROFILE SECTION */}
      <div className="section-white">
        <div className="container">
          <section className="profile-section">
            <h2 className="section-h2">{t.profile}</h2>
            <div className="profile-grid">
              <div className="profile-details">
                <h3 className="sub-h3">{t.profile}</h3>
                <div className="info-list">
                  <div className="info-row"><strong>{t.birthday}</strong> <span>24.03.1996</span></div>
                  <div className="info-row"><strong>{t.city}</strong> <span>Ankara</span></div>
                  <div className="info-row"><strong>{t.education}</strong> <span>Hacettepe Ünv. Biyoloji Lisans, 2016</span></div>
                  <div className="info-row"><strong>{t.role}</strong> <span>Frontend, UI</span></div>
                </div>
              </div>
              <div className="profile-bio">
                <h3 className="sub-h3">{t.aboutMe}</h3>
                <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Veniam aut, odit laborum aliquam voluptatum nisi mollitia. Minima accusamus ratione soluta aperiam sit voluptate!</p>
              </div>
            </div>
          </section>
          <hr className="divider" />
        </div>
      </div>

      {/* PROJECTS SECTION */}
<div className="section-white">
  <div className="container">
    <section id="projects" className="projects-section">
      <h2 className="section-h2">{t.projects}</h2>
      <div className="projects-grid">
        
        {/* 1. Proje: Standart Gölgeli Stil */}
        <div className="project-card style-classic">
          <div className="project-img-container">
            <img src="/proje1.png" alt="Workintech" />
          </div>
          <h3>Workintech</h3>
          <p>A simple, customizable, minimal setup cookie plugin...</p>
          <div className="tags"><span>react</span><span>redux</span><span>axios</span></div>
          <div className="project-links">
            <a href="#">Github</a> <a href="#">View Site</a>
          </div>
        </div>

        {/* 2. Proje: Zoom ve Renk Değişimli Stil */}
        <div className="project-card style-modern">
          <div className="project-img-container">
            <img src="/proje2.png" alt="Random Jokes" />
          </div>
          <h3>Random Jokes</h3>
          <p>A simple, customizable, minimal setup cookie plugin...</p>
          <div className="tags"><span>react</span><span>redux</span><span>axios</span></div>
          <div className="project-links">
            <a href="#">Github</a> <a href="#">View Site</a>
          </div>
        </div>

        {/* 3. Proje: Kenarlıklı ve Hareketli Stil */}
        <div className="project-card style-accent">
          <div className="project-img-container">
            <img src="/proje3.png" alt="Journey" />
          </div>
          <h3>Journey</h3>
          <p>A simple, customizable, minimal setup cookie plugin...</p>
          <div className="tags"><span>react</span><span>redux</span><span>axios</span></div>
          <div className="project-links">
            <a href="#">Github</a> <a href="#">View Site</a>
          </div>
        </div>

      </div>
    </section>
  </div>
</div>

      {/* FOOTER SECTION */}
      <footer className="footer-area">
        <div className="container">
          <div className="footer-content">
            <h2 className="footer-h2">{t.footerTitle}</h2>
            <div className="footer-bottom">
              <a href="mailto:almilasucode@gmail.com" className="email-text">👉 almilasucode@gmail.com</a>
              <div className="footer-links">
                <a href="#" className="link-blog">Personal Blog</a>
                <a href="#" className="link-git">Github</a>
                <a href="#" className="link-in">Linkedin</a>
              </div>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}
<section id="projects" className="projects-section">
  <h2 className="section-h2">Projects</h2>
  <div className="projects-grid">
    
    {/* 1. Proje: Standart Gölgeli Stil */}
    <div className="project-card style-classic">
      <div className="project-img-container">
        <img src="/proje1.png" alt="Workintech" />
      </div>
      <h3>Workintech</h3>
      <p>A simple, customizable, minimal setup cookie plugin...</p>
      <div className="tags"><span>react</span><span>redux</span><span>axios</span></div>
      <div className="project-links">
        <a href="#">Github</a> <a href="#">View Site</a>
      </div>
    </div>

    {/* 2. Proje: Zoom ve Renk Değişimli Stil */}
    <div className="project-card style-modern">
      <div className="project-img-container">
        <img src="/proje2.png" alt="Random Jokes" />
      </div>
      <h3>Random Jokes</h3>
      <p>A simple, customizable, minimal setup cookie plugin...</p>
      <div className="tags"><span>react</span><span>redux</span><span>axios</span></div>
      <div className="project-links">
        <a href="#">Github</a> <a href="#">View Site</a>
      </div>
    </div>

    {/* 3. Proje: Kenarlıklı ve Hareketli Stil */}
    <div className="project-card style-accent">
      <div className="project-img-container">
        <img src="/proje3.png" alt="Journey" />
      </div>
      <h3>Journey</h3>
      <p>A simple, customizable, minimal setup cookie plugin...</p>
      <div className="tags"><span>react</span><span>redux</span><span>axios</span></div>
      <div className="project-links">
        <a href="#">Github</a> <a href="#">View Site</a>
      </div>
    </div>

  </div>
</section>

export default App;