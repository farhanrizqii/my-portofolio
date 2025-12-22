// app/projects/page.tsx
"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import ProjectCard from "@/components/ProjectCard";
import {
  Code2,
  Brain,
  Palette,
  FolderOpen,
  Sparkles,
  ArrowRight,
} from "lucide-react";

type ProjectCategory = "All" | "Web Development" | "AI/ML" | "UI/UX Design";

const healthLongDesc = `
  <div class="space-y-6">
    <div>
      <p class="text-lg leading-relaxed">
        <strong>Health Report System</strong> adalah aplikasi berbasis web yang saya kembangkan sebagai salah satu indikator kerja selama magang sebagai <strong>Backend Developer</strong> di <strong>PT Siantar Codes Academy</strong> (program Maganghub Kemnaker).
      </p>
      <p class="mt-3 leading-relaxed">
        Aplikasi ini berfungsi sebagai solusi pencatatan dan pelaporan kesehatan masyarakat di tingkat desa/kelurahan — mulai dari data penduduk hingga riwayat dan layanan kesehatan.
      </p>
    </div>

    <div class="border-l-4 border-blue-500 pl-4 bg-gray-800/30 p-4 rounded">
      <p class="text-sm text-gray-400 italic">
        Project ini telah <strong>diserahkan langsung kepada perusahaan</strong> dan disiapkan sebagai <strong>produk internal yang siap dipasarkan</strong> melalui marketplace dan platform e-commerce milik perusahaan.
      </p>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-blue-400">✦</span> Fitur Utama
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Manajemen akun &amp; <em>role-based access</em> (Admin &amp; Petugas Kesehatan)</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span><strong>CRUD Data Master:</strong> Wilayah, Penduduk, Fasilitas Kesehatan, Kategori Penyakit, Kegiatan Posyandu</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span><strong>Pengolahan Data Transaksi:</strong> Imunisasi, Ibu Hamil, Riwayat Kesehatan, Laporan Kesehatan</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Dashboard interaktif dengan statistik kesehatan</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Ekspor data ke Excel</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Validasi backend lengkap + <em>soft deletes</em></span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Autentikasi &amp; verifikasi email menggunakan Laravel Breeze</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Relasi database kompleks yang telah dioptimalkan</span>
        </li>
      </ul>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-green-400">⚡</span> Peran Saya
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3">
          <span class="text-green-400 mt-1">•</span>
          <span>Merancang struktur database dan model menggunakan Laravel ORM</span>
        </li>
        <li class="flex gap-3">
          <span class="text-green-400 mt-1">•</span>
          <span>Mengembangkan seluruh modul backend (CRUD, validation, relasi, middleware role)</span>
        </li>
        <li class="flex gap-3">
          <span class="text-green-400 mt-1">•</span>
          <span>Mengintegrasikan fitur ekspor Excel untuk seluruh data master</span>
        </li>
        <li class="flex gap-3">
          <span class="text-green-400 mt-1">•</span>
          <span>Mengembangkan dashboard berbasis data <em>real-time</em></span>
        </li>
        <li class="flex gap-3">
          <span class="text-green-400 mt-1">•</span>
          <span>Menyusun dokumentasi backend dan mendemokan fitur ke perusahaan</span>
        </li>
      </ul>
    </div>

    <div class="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
      <h4 class="text-lg font-bold text-white mb-3">Tech Stack</h4>
      <p class="text-sm text-gray-300">
        Laravel, PHP 8+, MySQL, TailwindCSS, Alpine.js, Laravel Breeze, Maatwebsite Excel.
      </p>
    </div>
  </div>
`;

const ecommerceLongDesc = `
  <div class="space-y-6">
    <div>
      <p class="text-lg leading-relaxed">
        REST API untuk aplikasi e-commerce yang menangani seluruh flow transaksi online—dari autentikasi pengguna, manajemen produk, hingga proses checkout dan order.
      </p>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-blue-400">✦</span> Fitur Utama
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Autentikasi & autorisasi menggunakan JWT</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>CRUD Produk dengan kategori dan pencarian</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Keranjang belanja (Cart) & Wishlist</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Proses Order & Payment Gateway integration</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Admin panel untuk manajemen produk & order</span>
        </li>
      </ul>
    </div>

    <div class="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
      <h4 class="text-lg font-bold text-white mb-3">Tech Stack</h4>
      <p class="text-sm text-gray-300">
        Node.js, Express.js, MySQL, JWT, bcrypt.
      </p>
    </div>
  </div>
`;

const cmsLongDesc = `
  <div class="space-y-6">
    <div>
      <p class="text-lg leading-relaxed">
        Sistem pengelolaan konten (CMS) sederhana untuk mengelola produk dan artikel dengan admin panel yang intuitif.
      </p>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-blue-400">✦</span> Fitur Utama
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>CRUD untuk produk & artikel</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Admin authentication & authorization</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Rich text editor untuk konten artikel</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>Image upload & management</span>
        </li>
        <li class="flex gap-3">
          <span class="text-blue-400 mt-1">•</span>
          <span>SEO-friendly URL slugs</span>
        </li>
      </ul>
    </div>

    <div class="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
      <h4 class="text-lg font-bold text-white mb-3">Tech Stack</h4>
      <p class="text-sm text-gray-300">
        Next.js, React, SQLite, TailwindCSS.
      </p>
    </div>
  </div>
`;

const aiLongDesc = `
  <div class="space-y-6">
    <div>
      <p class="text-lg leading-relaxed">
        <strong>Smart Waste Management System</strong> adalah prototipe tempat sampah pintar (freelance project) yang saya kembangkan bersama tim — saya sebagai <strong>ML Engineer</strong> dan berkolaborasi langsung dengan teknisi IoT dari pihak client. Sistem menggabungkan <strong>Convolutional Neural Network (CNN)</strong> untuk klasifikasi citra sampah dan perangkat IoT (ESP32-CAM & ESP32) untuk pemilahan fisik dan pemantauan real-time.
      </p>
      <p class="mt-3 leading-relaxed">
        Alur kerjanya: ESP32-CAM menangkap foto sampah → gambar dikirim ke server Flask → model CNN mengklasifikasikan menjadi <em>Organik, Anorganik, Limbah Medis,</em> atau <em>B3</em> → hasil dikembalikan ke ESP32 untuk menggerakkan mekanisme servo. Semua status ditampilkan di dashboard <strong>Node-RED</strong>.
      </p>
    </div>

    <div class="border-l-4 border-purple-500 pl-4 bg-gray-800/30 p-4 rounded">
      <p class="text-sm text-gray-400 italic">
        Project ini dikerjakan sebagai pekerjaan <strong>freelance berbayar</strong> untuk client — saya menangani seluruh pipeline AI & integrasi software, sementara teknisi IoT menangani perakitan hardware dan mekanik pemilah.
      </p>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-purple-400">✦</span> Fitur Utama
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Klasifikasi citra 4 kelas (Organik, Anorganik, Medis, B3) menggunakan CNN.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Flask API untuk inference real-time dari ESP32-CAM.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Integrasi dengan ESP32 untuk mengendalikan <em>servo</em> pemilah fisik.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Monitoring kapasitas tong via sensor ultrasonik & dashboard Node-RED (MQTT).</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Indikator LED & buzzer untuk peringatan tong penuh.</span></li>
      </ul>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-green-400">⚡</span> Peran Saya
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span><strong>Membangun dan melatih model CNN</strong> (preprocessing, augmentasi, arsitektur, tuning) untuk mencapai akurasi >90% pada validation/test set.</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Menyediakan pipeline inference: <strong>Flask API</strong> yang menerima gambar dari ESP32-CAM dan mengembalikan prediksi secara real-time.</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Integrasi end-to-end antara model AI, ESP32, dan Node-RED (MQTT) untuk pemantauan dan kontrol otomatis.</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Bekerja kolaboratif dengan teknisi IoT client untuk memastikan kompatibilitas hardware-software dan deployment prototipe.</span></li>
      </ul>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-yellow-400">●</span> Hasil & Dampak
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3"><span class="text-yellow-400 mt-1">•</span><span>Model mencapai <strong>akurasi &gt;90%</strong> pada data validasi setelah serangkaian augmentasi dan tuning.</span></li>
        <li class="flex gap-3"><span class="text-yellow-400 mt-1">•</span><span>Sistem berjalan <strong>end-to-end</strong> — dari capture (ESP32-CAM) → inference (Flask) → aktuasi (servo) → monitoring (Node-RED).</span></li>
        <li class="flex gap-3"><span class="text-yellow-400 mt-1">•</span><span>Solusi ini dapat diadaptasi untuk fasilitas publik, institusi kesehatan, atau area kampus untuk meningkatkan efisiensi pemilahan sampah.</span></li>
      </ul>
    </div>

    <div class="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
      <h4 class="text-lg font-bold text-white mb-3">Tech Stack</h4>
      <p class="text-sm text-gray-300">
        TensorFlow/Keras, Python, Google Colab (GPU), Flask, ESP32-CAM / ESP32, MQTT, Node-RED, OpenCV, NumPy, Pandas.
      </p>
    </div>
  </div>
`;

const drowsinessLongDesc = `
  <div class="space-y-6">
    <div>
      <p class="text-lg leading-relaxed">
        <strong>Driver Drowsiness Detection System</strong> adalah proyek skripsi (Final Thesis) yang saya kembangkan untuk mendeteksi <em>kantuk pengemudi secara real-time</em> menggunakan pendekatan <strong>Computer Vision</strong> dan <strong>Deep Learning</strong> tanpa sensor tambahan.
      </p>
      <p class="mt-3 leading-relaxed">
        Sistem ini memanfaatkan <strong>Eye Aspect Ratio (EAR)</strong> untuk mendeteksi durasi penutupan mata, dikombinasikan dengan <strong>Convolutional Neural Network (CNN)</strong> untuk mengklasifikasikan kondisi mata (terbuka / tertutup) secara lebih akurat dan stabil.
      </p>
    </div>

    <div class="border-l-4 border-purple-500 pl-4 bg-gray-800/30 p-4 rounded">
      <p class="text-sm text-gray-400 italic">
        Proyek ini dikembangkan sebagai <strong>skripsi Sarjana Teknologi Informasi</strong> dan berfokus pada solusi <strong>non-invasif, real-time, dan low-cost</strong> untuk meningkatkan keselamatan berkendara.
      </p>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-purple-400">✦</span> Fitur Utama
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Deteksi wajah & mata secara <strong>real-time</strong> menggunakan OpenCV.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Perhitungan <strong>Eye Aspect Ratio (EAR)</strong> untuk mendeteksi penutupan mata.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Klasifikasi mata terbuka / tertutup menggunakan <strong>CNN</strong>.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Trigger peringatan (alarm) jika mata tertutup &lt; ambang EAR dalam beberapa frame berturut-turut.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Berjalan tanpa sensor fisiologis tambahan (kamera standar).</span></li>
      </ul>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-green-400">⚡</span> Peran Saya
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Merancang <strong>pipeline Computer Vision</strong> untuk deteksi wajah dan mata.</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Mengimplementasikan perhitungan <strong>EAR</strong> dan threshold berbasis frame.</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Membangun dan melatih <strong>model CNN</strong> (preprocessing, augmentasi, tuning).</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Mengintegrasikan model CNN dengan sistem deteksi real-time.</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Melakukan evaluasi model (Accuracy, Precision, Recall, F1-score).</span></li>
      </ul>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-yellow-400">●</span> Hasil & Evaluasi
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3"><span class="text-yellow-400 mt-1">•</span><span>Model CNN mencapai <strong>akurasi tinggi</strong> pada klasifikasi mata terbuka & tertutup.</span></li>
        <li class="flex gap-3"><span class="text-yellow-400 mt-1">•</span><span>Sistem mampu mendeteksi kantuk secara <strong>real-time</strong> dengan respons cepat.</span></li>
        <li class="flex gap-3"><span class="text-yellow-400 mt-1">•</span><span>Solusi bersifat <strong>non-invasif</strong> dan dapat diintegrasikan ke berbagai platform.</span></li>
      </ul>
    </div>

    <div class="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
      <h4 class="text-lg font-bold text-white mb-3">Tech Stack</h4>
      <p class="text-sm text-gray-300">
        Python, OpenCV, TensorFlow/Keras, CNN, NumPy, Flask (prototype), Tkinter, Computer Vision.
      </p>
    </div>
  </div>
`;

const mentalHealthChatbotLongDesc = `
  <div class="space-y-6">
    <div>
      <p class="text-lg leading-relaxed">
        <strong>Sahabatmu.ai</strong> adalah proyek <strong>AI Mental Health Chatbot</strong> yang dikembangkan secara tim dalam program
        <strong>Advanced Artificial Intelligence (IBM / Infinite Learning)</strong>. Proyek ini bertujuan untuk menyediakan
        <em>dukungan kesehatan mental yang mudah diakses, anonim, dan tersedia 24/7</em> melalui pendekatan
        <strong>Natural Language Processing (NLP)</strong> dan <strong>Machine Learning</strong>.
      </p>
      <p class="mt-3 leading-relaxed">
        Chatbot dirancang untuk merespons percakapan seputar kecemasan, stres, dan kesehatan mental secara empatik,
        sekaligus membantu memberikan dukungan awal dan edukasi tanpa menggantikan peran profesional kesehatan.
      </p>
    </div>

    <div class="border-l-4 border-purple-500 pl-4 bg-gray-800/30 p-4 rounded">
      <p class="text-sm text-gray-400 italic">
        Proyek ini menargetkan permasalahan nyata: keterbatasan akses layanan kesehatan mental, stigma sosial,
        serta kebutuhan akan solusi digital yang bersifat <strong>low-cost, scalable, dan non-invasif</strong>.
      </p>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-purple-400">✦</span> Fitur Utama
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>AI chatbot berbasis NLP untuk percakapan kesehatan mental.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Respons empatik berbasis pola dan klasifikasi intent.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Mendukung Bahasa Indonesia melalui preprocessing dan translasi dataset.</span></li>
        <li class="flex gap-3"><span class="text-purple-400 mt-1">•</span><span>Dapat diakses kapan saja melalui antarmuka chatbot berbasis web.</span></li>
      </ul>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-green-400">⚡</span> Peran Saya (AI / ML Engineer)
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Melakukan <strong>NLP preprocessing</strong> (tokenization, lemmatization, encoding) pada dataset percakapan kesehatan mental.</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Membangun dan melatih <strong>model Machine Learning (MLP)</strong> menggunakan TensorFlow & Keras.</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Melakukan evaluasi performa model (accuracy & loss) untuk memastikan stabilitas prediksi.</span></li>
        <li class="flex gap-3"><span class="text-green-400 mt-1">•</span><span>Berkolaborasi dalam integrasi model AI ke sistem chatbot berbasis web.</span></li>
      </ul>
    </div>

    <div>
      <h4 class="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span class="text-yellow-400">●</span> Hasil & Evaluasi
      </h4>
      <ul class="space-y-2 list-none">
        <li class="flex gap-3"><span class="text-yellow-400 mt-1">•</span><span>Model mencapai <strong>akurasi ±88%</strong> pada data pelatihan.</span></li>
        <li class="flex gap-3"><span class="text-yellow-400 mt-1">•</span><span>Chatbot mampu memberikan respons relevan dan kontekstual pada skenario kesehatan mental umum.</span></li>
        <li class="flex gap-3"><span class="text-yellow-400 mt-1">•</span><span>Model berhasil dideploy dan diuji pada lingkungan cloud (IBM Cloud).</span></li>
      </ul>
    </div>

    <div class="bg-gray-800/50 p-4 rounded-lg border border-gray-700">
      <h4 class="text-lg font-bold text-white mb-3">Tech Stack</h4>
      <p class="text-sm text-gray-300">
        Python, TensorFlow/Keras, Scikit-learn, NLP (NLTK), Machine Learning (MLP),
        IBM Cloud, Watson Machine Learning, JSON Dataset.
      </p>
    </div>
  </div>
`;

// DATA PROJECTS
const projects = [
  {
    title: "Health Report System",
    desc: "Sistem pelaporan kesehatan masyarakat (Laravel) — backend, CRUD, dashboard, export.",
    tech: "Laravel, PHP 8+, MySQL, TailwindCSS, Alpine.js, Maatwebsite Excel",
    img: "/images/Frame 53 (2).png",
    repo: "https://github.com/farhanrizqii/Aplikasi-Pelaporan-Kesehatan-Masyarakat-SehatKu",
    live: "#",
    longDesc: healthLongDesc,
    category: "Web Development",
  },
  {
    title: "Smart Waste Management System",
    desc: "Sistem IoT + CNN untuk klasifikasi dan pemilahan sampah otomatis (Organik, Anorganik, Medis, B3).",
    tech: "TensorFlow, Flask, ESP32-CAM, MQTT, Node-RED",
    img: "/images/Frame 54 (1).png",
    repo: "https://github.com/farhanrizqii/SMART-WASTE-MANAGEMENT-SYSTEM.git",
    live: "#",
    longDesc: aiLongDesc,
    category: "AI/ML",
  },
  {
    title: "Driver Drowsiness Detection System",
    desc: "Sistem deteksi kantuk pengemudi berbasis Computer Vision & CNN (Final Thesis).",
    tech: "Python, OpenCV, CNN, TensorFlow/Keras, Computer Vision",
    img: "/images/Frame 55.png", // bisa placeholder dulu
    repo: "https://github.com/farhanrizqii/driver-drowsiness-detection", // opsional
    live: "#",
    longDesc: drowsinessLongDesc,
    category: "AI/ML",
  },
  {
    title: "Mental Health AI Chatbot",
    desc: "AI chatbot berbasis NLP & Machine Learning untuk dukungan kesehatan mental (Team Project).",
    tech: "Python, TensorFlow, NLP, Machine Learning, IBM Cloud",
    img: "/images/Frame 56.png", // bisa placeholder dulu
    repo: "https://github.com/farhanrizqii/IBM-Academy-Advance-AI---Massive-Project",
    live: "#",
    longDesc: mentalHealthChatbotLongDesc,
    category: "AI/ML",
  },
];

export default function Projects() {
  const [activeCategory, setActiveCategory] =
    React.useState<ProjectCategory>("All");

  const categories: {
    name: ProjectCategory;
    icon: React.ReactNode;
    color: string;
  }[] = [
    {
      name: "All",
      icon: <FolderOpen className="w-5 h-5" />,
      color: "from-gray-600 to-gray-700",
    },
    {
      name: "Web Development",
      icon: <Code2 className="w-5 h-5" />,
      color: "from-blue-600 to-cyan-600",
    },
    {
      name: "AI/ML",
      icon: <Brain className="w-5 h-5" />,
      color: "from-purple-600 to-pink-600",
    },
    {
      name: "UI/UX Design",
      icon: <Palette className="w-5 h-5" />,
      color: "from-orange-600 to-red-600",
    },
  ];

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const getCategoryCount = (category: ProjectCategory) => {
    if (category === "All") return projects.length;
    return projects.filter((p) => p.category === category).length;
  };

  const activeTab = categories.find((c) => c.name === activeCategory);

  return (
    <>
      <Navbar />
      <main className="min-h-screen px-6 py-20 bg-gradient-to-b from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-4">
              <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
              <span className="text-blue-400 text-sm font-medium">
                Portfolio Showcase
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              My Projects
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
              Beberapa proyek yang saya kerjakan — dari backend development, API
              integration, hingga full-stack web application.
            </p>
          </div>

          {/* Category Filter */}
          <div className="mb-12">
            <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-blue-400" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-white">
                      Filter by Category
                    </h2>
                    <p className="text-sm text-gray-400">
                      Pilih kategori untuk melihat proyek spesifik
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 bg-blue-500/10 border border-blue-500/30 rounded-full">
                  <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
                  <span className="text-sm font-medium text-blue-400">
                    {filteredProjects.length}{" "}
                    {filteredProjects.length === 1 ? "Project" : "Projects"}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {categories.map((category) => {
                  const isActive = activeCategory === category.name;
                  const count = getCategoryCount(category.name);

                  return (
                    <button
                      key={category.name}
                      onClick={() => setActiveCategory(category.name)}
                      className={`group relative px-5 py-4 rounded-xl font-medium transition-all duration-300 ${
                        isActive
                          ? "bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-2 border-blue-500/50 shadow-lg shadow-blue-500/20"
                          : "bg-gray-900/50 border border-gray-700 hover:border-gray-600 hover:bg-gray-800/50"
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2.5">
                        <div
                          className={`${
                            isActive
                              ? "text-blue-400 scale-110"
                              : "text-gray-400 group-hover:text-gray-300"
                          } transition-all duration-300`}
                        >
                          {category.icon}
                        </div>
                        <span
                          className={`text-sm font-medium ${
                            isActive
                              ? "text-white"
                              : "text-gray-300 group-hover:text-white"
                          } transition-colors text-center`}
                        >
                          {category.name}
                        </span>
                        <span
                          className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                            isActive
                              ? "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                              : "bg-gray-800 text-gray-400 border border-gray-700"
                          }`}
                        >
                          {count}
                        </span>
                      </div>

                      {isActive && (
                        <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-blue-500/10 to-purple-500/10 blur-xl -z-10"></div>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Projects Grid */}
          <div className="relative">
            {filteredProjects.length > 0 ? (
              <>
                <div className="flex items-center gap-4 mb-8 p-5 bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-gray-700 rounded-2xl">
                  <div
                    className={`w-12 h-12 bg-gradient-to-br ${activeTab?.color} rounded-xl flex items-center justify-center shadow-lg flex-shrink-0`}
                  >
                    {activeTab?.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white">
                      {activeCategory}
                    </h3>
                    <p className="text-sm text-gray-400">
                      {filteredProjects.length}{" "}
                      {filteredProjects.length === 1 ? "project" : "projects"}{" "}
                      tersedia untuk kategori ini
                    </p>
                  </div>
                  <div className="hidden sm:block w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>

                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredProjects.map((project, idx) => (
                    <ProjectCard key={`${project.title}-${idx}`} {...project} />
                  ))}
                </div>
              </>
            ) : (
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-16 text-center shadow-lg">
                <div className="inline-block mb-6">
                  <div className="w-24 h-24 bg-gray-800 rounded-2xl flex items-center justify-center">
                    <span className="text-6xl opacity-30">📭</span>
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-3">
                  Belum Ada Proyek
                </h3>
                <p className="text-gray-400 max-w-md mx-auto leading-relaxed">
                  Proyek untuk kategori{" "}
                  <span className="text-blue-400 font-semibold">
                    {activeCategory}
                  </span>{" "}
                  sedang dalam pengembangan. Stay tuned!
                </p>
              </div>
            )}
          </div>

          {/* Call to Action */}
          <div className="mt-16 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 border border-blue-500/30 rounded-2xl p-8 text-center shadow-xl">
            <div className="inline-block mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto shadow-lg shadow-purple-500/50">
                <span className="text-3xl">💼</span>
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-3">
              Tertarik Berkolaborasi?
            </h2>
            <p className="text-gray-300 leading-relaxed text-lg mb-6 max-w-2xl mx-auto">
              Saya terbuka untuk peluang kerja, proyek freelance, atau
              kolaborasi menarik lainnya. Mari diskusikan ide Anda!
            </p>
            <div className="flex flex-wrap gap-4justify-center">
              <a
                href="/contact"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-purple-500/50"
              >
                <span>Hubungi Saya</span>
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/farhanrizqii"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
                View on GitHub
              </a>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
