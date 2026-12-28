'use client';

import React, { useRef, useState } from 'react';
import { Globe2, ArrowUpRight } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { SectionTitle } from '../components/SectionTitle';

const domains = [
  [
    'Network Security',
    'Understand the protocols and defenses that keep systems connected safely.',
    'Start with TCP/IP, DNS, and packet analysis.',
  ],
  [
    'Web Security',
    'Explore how websites work and how developers prevent common security mistakes.',
    'Start with HTTP, browser tools, and OWASP learning labs.',
  ],
  [
    'Cryptography',
    'Discover the mathematics of secrets, integrity, and trust.',
    'Start with encodings, classical ciphers, and hashing.',
  ],
  [
    'Digital Forensics',
    'Reconstruct a story from evidence in controlled training data.',
    'Start with file signatures, metadata, and evidence handling.',
  ],
  [
    'OSINT',
    'Learn to verify information using public, non-sensitive training sources.',
    'Start with source evaluation and ethical research practices.',
  ],
  [
    'Malware Analysis',
    'Study malicious behavior safely through reports and isolated training environments.',
    'Start with operating systems and static analysis concepts.',
  ],
  [
    'Cloud Security',
    'Understand identities, permissions, and defensive architecture in the cloud.',
    'Start with least privilege and shared responsibility.',
  ],
  [
    'Reverse Engineering',
    'Learn how programs behave by inspecting purpose-built exercises.',
    'Start with programming fundamentals and assembly concepts.',
  ],
  [
    'Incident Response',
    'Practice the decisions teams make when something goes wrong.',
    'Start with preparation, detection, containment, and recovery.',
  ],
] as const;

const NODE_ACCENTS = [
  '#d9ed92', // lime-cream
  '#b5e48c', // light-green
  '#99d98c', // light-green-2
  '#76c893', // emerald
  '#52b69a', // ocean-mist
  '#34a0a4', // tropical-teal
  '#168aad', // bondi-blue
  '#1a759f', // cerulean
  '#1e6091', // baltic-blue
];

export function CyberWorld() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const shouldReduceMotion = useReducedMotion();
  const mapRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = { stiffness: 120, damping: 20, mass: 0.5 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [4, -4]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-4, 4]), springConfig);

  const focusedIndex = hovered !== null ? hovered : active;
  const activeAccent = NODE_ACCENTS[focusedIndex % NODE_ACCENTS.length];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !mapRef.current) return;
    const rect = mapRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setHovered(null);
  };

  return (
    <section id="cyberworld" className="content-section cyberworld-section">
      <SectionTitle
        node="03"
        label="CONNECTED KNOWLEDGE"
        title="Enter CyberWorld."
        description="Nine domains. Infinite questions. Choose a node and find where your curiosity leads."
      />
      <div className="network-layout">
        <motion.div
          ref={mapRef}
          className="network-map"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            shouldReduceMotion
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: 'preserve-3d',
                }
          }
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Ambient radial illumination behind wheel */}
          <div
            className="pointer-events-none absolute inset-10 rounded-full opacity-35 blur-3xl transition-colors duration-500"
            style={{
              background: `radial-gradient(circle, ${activeAccent}22 0%, transparent 70%)`,
            }}
          />

          <svg className="network-lines" viewBox="0 0 600 600" aria-hidden="true">
            <defs>
              <filter id="holo-glow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#a3ff12" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#22d3ee" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#10b981" stopOpacity="0.65" />
              </linearGradient>
            </defs>

            {/* Inner Concentric Orbital Rings */}
            <circle
              cx="300"
              cy="300"
              r="78"
              fill="none"
              stroke="#76c893"
              strokeWidth="1"
              strokeDasharray="2 6"
              opacity="0.3"
            />
            <motion.circle
              cx="300"
              cy="300"
              r="106"
              fill="none"
              stroke="#34a0a4"
              strokeWidth="1"
              strokeDasharray="18 14 4 14"
              opacity="0.35"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 42, ease: 'linear' }}
              style={{ transformOrigin: 'center' }}
            />
            <motion.circle
              cx="300"
              cy="300"
              r="134"
              fill="none"
              stroke="#52b69a"
              strokeWidth="1"
              strokeDasharray="4 10"
              opacity="0.32"
              animate={shouldReduceMotion ? undefined : { rotate: -360 }}
              transition={{ repeat: Infinity, duration: 56, ease: 'linear' }}
              style={{ transformOrigin: 'center' }}
            />
            <motion.circle
              cx="300"
              cy="300"
              r="162"
              fill="none"
              stroke="#168aad"
              strokeWidth="1"
              strokeDasharray="24 18 6 18"
              opacity="0.34"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 68, ease: 'linear' }}
              style={{ transformOrigin: 'center' }}
            />
            <motion.circle
              cx="300"
              cy="300"
              r="190"
              fill="none"
              stroke="#99d98c"
              strokeWidth="1"
              strokeDasharray="6 14"
              opacity="0.28"
              animate={shouldReduceMotion ? undefined : { rotate: -360 }}
              transition={{ repeat: Infinity, duration: 78, ease: 'linear' }}
              style={{ transformOrigin: 'center' }}
            />

            {/* Main Outer Orbital Ring touching the domain boxes */}
            <circle
              cx="300"
              cy="300"
              r="222"
              fill="none"
              stroke="url(#ring-gradient)"
              strokeWidth="1.75"
              opacity="0.82"
            />
            <motion.circle
              cx="300"
              cy="300"
              r="222"
              fill="none"
              stroke="#b5e48c"
              strokeWidth="2.2"
              strokeDasharray="48 185"
              strokeLinecap="round"
              opacity="0.68"
              filter="url(#holo-glow)"
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 28, ease: 'linear' }}
              style={{ transformOrigin: 'center' }}
            />

            {/* Spokes & Animated Energy Particles */}
            {domains.map((_, i) => {
              const a = (i * 2 * Math.PI) / domains.length - Math.PI / 2;
              const x2 = 300 + 222 * Math.cos(a);
              const y2 = 300 + 222 * Math.sin(a);
              const isFocused = i === focusedIndex;
              const isDimmed = hovered !== null && hovered !== i;
              const accent = NODE_ACCENTS[i % NODE_ACCENTS.length];

              return (
                <g key={i}>
                  <line
                    x1="300"
                    y1="300"
                    x2={x2}
                    y2={y2}
                    stroke={isFocused ? accent : '#304c31'}
                    strokeWidth={isFocused ? 2.2 : 1.2}
                    strokeOpacity={isFocused ? 0.95 : isDimmed ? 0.25 : 0.55}
                    strokeDasharray={isFocused ? '0' : '4 6'}
                    filter={isFocused ? 'url(#holo-glow)' : undefined}
                    style={{ transition: 'stroke 0.25s, stroke-opacity 0.25s, stroke-width 0.25s' }}
                  />
                  {/* Energy pulse travelling from core to focused node */}
                  {isFocused && !shouldReduceMotion && (
                    <motion.circle
                      r="3.2"
                      fill={accent}
                      filter="url(#holo-glow)"
                      initial={{ cx: 300, cy: 300, opacity: 0.9 }}
                      animate={{
                        cx: [300, x2],
                        cy: [300, y2],
                        opacity: [0.95, 0.2],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 1.6,
                        ease: 'easeOut',
                      }}
                    />
                  )}
                  <circle
                    cx={x2}
                    cy={y2}
                    r={isFocused ? 5 : 3.5}
                    fill={isFocused ? accent : '#304c31'}
                    opacity={isDimmed ? 0.35 : 1}
                    filter={isFocused ? 'url(#holo-glow)' : undefined}
                  />
                </g>
              );
            })}
          </svg>

          {/* Living Central Cyber World Core */}
          <div className="network-core">
            {!shouldReduceMotion && (
              <motion.div
                className="pointer-events-none absolute -inset-3 rounded-full border border-[#a3ff12]/30"
                animate={{ scale: [1, 1.18, 1], opacity: [0.45, 0, 0.45] }}
                transition={{ repeat: Infinity, duration: 3.4, ease: 'easeInOut' }}
              />
            )}
            <motion.div
              animate={shouldReduceMotion ? undefined : { rotate: 360 }}
              transition={{ repeat: Infinity, duration: 36, ease: 'linear' }}
              className="flex items-center justify-center"
            >
              <Globe2 />
            </motion.div>
            <span>
              CYBER
              <br />
              WORLD
            </span>
          </div>

          {/* Interactive Domain Node Buttons */}
          {domains.map(([name], i) => {
            const a = (i * 2 * Math.PI) / domains.length - Math.PI / 2;
            const accent = NODE_ACCENTS[i % NODE_ACCENTS.length];
            const isFocused = i === focusedIndex;
            const isDimmed = hovered !== null && hovered !== i;

            return (
              <motion.button
                key={name}
                type="button"
                className={'domain-node ' + (isFocused ? 'active' : '')}
                style={{
                  left: `${50 + 44 * Math.cos(a)}%`,
                  top: `${50 + 44 * Math.sin(a)}%`,
                  x: '-50%',
                  y: '-50%',
                  borderColor: isFocused ? accent : 'rgba(118, 200, 147, 0.22)',
                  color: isFocused ? '#e7eee9' : '#c3d5c5',
                  boxShadow: isFocused
                    ? `0 0 24px ${accent}33, inset 0 0 12px ${accent}14`
                    : 'none',
                }}
                animate={{
                  scale: isFocused ? 1.07 : 1,
                  opacity: isDimmed ? 0.52 : 1,
                }}
                whileHover={shouldReduceMotion ? undefined : { scale: 1.09 }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                onMouseEnter={() => {
                  setHovered(i);
                  setActive(i);
                }}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
              >
                <span style={{ color: accent }}>{String(i + 1).padStart(2, '0')}</span>
                {name}
              </motion.button>
            );
          })}
        </motion.div>

        {/* Selected Domain Node Details */}
        <aside className="domain-detail" aria-live="polite">
          <span className="eyebrow" style={{ color: activeAccent }}>
            SELECTED NODE / {String(active + 1).padStart(2, '0')}
          </span>
          <h3>{domains[active][0]}</h3>
          <p>{domains[active][1]}</p>
          <div className="learning-path">
            <small style={{ color: activeAccent }}>YOUR FIRST STEP</small>
            <p>{domains[active][2]}</p>
          </div>
          <a className="text-link" href="#tools">
            EXPLORE THE ARSENAL <ArrowUpRight size={16} />
          </a>
        </aside>
      </div>
    </section>
  );
}
