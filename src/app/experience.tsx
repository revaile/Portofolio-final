import { ChevronDown } from "lucide-react";

const jobs = [
  {
    company: "Duluin Group",
    period: "Nov 2025 — Sekarang",
    role: "Mobile Application Developer & AI Engineer",
    summary:
      "Saya bertanggung jawab atas pengembangan aplikasi mobile Markin dan ikut mengembangkan Workin serta Duluin Gajian.",
    products: [
      [
        "Markin by Duluin",
        "Sebagai penanggung jawab aplikasi mobile, saya membangun alur pengelolaan dokumen, pergantian ruang kerja, serta pembelian kuota e-Meterai. Saya mengintegrasikan Xignature untuk tanda tangan elektronik tersertifikasi dan Firebase Crashlytics untuk melacak gangguan aplikasi.",
      ],
      [
        "Workin by Duluin",
        "Saya mengembangkan fitur absensi, riwayat kehadiran, laporan darurat, pengumuman, dan formulir digital di Workin.",
      ],
      [
        "Duluin Gajian",
        "Saya mengembangkan pemindaian KTP dengan OCR, deteksi wajah, masker dan kacamata, serta pemeriksaan liveness saat registrasi.",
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
    summary:
      "Saya merancang dan mengembangkan CWI Apps untuk membantu tim gudang mencatat stok dan penjualan.",
    products: [
      [
        "CWI Apps",
        "Saya menghubungkan pencatatan barang masuk dan terjual ke Appwrite, lalu menyajikan ringkasan transaksi dan grafik aktivitas gudang dalam satu dasbor.",
      ],
    ],
    tools: ["Flutter", "GetX", "Appwrite", "UI/UX"],
  },
  {
    company: "Yayasan Maqdis",
    period: "Apr 2025 — Nov 2025",
    role: "Mobile Application Developer",
    summary:
      "Saya membuat gim edukasi Flutter untuk membantu anak mengenal huruf hijaiyah melalui lagu dan permainan.",
    products: [
      [
        "Belajar hijaiyah",
        "Saya mengembangkan permainan mencari dan mencocokkan huruf, pemutar lagu, serta pilihan level dan misi. Saya juga menghubungkan aplikasi ke layanan backend.",
      ],
    ],
    tools: ["Flutter", "Dart", "Integrasi API"],
  },
  {
    company: "Dicoding Indonesia",
    period: "Feb 2025 — Jul 2025",
    role: "Machine Learning · Studi Independen Kampus Merdeka",
    summary:
      "Saya mengikuti jalur Machine Learning dan membangun aplikasi yang mengenali jenis batik Indonesia dari foto.",
    products: [
      [
        "Klasifikasi batik Indonesia",
        "Saya menyiapkan data gambar, melatih model CNN, dan mengevaluasi hasilnya pada data uji. Saya kemudian menghubungkan model ke antarmuka web melalui FastAPI agar pengguna bisa mengunggah foto dan melihat hasil klasifikasi.",
      ],
      [
        "Sistem rekomendasi film",
        "Saya mempelajari cara mengolah data film dan menghasilkan rekomendasi yang relevan bagi pengguna.",
      ],
    ],
    tools: ["Python", "TensorFlow", "Keras", "scikit-learn", "FastAPI"],
  },
  {
    company: "UIN Sunan Gunung Djati Bandung",
    period: "Nov 2024 — Apr 2025",
    role: "Full Stack Web Developer",
    summary:
      "Saya membangun sistem arsip digital untuk proposal, laporan kerja praktik, dan skripsi.",
    products: [
      [
        "Arsip akademik",
        "Saya membuat antrean persetujuan dokumen, pencarian dan filter, serta halaman terpisah untuk pengguna dan admin. Hak akses diatur melalui autentikasi API eksternal dan middleware.",
      ],
    ],
    tools: ["PostgreSQL", "REST API", "Clean Architecture"],
  },
  {
    company: "PT Artristik Studio Bandung",
    period: "Jan 2025 — Mar 2025",
    role: "Full Stack Web Developer",
    summary:
      "Saya mengembangkan situs administrasi staf untuk mengelola data karyawan.",
    products: [
      [
        "Administrasi staf",
        "Saya menerjemahkan desain ke antarmuka web, membuat fitur pengelolaan data staf, mengintegrasikan API pihak ketiga, dan membatasi akses halaman berdasarkan status login.",
      ],
    ],
    tools: ["REST API", "Middleware", "Autentikasi"],
  },
];

export function Experience() {
  return (
    <section id="experience">
      <h2>
        Pengalaman kerja<span>.</span>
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
                  Detail kontribusi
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
