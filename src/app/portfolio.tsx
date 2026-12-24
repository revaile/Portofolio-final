import { Projects } from "./projects";
import { Experience } from "./experience";
import Image from "next/image";
import {
  ArrowUpRight,
  MapPin,
  ArrowUp,
  Smartphone,
  Layers,
  BrainCircuit,
} from "lucide-react";
import { Header, Contact } from "./controls";
const stack = [
  ["Flutter", "flutter"],
  ["Dart", "dart"],
  ["Laravel", "laravel"],
  ["React", "react"],
  ["Next.js", "next"],
  ["Appwrite", "appwrite"],
  ["Firebase", "firebase"],
  ["KMP", "kmp"],
  ["Machine Learning", "ml"],
  ["Golang", "go"],
];
function Hero({ en }: { en: boolean }) {
  return (
    <section id="home">
      <div className="hero">
        <div>
          <h1>
            Full-Stack Developer &amp; Mobile Engineer{" "}
            <span>| Machine Learning Engineer</span>
          </h1>
          <p>
            {en ? "Hi, I'm" : "Halo, saya"} <strong>Ade Ripaldi Nuralim</strong>
            {en
              ? ". I build mobile apps, web applications, and AI solutions that help people solve everyday problems. I currently work at "
              : ". Saya membangun aplikasi mobile, web, dan solusi berbasis AI yang membantu menyelesaikan permasalahan nyata. Saat ini saya bekerja di "}
            <strong>Duluin Group</strong>.
          </p>
          <div className="actions">
            <a className="pill primary" href="#projects">
              {en ? "View projects" : "Lihat proyek"}
            </a>
            <a href="https://github.com/revaile">
              GitHub <ArrowUpRight />
            </a>
          </div>
        </div>
        <figure>
          <Image
            priority
            width={700}
            height={790}
            src="/assets/person3.jpg"
            alt={en ? "Ade Ripaldi at the beach" : "Ade Ripaldi di tepi pantai"}
          />
          <figcaption>
            <MapPin /> Bandung, Indonesia
          </figcaption>
        </figure>
      </div>
      <div className="stats">
        <div>
          <b>{en ? "2.5 years" : "2,5 tahun"}</b> Mobile Development
        </div>
        <div>
          <b>{en ? "1 year" : "1 tahun"}</b> Full-Stack Development
        </div>
        <div>
          <b>{en ? "1.6 years" : "1,6 tahun"}</b> Machine Learning
        </div>
        <div>
          <b>
            {en ? "50,000" : "50.000"}
            <span>+</span>
          </b>{" "}
          {en ? "Users reached" : "Pengguna terjangkau"}
        </div>
      </div>
    </section>
  );
}
function TechnologySlider({ en }: { en: boolean }) {
  return (
    <div
      className="stack"
      tabIndex={0}
      role="region"
      aria-label={en ? "Technologies" : "Teknologi"}
    >
      {[0, 1].map((copy) => (
        <ul key={copy} aria-hidden={copy === 1}>
          {stack.map(([name, file]) => (
            <li key={file}>
              {file === "next" ? (
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <circle cx="16" cy="16" r="16" fill="currentColor" />
                  <path
                    d="M10 23V9h1l14 19M22 9v11"
                    fill="none"
                    stroke="var(--bg)"
                    strokeWidth="2.4"
                  />
                </svg>
              ) : file === "ml" ? (
                <BrainCircuit aria-hidden="true" color="#9865ee" />
              ) : file === "go" ? (
                <svg viewBox="0 0 48 32" aria-hidden="true">
                  <text
                    x="1"
                    y="25"
                    fill="#00add8"
                    fontSize="25"
                    fontWeight="900"
                    fontStyle="italic"
                    letterSpacing="-2"
                  >
                    GO
                  </text>
                </svg>
              ) : file === "kmp" ? (
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <path fill="#8461ff" d="M2 8 16 0l14 8-14 8z" />
                  <path fill="#c33ddb" d="M2 8l14 8v16L2 24z" />
                  <path fill="#5966f9" d="M16 16 30 8v16l-14 8z" />
                  <path fill="white" d="M11 9h10l-5 6 5 7H11z" />
                </svg>
              ) : (
                <Image
                  src={"/assets/" + file + ".png"}
                  width={36}
                  height={36}
                  alt=""
                />
              )}
              {name}
            </li>
          ))}
        </ul>
      ))}
    </div>
  );
}

function Skills({ en }: { en: boolean }) {
  const skillCards = [
    {
      title: "Mobile",
      icon: Smartphone,
      groups: {
        [en ? "App development" : "Pengembangan aplikasi"]: [
          "Flutter",
          "Dart",
          "Kotlin Multiplatform (KMP)",
        ],
        [en
          ? "Architecture & state management"
          : "Arsitektur & state management"]: [
          "Clean Architecture",
          "BLoC",
          "GetX",
          "Provider",
        ],
        [en ? "Release & integration" : "Rilis & integrasi"]: [
          "Shorebird",
          "Google Play Console",
          "Firebase Crashlytics",
          "Firebase Cloud Messaging (FCM)",
        ],
      },
    },
    {
      title: "Full-Stack",
      icon: Layers,
      groups: {
        Frontend: ["Next.js", "React", "Tailwind CSS"],
        "Backend & API": ["Go (Golang)", "Laravel", "FastAPI", "REST API"],
        [en ? "Data & backend services" : "Data & layanan backend"]: [
          "PostgreSQL",
          "Appwrite",
        ],
      },
    },
    {
      title: "Machine Learning",
      icon: BrainCircuit,
      groups: {
        [en ? "Languages & libraries" : "Bahasa & library"]: [
          "Python",
          "TensorFlow",
          "Keras",
          "scikit-learn",
          "NumPy",
          "pandas",
          "Matplotlib",
          "Seaborn",
        ],
        "Computer vision": [
          "YOLOv12",
          "PaddleOCR",
          "MiVOLO",
          "CNN",
          en ? "face detection" : "deteksi wajah",
          "liveness detection",
        ],
        [en ? "Methods & applications" : "Metode & penerapan"]: [
          en ? "Movie recommendation systems" : "Sistem rekomendasi film",
          en ? "classification" : "klasifikasi",
          en ? "regression" : "regresi",
          "clustering",
          "NLP",
          en ? "sentiment analysis" : "analisis sentimen",
          "ETL",
          "MLOps",
        ],
      },
    },
  ] as const;

  return (
    <section id="skills">
      <h2>
        {en ? "Technical skills" : "Keahlian teknis"}
        <span>.</span>
      </h2>
      <div className="skills">
        {skillCards.map(({ title, icon: Icon, groups }) => (
          <div key={title} className="skill-card">
            <h3>
              <Icon aria-hidden="true" />
              {title}
            </h3>
            {Object.entries(groups).map(([label, items]) => (
              <div key={label}>
                <h4>{label}</h4>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
export default function Portfolio({ en }: { en: boolean }) {
  return (
    <>
      <Header en={en} />
      <main className="wrap">
        <Hero en={en} />
        <TechnologySlider en={en} />
        <Experience en={en} />
        <Projects en={en} />
        <Skills en={en} />
        <Contact en={en} />
        <footer>
          © {new Date().getFullYear()} Ade Ripaldi Nuralim
          <a href="#home">
            {en ? "Back to top" : "Kembali ke atas"} <ArrowUp />
          </a>
        </footer>
      </main>
    </>
  );
}
