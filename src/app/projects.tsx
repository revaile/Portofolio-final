import Image from "next/image";
import { Expand, ArrowUpRight, Play } from "lucide-react";

export function Projects({ en }: { en: boolean }) {
  const projects = [
    {
      name: "Markin by Duluin",
      category: en ? "Digital documents" : "Dokumen digital",
      file: "markin",
      storeId: "com.duluin.duluin_esign_app",
      extension: "jpeg",
      role: en
        ? "Mobile Developer \u00b7 Project Lead"
        : "Mobile Developer · PIC",
      tech: ["Flutter", "GetX", "Clean Architecture", "Firebase", "Xignature"],
      description: en
        ? "Markin lets individuals and businesses manage digital documents, apply electronic duty stamps, sign with certified electronic signatures, and track signing progress."
        : "Markin adalah aplikasi untuk mengelola dan menandatangani dokumen digital. Pengguna dapat membubuhkan e-Meterai, menggunakan tanda tangan elektronik tersertifikasi, serta memantau status dokumen pribadi dan perusahaan.",
    },
    {
      name: "Workin by Duluin",
      category: "HRIS",
      file: "workin",
      storeId: "com.duluin.duluin_hris_app",
      extension: "png",
      role: "Mobile Application Developer",
      tech: ["Flutter", "Dart", "BLoC"],
      description: en
        ? "Workin is an HR platform used by 10,000 people. Employees can clock in, complete forms, and read company announcements on their phones."
        : "Workin adalah aplikasi HRIS yang membantu perusahaan mengelola kehadiran dan administrasi karyawan. Aplikasi ini telah menjangkau 10.000 pengguna. Karyawan dapat mencatat kehadiran, mengisi formulir, dan membaca pengumuman perusahaan langsung dari ponsel.",
    },
    {
      name: "Duluin Gajian",
      category: "Fintech",
      file: "duluin-gajian",
      storeId: "com.duluin.duluin_gajian_app",
      extension: "jpeg",
      role: "Mobile Developer & AI Engineer",
      tech: ["Flutter", "Provider", "OCR", "Computer Vision"],
      description: en
        ? "Duluin Gajian lets employees access part of their earned wages before payday. The service has reached 50,000 users."
        : "Duluin Gajian adalah aplikasi yang memungkinkan karyawan mencairkan sebagian gaji yang sudah mereka peroleh sebelum tanggal gajian. Layanan ini telah menjangkau 50.000 pengguna.",
    },
    {
      name: "Ba Ta Tsa Na Ya",
      category: en ? "Educational game" : "Gim edukasi",
      file: "ba-ta-tsa-na-ya",
      extension: "png",
      demoUrl:
        "https://drive.google.com/file/d/17Z5ZEb6J2p23xxtPg6IqCSazmBK_kjiZ/view?usp=sharing",
      role: "Mobile Application Developer · Yayasan Maqdis",
      tech: ["Flutter", "Dart"],
      description: en
        ? "Children aged 3\u20136 learn the 28 letters of the Arabic alphabet through songs and games. They can practice recognizing letters, find identical letters, and drag matching pairs together across 15 levels per game."
        : "Ba Ta Tsa Na Ya mengajak anak usia 3 sampai 6 tahun mengenal 28 huruf hijaiyah melalui lagu dan permainan interaktif. Anak dapat berlatih mengenali huruf, mencari huruf yang sama, lalu memasangkan huruf dengan cara menyeretnya. Kedua permainan masing-masing memiliki 15 level.",
    },
    {
      name: "CWI Apps",
      category: en ? "Warehouse inventory" : "Inventaris gudang",
      file: "cwi-apps",
      extension: "png",
      demoUrl:
        "https://drive.google.com/file/d/1tOprSGys7BpK-1TL9OA7V2AYE-Z-r05K/view?usp=sharing",
      role: "Mobile Application Developer & UI/UX Designer",
      tech: ["Flutter", "Dart", "GetX", "Appwrite"],
      description: en
        ? "CWI Apps helps warehouse staff at PT Catur Wangsa Indah track stock and sales. The dashboard shows incoming goods, products sold, and daily activity charts."
        : "CWI Apps adalah aplikasi internal PT Catur Wangsa Indah untuk mengelola stok dan penjualan. Tim gudang dapat mencatat barang masuk dan terjual, melihat daftar produk, serta memantau aktivitas harian melalui grafik di dasbor.",
    },
    {
      name: "Coworkers",
      category: en ? "Local services" : "Jasa & tenaga kerja",
      file: "cwok",
      role: "Mobile Developer",
      tech: ["Flutter", "Dart"],
      description: en
        ? "I built an app for finding local professionals by service. Users can compare profiles and rates, chat with providers, and book a date."
        : "Saya mengembangkan aplikasi untuk mencari tenaga kerja berdasarkan jenis jasa. Pengguna bisa membandingkan profil dan tarif pekerja, menghubungi mereka lewat chat, lalu memilih tanggal pemesanan.",
    },
    {
      name: "E-Shoes",
      category: "E-commerce",
      file: "ecm",
      role: "Mobile Developer",
      tech: ["Flutter", "Dart", "Laravel"],
      description: en
        ? "I built a shoe shopping app that connects the catalog to seller chat. Shoppers can ask questions, save favorites, and review orders before checkout."
        : "Saya membangun aplikasi belanja sepatu yang menghubungkan katalog produk dengan percakapan bersama penjual. Pembeli bisa menanyakan produk lewat chat, menyimpan sepatu favorit, dan meninjau pesanan sebelum checkout.",
    },
    {
      name: "E-Wallet",
      category: "Fintech",
      file: "wlet",
      role: "Mobile Developer",
      tech: ["Flutter", "Dart", "Laravel"],
      description: en
        ? "I developed a digital wallet for top-ups, transfers, and mobile data purchases. Users can find recipients, confirm amounts, and review balances and recent transactions."
        : "Saya mengembangkan dompet digital untuk isi saldo, transfer uang, dan pembelian paket data. Pengguna bisa mencari penerima, memeriksa nominal sebelum konfirmasi, serta melihat saldo dan riwayat transaksi di beranda.",
    },
    {
      name: "GeoFace",
      category: en ? "Digital attendance" : "Absensi digital",
      file: "mls",
      role: "Mobile Developer",
      tech: ["Flutter", "Dart", "Machine Learning"],
      description: en
        ? "I integrated facial recognition into attendance tracking. Users register their face with a phone camera and verify their identity when clocking in and out."
        : "Saya mengintegrasikan pengenalan wajah ke dalam alur absensi. Pengguna mendaftarkan wajah melalui kamera ponsel, lalu melakukan verifikasi saat mencatat jam masuk dan pulang.",
    },
    {
      name: en ? "Car Booking" : "Booking Mobil",
      category: en ? "Car rental" : "Rental kendaraan",
      file: "booking mobil",
      role: "Full-Stack Developer",
      tech: ["Laravel", "PHP", "Tailwind CSS"],
      description: en
        ? "I built a car rental website covering the entire booking process. Users can compare vehicles, choose rental dates, and review costs before confirming."
        : "Saya membangun situs penyewaan mobil dari katalog hingga konfirmasi pemesanan. Pengguna dapat membandingkan kendaraan, memilih tanggal sewa, dan memeriksa rincian biaya sebelum memesan.",
    },
    {
      name: "Ade Movie Mania",
      category: en ? "Movie catalog" : "Katalog film",
      file: "rectss",
      role: "Frontend Developer",
      tech: ["React", "Tailwind CSS", "REST API"],
      description: en
        ? "I connected a React interface to a movie API so users can search titles and compare films on one page. Each card displays the poster, release date, and rating."
        : "Saya menghubungkan antarmuka React dengan API film agar pengguna bisa mencari judul dan membandingkan film dari satu halaman. Setiap kartu menampilkan poster, tanggal rilis, dan rating.",
    },
  ];

  return (
    <section id="projects">
      <h2>
        {en ? "Selected projects" : "Proyek portofolio"}
        <span>.</span>
      </h2>
      <div className="project-list">
        {projects.map(
          ({
            name,
            category,
            file,
            role,
            tech,
            description,
            storeId,
            extension,
            demoUrl,
          }) => {
            const src =
              demoUrl ??
              (storeId
                ? "https://play.google.com/store/apps/details?id=" +
                  storeId +
                  (en ? "&hl=en" : "&hl=id")
                : "/assets/" + file + ".png");
            return (
              <div key={file} className="project-card">
                <a
                  className={storeId ? "preview app-gallery" : "preview"}
                  href={src}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={
                    demoUrl
                      ? (en ? "Watch demo for " : "Tonton demo ") + name
                      : storeId
                        ? name + (en ? " on Google Play" : " di Google Play")
                        : (en ? "Enlarge image for " : "Perbesar gambar ") +
                          name
                  }
                >
                  {storeId ? (
                    [1, 2, 3].map((n) => (
                      <div key={n}>
                        <Image
                          fill
                          sizes="(max-width:760px) 28vw, 128px"
                          src={`/assets/${file}-${n}.${extension}`}
                          alt={`${en ? "Screenshot" : "Tampilan"} ${name} ${n}`}
                        />
                      </div>
                    ))
                  ) : (
                    <Image
                      fill
                      sizes="(max-width:760px) 89vw, 385px"
                      src={demoUrl ? "/assets/" + file + "." + extension : src}
                      alt={
                        (en ? "App preview for " : "Tampilan aplikasi ") + name
                      }
                    />
                  )}
                  <span>{category}</span>
                </a>
                <div>
                  <h3>{name}</h3>
                  <strong>{role}</strong>
                  <ul>
                    {tech.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <p>{description}</p>
                  <a
                    className="pill primary"
                    href={src}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={
                      demoUrl
                        ? (en ? "Watch demo for " : "Lihat demo ") + name
                        : storeId
                          ? (en ? "Open " : "Buka ") +
                            name +
                            (en ? " on Google Play" : " di Google Play")
                          : (en ? "Preview " : "Lihat pratinjau ") + name
                    }
                  >
                    {demoUrl ? (
                      <>
                        <Play /> {en ? "Watch demo" : "Lihat demo"}
                      </>
                    ) : storeId ? (
                      <>
                        Google Play <ArrowUpRight />
                      </>
                    ) : (
                      <>
                        <Expand /> {en ? "View preview" : "Lihat pratinjau"}
                      </>
                    )}
                  </a>
                </div>
              </div>
            );
          },
        )}
      </div>
    </section>
  );
}
