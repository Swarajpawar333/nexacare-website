import React, { useEffect, useRef, useState } from 'react';

interface HeroDevicesAssemblyProps {
  onOpenLightbox: () => void;
}

const REPEAT_INTERVAL_MS = 10000;

export const HeroDevicesAssembly: React.FC<HeroDevicesAssemblyProps> = ({ onOpenLightbox }) => {
  const [cycle, setCycle] = useState(0);
  const stageRef = useRef<HTMLDivElement>(null);
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motionQuery.matches) return;

    let pollId: number | undefined;

    const timerId = window.setTimeout(() => {
      if (isVisibleRef.current && !document.hidden) {
        setCycle((c) => c + 1);
      } else {
        pollId = window.setInterval(() => {
          if (isVisibleRef.current && !document.hidden) {
            if (pollId !== undefined) window.clearInterval(pollId);
            setCycle((c) => c + 1);
          }
        }, 1000);
      }
    }, REPEAT_INTERVAL_MS);

    return () => {
      window.clearTimeout(timerId);
      if (pollId !== undefined) window.clearInterval(pollId);
    };
  }, [cycle]);

  return (
    <div
      ref={stageRef}
      className="devices-assembly-stage"
      onClick={onOpenLightbox}
      role="button"
      tabIndex={0}
      aria-label="NexaCare 360 AI across Laptop, Tablet, and Smartphone — click to enlarge"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onOpenLightbox();
        }
      }}
    >
      <div key={cycle} className="devices-assembly-inner">
        {/* Soft ambient bioluminescent floor glow directly beneath devices (no card/frame) */}
        <div className="devices-ambient-glow" aria-hidden="true" />

        {/* 1. Laptop drops in first */}
        <div className="device-drop-layer device-drop-laptop">
          <img
            src="/images/hero-laptop.png"
            alt="NexaCare 360 AI on Laptop"
            className="device-item-img"
            draggable={false}
          />
        </div>

        {/* 2. Tablet drops in second */}
        <div className="device-drop-layer device-drop-tablet">
          <img
            src="/images/hero-tablet.png"
            alt="NexaCare 360 AI on Tablet"
            className="device-item-img"
            draggable={false}
          />
        </div>

        {/* 3. Mobile drops in third to complete the 3-device showcase */}
        <div className="device-drop-layer device-drop-mobile">
          <img
            src="/images/hero-mobile.png"
            alt="NexaCare 360 AI on Smartphone"
            className="device-item-img"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
};
