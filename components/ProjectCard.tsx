// components/ProjectCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  Github,
  ExternalLink,
  X,
  FileCode,
  Info,
  Sparkles,
} from "lucide-react";

type ProjectProps = {
  title: string;
  desc: string;
  tech?: string;
  img?: string;
  repo?: string;
  live?: string;
  longDesc?: string;
};

export default function ProjectCard({
  title,
  desc,
  tech,
  img,
  repo = "",
  live = "",
  longDesc,
}: ProjectProps) {
  const [open, setOpen] = useState(false);

  const safeTitle = title ?? "Untitled Project";
  const safeDesc = desc ?? "";
  const hasImg = typeof img === "string" && img.length > 0;
  const hasRepo = typeof repo === "string" && repo !== "#" && repo.length > 0;
  const hasLive = typeof live === "string" && live !== "#" && live.length > 0;

  return (
    <>
      <article
        className="group h-full"
        aria-labelledby={`project-${safeTitle}`}
      >
        <div className="relative h-full flex flex-col bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-blue-500/20 transition-all duration-300 hover:scale-[1.02] hover:border-blue-500/50">
          {hasImg ? (
            <div className="relative h-48 w-full overflow-hidden bg-gray-900">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-gray-900/90 z-10"></div>

              <Image
                src={img as string}
                alt={safeTitle}
                fill
                style={{ objectFit: "cover" }}
                className="group-hover:scale-110 transition-transform duration-500"
              />

              <div className="absolute top-4 right-4 z-20 flex gap-2">
                {hasRepo && (
                  <a
                    href={repo}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 bg-gray-900/90 backdrop-blur-sm border border-gray-700 rounded-xl flex items-center justify-center hover:bg-gray-800 hover:border-gray-600 transition-all"
                    aria-label="Repository"
                  >
                    <Github className="w-4 h-4 text-gray-300 hover:text-white transition-colors" />
                  </a>
                )}
                {hasLive && (
                  <a
                    href={live}
                    target="_blank"
                    rel="noreferrer"
                    className="w-9 h-9 bg-green-500/20 backdrop-blur-sm border border-green-500/30 rounded-xl flex items-center justify-center hover:bg-green-500/30 hover:border-green-500/50 transition-all"
                    aria-label="Live demo"
                  >
                    <ExternalLink className="w-4 h-4 text-green-400 hover:text-green-300 transition-colors" />
                  </a>
                )}
              </div>

              <div className="absolute bottom-4 left-4 z-20">
                <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-500/20 backdrop-blur-sm border border-blue-500/30 rounded-full">
                  <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium text-blue-300">
                    Available
                  </span>
                </div>
              </div>
            </div>
          ) : (
            <div className="h-48 w-full bg-gradient-to-br from-gray-800 via-gray-900 to-black flex items-center justify-center border-b border-gray-700">
              <div className="text-center px-4">
                <div className="w-20 h-20 bg-gray-800 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <FileCode className="w-8 h-8 text-gray-500" />
                </div>
                <p className="text-sm text-gray-400 font-medium mb-2">
                  No Preview
                </p>
                <p className="text-xs text-gray-500 max-w-xs mx-auto leading-tight">
                  {tech ? tech : "No image provided for this project"}
                </p>
              </div>
            </div>
          )}

          <div className="p-6 flex flex-col gap-3 flex-1">
            <h3
              id={`project-${safeTitle}`}
              className="text-xl font-bold text-white group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300 line-clamp-1"
            >
              {safeTitle}
            </h3>

            <p className="text-sm text-gray-300 leading-relaxed line-clamp-2 flex-1">
              {safeDesc}
            </p>

            {tech && (
              <div className="mt-2 p-3 bg-gray-900/50 border border-gray-700 rounded-xl">
                <div className="flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <span className="text-xs text-gray-400 font-medium block mb-1">
                      Tech Stack
                    </span>
                    <p className="text-xs text-gray-300 leading-relaxed line-clamp-2">
                      {tech}
                    </p>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-4 flex gap-2 pt-4 border-t border-gray-700">
              {hasRepo ? (
                <a
                  href={repo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 text-sm px-4 py-3 bg-gray-900/50 border border-gray-700 rounded-xl hover:bg-gray-800 hover:border-gray-600 transition-all duration-300 text-gray-300 hover:text-white"
                >
                  <Github className="w-4 h-4" />
                  <span className="font-medium">Code</span>
                </a>
              ) : (
                <button
                  className="flex-1 flex items-center justify-center gap-2 text-sm px-4 py-3 bg-gray-900/20 border border-gray-800 rounded-xl text-gray-600 cursor-not-allowed"
                  disabled
                >
                  <Github className="w-4 h-4" />
                  <span className="font-medium">Code</span>
                </button>
              )}

              {hasLive ? (
                <a
                  href={live}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 text-sm px-4 py-3 bg-gradient-to-r from-green-600/20 to-emerald-600/20 border border-green-500/30 rounded-xl hover:from-green-600/30 hover:to-emerald-600/30 hover:border-green-500/50 transition-all duration-300 text-green-300 hover:text-green-200 shadow-sm"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="font-medium">Demo</span>
                </a>
              ) : (
                <button
                  className="flex-1 flex items-center justify-center gap-2 text-sm px-4 py-3 bg-gray-900/20 border border-gray-800 rounded-xl text-gray-600 cursor-not-allowed"
                  disabled
                >
                  <ExternalLink className="w-4 h-4" />
                  <span className="font-medium">Demo</span>
                </button>
              )}

              {longDesc ? (
                <button
                  onClick={() => setOpen(true)}
                  className="flex-1 flex items-center justify-center gap-2 text-sm px-4 py-3 bg-gradient-to-r from-purple-600/20 to-pink-600/20 border border-purple-500/30 rounded-xl hover:from-purple-600/30 hover:to-pink-600/30 hover:border-purple-500/50 transition-all duration-300 text-purple-300 hover:text-purple-200 shadow-sm"
                >
                  <Info className="w-4 h-4" />
                  <span className="font-medium">Details</span>
                </button>
              ) : (
                <button
                  className="flex-1 flex items-center justify-center gap-2 text-sm px-4 py-3 bg-gray-900/20 border border-gray-800 rounded-xl text-gray-600 cursor-not-allowed"
                  disabled
                >
                  <Info className="w-4 h-4" />
                  <span className="font-medium">Details</span>
                </button>
              )}
            </div>
          </div>

          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-500/0 via-purple-500/0 to-pink-500/0 group-hover:from-blue-500/5 group-hover:via-purple-500/5 group-hover:to-pink-500/5 transition-all duration-500 pointer-events-none"></div>
        </div>
      </article>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setOpen(false)}
        >
          <div
            className="max-w-4xl w-full max-h-[90vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
              <div className="sticky top-0 z-20 bg-gradient-to-br from-gray-800/95 to-gray-900/95 backdrop-blur-xl border-b border-gray-700 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Sparkles className="w-5 h-5 text-white" />
                      </div>
                      <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                        {safeTitle}
                      </h2>
                    </div>

                    {tech && (
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-xs text-gray-400 font-medium">
                          Tech Stack:
                        </span>
                        <div className="flex-1 px-4 py-2 bg-gray-900/50 border border-gray-700 rounded-xl text-sm text-gray-300">
                          {tech}
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={() => setOpen(false)}
                    className="w-10 h-10 flex items-center justify-center bg-gray-700/50 border border-gray-600 rounded-xl hover:bg-gray-700 hover:border-gray-500 transition-all"
                    aria-label="Close modal"
                  >
                    <X className="w-5 h-5 text-gray-300" />
                  </button>
                </div>

                <div className="flex gap-3 mt-5">
                  {hasRepo && (
                    <a
                      href={repo}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-6 py-3 text-sm bg-gray-900/50 border border-gray-700 rounded-xl hover:bg-gray-800 hover:border-gray-600 transition-all duration-300 text-gray-300 hover:text-white"
                    >
                      <Github className="w-4 h-4" />
                      <span className="font-medium">View Repository</span>
                      <ExternalLink className="w-3 h-3 opacity-50" />
                    </a>
                  )}

                  {hasLive && (
                    <a
                      href={live}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-2 px-6 py-3 text-sm bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl transition-all duration-300 text-white font-semibold shadow-lg"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>

              <div className="overflow-y-auto flex-1 p-8 bg-gradient-to-b from-transparent to-gray-900/30">
                <div className="prose prose-invert prose-lg max-w-none">
                  <div dangerouslySetInnerHTML={{ __html: longDesc ?? "" }} />
                </div>
              </div>

              <div className="border-t border-gray-700 p-6 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-pink-600/10">
                <div className="flex items-center justify-between gap-4 flex-wrap">
                  <div>
                    <p className="text-sm text-white font-medium mb-1">
                      Interested in this project?
                    </p>
                    <p className="text-xs text-gray-400">
                      Let's discuss how we can work together
                    </p>
                  </div>
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 rounded-xl transition-all duration-300 text-sm text-white font-semibold shadow-lg"
                  >
                    Contact Me
                    <ExternalLink className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
