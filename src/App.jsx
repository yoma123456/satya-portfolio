import { useState, useEffect } from 'react'
import profileImg from './assets/satya.jpg'
import './App.css'

function App() {
  const [copiedText, setCopiedText] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)

  // Prevent background scrolling when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [selectedProject])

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

  const openProjectModal = (project) => {
    setSelectedProject(project)
  }

  const closeProjectModal = () => {
    setSelectedProject(null)
  }

  const journeyTimeline = [
    {
      year: '2023',
      phase: 'Start Informatics',
      badge: 'Academic Foundation',
      icon: '🎓',
      desc: 'Memulai perjalanan pendidikan S1 Teknik Informatika di Universitas Duta Bangsa Surakarta. Membangun fondasi kuat dalam logika komputasi, algoritma pemrograman, dan arsitektur sistem.',
      highlights: ['S1 Teknik Informatika', 'Universitas Duta Bangsa Surakarta', 'Algoritma & Struktur Data']
    },
    {
      year: 'Fase Eksplorasi',
      phase: 'Web Development Journey',
      badge: 'Skill Expansion',
      icon: '💻',
      desc: 'Mulai mempelajari HTML, CSS, JavaScript, PHP, database, dan pengembangan aplikasi web. Fokus mendalami pemodelan data relasional dan arsitektur MVC.',
      highlights: ['HTML5 & CSS3', 'JavaScript Modern', 'PHP & CodeIgniter', 'MySQL Database']
    },
    {
      year: 'Pengalaman Nyata',
      phase: 'Real-World Project & Internship',
      badge: 'Practical Implementation',
      icon: '🚀',
      desc: 'Mengembangkan sistem berbasis web dan menerapkan ilmu informatika pada kebutuhan dunia kerja nyata, seperti merancang TAREPORT (Maintenance Reporting System) di lingkungan magang.',
      highlights: ['Sistem Informasi TAREPORT', 'Penyelesaian Masalah Industri', 'Full-Stack Integration']
    },
    {
      year: 'Masa Depan',
      phase: 'Next Goal — Professional Developer',
      badge: 'Continuous Growth',
      icon: '🎯',
      desc: 'Mengembangkan kemampuan Full-Stack Web Development, API, database dan deployment modern guna menghasilkan perangkat lunak yang andal, scalable, dan bernilai guna tinggi.',
      highlights: ['Advanced Full-Stack Engineering', 'RESTful API & Services', 'Cloud Deployment & Optimasi']
    }
  ]

  const skillCategories = [
    {
      title: 'Web Development',
      icon: '🌐',
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React JS', 'Bootstrap']
    },
    {
      title: 'Backend Development',
      icon: '⚙️',
      skills: ['PHP', 'CodeIgniter 4', 'CodeIgniter 3', 'RESTful API']
    },
    {
      title: 'Database Management',
      icon: '🗄️',
      skills: ['MySQL', 'Database Design & Normalization', 'Query Optimization']
    },
    {
      title: 'Mobile Development',
      icon: '📱',
      skills: [
        'Pengembangan antarmuka aplikasi mobile',
        'Perancangan UI/UX responsif',
        'Integrasi API ke aplikasi mobile'
      ]
    }
  ]

  const projects = [
    {
      id: 1,
      title: 'TAREPORT — Maintenance Reporting System',
      subtitle: 'Web-based maintenance & technician reporting system',
      featured: true,
      badge: 'Featured Full-Stack Project',
      category: 'Web System & Enterprise',
      shortDesc: 'Aplikasi berbasis web yang dikembangkan dari kebutuhan nyata untuk membantu proses pelaporan pekerjaan teknisi, pencatatan maintenance, dan pengelolaan informasi perawatan peralatan secara digital.',
      tags: ['CodeIgniter 4', 'PHP', 'MySQL', 'Bootstrap', 'JavaScript'],
      overview: 'TAREPORT merupakan aplikasi sistem informasi manajemen dan pelaporan perawatan berbasis web yang dirancang untuk mendigitalisasi proses kerja teknisi lapangan dan tim maintenance. Proyek ini dibangun berdasarkan kebutuhan nyata di lingkungan industri/magang guna mengatasi kendala birokrasi manual dan rekonsiliasi data perawatan.',
      problem: 'Sebelum adanya sistem ini, pencatatan maintenance dilakukan secara konvensional menggunakan form fisik kertas dan chat group yang tidak terstruktur. Hal ini menyebabkan risiko dokumen hilang, keterlambatan pelaporan masalah mesin/peralatan kritis, kesulitan melacak status ketersediaan sparepart, serta minimnya transparansi histori pemeliharaan bagi tim supervisor.',
      solution: 'Membangun aplikasi terintegrasi TAREPORT yang memungkinkan teknisi menginput laporan kerja langsung dari perangkat mobile/desktop secara real-time, memverifikasi ketersediaan stok sparepart yang digunakan, serta menyediakan dashboard monitoring interaktif bagi manajemen untuk memantau status operasional secara terpusat.',
      role: 'Full-Stack Developer (Menganalisis kebutuhan pengguna lapangan, merancang skema database MySQL, mengimplementasikan logika backend MVC dengan CodeIgniter 4, mendesain antarmuka responsif dengan Bootstrap & JavaScript, serta melakukan pengujian fungsionalitas end-to-end).',
      features: [
        'Laporan teknisi: Form pencatatan insiden, tindakan penanganan, dan dokumentasi foto kendala secara real-time',
        'Pengelolaan sparepart: Tracking pemakaian komponen, pencatatan keluar-masuk suku cadang, dan status stok',
        'Monitoring laporan: Status pelaporan transparan (Pending, In Progress, Resolved) dengan timeline jelas',
        'Dashboard administrator: Ringkasan analitik performa pemeliharaan, tren kerusakan, dan ringkasan aktivitas tim',
        'Database terintegrasi: Relasi data antara teknisi, riwayat peralatan, aset gedung, dan pemakaian sparepart',
        'Akses melalui perangkat mobile: Tampilan responsif yang memudahkan teknisi melaporkan langsung di lapangan'
      ],
      techStack: [
        { name: 'CodeIgniter 4', category: 'Backend MVC Framework' },
        { name: 'PHP 8.x', category: 'Server-side Logic' },
        { name: 'MySQL', category: 'Relational Database' },
        { name: 'Bootstrap 5', category: 'Responsive CSS Framework' },
        { name: 'JavaScript', category: 'Client-side Interactivity' }
      ],
      screenshotMockup: {
        type: 'maintenance',
        title: 'TAREPORT Administrator & Technician Portal',
        stats: [
          { label: 'Total Laporan', value: '142+' },
          { label: 'Resolved Issue', value: '98.5%' },
          { label: 'Sparepart Terkelola', value: '350 Item' },
          { label: 'Response Time', value: '< 2 Jam' }
        ]
      },
      liveDemoUrl: 'https://tareport-demo.example.com',
      githubUrl: 'https://github.com/satyayoma/tareport-maintenance-system'
    },
    {
      id: 2,
      title: 'Barbershop Management System',
      subtitle: 'Booking, service, customer and appointment management',
      featured: false,
      badge: 'Web Application',
      category: 'Service Management',
      shortDesc: 'Sistem web manajemen barbershop lengkap untuk booking jadwal cukur, pengelolaan katalog layanan, histori pelanggan, serta manajemen antrean reservasi.',
      tags: ['PHP', 'MySQL', 'JavaScript', 'Bootstrap', 'UI/UX'],
      overview: 'Barbershop Management System adalah platform berbasis web modern yang dirancang untuk mempermudah operasional barbershop harian. Sistem ini menggantikan antrean fisik yang menumpuk dengan mekanisme reservasi online yang teratur.',
      problem: 'Pelanggan seringkali harus menunggu berjam-jam di tempat cukur karena tidak adanya sistem reservasi yang terorganisir. Di sisi lain, pemilik barbershop kesulitan mengelola jadwal kapster/barber serta mencatat rekap transaksi harian secara akurat.',
      solution: 'Menyediakan platform booking online interaktif di mana pelanggan dapat memilih barber favorit, jenis layanan, serta slot waktu kunjungan. Dilengkapi panel admin untuk memantau kalender reservasi dan rekap data omzet.',
      role: 'Full-Stack Developer (Merancang alur reservasi, database jadwal kapster, pembuatan dashboard admin, integrasi kalkulasi harga layanan, dan antarmuka ramah pengguna).',
      features: [
        'Booking & Appointment online: Pemilihan tanggal, jam kunjungan, dan barber yang bertugas',
        'Manajemen layanan & harga: Katalog gaya rambut, perawatan jenggot, dan paket grooming',
        'Customer database: Riwayat kunjungan dan preferensi langganan',
        'Admin scheduling panel: Kalender booking real-time untuk mencegah jadwal ganda (double-booking)',
        'Notifikasi status reservasi: Konfirmasi instan pemesanan pelanggan'
      ],
      techStack: [
        { name: 'PHP', category: 'Backend Scripting' },
        { name: 'MySQL', category: 'Database Engine' },
        { name: 'Bootstrap', category: 'Responsive Layout' },
        { name: 'JavaScript', category: 'Booking Logic & Validation' }
      ],
      screenshotMockup: {
        type: 'barbershop',
        title: 'Barbershop Appointment & Booking UI',
        stats: [
          { label: 'Active Barbers', value: '6 Kapster' },
          { label: 'Daily Bookings', value: '45+ Antrean' },
          { label: 'Customer Rating', value: '4.9 / 5.0' },
          { label: 'No-show Reduction', value: '-65%' }
        ]
      },
      liveDemoUrl: 'https://barbershop-demo.example.com',
      githubUrl: 'https://github.com/satyayoma/barbershop-management'
    },
    {
      id: 3,
      title: 'CRUD Management System',
      subtitle: 'Data management, CRUD, MySQL database integration',
      featured: false,
      badge: 'Database Integration',
      category: 'Data Management',
      shortDesc: 'Aplikasi manajemen data berbasis web dengan fungsionalitas CRUD lengkap, validasi data berlapis, filter pencarian dinamis, dan integrasi basis data MySQL.',
      tags: ['PHP', 'CodeIgniter', 'MySQL', 'Data Validation', 'CRUD'],
      overview: 'Aplikasi sistem administrasi data yang dirancang untuk menyajikan fondasi CRUD (Create, Read, Update, Delete) yang aman, cepat, dan terstruktur dengan arsitektur database yang rapi.',
      problem: 'Banyak sistem internal masih mengandalkan file spreadsheet yang rawan inkonsistensi data, minim validasi input yang ketat, serta rentan terhadap manipulasi atau kehilangan data bersama tanpa hak akses yang jelas.',
      solution: 'Mengembangkan sistem manajemen database tersentralisasi dengan antarmuka web modern, filter pencarian data instan, pagination efisien, export data, dan validasi form di sisi server maupun client.',
      role: 'Backend & Database Developer (Perancangan skema relasional, stored procedures/queries efisien di MySQL, proteksi SQL Injection, validasi form, serta pembuatan UI tabel responsif).',
      features: [
        'Operasi CRUD Lengkap: Penambahan, pembaruan, penghapusan, dan pembacaan record data',
        'Search & Filter Dinamis: Pencarian multi-kriteria secara instan',
        'Validasi Data Komprehensif: Pencegahan duplikasi data unik dan sanitasi input',
        'Pagination & Sorting: Pengelolaan ribuan baris data dengan performa tetap ringan',
        'Log Audit Perubahan Data: Riwayat perubahan waktu update/create record'
      ],
      techStack: [
        { name: 'PHP / CodeIgniter', category: 'Backend MVC' },
        { name: 'MySQL', category: 'Relational Database' },
        { name: 'HTML5 & CSS3', category: 'Modern Semantic UI' },
        { name: 'JavaScript', category: 'Dynamic Table Filtering' }
      ],
      screenshotMockup: {
        type: 'crud',
        title: 'Centralized CRUD Data Console',
        stats: [
          { label: 'Data Records', value: '10,000+' },
          { label: 'Query Latency', value: '< 25ms' },
          { label: 'Input Validation', value: '100% Strict' },
          { label: 'Export Formats', value: 'PDF / Excel' }
        ]
      },
      liveDemoUrl: 'https://crud-system-demo.example.com',
      githubUrl: 'https://github.com/satyayoma/crud-management-system'
    },
    {
      id: 4,
      title: 'Data Analysis & Visualization Project',
      subtitle: 'Data processing, analysis and visualization',
      featured: false,
      badge: 'Data Processing & Analytics',
      category: 'Data Analytics',
      shortDesc: 'Eksplorasi data, pembersihan dataset (data cleaning), serta visualisasi metrik performa menjadi grafik interaktif yang mudah dipahami untuk pengambilan keputusan.',
      tags: ['Data Processing', 'Visualization', 'MySQL', 'Analytics', 'Charts'],
      overview: 'Proyek analitik data yang fokus pada pengolahan dataset mentah, pembersihan data, agregasi statistik, serta penyajian grafik interaktif untuk mengungkap tren dan pola bisnis.',
      problem: 'Data mentah yang tersebar dalam jumlah besar seringkali sulit dipahami oleh pengambil keputusan tanpa adanya visualisasi ringkas dan kalkulasi metrik kunci.',
      solution: 'Membangun pipeline ekstraksi dan pengolahan data, melakukan transformasi metrik, serta menyajikan dashboard visual dengan grafik tren, distribusi frekuensi, dan ringkasan insight yang komunikatif.',
      role: 'Data Analyst & Visualization Developer (Melakukan eksplorasi data, query agregasi SQL kompleks, perumusan KPI metrik, dan perancangan chart interaktif).',
      features: [
        'Data Cleansing & Transformation: Penanganan missing values dan standarisasi format',
        'Visualisasi Data Interaktif: Grafik batang, garis tren, dan diagram pie untuk komparasi metrik',
        'Analisis Tren Waktu: Identifikasi pola musiman dan periode puncak aktivitas',
        'KPI Card Metrics: Ringkasan cepat angka-angka penting bagi stakeholder',
        'Filter Data Fleksibel: Pemilahan dataset berdasarkan rentang tanggal dan kategori'
      ],
      techStack: [
        { name: 'Data Processing', category: 'Data Wrangling' },
        { name: 'MySQL & SQL Queries', category: 'Aggregation & Metrics' },
        { name: 'Chart & Visualization Libs', category: 'Interactive Graphs' },
        { name: 'JavaScript', category: 'Dynamic Data Binding' }
      ],
      screenshotMockup: {
        type: 'analytics',
        title: 'Analytical Performance Dashboard',
        stats: [
          { label: 'Dataset Processed', value: '50K+ Rows' },
          { label: 'Accuracy Check', value: '99.8%' },
          { label: 'Key Metrics', value: '12 KPIs' },
          { label: 'Interactive Charts', value: '6 Types' }
        ]
      },
      liveDemoUrl: 'https://data-analysis-demo.example.com',
      githubUrl: 'https://github.com/satyayoma/data-analysis-project'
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
            SATYA <span>YOMA</span>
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
            <a href="#journey" onClick={closeMobileMenu}>Perjalanan</a>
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
                <span>Lihat Portofolio Project</span>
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
              Saya senang mengeksplorasi teknologi, mempelajari hal-hal baru, dan mengembangkan ide menjadi sebuah aplikasi yang bermanfaat. Proyek-proyek yang saya kembangkan selalu berorientasi pada penyelesaian masalah nyata, arsitektur database yang terstruktur, dan antarmuka yang intuitif bagi pengguna.
            </p>

            <div className="about-tech-stack-showcase">
              <span className="tech-stack-title">Teknologi &amp; Tools yang Saya Gunakan:</span>
              <div className="about-tags-wrapper">
                <span className="about-tech-pill">PHP</span>
                <span className="about-tech-pill">CodeIgniter 4</span>
                <span className="about-tech-pill">CodeIgniter 3</span>
                <span className="about-tech-pill">MySQL</span>
                <span className="about-tech-pill">JavaScript</span>
                <span className="about-tech-pill">React JS</span>
                <span className="about-tech-pill">Bootstrap</span>
                <span className="about-tech-pill">HTML5 &amp; CSS3</span>
              </div>
            </div>

            <p>
              Bagi saya, setiap project merupakan kesempatan untuk meningkatkan kemampuan teknis, mengasah pemecahan masalah sistemik, dan memberikan solusi perangkat lunak yang berdaya guna tinggi.
            </p>
          </div>
        </div>
      </section>

      {/* Developer Journey Section */}
      <section className="section journey-section" id="journey">
        <div className="section-container">
          <div className="section-header">
            <span className="section-subtitle">Roadmap &amp; Milestones</span>
            <h2 className="section-title">Perjalanan Developer</h2>
            <p className="section-lead-desc">
              Perjalanan dedikasi saya dalam menempuh pendidikan teknik informatika hingga mengasah keahlian software engineering melalui proyek nyata.
            </p>
          </div>

          <div className="timeline-wrapper">
            <div className="timeline-central-line"></div>
            <div className="timeline-cards-list">
              {journeyTimeline.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`timeline-item ${idx % 2 === 0 ? 'timeline-left' : 'timeline-right'}`}
                  style={{ animationDelay: `${idx * 0.15}s` }}
                >
                  <div className="timeline-marker">
                    <span className="marker-inner-dot"></span>
                  </div>

                  <div className="timeline-card glow-card">
                    <div className="timeline-card-header">
                      <div className="timeline-badge-group">
                        <span className="timeline-year-tag">{item.year}</span>
                        <span className="timeline-phase-badge">{item.badge}</span>
                      </div>
                      <span className="timeline-card-icon">{item.icon}</span>
                    </div>

                    <h3 className="timeline-phase-title">{item.phase}</h3>
                    <p className="timeline-desc">{item.desc}</p>

                    <div className="timeline-highlights">
                      {item.highlights.map((hl, hIdx) => (
                        <span key={hIdx} className="timeline-pill">
                          <span className="pill-sparkle">✦</span> {hl}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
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
            <span className="section-subtitle">Portofolio Profesional</span>
            <h2 className="section-title">Featured Projects</h2>
            <p className="section-lead-desc">
              Koleksi proyek perangkat lunak pilihan yang merepresentasikan pemahaman arsitektur sistem, pemecahan masalah nyata, dan implementasi teknologi modern. Klik setiap project untuk melihat studi kasus lengkap.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((proj, idx) => {
              const isFeatured = proj.featured
              return (
                <div 
                  key={proj.id} 
                  className={`project-card glow-card ${isFeatured ? 'featured-project-card' : ''}`}
                  style={{ animationDelay: `${idx * 0.15}s` }}
                  onClick={() => openProjectModal(proj)}
                >
                  {isFeatured && (
                    <div className="featured-banner">
                      <span className="star-icon">⭐</span>
                      <span>FEATURED PROJECT #1</span>
                    </div>
                  )}

                  <div className="project-card-header">
                    <span className={`project-badge ${isFeatured ? 'badge-featured' : ''}`}>
                      {proj.badge || proj.category}
                    </span>
                    <span className="view-detail-hint">
                      Detail Project <span>↗</span>
                    </span>
                  </div>

                  <h3 className="project-title">{proj.title}</h3>
                  <p className="project-subtitle-text">{proj.subtitle}</p>
                  
                  <p className="project-desc">{proj.shortDesc}</p>

                  <div className="project-highlight-features">
                    <div className="highlight-feature-title">Fitur Utama:</div>
                    <ul className="card-mini-features">
                      {proj.features.slice(0, 3).map((f, fIdx) => (
                        <li key={fIdx}>
                          <span className="check-bullet">✓</span>
                          <span>{f.split(':')[0]}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="project-tags">
                    {proj.tags.map((tag, tIdx) => (
                      <span key={tIdx} className={`tag-pill ${isFeatured ? 'featured-tag' : ''}`}>
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-card-footer">
                    <button 
                      className="btn-card-action" 
                      onClick={(e) => {
                        e.stopPropagation()
                        openProjectModal(proj)
                      }}
                    >
                      <span>Buka Modal Detail</span>
                      <span className="action-arrow">→</span>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="modal-backdrop" onClick={closeProjectModal}>
          <div 
            className="modal-container glow-card" 
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
          >
            {/* Modal Header */}
            <div className="modal-header">
              <div className="modal-title-group">
                <div className="modal-badge-row">
                  {selectedProject.featured && (
                    <span className="modal-featured-badge">⭐ FEATURED PROJECT</span>
                  )}
                  <span className="modal-category-badge">{selectedProject.badge || selectedProject.category}</span>
                </div>
                <h2 className="modal-title">{selectedProject.title}</h2>
                <p className="modal-subtitle">{selectedProject.subtitle}</p>
              </div>
              <button 
                className="modal-close-btn" 
                onClick={closeProjectModal}
                aria-label="Tutup Modal"
              >
                ✕
              </button>
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              {/* App Screenshot / Mockup Preview */}
              <div className="modal-mockup-section">
                <div className="mockup-window">
                  <div className="mockup-browser-bar">
                    <div className="browser-dots">
                      <span className="dot dot-red"></span>
                      <span className="dot dot-yellow"></span>
                      <span className="dot dot-green"></span>
                    </div>
                    <div className="browser-url-bar">
                      https://app.system/{selectedProject.title.toLowerCase().replace(/[^a-z0-9]/g, '-')}/dashboard
                    </div>
                  </div>
                  <div className="mockup-content-preview">
                    <div className="mockup-header-area">
                      <div className="mockup-app-title">
                        <span className="pulse-indicator"></span>
                        <h4>{selectedProject.screenshotMockup.title}</h4>
                      </div>
                      <span className="mockup-status-live">● System Live</span>
                    </div>
                    <div className="mockup-stats-grid">
                      {selectedProject.screenshotMockup.stats.map((stat, sIdx) => (
                        <div key={sIdx} className="mockup-stat-card">
                          <span className="stat-value">{stat.value}</span>
                          <span className="stat-label">{stat.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="mockup-illustration-row">
                      <div className="mockup-bar-skeleton">
                        <div className="bar-fill" style={{ width: '78%' }}></div>
                      </div>
                      <div className="mockup-bar-skeleton">
                        <div className="bar-fill blue" style={{ width: '92%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Detail Content Sections */}
              <div className="modal-sections-grid">
                {/* 1. Project Overview */}
                <div className="modal-card-block">
                  <div className="block-title">
                    <span className="block-icon">📌</span>
                    <h3>Project Overview</h3>
                  </div>
                  <p className="block-text">{selectedProject.overview}</p>
                </div>

                {/* 2. Problem & 3. Solution in 2-column or grid */}
                <div className="problem-solution-grid">
                  <div className="modal-card-block problem-card">
                    <div className="block-title">
                      <span className="block-icon red-icon">⚠️</span>
                      <h3>Problem / Permasalahan</h3>
                    </div>
                    <p className="block-text">{selectedProject.problem}</p>
                  </div>

                  <div className="modal-card-block solution-card">
                    <div className="block-title">
                      <span className="block-icon green-icon">💡</span>
                      <h3>Solution / Solusi yang Dibuat</h3>
                    </div>
                    <p className="block-text">{selectedProject.solution}</p>
                  </div>
                </div>

                {/* 4. My Role */}
                <div className="modal-card-block role-card">
                  <div className="block-title">
                    <span className="block-icon purple-icon">👤</span>
                    <h3>My Role / Kontribusi Saya</h3>
                  </div>
                  <p className="block-text">{selectedProject.role}</p>
                </div>

                {/* 5. Features */}
                <div className="modal-card-block">
                  <div className="block-title">
                    <span className="block-icon blue-icon">✨</span>
                    <h3>Features / Fitur Aplikasi</h3>
                  </div>
                  <div className="features-list-grid">
                    {selectedProject.features.map((feat, fIdx) => {
                      const parts = feat.split(':')
                      return (
                        <div key={fIdx} className="feature-item-box">
                          <span className="feat-check">✔</span>
                          <div className="feat-content">
                            <strong>{parts[0]}</strong>
                            {parts[1] && <span>: {parts[1]}</span>}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>

                {/* 6. Tech Stack */}
                <div className="modal-card-block">
                  <div className="block-title">
                    <span className="block-icon orange-icon">🛠️</span>
                    <h3>Tech Stack yang Digunakan</h3>
                  </div>
                  <div className="tech-stack-modal-grid">
                    {selectedProject.techStack.map((tech, tIdx) => (
                      <div key={tIdx} className="tech-stack-chip">
                        <span className="tech-name">{tech.name}</span>
                        <span className="tech-category">{tech.category}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={closeProjectModal}>
                Tutup Jendela
              </button>
            </div>
          </div>
        </div>
      )}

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
