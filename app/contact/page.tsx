// app/contact/page.tsx
"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import {
  Mail,
  Send,
  CheckCircle,
  AlertCircle,
  MapPin,
  Clock,
  Phone,
  Github,
  Linkedin,
  Twitter,
  Instagram,
  MessageCircle,
  Calendar,
  Download,
  ChevronDown,
  ExternalLink,
  Briefcase,
  DollarSign,
  FileText,
} from "lucide-react";

export default function Contact() {
  const [formStatus, setFormStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    budget: "",
    timeline: "",
    message: "",
  });

  // FAQ Data
  const faqs = [
    {
      question: "Berapa lama response time untuk inquiry?",
      answer:
        "Saya biasanya membalas email dalam 24 jam pada hari kerja. Untuk urgent matters, bisa hubungi via WhatsApp.",
    },
    {
      question: "Apakah tersedia untuk freelance projects?",
      answer:
        "Ya! Saya terbuka untuk freelance projects. Silakan jelaskan project Anda di form atau hubungi langsung untuk diskusi lebih lanjut.",
    },
    {
      question: "Layanan apa saja yang ditawarkan?",
      answer:
        "Saya fokus pada Web Development (React, Next.js), UI/UX Design, dan Full-stack Development. Cek portfolio saya untuk melihat past projects.",
    },
    {
      question: "Bagaimana proses kolaborasi dimulai?",
      answer:
        "Setelah Anda mengirim inquiry, kita akan schedule initial call untuk discuss requirements, timeline, dan budget. Kemudian saya akan kirim proposal detail.",
    },
  ];

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus("loading");

    try {
      // Ganti 'YOUR_FORM_ID' dengan ID Formspree Anda
      const response = await fetch("https://formspree.io/f/YOUR_FORM_ID", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setFormStatus("success");
        setShowSuccessModal(true);
        setFormData({
          name: "",
          email: "",
          subject: "",
          budget: "",
          timeline: "",
          message: "",
        });

        setTimeout(() => {
          setFormStatus("idle");
          setShowSuccessModal(false);
        }, 5000);
      } else {
        setFormStatus("error");
        setTimeout(() => setFormStatus("idle"), 5000);
      }
    } catch (error) {
      setFormStatus("error");
      setTimeout(() => setFormStatus("idle"), 5000);
    }
  };

  return (
    <>
      <Navbar />

      {/* Floating WhatsApp Button */}
      <a
        href="https://wa.me/6281234567890?text=Hi%20Farhan,%20saya%20tertarik%20untuk%20berkolaborasi!"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all duration-300 group"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute right-16 bg-gray-900 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
          Chat via WhatsApp
        </span>
      </a>

      {/* Success Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-green-500/50 rounded-2xl p-8 max-w-md w-full animate-scale-in">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-10 h-10 text-green-400" />
              </div>
              <h3 className="text-2xl font-bold text-white mb-2">
                Pesan Terkirim! 🎉
              </h3>
              <p className="text-gray-300 mb-6">
                Terima kasih sudah menghubungi! Saya akan membalas email Anda
                dalam 24 jam.
              </p>
              <div className="space-y-3">
                <button
                  onClick={() => setShowSuccessModal(false)}
                  className="w-full px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all"
                >
                  Tutup
                </button>
                <a
                  href="/"
                  className="block w-full px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-xl font-semibold transition-all text-center"
                >
                  Kembali ke Home
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <main className="min-h-screen px-6 py-20 bg-gradient-to-b from-gray-900 via-black to-gray-900">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-full mb-4">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-green-400 text-sm font-medium">
                Available for Work
              </span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
              Let's Work Together
            </h1>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              Punya project atau ide menarik? Saya siap untuk berkolaborasi dan
              mewujudkannya!
            </p>
          </div>

          {/* Quick Contact Methods */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <a
              href="mailto:farhanrizqi@example.com"
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-blue-500 rounded-xl p-4 transition-all duration-300 hover:scale-105 group"
            >
              <Mail className="w-8 h-8 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-white font-semibold text-sm">Email</p>
              <p className="text-gray-400 text-xs">Quick response</p>
            </a>

            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-green-500 rounded-xl p-4 transition-all duration-300 hover:scale-105 group"
            >
              <MessageCircle className="w-8 h-8 text-green-400 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-white font-semibold text-sm">WhatsApp</p>
              <p className="text-gray-400 text-xs">Instant chat</p>
            </a>

            <a
              href="https://linkedin.com/in/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-blue-400 rounded-xl p-4 transition-all duration-300 hover:scale-105 group"
            >
              <Linkedin className="w-8 h-8 text-blue-400 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-white font-semibold text-sm">LinkedIn</p>
              <p className="text-gray-400 text-xs">Professional</p>
            </a>

            <a
              href="https://calendly.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 hover:border-purple-500 rounded-xl p-4 transition-all duration-300 hover:scale-105 group"
            >
              <Calendar className="w-8 h-8 text-purple-400 mb-2 group-hover:scale-110 transition-transform" />
              <p className="text-white font-semibold text-sm">Schedule Call</p>
              <p className="text-gray-400 text-xs">Book meeting</p>
            </a>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Column - Contact Info & Socials */}
            <div className="space-y-6">
              {/* Contact Info */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Informasi Kontak
                </h3>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Mail className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Email</p>
                      <a
                        href="mailto:farhanrizqi@example.com"
                        className="text-gray-200 hover:text-blue-400 transition-colors"
                      >
                        farhanrizqi10@gmail.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Phone className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">WhatsApp</p>
                      <a
                        href="https://wa.me/62895611915258"
                        className="text-gray-200 hover:text-green-400 transition-colors"
                      >
                        +62 895-6119-15258
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center mt-0.5 flex-shrink-0">
                      <MapPin className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Lokasi</p>
                      <p className="text-gray-200">Medan, North Sumatra, ID</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gray-700 rounded-lg flex items-center justify-center mt-0.5 flex-shrink-0">
                      <Clock className="w-5 h-5 text-gray-300" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-400">Response Time</p>
                      <p className="text-gray-200">Within 24 hours</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Media Links */}
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4">
                  Connect With Me
                </h3>

                <div className="grid grid-cols-2 gap-3">
                  <a
                    href="https://github.com/farhanrizqii"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 bg-gray-700/50 hover:bg-gray-700 rounded-xl transition-all group"
                  >
                    <Github className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" />
                    <span className="text-gray-300 group-hover:text-white text-sm font-medium transition-colors">
                      GitHub
                    </span>
                    <ExternalLink className="w-3 h-3 text-gray-500 ml-auto" />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/farhan-rizqi-ma-ajid-b04838287/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 bg-gray-700/50 hover:bg-gray-700 rounded-xl transition-all group"
                  >
                    <Linkedin className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                    <span className="text-gray-300 group-hover:text-white text-sm font-medium transition-colors">
                      LinkedIn
                    </span>
                    <ExternalLink className="w-3 h-3 text-gray-500 ml-auto" />
                  </a>

                  <a
                    href="https://twitter.com/yourprofile"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 bg-gray-700/50 hover:bg-gray-700 rounded-xl transition-all group"
                  >
                    <Twitter className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                    <span className="text-gray-300 group-hover:text-white text-sm font-medium transition-colors">
                      Twitter
                    </span>
                    <ExternalLink className="w-3 h-3 text-gray-500 ml-auto" />
                  </a>

                  <a
                    href="https://www.instagram.com/farhannrizqi/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-3 bg-gray-700/50 hover:bg-gray-700 rounded-xl transition-all group"
                  >
                    <Instagram className="w-5 h-5 text-pink-400 group-hover:text-pink-300 transition-colors" />
                    <span className="text-gray-300 group-hover:text-white text-sm font-medium transition-colors">
                      Instagram
                    </span>
                    <ExternalLink className="w-3 h-3 text-gray-500 ml-auto" />
                  </a>
                </div>
              </div>

              {/* Download CV */}
              <a
                href="/cv/Farhan_Rizqi_Ma'ajid_CV.pdf"
                download
                className="block bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-2xl p-6 transition-all duration-300 hover:scale-105 group"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      Download CV
                    </h3>
                    <p className="text-blue-100 text-sm">Get my full resume</p>
                  </div>
                  <Download className="w-8 h-8 text-white group-hover:animate-bounce" />
                </div>
              </a>
            </div>

            {/* Right Column - Contact Form */}
            <div className="lg:col-span-2">
              <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
                    <Send className="w-6 h-6 text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-semibold text-white">
                      Send a Message
                    </h3>
                    <p className="text-sm text-gray-400">
                      Fill out the form below and I'll get back to you
                    </p>
                  </div>
                </div>

                {/* Error Message */}
                {formStatus === "error" && (
                  <div className="mb-6 p-4 bg-red-500/10 border border-red-500/50 rounded-xl flex items-center gap-3">
                    <AlertCircle className="w-5 h-5 text-red-400" />
                    <p className="text-red-400">
                      Terjadi kesalahan. Silakan coba lagi atau hubungi via
                      WhatsApp.
                    </p>
                  </div>
                )}

                <div className="space-y-5">
                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Nama Lengkap <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-gray-500"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Email <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all placeholder:text-gray-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Subject <span className="text-red-400">*</span>
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none cursor-pointer"
                    >
                      <option value="">Pilih topik...</option>
                      <option value="web-development">Web Development</option>
                      <option value="ui-ux-design">UI/UX Design</option>
                      <option value="fullstack">Full-stack Development</option>
                      <option value="consultation">Consultation</option>
                      <option value="collaboration">Collaboration</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div className="grid md:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="budget"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Budget Range{" "}
                        <span className="text-gray-500">(Optional)</span>
                      </label>
                      <select
                        id="budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none cursor-pointer"
                      >
                        <option value="">Select budget...</option>
                        <option value="<5jt">&lt; Rp 5 juta</option>
                        <option value="5-10jt">Rp 5-10 juta</option>
                        <option value="10-25jt">Rp 10-25 juta</option>
                        <option value="25-50jt">Rp 25-50 juta</option>
                        <option value=">50jt">&gt; Rp 50 juta</option>
                        <option value="discuss">Prefer to discuss</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="timeline"
                        className="block text-sm font-medium text-gray-300 mb-2"
                      >
                        Timeline{" "}
                        <span className="text-gray-500">(Optional)</span>
                      </label>
                      <select
                        id="timeline"
                        name="timeline"
                        value={formData.timeline}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all appearance-none cursor-pointer"
                      >
                        <option value="">Select timeline...</option>
                        <option value="urgent">Urgent (1-2 weeks)</option>
                        <option value="1-month">1 Month</option>
                        <option value="2-3-months">2-3 Months</option>
                        <option value="3+-months">3+ Months</option>
                        <option value="flexible">Flexible</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-300 mb-2"
                    >
                      Pesan <span className="text-red-400">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={6}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Ceritakan tentang project Anda, goals, dan apa yang ingin dicapai..."
                      className="w-full px-4 py-3 bg-gray-900/50 border border-gray-600 text-white rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all resize-none placeholder:text-gray-500"
                    ></textarea>
                  </div>

                  <button
                    type="button"
                    onClick={handleSubmit}
                    disabled={formStatus === "loading"}
                    className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {formStatus === "loading" ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        Mengirim Pesan...
                      </>
                    ) : (
                      <>
                        <Send className="w-5 h-5" />
                        Kirim Pesan
                      </>
                    )}
                  </button>

                  <p className="text-xs text-gray-500 text-center">
                    Dengan mengirim form ini, Anda setuju data akan diproses
                    sesuai Privacy Policy
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-12 bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl p-8">
            <h3 className="text-2xl font-semibold text-white mb-6">
              Frequently Asked Questions
            </h3>

            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-gray-900/50 border border-gray-700 rounded-xl overflow-hidden"
                >
                  <button
                    onClick={() =>
                      setExpandedFaq(expandedFaq === index ? null : index)
                    }
                    className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-800/50 transition-colors"
                  >
                    <span className="text-white font-medium pr-4">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform ${
                        expandedFaq === index ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {expandedFaq === index && (
                    <div className="px-6 py-4 border-t border-gray-700 bg-gray-900/30">
                      <p className="text-gray-300">{faq.answer}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-12 bg-gradient-to-r from-blue-600/20 via-purple-600/20 to-pink-600/20 border border-blue-500/30 rounded-2xl p-8 text-center">
            <h3 className="text-2xl font-bold text-white mb-2">
              Prefer a Quick Chat?
            </h3>
            <p className="text-gray-300 mb-6">
              Kalau lebih nyaman chat langsung, hubungi saya via WhatsApp atau
              schedule video call!
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="https://wa.me/62895611915258"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-700 text-white rounded-xl font-semibold transition-all hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                Chat on WhatsApp
              </a>
              <a
                href="https://calendly.com/yourprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-semibold transition-all hover:scale-105"
              >
                <Calendar className="w-5 h-5" />
                Schedule a Call
              </a>
            </div>
          </div>
        </div>
      </main>

      <style jsx>{`
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
