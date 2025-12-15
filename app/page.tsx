"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  Code2,
  Sparkles,
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  Menu,
  X,
} from "lucide-react";

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/projects", label: "Projects" },
    { href: "/contact", label: "Contact" },
  ];

  const featuredProjects = [
    {
      title: "Health Report System",
      desc: "Sistem pelaporan kesehatan masyarakat berbasis Laravel dengan fitur CRUD lengkap, dashboard interaktif, dan export data.",
      tech: ["Laravel", "PHP 8+", "MySQL", "TailwindCSS"],
      gradient: "from-blue-600 to-cyan-600",
      link: "/projects",
    },
    {
      title: "Smart Waste Management",
      desc: "Sistem IoT + CNN untuk klasifikasi dan pemilahan sampah otomatis menggunakan ESP32-CAM dan Machine Learning.",
      tech: ["TensorFlow", "Flask", "ESP32-CAM", "MQTT"],
      gradient: "from-purple-600 to-pink-600",
      link: "/projects",
    },
    {
      title: "E-Commerce REST API",
      desc: "REST API untuk toko online dengan autentikasi JWT, manajemen produk, cart, dan payment gateway integration.",
      tech: ["Node.js", "Express.js", "MySQL", "JWT"],
      gradient: "from-green-600 to-emerald-600",
      link: "/projects",
    },
  ];

  const skills = [
    {
      name: "Back-End Dev",
      icon: "🔧",
      color: "from-green-500 to-emerald-500",
    },
    { name: "AI & ML", icon: "🤖", color: "from-purple-500 to-pink-500" },
    { name: "Computer Vision", icon: "👁️", color: "from-blue-500 to-cyan-500" },
    { name: "UI/UX Design", icon: "🎨", color: "from-orange-500 to-red-500" },
  ];

  return (
    <>
      {/* Navbar - Sesuai dengan komponen Navbar asli */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "backdrop-blur-xl bg-gray-900/95 border-b border-gray-700/50 shadow-2xl shadow-black/20"
            : "backdrop-blur-md bg-gray-900/70 border-b border-gray-800/30"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo/Brand */}
            <a href="/" className="group flex items-center gap-3 relative z-10">
              <div className="relative">
                {/* Animated gradient glow */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-xl blur-md opacity-70 group-hover:opacity-100 transition-all duration-300 animate-pulse"></div>

                {/* Logo badge */}
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 px-3 py-2 rounded-xl border border-gray-700 group-hover:border-gray-600 transition-all duration-300 shadow-lg">
                  <span className="font-black text-xl bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                    FR
                  </span>
                </div>
              </div>

              {/* Name with gradient on hover */}
              <div className="hidden sm:block">
                <span className="font-bold text-base lg:text-lg text-white group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300">
                  Farhan Rizqi Ma&apos;ajid
                </span>
              </div>
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => {
                const isActive = link.href === "/";
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    className="relative group px-4 py-2 rounded-xl transition-all duration-300"
                  >
                    {/* Active background with gradient */}
                    {isActive && (
                      <>
                        <span className="absolute inset-0 bg-gradient-to-br from-blue-600/30 via-purple-600/20 to-pink-600/20 rounded-xl"></span>
                        <span className="absolute inset-0 border border-blue-500/30 rounded-xl"></span>
                      </>
                    )}

                    {/* Hover effect */}
                    <span className="absolute inset-0 bg-gray-800/0 group-hover:bg-gray-800/60 rounded-xl transition-all duration-300"></span>

                    {/* Text */}
                    <span
                      className={`relative z-10 text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? "text-white"
                          : "text-gray-400 group-hover:text-white"
                      }`}
                    >
                      {link.label}
                    </span>

                    {/* Active dot indicator */}
                    {isActive && (
                      <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full shadow-lg shadow-blue-500/50"></span>
                    )}
                  </a>
                );
              })}
            </div>

            {/* CTA Button - Desktop */}
            <div className="hidden md:block">
              <a
                href="/contact"
                className="group relative inline-flex items-center gap-2 overflow-hidden px-5 py-2 rounded-lg font-semibold text-sm transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25"
              >
                {/* Animated gradient background */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600"></div>

                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>

                <span className="relative z-10 text-white">Hire Me</span>
                <svg
                  className="relative z-10 w-4 h-4 text-white group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden relative w-11 h-11 rounded-xl border border-gray-700/50 hover:border-gray-600 bg-gray-800/60 hover:bg-gray-800 backdrop-blur-sm transition-all duration-300 hover:scale-105"
              aria-label="Toggle menu"
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5">
                <span
                  className={`w-5 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transition-all duration-300 ${
                    isMenuOpen ? "rotate-45 translate-y-2" : ""
                  }`}
                ></span>
                <span
                  className={`w-5 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-300 ${
                    isMenuOpen ? "opacity-0" : ""
                  }`}
                ></span>
                <span
                  className={`w-5 h-0.5 bg-gradient-to-r from-pink-400 to-blue-400 rounded-full transition-all duration-300 ${
                    isMenuOpen ? "-rotate-45 -translate-y-2" : ""
                  }`}
                ></span>
              </div>
            </button>
          </div>

          {/* Mobile Navigation */}
          <div
            className={`md:hidden overflow-hidden transition-all duration-300 ${
              isMenuOpen
                ? "max-h-[32rem] opacity-100 mt-4"
                : "max-h-0 opacity-0"
            }`}
          >
            <div className="bg-gradient-to-br from-gray-900/95 to-gray-800/95 backdrop-blur-xl rounded-2xl border border-gray-700/50 p-4 space-y-2 shadow-2xl mb-4">
              {navLinks.map((link) => {
                const isActive = link.href === "/";
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600/30 via-purple-600/20 to-pink-600/20 text-white border border-blue-500/30 shadow-lg"
                        : "text-gray-400 hover:text-white hover:bg-gray-800/70 border border-transparent"
                    }`}
                  >
                    <span className="flex items-center justify-between">
                      {link.label}
                      {isActive && (
                        <span className="w-2 h-2 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></span>
                      )}
                    </span>
                  </a>
                );
              })}

              {/* Mobile CTA */}
              <a
                href="/contact"
                onClick={() => setIsMenuOpen(false)}
                className="group relative inline-flex items-center justify-center gap-2 w-full overflow-hidden px-4 py-3 mt-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:opacity-90 transition-all duration-300 shadow-lg"
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>

                <span className="relative z-10">Hire Me</span>
                <svg
                  className="relative z-10 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </nav>

      <main className="min-h-screen px-6 py-20 bg-gradient-to-b from-gray-900 via-black to-gray-900">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <section className="pt-20 pb-16 relative">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10 blur-3xl -z-10"></div>

            <div className="relative">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/30 rounded-full mb-6">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                <span className="text-blue-400 text-sm font-medium">
                  Available for opportunities
                </span>
              </div>

              {/* Main Heading */}
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                <span className="block text-white mb-2">Halo, saya</span>
                <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                  Farhan Rizqi 👋
                </span>
              </h1>

              {/* Subtitle */}
              <p className="text-xl md:text-2xl text-gray-400 leading-relaxed max-w-3xl mb-8">
                <span className="text-white font-semibold">
                  Back-End Developer
                </span>{" "}
                &{" "}
                <span className="text-white font-semibold">AI Enthusiast</span>{" "}
                yang membangun solusi digital dengan memadukan pengembangan web,
                data processing, dan teknologi kecerdasan buatan.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4 mb-12">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-purple-500/50"
                >
                  <span>Lihat Proyek</span>
                  <ArrowRight className="w-5 h-5" />
                </a>
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <Mail className="w-5 h-5" />
                  <span>Hubungi Saya</span>
                </a>
              </div>

              {/* Social Links */}
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-400">Connect with me:</span>
                <div className="flex gap-3">
                  {[
                    { icon: <Github className="w-5 h-5" />, href: "#" },
                    { icon: <Linkedin className="w-5 h-5" />, href: "#" },
                    { icon: <Mail className="w-5 h-5" />, href: "#" },
                  ].map((social, idx) => (
                    <a
                      key={idx}
                      href={social.href}
                      className="w-10 h-10 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 rounded-lg flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section className="mb-16">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-2xl blur-xl"></div>
              <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                    <Sparkles className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-3xl font-bold text-white">
                    Bidang Keahlian
                  </h2>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="group/card bg-gray-800/50 hover:bg-gray-800/70 border border-gray-700 hover:border-gray-600 rounded-xl p-5 transition-all duration-300 hover:scale-105"
                    >
                      <div className="text-3xl mb-3">{skill.icon}</div>
                      <h3 className="text-white font-semibold">{skill.name}</h3>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Featured Projects Section */}
          <section id="projects" className="mb-16">
            <div className="mb-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-full mb-4">
                <Code2 className="w-4 h-4 text-purple-400" />
                <span className="text-purple-400 text-sm font-medium">
                  Featured Work
                </span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
                Proyek Unggulan
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl">
                Beberapa proyek terbaik yang telah saya kerjakan — dari backend
                development hingga AI/ML implementation.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredProjects.map((project, idx) => (
                <div key={idx} className="relative group">
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-0 group-hover:opacity-10 rounded-2xl blur-xl transition-opacity duration-300`}
                  ></div>
                  <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 hover:border-gray-600 rounded-2xl p-6 shadow-xl hover:shadow-2xl transition-all duration-300 h-full flex flex-col">
                    {/* Gradient accent */}
                    <div
                      className={`w-12 h-1 bg-gradient-to-r ${project.gradient} rounded-full mb-4`}
                    ></div>

                    <h3 className="text-xl font-bold text-white mb-3">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 leading-relaxed mb-4 flex-grow">
                      {project.desc}
                    </p>

                    {/* Tech Stack */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech, techIdx) => (
                        <span
                          key={techIdx}
                          className="text-xs px-3 py-1 bg-gray-800 text-gray-300 rounded-full border border-gray-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Link */}
                    <a
                      href={project.link}
                      className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 font-medium transition-colors group/link"
                    >
                      <span>Lihat Detail</span>
                      <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* View All Projects Button */}
            <div className="mt-10 text-center">
              <a
                href="/projects"
                className="inline-flex items-center gap-2 px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
              >
                <span>Lihat Semua Proyek</span>
                <ExternalLink className="w-5 h-5" />
              </a>
            </div>
          </section>

          {/* CTA Section */}
          <section className="relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-2xl blur-2xl opacity-20"></div>
            <div className="relative bg-gradient-to-br from-gray-900 via-gray-900 to-gray-800 border border-gray-700 rounded-2xl p-10 md:p-12 shadow-2xl text-center">
              <div className="inline-block mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center mx-auto shadow-lg shadow-purple-500/50">
                  <span className="text-3xl">🚀</span>
                </div>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Mari Berkolaborasi!
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
                Saya terbuka untuk peluang kerja, proyek freelance, atau
                kolaborasi menarik. Mari diskusikan bagaimana kita bisa bekerja
                sama untuk mewujudkan ide Anda.
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a
                  href="/contact"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl hover:shadow-purple-500/50"
                >
                  <Mail className="w-5 h-5" />
                  <span>Hubungi Saya</span>
                </a>
                <a
                  href="#"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-gray-800 hover:bg-gray-700 border border-gray-700 hover:border-gray-600 text-white font-semibold rounded-xl transition-all duration-300 hover:scale-105"
                >
                  <Download className="w-5 h-5" />
                  <span>Download CV</span>
                </a>
              </div>
            </div>
          </section>
        </div>
      </main>
    </>
  );
}
