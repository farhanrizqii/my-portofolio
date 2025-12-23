// app/about/page.tsx
import Navbar from "@/components/Navbar";
import ProfileCard from "@/components/ProfileCard";
import { Sparkles, Zap, Rocket, Target, FileText } from "lucide-react";

export default function About() {
  const workingPrinciples = [
    "Multidisiplin, cepat memahami konteks teknis.",
    "Detail oriented & terbiasa menulis dokumentasi teknis.",
    "Terbiasa menyelesaikan tugas berdasarkan kebutuhan nyata proyek atau pengguna.",
    "Kolaboratif dan nyaman bekerja secara remote maupun mandiri.",
  ];

  const expertiseAreas = [
    {
      title: "Back-End Development",
      icon: "◆",
      color: "green",
      description:
        "Berpengalaman mengembangkan backend selama magang sebagai Back-End Developer di PT Siantar Codes Academy, mencakup pembangunan REST API, integrasi database, dan perbaikan alur sistem untuk kebutuhan e-commerce dan dashboard internal. Teknologi yang digunakan meliputi Laravel/PHP, Eloquent ORM, MySQL, Migration/Seeder, Middleware, serta API testing dengan Postman. Juga memanfaatkan Node.js & Express untuk kebutuhan API tambahan dan proses data sederhana.",
    },
    {
      title: "AI & Machine Learning",
      icon: "◆",
      color: "purple",
      description:
        "Menerapkan machine learning untuk menyelesaikan tantangan analisis data, klasifikasi, dan pengenalan pola melalui program Studi Independen IBM Academy, penelitian skripsi, dan proyek mandiri Smart Waste Management. Teknologi dan pendekatan yang dikuasai mencakup Python, NumPy, Pandas, scikit-learn, data preprocessing, training/evaluation, serta penggunaan model supervised dan unsupervised. Implementasi model dilakukan pada kasus nyata seperti deteksi kantuk dan klasifikasi objek.",
    },
    {
      title: "Computer Vision",
      icon: "◆",
      color: "blue",
      description:
        "Mengembangkan solusi vision berbasis CNN dan OpenCV dalam proyek skripsi dan sistem Smart Waste Management. Fokus pada pemrosesan citra real-time, klasifikasi objek, dan analisis visual untuk membantu automasi sederhana. Menggunakan OpenCV (filtering, thresholding, segmentation), basic CNN, image preprocessing, serta eksperimen pengenalan citra yang diterapkan langsung pada data dan kebutuhan lapangan.",
    },
    {
      title: "UI/UX & Frontend",
      icon: "◆",
      color: "pink",
      description:
        "Berpengalaman merancang antarmuka dan alur pengguna melalui proyek magang di Divisi IT & Database, pengembangan dashboard di Siantar Codes Academy, serta mengikuti UI/UX Design Workshop Infinite Learning Indonesia untuk memperkuat kompetensi desain. Menggunakan Figma untuk wireframe, prototype, dan design system, serta Next.js, Tailwind CSS, dan JavaScript untuk mengimplementasikan UI yang responsif, bersih, dan selaras dengan kebutuhan backend maupun alur penggunaan.",
    },
  ];

  return (
    <>
      <Navbar />

      <main className="min-h-screen px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 lg:pt-32 pb-16 sm:pb-20 max-w-7xl mx-auto">
        {/* Header Section */}
        <section className="mb-12 sm:mb-16">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-blue-400" />
              <span className="text-blue-400 text-sm font-medium">
                About Me
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent px-4">
              Tentang Saya
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto px-4 leading-relaxed">
              Profil singkat yang menjelaskan keahlian lintas-disiplin saya.
              Fokus pada solusi praktis, desain yang berguna, dan penerapan
              model AI untuk fitur yang berdampak.
            </p>
          </div>
        </section>

        {/* Grid Layout: ProfileCard & Content */}
        <section className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-10 items-start">
          {/* Left Column: Profile Card - Sticky */}
          <div className="lg:col-span-1 lg:sticky lg:top-24">
            <ProfileCard />
          </div>

          {/* Right Column: Main Content */}
          <div className="lg:col-span-3 space-y-8 sm:space-y-10">
            {/* Summary Section */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl group-hover:blur-2xl transition-all duration-300" />
              <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="text-gray-300 leading-relaxed space-y-4 sm:space-y-5 text-sm sm:text-base">
                  <p className="text-base sm:text-lg">
                    Saya adalah seorang lulusan{" "}
                    <span className="text-white font-semibold">
                      Teknologi Informasi
                    </span>{" "}
                    dengan kompetensi multidisiplin yang mencakup{" "}
                    <span className="text-white font-semibold">
                      Artificial Intelligence, Machine Learning, Computer
                      Vision, UI/UX Design, dan Web Development
                    </span>
                    . Latar belakang saya mencakup pengalaman studi independen,
                    magang, proyek riset, serta berbagai sertifikasi profesional
                    di bidang teknologi.
                  </p>
                  <p>
                    Pada area{" "}
                    <span className="text-white font-semibold">
                      AI dan Machine Learning
                    </span>
                    , saya pernah mengembangkan beberapa model seperti CNN untuk
                    klasifikasi sampah dengan akurasi &gt;90%, NLP chatbot untuk
                    deteksi dini kesehatan mental, serta sistem deteksi kantuk
                    real-time menggunakan Python dan OpenCV. Pengalaman ini
                    didukung oleh penggunaan teknologi seperti TensorFlow,
                    Keras, OpenCV, Google Colab, dan metodologi riset berbasis
                    kebutuhan pengguna.
                  </p>
                  <p>
                    Di sisi{" "}
                    <span className="text-white font-semibold">
                      Computer Vision
                    </span>
                    , saya terlibat dalam proyek riset seperti sistem deteksi
                    mata, image preprocessing, object classification, serta
                    integrasi model dengan perangkat IoT (ESP32 + Node-RED)
                    untuk pemantauan real-time pada solusi Smart Waste
                    Management.
                  </p>
                  <p>
                    Untuk{" "}
                    <span className="text-white font-semibold">
                      UI/UX Design
                    </span>
                    , saya memiliki pengalaman membuat prototipe aplikasi
                    nutrisi (NutriWise), mengikuti bootcamp UI/UX intensif,
                    melakukan UX research, dan merancang alur desain menggunakan
                    Figma, sejalan dengan dokumentasi portofolio kamu pada
                    workshop Infinite Learning Indonesia.
                  </p>
                  <p>
                    Sementara itu, pada bidang{" "}
                    <span className="text-white font-semibold">
                      Web Development
                    </span>
                    , saya mengembangkan backend menggunakan Laravel/PHP dan
                    Node.js &amp; Express, serta membangun antarmuka modern
                    menggunakan Next.js dan Tailwind CSS. Pada beberapa proyek
                    magang, saya juga terlibat dalam peningkatan UI/UX website
                    organisasi, optimalisasi database, serta pembuatan sistem
                    data management berbasis kebutuhan operasional.
                  </p>
                  <p>
                    Dengan kombinasi keahlian tersebut, saya mampu bekerja
                    lintas bidang — mulai dari perancangan desain, pengembangan
                    sistem backend dan frontend, hingga implementasi kecerdasan
                    buatan — untuk menghasilkan solusi yang{" "}
                    <span className="text-white font-semibold">
                      usable, scalable, dan berdampak nyata
                    </span>
                    .
                  </p>
                </div>
              </div>
            </div>

            {/* Expertise Areas */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-green-600/10 to-blue-600/10 rounded-2xl blur-xl" />
              <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6 sm:mb-8">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Zap className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    Bidang Keahlian Utama
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                  {expertiseAreas.map((area, idx) => (
                    <div
                      key={idx}
                      className={`group/card bg-gradient-to-br from-${area.color}-900/20 to-${area.color}-800/10 border border-${area.color}-700/30 rounded-xl p-4 sm:p-5 hover:border-${area.color}-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-${area.color}-500/10`}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div
                          className={`w-8 h-8 bg-${area.color}-500/20 rounded-lg flex items-center justify-center flex-shrink-0 mt-1`}
                        >
                          <span className={`text-${area.color}-400 text-lg`}>
                            {area.icon}
                          </span>
                        </div>
                        <h3 className="font-bold text-white text-base sm:text-lg">
                          {area.title}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed pl-0 sm:pl-11">
                        {area.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Working Principles */}
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-br from-yellow-600/10 to-orange-600/10 rounded-2xl blur-xl" />
              <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-yellow-500 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Rocket className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-white">
                    Cara Saya Bekerja
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {workingPrinciples.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-3 bg-gray-800/50 rounded-lg p-4 hover:bg-gray-800/70 transition-colors"
                    >
                      <div className="w-6 h-6 bg-green-500/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <span className="text-green-400 text-sm">✓</span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">
                        {item}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Career Goals */}
            <div className="relative group overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl blur-2xl opacity-20 group-hover:opacity-30 transition-opacity" />
              <div className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    Tujuan Karier
                  </h2>
                </div>
                <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                  Membangun solusi digital yang dapat menyelesaikan masalah
                  nyata dengan memadukan pengembangan web, pengolahan data, dan
                  teknologi kecerdasan buatan, untuk menghasilkan sistem yang
                  lebih efisien, cerdas, dan bermanfaat bagi pengguna.
                </p>
              </div>
            </div>

            {/* Summary Box */}
            <div className="relative bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-500/30 rounded-xl p-5 sm:p-6 backdrop-blur-sm">
              <div className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-blue-500 to-purple-500 rounded-l-xl" />
              <div className="flex items-start gap-3 sm:gap-4">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-blue-400" />
                </div>
                <div>
                  <h3 className="font-bold text-white mb-2 text-base sm:text-lg">
                    Ringkasan Singkat
                  </h3>
                  <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                    Lulusan Teknologi Informasi dengan kompetensi di
                    Laravel/PHP, Back-End Development, AI/ML, Computer Vision,
                    UI/UX Design, dan Web Development, serta berpengalaman
                    mengerjakan solusi digital untuk kebutuhan nyata dalam
                    proyek magang, penelitian, dan pengembangan mandiri.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
