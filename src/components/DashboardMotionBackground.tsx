import React, { useEffect, useRef } from 'react';

interface DashboardMotionBackgroundProps {
  containerRef?: React.RefObject<HTMLElement | null>;
  accentColor?: string;
}

interface SoftCloud {
  bx: number;
  by: number;
  radiusRatio: number;
  freqX: number;
  freqY: number;
  ampX: number;
  ampY: number;
  parallax: number;
  phase: number;
  rgb: string;
  alpha: number;
  useAccent?: boolean;
}

interface GlassBubble {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  depth: number;
  swayAmp: number;
  swayFreq: number;
  phase: number;
  alpha: number;
  rgb: string;
  ring: boolean;
}

interface FlowMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  depth: number;
  phase: number;
  rgb: string;
}

interface HoverTrailPoint {
  x: number;
  y: number;
  life: number;
  size: number;
  rgb: string;
}

interface SoftRipple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  rgb: string;
}

function hexToRgbTuple(hex?: string): [number, number, number] {
  if (!hex) return [16, 185, 129];
  const clean = hex.replace('#', '').trim();
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16);
    const g = parseInt(clean[1] + clean[1], 16);
    const b = parseInt(clean[2] + clean[2], 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if (!Number.isNaN(r) && !Number.isNaN(g) && !Number.isNaN(b)) return [r, g, b];
  }
  return [14, 165, 233];
}

function lerpRgb(
  current: [number, number, number],
  target: [number, number, number],
  t: number
): [number, number, number] {
  return [
    current[0] + (target[0] - current[0]) * t,
    current[1] + (target[1] - current[1]) * t,
    current[2] + (target[2] - current[2]) * t,
  ];
}

const SOFT_PALETTE = [
  '56, 189, 248',  // Soft Sky Blue
  '16, 185, 129',  // Soft Mint Emerald
  '34, 211, 238',  // Airy Aqua
  '99, 102, 241',  // Soft Periwinkle
  '20, 184, 166',  // Calm Teal
];

export const DashboardMotionBackground: React.FC<DashboardMotionBackgroundProps> = ({
  containerRef,
  accentColor = '#0057ff',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const targetAccentRef = useRef<[number, number, number]>(hexToRgbTuple(accentColor));

  useEffect(() => {
    const [r, g, b] = hexToRgbTuple(accentColor);
    targetAccentRef.current = [
      Math.round(r * 0.65 + 56 * 0.35),
      Math.round(g * 0.65 + 189 * 0.35),
      Math.round(b * 0.65 + 248 * 0.35),
    ];
  }, [accentColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = motionQuery.matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let isVisible = true;
    let currentAccent: [number, number, number] = [...targetAccentRef.current];

    let bubbles: GlassBubble[] = [];
    let motes: FlowMote[] = [];
    const hoverTrail: HoverTrailPoint[] = [];
    const ripples: SoftRipple[] = [];

    const clouds: SoftCloud[] = [
      { bx: 0.14, by: 0.18, radiusRatio: 0.36, freqX: 0.35, freqY: 0.28, ampX: 0.08, ampY: 0.07, parallax: 65, phase: 0.2, rgb: '56, 189, 248', alpha: 0.28, useAccent: true },
      { bx: 0.86, by: 0.24, radiusRatio: 0.34, freqX: 0.27, freqY: 0.38, ampX: 0.07, ampY: 0.08, parallax: -52, phase: 1.9, rgb: '99, 102, 241', alpha: 0.2 },
      { bx: 0.8, by: 0.8, radiusRatio: 0.38, freqX: 0.31, freqY: 0.24, ampX: 0.08, ampY: 0.06, parallax: 72, phase: 3.4, rgb: '16, 185, 129', alpha: 0.25 },
      { bx: 0.2, by: 0.82, radiusRatio: 0.32, freqX: 0.25, freqY: 0.33, ampX: 0.06, ampY: 0.07, parallax: -44, phase: 4.8, rgb: '34, 211, 238', alpha: 0.23 },
      { bx: 0.5, by: 0.48, radiusRatio: 0.3, freqX: 0.22, freqY: 0.29, ampX: 0.09, ampY: 0.05, parallax: 38, phase: 2.5, rgb: '20, 184, 166', alpha: 0.16, useAccent: true },
    ];

    const pointer = {
      x: -999,
      y: -999,
      targetX: -999,
      targetY: -999,
      nx: 0,
      ny: 0,
      targetNx: 0,
      targetNy: 0,
      lastTrailX: -999,
      lastTrailY: -999,
      hoverMix: 0,
      active: false,
    };

    const scrollState = {
      lastY: typeof window !== 'undefined' ? window.scrollY : 0,
      progress: 0,       // -1 (below) .. 0 (centered) .. 1 (above)
      targetProgress: 0,
      velocity: 0,       // smoothed scroll speed
      pendingDelta: 0,
    };

    const hostEl = containerRef?.current ?? canvas.parentElement;

    const updateScrollTarget = () => {
      if (!hostEl) return;
      const rect = hostEl.getBoundingClientRect();
      const vh = window.innerHeight || 800;
      const center = rect.top + rect.height * 0.5;
      const raw = (vh * 0.5 - center) / (vh * 0.75 + rect.height * 0.35);
      scrollState.targetProgress = Math.max(-1.2, Math.min(1.2, raw));
    };

    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - scrollState.lastY;
      scrollState.lastY = y;
      scrollState.pendingDelta += dy;
      updateScrollTarget();
    };

    const initScene = () => {
      const bubbleCount = width < 768 ? 14 : 26;
      bubbles = Array.from({ length: bubbleCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.22,
        vy: -0.18 - Math.random() * 0.28,
        radius: 10 + Math.random() * 28,
        depth: 0.55 + Math.random() * 0.9,
        swayAmp: 0.25 + Math.random() * 0.45,
        swayFreq: 0.6 + Math.random() * 0.8,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.18 + Math.random() * 0.26,
        rgb: SOFT_PALETTE[i % SOFT_PALETTE.length],
        ring: i % 3 === 0,
      }));

      const moteCount = width < 768 ? 18 : 36;
      motes = Array.from({ length: moteCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.36,
        vy: (Math.random() - 0.5) * 0.26,
        size: 2 + Math.random() * 2.6,
        depth: 0.4 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2,
        rgb: SOFT_PALETTE[i % SOFT_PALETTE.length],
      }));
    };

    const resize = () => {
      if (!hostEl) return;
      const rect = hostEl.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initScene();
      updateScrollTarget();
    };

    resize();

    const resizeObserver = hostEl ? new ResizeObserver(resize) : null;
    if (hostEl && resizeObserver) resizeObserver.observe(hostEl);

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    visibilityObserver.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch' || !hostEl) return;
      const rect = hostEl.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      pointer.targetX = px;
      pointer.targetY = py;
      pointer.targetNx = (px / rect.width - 0.5) * 2;
      pointer.targetNy = (py / rect.height - 0.5) * 2;

      if (!pointer.active) {
        pointer.x = px;
        pointer.y = py;
      }
      pointer.active = true;

      if (!prefersReduced) {
        const distMoved = Math.hypot(px - pointer.lastTrailX, py - pointer.lastTrailY);
        if (distMoved > 11) {
          pointer.lastTrailX = px;
          pointer.lastTrailY = py;
          hoverTrail.push({
            x: px,
            y: py,
            life: 1,
            size: 5 + Math.random() * 6,
            rgb: SOFT_PALETTE[Math.floor(Math.random() * SOFT_PALETTE.length)],
          });
          if (hoverTrail.length > 26) hoverTrail.shift();
        }
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!hostEl || prefersReduced) return;
      const rect = hostEl.getBoundingClientRect();
      const [r, g, b] = currentAccent.map(Math.round);
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        radius: 12,
        maxRadius: 240,
        alpha: 0.4,
        rgb: `${r}, ${g}, ${b}`,
      });
    };

    const onPointerLeave = () => {
      pointer.active = false;
      pointer.targetNx = 0;
      pointer.targetNy = 0;
    };

    if (hostEl) {
      hostEl.addEventListener('pointermove', onPointerMove, { passive: true });
      hostEl.addEventListener('pointerdown', onPointerDown, { passive: true });
      hostEl.addEventListener('pointerleave', onPointerLeave);
    }

    window.addEventListener('scroll', onScroll, { passive: true });

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
    };
    motionQuery.addEventListener('change', onMotionChange);

    let time = 0;
    let lastNow = performance.now();

    const drawSoftAuroraClouds = (accentTupleStr: string) => {
      const baseDim = Math.max(width, height * 1.15);
      for (const c of clouds) {
        const cx =
          width * (c.bx + Math.sin(time * c.freqX + c.phase) * c.ampX) +
          pointer.nx * 28;
        const cy =
          height * (c.by + Math.cos(time * c.freqY + c.phase) * c.ampY) +
          pointer.ny * 22 +
          scrollState.progress * c.parallax;
        const radius = baseDim * c.radiusRatio * (1 + pointer.hoverMix * 0.04);
        const rgb = c.useAccent ? accentTupleStr : c.rgb;

        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, radius);
        grad.addColorStop(0, `rgba(${rgb}, ${c.alpha})`);
        grad.addColorStop(0.48, `rgba(${rgb}, ${c.alpha * 0.45})`);
        grad.addColorStop(1, `rgba(${rgb}, 0)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawFlowingSilkWaves = (accentTupleStr: string) => {
      const scrollSurge = Math.min(1.4, Math.abs(scrollState.velocity) * 0.035);
      const waves = [
        {
          yRatio: 0.27,
          parallax: 36,
          amp1: 34 + scrollSurge * 18,
          amp2: 18,
          freq1: 0.0032,
          freq2: 0.0068,
          speed: 0.72,
          phase: 0.4,
          fillTop: `rgba(${accentTupleStr}, ${0.14 + pointer.hoverMix * 0.03})`,
          fillBottom: 'rgba(56, 189, 248, 0.01)',
          stroke: `rgba(${accentTupleStr}, ${0.25 + pointer.hoverMix * 0.08})`,
        },
        {
          yRatio: 0.52,
          parallax: -28,
          amp1: 42 + scrollSurge * 22,
          amp2: 20,
          freq1: 0.0028,
          freq2: 0.0056,
          speed: -0.58,
          phase: 2.1,
          fillTop: 'rgba(16, 185, 129, 0.13)',
          fillBottom: 'rgba(34, 211, 238, 0.01)',
          stroke: `rgba(16, 185, 129, ${0.23 + pointer.hoverMix * 0.07})`,
        },
        {
          yRatio: 0.75,
          parallax: 44,
          amp1: 30 + scrollSurge * 16,
          amp2: 16,
          freq1: 0.0038,
          freq2: 0.0074,
          speed: 0.52,
          phase: 3.9,
          fillTop: 'rgba(56, 189, 248, 0.14)',
          fillBottom: 'rgba(99, 102, 241, 0.01)',
          stroke: `rgba(56, 189, 248, ${0.23 + pointer.hoverMix * 0.07})`,
        },
      ];

      const step = Math.max(22, Math.round(width / 40));

      for (const w of waves) {
        const baseY =
          height * w.yRatio +
          scrollState.progress * w.parallax +
          pointer.ny * 10;
        const pts: { x: number; y: number }[] = [];

        for (let x = -step; x <= width + step; x += step) {
          let hoverLift = 0;
          if (pointer.hoverMix > 0.01) {
            const dx = x - pointer.x;
            const dy = baseY - pointer.y;
            const influence = Math.exp(-(dx * dx) / 26000) * Math.exp(-(dy * dy) / 38000);
            const pushDir = dy >= 0 ? 1 : -1;
            hoverLift = pushDir * influence * 26 * pointer.hoverMix;
          }

          const y =
            baseY +
            Math.sin(x * w.freq1 + time * w.speed + w.phase) * w.amp1 +
            Math.cos(x * w.freq2 - time * w.speed * 0.7 + w.phase) * w.amp2 +
            hoverLift;
          pts.push({ x, y });
        }

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const curr = pts[i];
          const mx = (prev.x + curr.x) * 0.5;
          const my = (prev.y + curr.y) * 0.5;
          ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
        }
        ctx.lineTo(width + step, height + 20);
        ctx.lineTo(-step, height + 20);
        ctx.closePath();

        const waveGrad = ctx.createLinearGradient(0, baseY - 60, 0, height);
        waveGrad.addColorStop(0, w.fillTop);
        waveGrad.addColorStop(0.55, w.fillBottom);
        waveGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = waveGrad;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(pts[0].x, pts[0].y);
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const curr = pts[i];
          const mx = (prev.x + curr.x) * 0.5;
          const my = (prev.y + curr.y) * 0.5;
          ctx.quadraticCurveTo(prev.x, prev.y, mx, my);
        }
        ctx.strokeStyle = w.stroke;
        ctx.lineWidth = 1.6 + pointer.hoverMix * 0.35;
        ctx.stroke();
      }
    };

    const drawFlowMotesAndThreads = (dt: number, accentTupleStr: string) => {
      for (const m of motes) {
        if (!prefersReduced) {
          m.x += m.vx * dt + Math.sin(time * 0.7 + m.phase) * 0.14 * dt;
          m.y +=
            m.vy * dt +
            Math.cos(time * 0.6 + m.phase) * 0.12 * dt -
            scrollState.velocity * 0.12 * m.depth;

          if (pointer.active) {
            const dx = m.x - pointer.x;
            const dy = m.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 170) {
              const force = ((170 - dist) / 170) * 0.7 * dt;
              m.x += (dx / dist) * force;
              m.y += (dy / dist) * force;
            }
          }

          if (m.x < -20) m.x = width + 20;
          if (m.x > width + 20) m.x = -20;
          if (m.y < -20) m.y = height + 20;
          if (m.y > height + 20) m.y = -20;
        }
      }

      const maxLinkDist = width < 768 ? 115 : 155;
      for (let i = 0; i < motes.length; i++) {
        const a = motes[i];
        for (let j = i + 1; j < motes.length; j++) {
          const b = motes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < maxLinkDist) {
            const strength = 1 - dist / maxLinkDist;
            ctx.strokeStyle = `rgba(${accentTupleStr}, ${strength * 0.17})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        if (pointer.hoverMix > 0.02) {
          const pDist = Math.hypot(a.x - pointer.x, a.y - pointer.y);
          if (pDist < 200) {
            const strength = (1 - pDist / 200) * pointer.hoverMix;
            ctx.strokeStyle = `rgba(${accentTupleStr}, ${strength * 0.36})`;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }
      }

      for (const m of motes) {
        const pulse = 0.72 + Math.sin(time * 1.8 + m.phase) * 0.28;
        const pDist = pointer.hoverMix > 0.02 ? Math.hypot(m.x - pointer.x, m.y - pointer.y) : 999;
        const hoverBoost = pDist < 190 ? (1 - pDist / 190) * 0.6 * pointer.hoverMix : 0;

        ctx.fillStyle = `rgba(${m.rgb}, ${(0.18 + hoverBoost * 0.22) * pulse})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * (3.4 + hoverBoost * 2.2), 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${m.rgb}, ${Math.min(0.95, (0.56 + hoverBoost * 0.35) * pulse)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * (1 + hoverBoost * 0.45), 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawSoftGlassBubbles = (dt: number) => {
      for (const b of bubbles) {
        if (!prefersReduced) {
          b.x += (b.vx + Math.sin(time * b.swayFreq + b.phase) * b.swayAmp) * dt;
          b.y += b.vy * dt - scrollState.velocity * 0.18 * b.depth;

          if (pointer.active) {
            const dx = b.x - pointer.x;
            const dy = b.y - pointer.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 1 && dist < 190) {
              const push = ((190 - dist) / 190) * 0.95 * dt;
              b.x += (dx / dist) * push;
              b.y += (dy / dist) * push;
            }
          }

          if (b.y < -b.radius * 2) {
            b.y = height + b.radius * 2;
            b.x = Math.random() * width;
          } else if (b.y > height + b.radius * 2.5) {
            b.y = -b.radius * 2;
            b.x = Math.random() * width;
          }
          if (b.x < -b.radius * 2) b.x = width + b.radius * 2;
          if (b.x > width + b.radius * 2) b.x = -b.radius * 2;
        }

        const pDist = pointer.hoverMix > 0.02 ? Math.hypot(b.x - pointer.x, b.y - pointer.y) : 999;
        const hoverProximity = pDist < 220 ? (1 - pDist / 220) * pointer.hoverMix : 0;
        const radius = b.radius * (1 + hoverProximity * 0.24);
        const breath = 0.8 + Math.sin(time * 1.3 + b.phase) * 0.2;
        const alpha = Math.min(0.62, b.alpha * breath + hoverProximity * 0.22);

        const orbGrad = ctx.createRadialGradient(
          b.x - radius * 0.32,
          b.y - radius * 0.32,
          radius * 0.08,
          b.x,
          b.y,
          radius
        );
        orbGrad.addColorStop(0, `rgba(255, 255, 255, ${Math.min(0.92, alpha * 2.15)})`);
        orbGrad.addColorStop(0.55, `rgba(${b.rgb}, ${alpha * 0.65})`);
        orbGrad.addColorStop(1, `rgba(${b.rgb}, ${alpha * 0.08})`);

        ctx.fillStyle = orbGrad;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.95, alpha * 1.45)})`;
        ctx.lineWidth = (b.ring ? 1.4 : 0.9) + hoverProximity * 0.7;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.strokeStyle = `rgba(255, 255, 255, ${Math.min(0.85, alpha * 2)})`;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(b.x, b.y, radius * 0.72, Math.PI * 1.12, Math.PI * 1.56);
        ctx.stroke();
      }
    };

    const drawPointerHoverAndRipples = (dt: number, accentTupleStr: string) => {
      // Soft multi-layer cursor hover bloom + gentle magnetic ring
      if (pointer.hoverMix > 0.01) {
        const auraRadius = 260;
        const aura = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, auraRadius);
        aura.addColorStop(0, `rgba(${accentTupleStr}, ${0.24 * pointer.hoverMix})`);
        aura.addColorStop(0.35, `rgba(56, 189, 248, ${0.14 * pointer.hoverMix})`);
        aura.addColorStop(0.7, `rgba(16, 185, 129, ${0.06 * pointer.hoverMix})`);
        aura.addColorStop(1, 'rgba(255, 255, 255, 0)');
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, auraRadius, 0, Math.PI * 2);
        ctx.fill();

        // Breathing soft cursor ring
        const ringR = 26 + Math.sin(time * 2.8) * 4;
        ctx.strokeStyle = `rgba(${accentTupleStr}, ${0.28 * pointer.hoverMix})`;
        ctx.lineWidth = 1.35;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, ringR, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Soft glowing hover trail pearls
      for (let i = hoverTrail.length - 1; i >= 0; i--) {
        const tp = hoverTrail[i];
        tp.life -= 0.028 * dt;
        if (tp.life <= 0) {
          hoverTrail.splice(i, 1);
          continue;
        }
        const r = tp.size * (0.4 + tp.life * 0.85);
        const grad = ctx.createRadialGradient(tp.x, tp.y, 0, tp.x, tp.y, r * 2.2);
        grad.addColorStop(0, `rgba(255, 255, 255, ${tp.life * 0.48})`);
        grad.addColorStop(0.45, `rgba(${tp.rgb}, ${tp.life * 0.28})`);
        grad.addColorStop(1, `rgba(${tp.rgb}, 0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(tp.x, tp.y, r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }

      // Click expanding pastel ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.radius += 4.4 * dt;
        rp.alpha *= Math.pow(0.96, dt);
        if (rp.radius >= rp.maxRadius || rp.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.strokeStyle = `rgba(${rp.rgb}, ${rp.alpha})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();
      }
    };

    const renderFrame = (now: number) => {
      const dt = Math.min(32, now - lastNow) / 16.667;
      lastNow = now;

      // Smooth scroll progress + velocity decay
      scrollState.velocity = scrollState.velocity * Math.pow(0.86, dt) + scrollState.pendingDelta * 0.22;
      scrollState.pendingDelta = 0;
      scrollState.progress += (scrollState.targetProgress - scrollState.progress) * Math.min(1, 0.12 * dt);

      if (!prefersReduced) {
        const speedBoost = 1 + Math.min(1.8, Math.abs(scrollState.velocity) * 0.045);
        time += 0.016 * dt * speedBoost;
      }

      currentAccent = lerpRgb(currentAccent, targetAccentRef.current, Math.min(1, 0.05 * dt));
      const accentTupleStr = `${Math.round(currentAccent[0])}, ${Math.round(currentAccent[1])}, ${Math.round(currentAccent[2])}`;

      pointer.x += (pointer.targetX - pointer.x) * 0.16;
      pointer.y += (pointer.targetY - pointer.y) * 0.16;
      pointer.nx += (pointer.targetNx - pointer.nx) * 0.09;
      pointer.ny += (pointer.targetNy - pointer.ny) * 0.09;
      const targetHoverMix = pointer.active ? 1 : 0;
      pointer.hoverMix += (targetHoverMix - pointer.hoverMix) * Math.min(1, 0.12 * dt);

      // Sync scroll parallax & hover CSS vars on section container cleanly (no React re-renders)
      if (hostEl && !prefersReduced) {
        hostEl.style.setProperty('--dash-scroll-p', scrollState.progress.toFixed(3));
        hostEl.style.setProperty('--dash-hover-x', `${(pointer.nx * 50 + 50).toFixed(1)}%`);
        hostEl.style.setProperty('--dash-hover-y', `${(pointer.ny * 50 + 50).toFixed(1)}%`);
      }

      if (isVisible) {
        ctx.clearRect(0, 0, width, height);
        drawSoftAuroraClouds(accentTupleStr);
        drawFlowingSilkWaves(accentTupleStr);
        drawFlowMotesAndThreads(dt, accentTupleStr);
        drawSoftGlassBubbles(dt);
        drawPointerHoverAndRipples(dt, accentTupleStr);
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver?.disconnect();
      visibilityObserver.disconnect();
      motionQuery.removeEventListener('change', onMotionChange);
      window.removeEventListener('scroll', onScroll);
      if (hostEl) {
        hostEl.removeEventListener('pointermove', onPointerMove);
        hostEl.removeEventListener('pointerdown', onPointerDown);
        hostEl.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, [containerRef]);

  return (
    <canvas
      ref={canvasRef}
      className="dashboards-motion-canvas"
      aria-hidden="true"
    />
  );
};
