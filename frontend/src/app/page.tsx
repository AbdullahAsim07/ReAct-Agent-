
"use client";

import { useEffect } from "react";
import ChatArea from "@/components/ChatArea";

export default function Home() {
  useEffect(() => {
    const handleKeyboardScroll = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;

      if (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      ) {
        return;
      }

      if (event.key === "ArrowDown") {
        event.preventDefault();
        window.scrollBy({
          top: 100,
          behavior: "smooth",
        });
      }

      if (event.key === "ArrowUp") {
        event.preventDefault();
        window.scrollBy({
          top: -100,
          behavior: "smooth",
        });
      }
    };

    window.addEventListener("keydown", handleKeyboardScroll);

    return () => {
      window.removeEventListener("keydown", handleKeyboardScroll);
    };
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-hidden bg-[#030611] text-white">

      {/* Background Glow - Left */}
      <div
        className="pointer-events-none absolute -left-40 -top-64 h-[480px] w-[780px] rounded-[50%] opacity-70 blur-[2px]"
        style={{
          background:
            "radial-gradient(ellipse at top left, rgba(0,91,255,0.30), rgba(0,48,130,0.16) 45%, transparent 72%)",
          transform: "rotate(-12deg)",
        }}
      />

      {/* Background Glow - Right */}
      <div
        className="pointer-events-none absolute -right-64 top-20 h-[550px] w-[700px] rounded-[50%] opacity-70"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(76,35,255,0.23), rgba(30,45,160,0.13) 50%, transparent 72%)",
          transform: "rotate(-25deg)",
        }}
      />

      {/* Bottom Glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[350px] w-full"
        style={{
          background:
            "radial-gradient(ellipse at center bottom, rgba(10,35,90,0.12), transparent 70%)",
        }}
      />

      {/* Navbar */}
      <header className="relative z-20 flex h-[76px] w-full items-center justify-between border-b border-white/[0.12] bg-[#030611]/70 px-6 backdrop-blur-xl sm:px-10">

        {/* Brand */}
        <div className="flex items-center gap-3">

          {/* Futuristic Robot Logo */}
          <div className="relative flex h-12 w-[68px] shrink-0 items-center justify-center">
            <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl" />

            <svg
              viewBox="0 0 230 150"
              className="relative z-10 h-12 w-[68px] overflow-visible"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient
                  id="navRobotBody"
                  x1="70"
                  y1="30"
                  x2="160"
                  y2="115"
                >
                  <stop stopColor="#FFFFFF" />
                  <stop offset="0.55" stopColor="#B9E5FF" />
                  <stop offset="1" stopColor="#398BFF" />
                </linearGradient>

                <linearGradient
                  id="navOrbit"
                  x1="30"
                  y1="100"
                  x2="200"
                  y2="45"
                >
                  <stop stopColor="#A855F7" />
                  <stop offset="0.5" stopColor="#168BFF" />
                  <stop offset="1" stopColor="#38BDF8" />
                </linearGradient>

                <filter
                  id="navGlow"
                  x="-100%"
                  y="-100%"
                  width="300%"
                  height="300%"
                >
                  <feGaussianBlur stdDeviation="6" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Orbit */}
              <ellipse
                cx="115"
                cy="78"
                rx="106"
                ry="29"
                transform="rotate(-27 115 78)"
                stroke="url(#navOrbit)"
                strokeWidth="4"
                filter="url(#navGlow)"
              />

              {/* Antenna */}
              <path
                d="M115 23 V39"
                stroke="#8BDFFF"
                strokeWidth="5"
                strokeLinecap="round"
              />

              <circle
                cx="115"
                cy="18"
                r="9"
                fill="#C8F4FF"
                filter="url(#navGlow)"
              />

              {/* Robot Ears */}
              <path
                d="M49 62 H40 V88 H49 M181 62 H190 V88 H181"
                stroke="url(#navRobotBody)"
                strokeWidth="7"
                strokeLinecap="round"
              />

              {/* Robot Body */}
              <rect
                x="51"
                y="39"
                width="128"
                height="88"
                rx="35"
                fill="url(#navRobotBody)"
                filter="url(#navGlow)"
              />

              {/* Face */}
              <rect
                x="62"
                y="50"
                width="106"
                height="67"
                rx="27"
                fill="#06152B"
              />

              {/* Eyes */}
              <circle
                cx="93"
                cy="83"
                r="11"
                fill="#22BFFF"
                filter="url(#navGlow)"
              />

              <circle
                cx="137"
                cy="83"
                r="11"
                fill="#22BFFF"
                filter="url(#navGlow)"
              />

              <circle cx="93" cy="80" r="3" fill="#C9F7FF" />
              <circle cx="137" cy="80" r="3" fill="#C9F7FF" />
            </svg>
          </div>

          <h1 className="text-xl font-semibold tracking-tight sm:text-2xl">
            ReAct Agent
          </h1>
        </div>

        {/* Online Status */}
        <div className="flex items-center gap-3 text-base text-gray-200 sm:text-lg">
          <span className="relative flex h-3 w-3">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-50" />

            <span className="relative inline-flex h-3 w-3 rounded-full bg-green-400 shadow-[0_0_12px_rgba(34,197,94,0.8)]" />
          </span>

          <span>Online</span>
        </div>
      </header>

      {/* Main Chat Interface */}
      <section className="relative z-10 w-full">
        <ChatArea />
      </section>

    </main>
  );
}
