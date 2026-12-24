import Image from "next/image";
import { Expand, ArrowUpRight, Play } from "lucide-react";

const projects = [
  {
    name: "Markin by Duluin",
    category: "Dokumen digital",
    file: "markin",
    storeId: "com.duluin.duluin_esign_app",
    extension: "jpeg",
    role: "Mobile Developer · PIC",
    tech: ["Flutter", "GetX", "Clean Architecture", "Firebase", "Xignature"],
    description:
      "Markin adalah aplikasi untuk mengelola dan menandatangani dokumen digital. Pengguna dapat membubuhkan e-Meterai, menggunakan tanda tangan elektronik tersertifikasi, serta memantau status dokumen pribadi dan perusahaan.",
  },
  {
    name: "Workin by Duluin",
    category: "HRIS",
    file: "workin",
    storeId: "com.duluin.duluin_hris_app",
    extension: "png",
    role: "Mobile Application Developer",
    tech: ["Flutter", "Dart", "BLoC"],
    description:
      "Workin adalah aplikasi HRIS yang membantu perusahaan mengelola kehadiran dan administrasi karyawan. Aplikasi ini telah menjangkau 10.000 pengguna. Karyawan dapat mencatat kehadiran, mengisi formulir, dan membaca pengumuman perusahaan langsung dari ponsel.",
  },
  {
    name: "Duluin Gajian",
    category: "Fintech",
    file: "duluin-gajian",
    storeId: "com.duluin.duluin_gajian_app",
    extension: "jpeg",
    role: "Mobile Developer & AI Engineer",
    tech: ["Flutter", "Provider", "OCR", "Computer Vision"],
    description:
      "Duluin Gajian adalah aplikasi yang memungkinkan karyawan mencairkan sebagian gaji yang sudah mereka peroleh sebelum tanggal gajian. Layanan ini telah menjangkau 50.000 pengguna.",
  },
  {
    name: "Ba Ta Tsa Na Ya",
    category: "Gim edukasi",
    file: "ba-ta-tsa-na-ya",
    extension: "png",
    demoUrl:
      "https://drive.google.com/file/d/17Z5ZEb6J2p23xxtPg6IqCSazmBK_kjiZ/view?usp=sharing",
    role: "Mobile Application Developer · Yayasan Maqdis",
    tech: ["Flutter", "Dart"],
    description:
      "Ba Ta Tsa Na Ya mengajak anak usia 3 sampai 6 tahun mengenal 28 huruf hijaiyah melalui lagu dan permainan interaktif. Anak dapat berlatih mengenali huruf, mencari huruf yang sama, lalu memasangkan huruf dengan cara menyeretnya. Kedua permainan masing-masing memiliki 15 level.",
  },
  {
    name: "CWI Apps",
    category: "Inventaris gudang",
    file: "cwi-apps",
    extension: "png",
    demoUrl:
      "https://drive.google.com/file/d/1tOprSGys7BpK-1TL9OA7V2AYE-Z-r05K/view?usp=sharing",
    role: "Mobile Application Developer & UI/UX Designer",
    tech: ["Flutter", "Dart", "GetX", "Appwrite"],
    description:
      "CWI Apps adalah aplikasi internal PT Catur Wangsa Indah untuk mengelola stok dan penjualan. Tim gudang dapat mencatat barang masuk dan terjual, melihat daftar produk, serta memantau aktivitas harian melalui grafik di dasbor.",
  },
  {
    name: "Coworkers",
    category: "Jasa & tenaga kerja",
    file: "cwok",
    role: "Mobile Developer",
    tech: ["Flutter", "Dart"],
    description:
      "Saya mengembangkan aplikasi untuk mencari tenaga kerja berdasarkan jenis jasa. Pengguna bisa membandingkan profil dan tarif pekerja, menghubungi mereka lewat chat, lalu memilih tanggal pemesanan.",
  },
  {
    name: "E-Shoes",
    category: "E-commerce",
    file: "ecm",
    role: "Mobile Developer",
    tech: ["Flutter", "Dart", "Laravel"],
    description:
      "Saya membangun aplikasi belanja sepatu yang menghubungkan katalog produk dengan percakapan bersama penjual. Pembeli bisa menanyakan produk lewat chat, menyimpan sepatu favorit, dan meninjau pesanan sebelum checkout.",
  },
  {
    name: "E-Wallet",
    category: "Fintech",
    file: "wlet",
    role: "Mobile Developer",
    tech: ["Flutter", "Dart", "Laravel"],
    description:
      "Saya mengembangkan dompet digital untuk isi saldo, transfer uang, dan pembelian paket data. Pengguna bisa mencari penerima, memeriksa nominal sebelum konfirmasi, serta melihat saldo dan riwayat transaksi di beranda.",
  },
  {
    name: "GeoFace",
    category: "Absensi digital",
    file: "mls",
    role: "Mobile Developer",
    tech: ["Flutter", "Dart", "Machine Learning"],
    description:
      "Saya mengintegrasikan pengenalan wajah ke dalam alur absensi. Pengguna mendaftarkan wajah melalui kamera ponsel, lalu melakukan verifikasi saat mencatat jam masuk dan pulang.",
  },
  {
    name: "Booking Mobil",
    category: "Rental kendaraan",
    file: "booking mobil",
    role: "Full-Stack Developer",
    tech: ["Laravel", "PHP", "Tailwind CSS"],
    description:
      "Saya membangun situs penyewaan mobil dari katalog hingga konfirmasi pemesanan. Pengguna dapat membandingkan kendaraan, memilih tanggal sewa, dan memeriksa rincian biaya sebelum memesan.",
  },
  {
    name: "Ade Movie Mania",
    category: "Katalog film",
    file: "rectss",
    role: "Frontend Developer",
    tech: ["React", "Tailwind CSS", "REST API"],
    description:
      "Saya menghubungkan antarmuka React dengan API film agar pengguna bisa mencari judul dan membandingkan film dari satu halaman. Setiap kartu menampilkan poster, tanggal rilis, dan rating.",
  },
];

export function Projects() {
  return (
    <section id="projects">
      <h2>
        Proyek portofolio<span>.</span>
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
                  "&hl=id"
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
                      ? "Tonton demo " + name
                      : storeId
                        ? name + " di Google Play"
                        : "Perbesar gambar " + name
                  }
                >
                  {storeId ? (
                    [1, 2, 3].map((n) => (
                      <div key={n}>
                        <Image
                          fill
                          sizes="(max-width:760px) 28vw, 128px"
                          src={`/assets/${file}-${n}.${extension}`}
                          alt={`Tampilan ${name} ${n}`}
                        />
                      </div>
                    ))
                  ) : (
                    <Image
                      fill
                      sizes="(max-width:760px) 89vw, 385px"
                      src={demoUrl ? "/assets/" + file + "." + extension : src}
                      alt={"Tampilan aplikasi " + name}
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
                        ? "Lihat demo " + name
                        : storeId
                          ? "Buka " + name + " di Google Play"
                          : "Lihat pratinjau " + name
                    }
                  >
                    {demoUrl ? (
                      <>
                        <Play /> Lihat demo
                      </>
                    ) : storeId ? (
                      <>
                        Google Play <ArrowUpRight />
                      </>
                    ) : (
                      <>
                        <Expand /> Lihat pratinjau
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
