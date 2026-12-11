import './App.css'

const githubUrl = 'https://github.com/willi121718'
const linkedinUrl = 'https://www.linkedin.com/in/willi-febriansyah-31539a208'
const emailUrl = 'mailto:willifebrian121718@gmail.com'
const cvUrl = import.meta.env.PUBLIC_CV_URL

const projects = [
  {
    id: 'stockify',
    name: 'Stockify ERP',
    category: 'ERP distributor barang · 2026',
    status: 'v1.0.0-portfolio · Selesai',
    featured: true,
    problem: 'Distribusi barang membutuhkan pencatatan stok, pembelian, dan penjualan yang saling terhubung.',
    solution: 'Membangun ERP dengan arsitektur Modular Monolith, RBAC lima peran, dan transaksi database atomik.',
    features: [
      'Master data, inventory, opening stock, stock adjustment, dan stock transfer',
      'Purchase order dan goods receipt, sales order dan goods issue',
      'Financial summary, dashboard, dan reporting',
      'Automated testing dan CI/CD',
    ],
    outcome: 'Rilis portofolio full-stack pribadi untuk mendemonstrasikan alur distribusi barang secara nonkomersial.',
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Node.js', 'Express.js', 'PostgreSQL', 'Supabase', 'Prisma', 'Vercel', 'GitHub Actions'],
    demo: 'https://stockify-erp-three.vercel.app',
    demoNote: 'Akses fitur ERP memerlukan akun dari administrator.',
    screenshot: {
      src: '/images/stockify-dashboard.png',
      alt: 'Dashboard demo Stockify ERP dengan indikator stok dan ringkasan pembelian serta penjualan',
      label: 'Dashboard Stockify ERP dengan data demo',
      width: 1440,
      height: 1080,
      details: [
        { label: 'Laporan stok', src: '/images/stockify-inventory-report.png' },
        { label: 'Pesanan pembelian', src: '/images/stockify-purchasing.png' },
        { label: 'Ringkasan keuangan', src: '/images/stockify-financial-summary.png' },
      ],
    },
  },
  {
    id: 'tryouthub',
    name: 'TryoutHub',
    category: 'EdTech · 2026',
    status: 'Pilot v1 · Portofolio online terverifikasi',
    problem: 'Pelaksanaan tryout membutuhkan pengelolaan soal, akses peserta, dan pengolahan hasil dalam satu alur.',
    solution: 'Membangun dan men-deploy aplikasi full-stack dengan autentikasi, pengelolaan soal, pelaksanaan tryout, dan pengolahan hasil.',
    outcome: 'Pilot berfokus pada alur tryout. Pendaftaran publik dan pembayaran dinonaktifkan.',
    stack: ['Node.js', 'NestJS', 'Prisma', 'PostgreSQL', 'Neon', 'Vercel'],
  },
  {
    id: 'laundrykan',
    name: 'Laundrykan',
    category: 'Marketplace jasa laundry · 2026',
    status: 'Interactive Frontend Portfolio',
    problem: 'Pelanggan perlu menemukan jasa laundry, sementara pemilik dan admin perlu menangani layanan serta pesanan.',
    solution: 'Membuat alur untuk Customer, Owner, dan Admin, dengan peta Leaflet dan antarmuka responsif. Aplikasi asal memakai Laravel, PHP, Blade, Tailwind CSS, dan database relasional.',
    outcome: 'Demo frontend memakai data mock dan state browser lokal. Alur transaksi dan pembayaran berupa simulasi.',
    stack: ['Laravel', 'PHP', 'Blade', 'Tailwind CSS', 'Leaflet', 'Database relasional'],
    demo: 'https://laundrykan-demo.vercel.app',
    screenshot: {
      src: '/images/laundrykan-demo.webp',
      alt: 'Halaman utama demo Laundrykan dengan keterangan simulasi',
      label: 'Screenshot demo frontend',
      width: 1440,
      height: 900,
    },
  },
  {
    id: 'kerinci-kultur',
    name: 'Kerinci Kultur',
    category: 'Sistem informasi pemesanan paket wisata',
    status: 'Proyek skripsi',
    problem: 'Pelanggan membutuhkan cara untuk menemukan dan memesan paket wisata secara daring.',
    solution: 'Membangun sistem pengelolaan paket dan pemesanan dengan database MySQL dan pembuatan laporan PDF menggunakan mPDF.',
    outcome: 'Proyek skripsi mendemonstrasikan alur dari pengelolaan paket hingga pemesanan dan laporan.',
    stack: ['PHP', 'MySQL', 'Bootstrap', 'mPDF'],
  },
]

const skills = [
  { title: 'Bahasa & markup', tools: 'PHP, JavaScript, TypeScript, SQL, HTML, CSS' },
  { title: 'Frontend', tools: 'React, Vite, Blade, Tailwind CSS, Bootstrap, shadcn/ui' },
  { title: 'Backend', tools: 'Laravel, Node.js, Express.js, NestJS, REST API' },
  { title: 'Database', tools: 'PostgreSQL, MySQL, SQLite, Prisma, Eloquent' },
  { title: 'Cloud & DevOps', tools: 'Vercel, Supabase, Neon, Git, GitHub, GitHub Actions, CI/CD' },
  { title: 'Engineering', tools: 'MVC, Modular Monolith, desain database, transaksi, autentikasi, RBAC, CSRF, RLS, automated testing' },
  { title: 'Tools', tools: 'Postman, npm, Composer, AI-assisted development' },
]

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true">{diagonal ? '↗' : '↓'}</span>
}

function ProjectVisual({ screenshot }) {
  return (
    <figure className="project-preview">
      <a href={screenshot.src} target="_blank" rel="noreferrer" aria-label={`Buka gambar ukuran penuh: ${screenshot.alt}`}>
        <img
          src={screenshot.src}
          alt={screenshot.alt}
          width={screenshot.width}
          height={screenshot.height}
          loading="lazy"
          decoding="async"
        />
      </a>
      <figcaption>
        {screenshot.label}
        {screenshot.details && (
          <ul className="project-preview-links" aria-label="Screenshot Stockify ERP lainnya">
            {screenshot.details.map(({ label, src }) => (
              <li key={src}>
                <a href={src} target="_blank" rel="noreferrer">
                  {label} <Arrow diagonal />
                </a>
              </li>
            ))}
          </ul>
        )}
      </figcaption>
    </figure>
  )
}

function ProjectCard({ project }) {
  return (
    <article className={`project-card${project.featured ? ' featured' : ''}`} aria-labelledby={project.id}>
      <div className="project-info">
        <header className="project-heading">
          {project.featured && <p className="eyebrow">Proyek unggulan</p>}
          <p className="project-category">{project.category}</p>
          <h3 id={project.id}>{project.name}<span>.</span></h3>
          <p className="project-status">{project.status}</p>
        </header>

        {project.screenshot && <ProjectVisual screenshot={project.screenshot} />}

        <dl className="project-case">
          <div>
            <dt>Masalah</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>Solusi</dt>
            <dd>{project.solution}</dd>
            {project.features && (
              <dd>
                <ul>
                  {project.features.map((feature) => <li key={feature}>{feature}</li>)}
                </ul>
              </dd>
            )}
          </div>
          <div>
            <dt>Hasil</dt>
            <dd>{project.outcome}</dd>
          </div>
        </dl>

        <ul className="tech-list" aria-label={`Stack ${project.name}`}>
          {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
        </ul>

        {project.demo && (
          <div className="project-actions">
            <a
              className={`button ${project.featured ? 'button-lime' : 'button-outline'}`}
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`Lihat demo ${project.name} (tab baru)`}
            >
              Lihat demo <Arrow diagonal />
            </a>
            {project.demoNote && <p>{project.demoNote}</p>}
          </div>
        )}
      </div>
    </article>
  )
}

function App() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">Lewati ke konten utama</a>
      <div className="top-line" />

      <header className="navbar">
        <a className="brand" href="#home" aria-label="Willi Dev, beranda">willi<span>.dev</span></a>
        <nav aria-label="Navigasi utama">
          <a href="#projects">Proyek</a>
          <a href="#career">Karier</a>
          <a href="#skills">Keahlian</a>
          <a href="#contact">Kontak</a>
        </nav>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-copy" id="about">
            <p className="availability"><span className="status-dot" /> Terbuka untuk peluang kerja</p>
            <h1 id="hero-title">Willi <span className="headline-lime">Febriansyah</span></h1>
            <p className="hero-role">Junior Full-stack Developer</p>
            <p className="hero-description">
              Lulusan S1 Sistem Informasi dan D3 Manajemen Informatika dengan pengalaman proyek ERP,
              EdTech, marketplace, dan sistem informasi. Menggunakan React, TypeScript, Node.js,
              Laravel, dan PostgreSQL untuk perancangan database, REST API, autentikasi, pengujian,
              dan cloud deployment.
            </p>
            <div className="hero-actions">
              <a className="button button-lime" href="#projects">Lihat proyek <Arrow /></a>
              {cvUrl && <a className="button button-outline" href={cvUrl} download>Unduh CV</a>}
            </div>
            <p className="hero-location">Jambi, Indonesia · Bersedia relokasi ke seluruh Indonesia</p>
          </div>

          <div className="hero-art" aria-hidden="true">
            <div className="hero-art-grid" />
            <div className="hero-monogram">
              <span>W</span>
              <i className="monogram-corner corner-one" />
              <i className="monogram-corner corner-two" />
              <i className="monogram-corner corner-three" />
              <i className="monogram-corner corner-four" />
            </div>
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />
            <div className="orbit-dot" />
          </div>
        </section>

        <section className="projects section-wrap" id="projects" aria-labelledby="projects-title">
          <div className="section-heading">
            <h2 id="projects-title">Proyek pilihan<span>.</span></h2>
          </div>
          <div className="project-grid">
            {projects.map((project) => <ProjectCard key={project.id} project={project} />)}
          </div>
        </section>

        <section className="career section-wrap" id="career" aria-labelledby="career-title">
          <div className="section-heading">
            <h2 id="career-title">Pengalaman & pendidikan<span>.</span></h2>
          </div>
          <div className="career-grid">
            <article className="career-card">
              <h3>Pengalaman kerja</h3>
              <p className="career-role">Operator Entri Data · BPS Kabupaten Kerinci</p>
              <p className="career-detail">Juli–September 2023 · Kontrak</p>
              <ul>
                <li>Memasukkan isian kuesioner dan dokumen Sensus Pertanian 2023 (ST2023) ke aplikasi pengolahan data.</li>
                <li>Memeriksa kelengkapan informasi sesuai prosedur kerja.</li>
                <li>Mendukung ketelitian dan konsistensi data dalam proses pengolahan.</li>
              </ul>
            </article>

            <article className="career-card">
              <h3>Pendidikan</h3>
              <p className="career-role">S1 Sistem Informasi</p>
              <p className="career-detail">Universitas Metamedia · 2024–2026 · IPK 3,10</p>
              <p className="career-role">D3 Manajemen Informatika</p>
              <p className="career-detail">AMIK Depati Parbo · 2019–2022 · IPK 3,07</p>
            </article>
          </div>
        </section>

        <section className="skills section-wrap" id="skills" aria-labelledby="skills-title">
          <div className="section-heading">
            <h2 id="skills-title">Keahlian teknis<span>.</span></h2>
            <p className="section-aside">Teknologi, alat, dan praktik yang digunakan dalam proyek.</p>
          </div>
          <div className="skill-grid">
            {skills.map((skill) => (
              <article className="skill-card" key={skill.title}>
                <h3>{skill.title}</h3>
                <p>{skill.tools}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
          <h2 id="contact-title">Mari <span className="contact-lime">terhubung.</span></h2>
          <p>Terbuka untuk posisi Junior Full-stack Developer, Backend Developer, Frontend Developer, Web Developer, dan IT Programmer.</p>
          <p>Bahasa Inggris menengah, percakapan dasar.</p>
          <div className="contact-links">
            <a className="button button-lime" href={emailUrl}>Email <Arrow diagonal /></a>
            <a className="button button-outline" href={githubUrl} target="_blank" rel="noreferrer">GitHub <Arrow diagonal /></a>
            <a className="button button-outline" href={linkedinUrl} target="_blank" rel="noreferrer">LinkedIn <Arrow diagonal /></a>
            {cvUrl && <a className="button button-outline" href={cvUrl} download>Unduh CV</a>}
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <p>© {new Date().getFullYear()} Willi Febriansyah</p>
        <a href="#home">Kembali ke atas <span aria-hidden="true">↑</span></a>
      </footer>
    </div>
  )
}

export default App
