"use client";

import Image from "next/image";
import { type CSSProperties, useEffect, useRef, useState } from "react";

type HeroCardPreviewProps = {
  poppinsClassName: string;
};

function EdgeRays({ active }: { active: boolean }) {
  const panelStyle = (
    transform: string,
    transformOrigin: string,
    background: string
  ): CSSProperties => ({
    opacity: active ? 1 : 0,
    transform: active ? transform : "scale(0.04, 0.72)",
    transformOrigin,
    transition:
      "opacity 620ms ease-out, transform 980ms cubic-bezier(0.16, 1, 0.3, 1)",
    background,
    filter: "blur(0.5px)",
    mixBlendMode: "screen",
  });

  return (
    <div aria-hidden className="absolute inset-0 pointer-events-none">
      <div
        className="absolute left-[4%] right-[4%] bottom-full h-28"
        style={panelStyle(
          "scale(1, 1)",
          "center bottom",
          "linear-gradient(0deg, rgba(224,238,255,0.78) 0%, rgba(129,140,248,0.42) 34%, rgba(168,85,247,0.18) 66%, transparent 100%)"
        )}
      />
      <div
        className="absolute left-[4%] right-[4%] top-full h-28"
        style={panelStyle(
          "scale(1, 1)",
          "center top",
          "linear-gradient(180deg, rgba(230,220,255,0.74) 0%, rgba(147,197,253,0.34) 38%, rgba(168,85,247,0.16) 68%, transparent 100%)"
        )}
      />
      <div
        className="absolute right-full top-[4%] bottom-[4%] w-28"
        style={panelStyle(
          "scale(1, 1)",
          "right center",
          "linear-gradient(270deg, rgba(224,238,255,0.76) 0%, rgba(96,165,250,0.36) 38%, rgba(147,51,234,0.16) 68%, transparent 100%)"
        )}
      />
      <div
        className="absolute left-full top-[4%] bottom-[4%] w-28"
        style={panelStyle(
          "scale(1, 1)",
          "left center",
          "linear-gradient(90deg, rgba(238,232,255,0.78) 0%, rgba(168,85,247,0.36) 38%, rgba(59,130,246,0.14) 68%, transparent 100%)"
        )}
      />
      <div
        className="absolute -inset-[10px] rounded-[1.35rem]"
        style={{
          opacity: active ? 1 : 0,
          transition: "opacity 780ms ease-out",
          boxShadow:
            "0 0 22px rgba(191,219,254,0.76), 0 0 74px rgba(168,85,247,0.38)",
        }}
      />
    </div>
  );
}

export default function HeroCardPreview({
  poppinsClassName,
}: HeroCardPreviewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const raysTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [flipped, setFlipped] = useState(false);
  const [showRays, setShowRays] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (video) {
      video.muted = true;
      video.currentTime = 0;
      video.load();
      requestAnimationFrame(() => {
        video.play().catch(() => {});
      });
    }

    return () => {
      if (raysTimeoutRef.current) {
        clearTimeout(raysTimeoutRef.current);
      }
    };
  }, []);

  const triggerReveal = () => {
    setFlipped(true);
    setShowRays(true);
    if (raysTimeoutRef.current) {
      clearTimeout(raysTimeoutRef.current);
    }
    raysTimeoutRef.current = setTimeout(() => {
      setShowRays(false);
      raysTimeoutRef.current = null;
    }, 1200);
  };

  const handleReplay = () => {
    if (!flipped) return;
    if (raysTimeoutRef.current) {
      clearTimeout(raysTimeoutRef.current);
      raysTimeoutRef.current = null;
    }
    setShowRays(false);
    setFlipped(false);
    setTimeout(() => {
      if (videoRef.current) {
        videoRef.current.currentTime = 0;
        videoRef.current.play().catch(() => {});
      }
    }, 650);
  };

  return (
    <div className="card-stack reveal-scale delay-4 hidden md:flex flex-1 flex-shrink-0 relative w-full max-w-[380px] lg:max-w-[460px] h-[470px] lg:h-[560px] items-center justify-center ml-8 lg:ml-12">
      <div
        className="gentle-bob absolute w-[275px] lg:w-[320px] h-[395px] lg:h-[460px] rotate-[-7deg] -translate-x-1 translate-y-1"
        style={{ animationDelay: "0.6s" }}
      >
        <div
          className="back-card-inner w-full h-full rounded-2xl relative overflow-hidden"
          style={{
            background:
              "linear-gradient(160deg, #9EAAB6 0%, #C8D4DC 12%, #E8EEF2 22%, #F4F7F9 28%, #D0D8DF 38%, #A8B4BC 50%, #C4CDD4 60%, #EFF2F5 68%, #F8FAFB 72%, #D4DCE3 82%, #9EAAB6 100%)",
            boxShadow:
              "0 24px 70px rgba(0,0,0,0.6), 0 0 0 1px rgba(200,212,220,0.4)",
          }}
        >
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.55) 44%, rgba(255,255,255,0.7) 48%, rgba(255,255,255,0.55) 52%, transparent 66%)",
            }}
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at center, transparent 55%, rgba(60,75,90,0.22) 100%)",
            }}
          />
          <div
            className="absolute inset-[7px] rounded-xl"
            style={{ border: "1px solid rgba(180,195,210,0.45)" }}
          />
          <div
            className="stamp-corner stamp-corner-tl"
            style={{ borderColor: "rgba(160,175,190,0.65)", opacity: 0.8 }}
          />
          <div
            className="stamp-corner stamp-corner-br"
            style={{ borderColor: "rgba(160,175,190,0.65)", opacity: 0.8 }}
          />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-px"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(120,140,160,0.55))",
                }}
              />
              <div
                className="w-1 h-1 rotate-45 flex-shrink-0"
                style={{ background: "rgba(120,140,160,0.65)" }}
              />
              <div
                className="w-8 h-px"
                style={{
                  background:
                    "linear-gradient(to left, transparent, rgba(120,140,160,0.55))",
                }}
              />
            </div>
            <div
              className={`${poppinsClassName} text-[9px] tracking-[0.35em] uppercase`}
              style={{ color: "rgba(80,100,120,0.75)" }}
            >
              Anniversary
            </div>
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-px"
                style={{
                  background:
                    "linear-gradient(to right, transparent, rgba(120,140,160,0.55))",
                }}
              />
              <div
                className="w-1 h-1 rotate-45 flex-shrink-0"
                style={{ background: "rgba(120,140,160,0.65)" }}
              />
              <div
                className="w-8 h-px"
                style={{
                  background:
                    "linear-gradient(to left, transparent, rgba(120,140,160,0.55))",
                }}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="gentle-bob absolute w-[275px] lg:w-[320px] h-[395px] lg:h-[460px] rotate-[3deg] -translate-x-3">
        <EdgeRays active={showRays} />
        <button
          type="button"
          onClick={handleReplay}
          aria-label="Replay card preview animation"
          className="block h-full w-full rounded-2xl text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-hi)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]"
          style={{ perspective: "1200px" }}
        >
          <div
            className="relative h-full w-full rounded-2xl transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
              transformStyle: "preserve-3d",
            }}
          >
            <div
              className="absolute inset-0 overflow-hidden rounded-2xl"
              style={{
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                background:
                  "radial-gradient(circle at 50% 42%, rgba(212,175,55,0.18), transparent 58%), linear-gradient(160deg, #070609 0%, #11100B 48%, #060608 100%)",
                boxShadow:
                  "0 36px 90px rgba(0,0,0,0.65), 0 0 0 1px rgba(212,175,55,0.35)",
              }}
            >
              <video
                ref={videoRef}
                autoPlay
                muted
                preload="auto"
                playsInline
                className="h-full w-full object-cover"
                onLoadedMetadata={() => {
                  if (!flipped && videoRef.current) {
                    videoRef.current.currentTime = 0;
                    videoRef.current.play().catch(() => {});
                  }
                }}
                onEnded={triggerReveal}
              >
                <source src="/assets/card-preview.mp4" type="video/mp4" />
                <source
                  src="/assets/card-preview-smooth-placeholder%20(3).mp4"
                  type="video/mp4"
                />
              </video>
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  boxShadow:
                    "inset 0 0 0 1px rgba(255,248,180,0.32), inset 0 0 50px rgba(0,0,0,0.28)",
                }}
              />
            </div>

            <div
              className="absolute inset-0 h-full w-full rounded-2xl overflow-hidden"
              style={{
                transform: "rotateY(180deg) translateZ(1px)",
                transformStyle: "preserve-3d",
                backfaceVisibility: "hidden",
                WebkitBackfaceVisibility: "hidden",
                backgroundImage:
                  "url('/assets/hero-card-ceren.jpg'), linear-gradient(160deg, #060714 0%, #16112A 48%, #07111F 100%)",
                backgroundPosition: "center",
                backgroundSize: "cover",
                boxShadow:
                  "0 36px 90px rgba(0,0,0,0.65), 0 0 0 1px rgba(147,197,253,0.42), inset 0 1px 0 rgba(224,238,255,0.72)",
              }}
            >
              <Image
                src="/assets/hero-card-ceren.jpg"
                alt="Finished Souvenote card preview"
                fill
                sizes="(min-width: 1024px) 320px, 275px"
                className="z-0 object-cover"
                priority
              />
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(110deg, transparent 28%, rgba(224,238,255,0.22) 43%, rgba(216,180,254,0.30) 50%, rgba(147,197,253,0.16) 57%, transparent 70%)",
                }}
              />
              <div
                className="absolute inset-0 z-10 pointer-events-none"
                style={{
                  background:
                    "radial-gradient(ellipse at center, transparent 58%, rgba(5,7,20,0.28) 100%)",
                }}
              />
              <div
                className="absolute inset-[8px] z-10 rounded-xl pointer-events-none"
                style={{ border: "1px solid rgba(191,219,254,0.56)" }}
              />
              <div
                className="absolute inset-[13px] z-10 rounded-lg pointer-events-none"
                style={{ border: "1px solid rgba(216,180,254,0.30)" }}
              />

              <span
                className={`${poppinsClassName} absolute bottom-5 left-1/2 z-20 -translate-x-1/2 rounded-full px-3 py-1 text-[8px] font-semibold uppercase tracking-[0.18em]`}
                style={{
                  background: "rgba(8,10,24,0.42)",
                  border: "1px solid rgba(191,219,254,0.24)",
                  color: "rgba(224,238,255,0.74)",
                  backdropFilter: "blur(10px)",
                }}
              >
                Click to replay
              </span>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
