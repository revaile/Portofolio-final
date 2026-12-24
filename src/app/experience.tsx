import { ChevronDown } from "lucide-react";

export function Experience({ en }: { en: boolean }) {
  const jobs = [
    {
      company: "Duluin Group",
      period: en ? "Nov 2025 \u2014 Present" : "Nov 2025 — Sekarang",
      role: "Mobile Application Developer & AI Engineer",
      summary: en
        ? "I lead mobile development for Markin and contribute to Workin and Duluin Gajian."
        : "Saya bertanggung jawab atas pengembangan aplikasi mobile Markin dan ikut mengembangkan Workin serta Duluin Gajian.",
      products: [
        [
          "Markin by Duluin",
          en
            ? "I built document management, workspace switching, and e-stamp purchases. I integrated Xignature for certified electronic signatures and Firebase Crashlytics to track crashes."
            : "Sebagai penanggung jawab aplikasi mobile, saya membangun alur pengelolaan dokumen, pergantian ruang kerja, serta pembelian kuota e-Meterai. Saya mengintegrasikan Xignature untuk tanda tangan elektronik tersertifikasi dan Firebase Crashlytics untuk melacak gangguan aplikasi.",
        ],
        [
          "Workin by Duluin",
          en
            ? "I developed attendance tracking, emergency reporting, company announcements, and digital forms for Workin."
            : "Saya mengembangkan fitur absensi, riwayat kehadiran, laporan darurat, pengumuman, dan formulir digital di Workin.",
        ],
        [
          "Duluin Gajian",
          en
            ? "I built ID card scanning with OCR, face, mask and glasses detection, and liveness checks for registration."
            : "Saya mengembangkan pemindaian KTP dengan OCR, deteksi wajah, masker dan kacamata, serta pemeriksaan liveness saat registrasi.",
        ],
      ],
      tools: [
        "Flutter",
        "Clean Architecture",
        "GetX",
        "BLoC",
        "Provider",
        "Firebase",
        "Machine Learning",
      ],
    },
    {
      company: "PT Catur Wangsa Indah",
      period: "Nov 2025 — Feb 2026",
      role: "Mobile Application Developer & UI/UX Designer",
      summary: en
        ? "I designed and built CWI Apps to help warehouse teams track inventory and sales."
        : "Saya merancang dan mengembangkan CWI Apps untuk membantu tim gudang mencatat stok dan penjualan.",
      products: [
        [
          "CWI Apps",
          en
            ? "I connected stock and sales records to Appwrite and built a dashboard with transaction summaries and warehouse activity charts."
            : "Saya menghubungkan pencatatan barang masuk dan terjual ke Appwrite, lalu menyajikan ringkasan transaksi dan grafik aktivitas gudang dalam satu dasbor.",
        ],
      ],
      tools: ["Flutter", "GetX", "Appwrite", "UI/UX"],
    },
    {
      company: "Yayasan Maqdis",
      period: "Apr 2025 — Nov 2025",
      role: "Mobile Application Developer",
      summary: en
        ? "I built a Flutter game that teaches children the Arabic alphabet through music and play."
        : "Saya membuat gim edukasi Flutter untuk membantu anak mengenal huruf hijaiyah melalui lagu dan permainan.",
      products: [
        [
          en ? "Learning Arabic letters" : "Belajar hijaiyah",
          en
            ? "I implemented letter matching and search games, song playback, levels, and missions. I also connected the app to backend services."
            : "Saya mengembangkan permainan mencari dan mencocokkan huruf, pemutar lagu, serta pilihan level dan misi. Saya juga menghubungkan aplikasi ke layanan backend.",
        ],
      ],
      tools: ["Flutter", "Dart", en ? "API integration" : "Integrasi API"],
    },
    {
      company: "Dicoding Indonesia",
      period: "Feb 2025 — Jul 2025",
      role: en
        ? "Machine Learning \u00b7 Kampus Merdeka Independent Study"
        : "Machine Learning · Studi Independen Kampus Merdeka",
      summary: en
        ? "I completed the machine learning track and built an app that identifies Indonesian batik patterns from photos."
        : "Saya mengikuti jalur Machine Learning dan membangun aplikasi yang mengenali jenis batik Indonesia dari foto.",
      products: [
        [
          en
            ? "Indonesian batik classification"
            : "Klasifikasi batik Indonesia",
          en
            ? "I prepared the image dataset, trained a CNN, and evaluated it on a test set. I used FastAPI to connect the model to a web interface where users upload photos and see predictions."
            : "Saya menyiapkan data gambar, melatih model CNN, dan mengevaluasi hasilnya pada data uji. Saya kemudian menghubungkan model ke antarmuka web melalui FastAPI agar pengguna bisa mengunggah foto dan melihat hasil klasifikasi.",
        ],
        [
          en ? "Movie recommendation systems" : "Sistem rekomendasi film",
          en
            ? "I learned to process movie data and generate personalized recommendations."
            : "Saya mempelajari cara mengolah data film dan menghasilkan rekomendasi yang relevan bagi pengguna.",
        ],
      ],
      tools: ["Python", "TensorFlow", "Keras", "scikit-learn", "FastAPI"],
    },
    {
      company: "UIN Sunan Gunung Djati Bandung",
      period: "Nov 2024 — Apr 2025",
      role: "Full Stack Web Developer",
      summary: en
        ? "I built a digital archive for proposals, internship reports, and undergraduate theses."
        : "Saya membangun sistem arsip digital untuk proposal, laporan kerja praktik, dan skripsi.",
      products: [
        [
          en ? "Academic archives" : "Arsip akademik",
          en
            ? "I created a document approval queue, search filters, and separate admin and user interfaces. I integrated an external authentication API and middleware to manage access."
            : "Saya membuat antrean persetujuan dokumen, pencarian dan filter, serta halaman terpisah untuk pengguna dan admin. Hak akses diatur melalui autentikasi API eksternal dan middleware.",
        ],
      ],
      tools: ["PostgreSQL", "REST API", "Clean Architecture"],
    },
    {
      company: "PT Artristik Studio Bandung",
      period: "Jan 2025 — Mar 2025",
      role: "Full Stack Web Developer",
      summary: en
        ? "I developed a staff management website for employee records."
        : "Saya mengembangkan situs administrasi staf untuk mengelola data karyawan.",
      products: [
        [
          en ? "Staff administration" : "Administrasi staf",
          en
            ? "I translated designs into web interfaces, built employee record management tools, integrated third-party APIs, and restricted access based on authentication status."
            : "Saya menerjemahkan desain ke antarmuka web, membuat fitur pengelolaan data staf, mengintegrasikan API pihak ketiga, dan membatasi akses halaman berdasarkan status login.",
        ],
      ],
      tools: ["REST API", "Middleware", en ? "Authentication" : "Autentikasi"],
    },
  ];

  return (
    <section id="experience">
      <h2>
        {en ? "Work experience" : "Pengalaman kerja"}
        <span>.</span>
      </h2>
      {jobs.map(
        ({ period, company, role, summary, products, tools }, index) => (
          <article key={company}>
            <div className="period">{period}</div>
            <div className="job">
              <h3>{company}</h3>
              <strong>{role}</strong>
              <p>{summary}</p>
              <details open={index === 0}>
                <summary>
                  <ChevronDown />
                  {en ? "View contributions" : "Detail kontribusi"}
                </summary>
                {products.map(([name, description]) => (
                  <div className="product" key={name}>
                    <h4>{name}</h4>
                    <p>{description}</p>
                  </div>
                ))}
                <div className="tools">
                  {tools.map((tool) => (
                    <small key={tool}>{tool}</small>
                  ))}
                </div>
              </details>
            </div>
          </article>
        ),
      )}
    </section>
  );
}
