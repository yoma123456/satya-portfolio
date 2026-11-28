import { useState } from 'react'
import profileImg from './assets/satya.jpg'
import './App.css'

function App() {
  const [copiedText, setCopiedText] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text)
    setCopiedText(type)
    setTimeout(() => setCopiedText(''), 2500)
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  const skillCategories = [
    {
      title: 'Web Development',
      icon: '🌐',
      skills: ['HTML', 'CSS', 'JavaScript', 'React JS']
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      skills: ['PHP', 'CodeIgniter 3', 'CodeIgniter 4']
    },
    {
      title: 'Database',
      icon: '🗄️',
      skills: ['MySQL', 'Database Management']
    },
    {
      title: 'Mobile Development',
      icon: '📱',
      skills: [
        'Pengembangan antarmuka aplikasi mobile',
        'Perancangan UI aplikasi mobile',
        'Pengembangan aplikasi berbasis mobile'
      ]
    }
  ]

  const projects = [
    {
      id: 1,
      title: 'Barbershop Website',
      category: 'Web Development',
      desc: 'Website yang dikembangkan untuk menyediakan informasi layanan barbershop, daftar harga, serta fitur pemesanan untuk mempermudah pelanggan dalam mengakses layanan.',
      tags: ['Website', 'Pemesanan Layanan', 'UI/UX']
    },
    {
      id: 2,
      title: 'TAREPORT – Technician Report System',
      category: 'Web System',
      desc: 'Sistem pelaporan teknisi berbasis web yang dirancang untuk membantu proses pencatatan laporan pekerjaan, maintenance, serta pengelolaan informasi teknis secara lebih terstruktur dan digital.',
      tags: ['Sistem Informasi', 'Pelaporan Digital', 'Maintenance']
    },
    {
      id: 3,
      title: 'Sistem Informasi & CRUD',
      category: 'Database & CRUD',
      desc: 'Pengembangan aplikasi berbasis web dengan fitur pengelolaan data, tambah data, edit data, hapus data, serta integrasi database untuk mendukung kebutuhan sistem informasi.',
      tags: ['CRUD', 'MySQL', 'Database Management']
    }
  ]

  return (
    <div className="portfolio-app">
      {/* Background Animated Blobs */}
      <div className="blob blob-1"></div>
      <div className="blob blob-2"></div>
      <div className="blob blob-3"></div>

      {/* Navigation */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#hero" className="logo" onClick={closeMobileMenu}>
            SATYA<span>.DEV</span>
          </a>

          {/* Hamburger toggle for mobile */}
          <button 
            className={`hamburger-btn ${mobileMenuOpen ? 'open' : ''}`} 
            onClick={toggleMobileMenu}
            aria-label="Toggle Menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav-links ${mobileMenuOpen ? 'mobile-nav-active' : ''}`}>
            <a href="#hero" onClick={closeMobileMenu} className="mobile-only-link">Home</a>
            <a href="#about" onClick={closeMobileMenu}>Tentang</a>
            <a href="#skills" onClick={closeMobileMenu}>Skills</a>
            <a href="#projects" onClick={closeMobileMenu}>Project</a>
            <a href="#contact" onClick={closeMobileMenu} className="nav-contact-btn">Let's Connect</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="hero-container">
          <div className="hero-content animate-fade-in-up">
            <div className="status-badge">
              <span className="pulsing-dot"></span>
              Mahasiswa Semester 7 Teknik Informatika
            </div>
            
            <div className="hero-greeting">
              <span className="greeting-pill">✨ Hello, I'm</span>
            </div>

            <h1 className="hero-name">
              Satya <span className="gradient-text-purple-blue">Yoma.</span>
            </h1>
            
            <h2 className="hero-role">
              Web &amp; Mobile <span className="text-highlight">Developer</span>
            </h2>

            <p className="hero-lead">
              Mahasiswa Teknik Informatika di <strong>Universitas Duta Bangsa Surakarta</strong> dengan fokus pada pembuatan sistem web modern, aplikasi mobile interaktif, serta solusi digital yang rapi dan fungsional.
            </p>

            {/* Quick Contact Chips in Hero */}
            <div className="hero-contact-chips">
              <a 
                href="https://wa.me/6287824058004" 
                target="_blank" 
                rel="noreferrer" 
                className="chip-btn wa-chip"
              >
                <span className="chip-icon">💬</span>
                <span>WhatsApp</span>
              </a>
              <a 
                href="mailto:yomasatya@gamil.com" 
                className="chip-btn email-chip"
              >
                <span className="chip-icon">✉️</span>
                <span>yomasatya@gamil.com</span>
              </a>
            </div>

            <div className="hero-btns">
              <a href="#projects" className="btn btn-primary pulse-btn">
                <span>Explore Projects</span>
                <span className="btn-arrow">→</span>
              </a>
              <a href="#contact" className="btn btn-secondary">Hubungi Saya</a>
            </div>
          </div>

          <div className="hero-avatar-wrapper animate-float">
            <div className="avatar-ambient-glow"></div>
            <div className="avatar-glow"></div>
            <div className="avatar-frame">
              <img 
                src={profileImg} 
                alt="Satya Yoma Patria Risky" 
                className="profile-photo" 
              />
              <div className="avatar-overlay-gradient"></div>
            </div>
            <div className="experience-tag">
              <span className="shine-badge">⚡ Informatics Student &amp; Developer</span>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about-section" id="about">
        <div className="section-container">
          <div className="section-header">
            <span className="section-subtitle">Discover My Story</span>
            <h2 className="section-title">About Me</h2>
          </div>
          <div className="about-card glow-card">
            <div className="about-greeting-badge">
              <span>👋 Hello! I'm <strong>Satya Yoma Patria Risky</strong></span>
            </div>
            
            <p className="about-highlight-text">
              Saya merupakan mahasiswa Semester 7 Program Studi <strong>S1 Teknik Informatika</strong> di <strong>Universitas Duta Bangsa Surakarta</strong> yang memiliki ketertarikan mendalam dalam bidang <span className="gradient-highlight">Web Development</span> dan <span className="gradient-highlight">Mobile Development</span>.
            </p>

            <p>
              Saya senang mengeksplorasi teknologi, mempelajari hal-hal baru, dan mengembangkan ide menjadi sebuah aplikasi yang bermanfaat.
            </p>

            <div className="about-tech-stack-showcase">
              <span className="tech-stack-title">Teknologi &amp; Tools yang Saya Gunakan:</span>
              <div className="about-tags-wrapper">
                <span className="about-tech-pill">HTML5</span>
                <span className="about-tech-pill">CSS3</span>
                <span className="about-tech-pill">JavaScript</span>
                <span className="about-tech-pill">React JS</span>
                <span className="about-tech-pill">PHP</span>
                <span className="about-tech-pill">CodeIgniter 3</span>
                <span className="about-tech-pill">CodeIgniter 4</span>
                <span className="about-tech-pill">MySQL</span>
              </div>
            </div>

            <p>
              Bagi saya, setiap project merupakan kesempatan untuk meningkatkan kemampuan, mengasah kreativitas, dan mendapatkan pengalaman baru dalam dunia teknologi.
            </p>

            <div className="about-goal-box">
              <span className="goal-icon">🎯</span>
              <p className="goal-text">
                “My goal is to <strong>keep learning</strong>, <strong>keep building</strong>, and create something meaningful through technology.”
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="section skills-section" id="skills">
        <div className="section-container">
          <div className="section-header">
            <span className="section-subtitle">Keahlian &amp; Pengalaman</span>
            <h2 className="section-title">My Skills</h2>
          </div>
          <div className="skills-grid">
            {skillCategories.map((cat, idx) => (
              <div 
                key={idx} 
                className="skill-category-card glow-card"
                style={{ animationDelay: `${idx * 0.15}s` }}
              >
                <div className="cat-header">
                  <span className="cat-icon-animated">{cat.icon || '✦'}</span>
                  <h3 className="cat-title">{cat.title}</h3>
                </div>
                <ul className="skills-list">
                  {cat.skills.map((skill, sIdx) => (
                    <li key={sIdx} className="skill-item">
                      <span className="bullet"></span>
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section projects-section" id="projects">
        <div className="section-container">
          <div className="section-header">
            <span className="section-subtitle">Portofolio Pekerjaan</span>
            <h2 className="section-title">Project Saya</h2>
          </div>
          <div className="projects-grid">
            {projects.map((proj, idx) => (
              <div 
                key={proj.id} 
                className="project-card glow-card"
                style={{ animationDelay: `${idx * 0.2}s` }}
              >
                <div className="project-badge">{proj.category}</div>
                <h3 className="project-title">{proj.title}</h3>
                <p className="project-desc">{proj.desc}</p>
                <div className="project-tags">
                  {proj.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="tag-pill">{tag}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Connect / Contact Section */}
      <section className="section contact-section" id="contact">
        <div className="section-container">
          <div className="contact-box glow-card">
            <span className="section-subtitle">Kolaborasi &amp; Komunikasi</span>
            <h2 className="contact-title">Let's Connect</h2>
            <p className="contact-desc">
              Saya selalu terbuka untuk belajar, berkolaborasi, mengembangkan project baru, dan mendapatkan pengalaman lebih luas di bidang teknologi informasi dan pengembangan software.
            </p>
            <p className="contact-subdesc">
              Jika kamu tertarik untuk berdiskusi, bekerja sama, atau berbagi ide dalam sebuah project, jangan ragu untuk menghubungi saya melalui kontak di bawah ini:
            </p>

            {/* Direct Contact Cards */}
            <div className="contact-cards-grid">
              {/* WhatsApp / Phone Card */}
              <div className="contact-info-card">
                <div className="contact-icon-bubble wa-bg">
                  <span>📱</span>
                </div>
                <div className="contact-info-text">
                  <span className="label">Telepon / WhatsApp</span>
                  <a 
                    href="https://wa.me/6287824058004" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="value-link"
                  >
                    087824058004
                  </a>
                </div>
                <div className="card-buttons">
                  <a 
                    href="https://wa.me/6287824058004" 
                    target="_blank" 
                    rel="noreferrer" 
                    className="action-btn wa-action"
                  >
                    Kirim WA
                  </a>
                  <button 
                    onClick={() => handleCopy('087824058004', 'phone')} 
                    className="copy-btn"
                  >
                    {copiedText === 'phone' ? '✓ Disalin' : 'Salin'}
                  </button>
                </div>
              </div>

              {/* Email Card */}
              <div className="contact-info-card">
                <div className="contact-icon-bubble email-bg">
                  <span>✉️</span>
                </div>
                <div className="contact-info-text">
                  <span className="label">Email Pribadi</span>
                  <a 
                    href="mailto:yomasatya@gamil.com" 
                    className="value-link"
                  >
                    yomasatya@gamil.com
                  </a>
                </div>
                <div className="card-buttons">
                  <a 
                    href="mailto:yomasatya@gamil.com" 
                    className="action-btn email-action"
                  >
                    Kirim Email
                  </a>
                  <button 
                    onClick={() => handleCopy('yomasatya@gamil.com', 'email')} 
                    className="copy-btn"
                  >
                    {copiedText === 'email' ? '✓ Disalin' : 'Salin'}
                  </button>
                </div>
              </div>
            </div>

            <div className="meaningful-quote animate-pulse-quote">
              “Let's build something meaningful together.”
            </div>

            <div className="contact-actions">
              <a href="#hero" className="btn btn-secondary">
                ↑ Kembali ke Atas
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="section-container footer-content">
          <p>© {new Date().getFullYear()} <strong>SATYA YOMA PATRIA RISKY</strong>. All rights reserved.</p>
          <p className="built-with">Universitas Duta Bangsa Surakarta • Teknik Informatika</p>
        </div>
      </footer>
    </div>
  )
}

export default App
