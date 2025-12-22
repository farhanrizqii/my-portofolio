// components/ProfileCard.tsx
"use client";
import Image from "next/image";

export default function ProfileCard() {
  return (
    <div className="relative group">
      {/* Glow effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 via-purple-600/20 to-pink-600/20 rounded-2xl blur-2xl group-hover:blur-3xl transition-all duration-500"></div>

      {/* Main card */}
      <div className="relative bg-gray-900/80 backdrop-blur-xl border border-gray-700/50 rounded-2xl p-6 shadow-2xl hover:border-gray-600/50 transition-all duration-300">
        {/* Profile Image with animated border */}
        <div className="relative mx-auto w-32 h-32 mb-4">
          {/* Animated gradient border */}
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-[3px] animate-pulse">
            <div className="w-full h-full rounded-full bg-gray-900"></div>
          </div>

          {/* Image container */}
          <div className="absolute inset-[3px] rounded-full overflow-hidden ring-2 ring-gray-800 group-hover:ring-gray-700 transition-all">
            <Image
              src="/images/profile.jpg"
              alt="Foto Farhan"
              fill
              style={{ objectFit: "cover" }}
              className="group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>

        {/* Content */}
        <div className="text-center space-y-3">
          <div>
            <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent mb-1">
              Farhan Rizqi Ma'ajid
            </h3>
            <div className="h-0.5 w-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mx-auto mb-3"></div>
          </div>

          <div className="bg-gray-800/50 rounded-lg p-3 backdrop-blur-sm border border-gray-700/30">
            <p className="text-sm text-gray-400 leading-relaxed">
              Multidisciplinary Software Engineer
            </p>
            <p className="text-xs text-gray-500 mt-1">
              Web Development, UI/UX, AI/ML, Computer Vision{" "}
            </p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col w-full gap-3 mt-6">
          <a
            className="group/btn relative overflow-hidden w-full px-4 py-3 text-center text-sm font-semibold rounded-lg transition-all duration-300"
            href="/cv/Farhan_Rizqi_Maajid_CV.pdf"
            download="Farhan_Rizqi_Maajid_CV.pdf"
            rel="noreferrer"
          >
            {/* Button gradient background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-100 group-hover/btn:opacity-90 transition-opacity"></div>

            {/* Button shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>

            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Download CV
            </span>
          </a>

          <a
            className="group/btn relative overflow-hidden w-full px-4 py-3 text-center text-sm font-semibold rounded-lg border border-gray-600 hover:border-gray-500 bg-gray-800/50 hover:bg-gray-800 transition-all duration-300"
            href="https://github.com/farhanrz88"
            target="_blank"
            rel="noreferrer"
          >
            {/* Button shine effect */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>

            <span className="relative z-10 flex items-center justify-center gap-2">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path
                  fillRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                  clipRule="evenodd"
                />
              </svg>
              GitHub
            </span>
          </a>
        </div>

        {/* Status badge */}
        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          Available for opportunities
        </div>
      </div>
    </div>
  );
}
