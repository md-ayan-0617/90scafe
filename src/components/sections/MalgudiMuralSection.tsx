import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Camera, PenTool } from 'lucide-react';
import { CAFE_INFO } from '../../data/cafeData';
import { ImageWithFallback } from '../artwork/ImageWithFallback';
import styles from './MalgudiMuralSection.module.css';

gsap.registerPlugin(ScrollTrigger);

export const MalgudiMuralSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const photoWrapRef = useRef<HTMLDivElement>(null);
  const scanlineRef = useRef<HTMLDivElement>(null);
  const [showRealPhoto, setShowRealPhoto] = useState(false);

  // SVG Scroll-Draw + Ambient Loops + Parallax
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || showRealPhoto || !sectionRef.current || !svgRef.current) return;

    const ctx = gsap.context(() => {
      const prepPaths = (selector: string) => {
        const els = svgRef.current?.querySelectorAll<SVGGeometryElement>(selector) ?? [];
        els.forEach((el) => {
          const len = el.getTotalLength ? el.getTotalLength() : 280;
          gsap.set(el, {
            strokeDasharray: len,
            strokeDashoffset: len,
          });
        });
        return els;
      };

      const stage1Paths = prepPaths('.js-stage-1');
      const stage2Paths = prepPaths('.js-stage-2');
      const stage3Paths = prepPaths('.js-stage-3');

      gsap.set('.js-stage-3-fade', { opacity: 0, scale: 0.85, transformOrigin: 'center center' });
      gsap.set('.js-lyric-reveal', { opacity: 0, y: 10 });

      // Staged 3-phase Scroll-Scrubbed Drawing Timeline (0-35%, 35-70%, 70-100%)
      const drawTl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          end: 'center 30%',
          scrub: 1,
        },
      });

      // Stage 1 (0% -> 35%): Horizon hills, railway tracks, Malgudi station, leafy trees
      drawTl.to(
        stage1Paths,
        {
          strokeDashoffset: 0,
          duration: 0.35,
          stagger: { amount: 0.22 },
          ease: 'none',
        },
        0
      );

      // Stage 2 (35% -> 70%): Vintage bus, town statue, bicycle, postbox & playful running kids
      drawTl.to(
        stage2Paths,
        {
          strokeDashoffset: 0,
          duration: 0.35,
          stagger: { amount: 0.25 },
          ease: 'none',
        },
        0.35
      );

      // Stage 3 (70% -> 100%): Kite string, red kite, sunbeams & Hindi lyric notes
      drawTl
        .to(
          stage3Paths,
          {
            strokeDashoffset: 0,
            duration: 0.26,
            stagger: { amount: 0.14 },
            ease: 'none',
          },
          0.7
        )
        .to(
          '.js-stage-3-fade',
          {
            opacity: 1,
            scale: 1,
            duration: 0.16,
            stagger: 0.04,
            ease: 'back.out(1.6)',
          },
          0.8
        )
        .to(
          '.js-lyric-reveal',
          {
            opacity: 1,
            y: 0,
            duration: 0.15,
            stagger: 0.04,
            ease: 'power2.out',
          },
          0.84
        );

      // Continuous ambient breeze sway on the Postbox Red kite
      gsap.to('.js-red-kite', {
        y: -9,
        x: 4,
        rotation: 5,
        transformOrigin: 'center center',
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Continuous subtle graphic sunbeam rotation
      gsap.to('.js-sun-rays', {
        rotation: 360,
        transformOrigin: '1088px 88px',
        duration: 46,
        repeat: -1,
        ease: 'none',
      });

      // Layered depth parallax across background vs foreground elements
      gsap.to('.js-parallax-bg', {
        x: -16,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });

      gsap.to('.js-parallax-fg', {
        x: 24,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [showRealPhoto]);

  // Photocopy scanline wipe when peeking at the real cafe mural photo
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!showRealPhoto || prefersReduced || !photoWrapRef.current || !scanlineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        photoWrapRef.current,
        { clipPath: 'inset(0 0 100% 0)' },
        { clipPath: 'inset(0 0 0% 0)', duration: 0.75, ease: 'power2.out' }
      );
      gsap.fromTo(
        scanlineRef.current,
        { top: '0%', opacity: 1 },
        { top: '100%', opacity: 0, duration: 0.8, ease: 'power2.out' }
      );
    }, photoWrapRef);

    return () => ctx.revert();
  }, [showRealPhoto]);

  return (
    <section id="malgudi-mural" ref={sectionRef} className={styles.section}>
      <div className="container">
        <div className={styles.headerRow}>
          <div>
            <div className={styles.kicker}>01 / HAND-INKED PLASTER MURAL</div>
            <h2 className={styles.title}>
              TA NA NA, TANA NA NA NA...
              <br />
              MALGUDI JUNCTION, BHILAI.
            </h2>
          </div>

          <button
            type="button"
            className={styles.togglePhotoBtn}
            onClick={() => setShowRealPhoto((prev) => !prev)}
          >
            {showRealPhoto ? (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <PenTool size={14} /> VIEW INK MURAL SVG
              </span>
            ) : (
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem' }}>
                <Camera size={14} /> PEEK REAL CAFE PHOTO
              </span>
            )}
          </button>
        </div>

        <div className={styles.muralFrame}>
          {showRealPhoto ? (
            <div ref={photoWrapRef} className={styles.photoOverlay}>
              <div ref={scanlineRef} className={styles.scanlineWipe} aria-hidden="true" />
              <ImageWithFallback
                src={CAFE_INFO.photoSlots.malgudiMural}
                alt="The 90's Cafe hand-drawn Malgudi Days wall mural in Bhilai"
                fallbackTitle="MALGUDI STATION MURAL"
                fallbackSubtitle="Drop real cafe photo at public/images/malgudi-mural.jpg"
                className={styles.photoImg}
              />
              <div className={styles.photoCaption}>
                REAL INTERIOR SHOT — MALGUDI STATION WALL &amp; QUILTED SADDLE LEATHER BOOTHS
              </div>
            </div>
          ) : (
            <svg
              ref={svgRef}
              viewBox="0 0 1200 560"
              className={styles.muralSvg}
              fill="none"
              stroke="#141414"
              strokeLinecap="round"
              strokeLinejoin="round"
              role="img"
              aria-label="Expressive hand-inked Malgudi Days storybook mural with running kids, red kite, railway station, and town square"
            >
              {/* Warm Matte Plaster Wall Canvas */}
              <rect x="0" y="0" width="1200" height="560" fill="#F2EFE9" stroke="none" />

              {/* Subtle Paper Hatch Grain Lines */}
              <g opacity="0.16" stroke="#141414" strokeWidth="1">
                <line x1="24" y1="538" x2="1176" y2="538" />
                <line x1="60" y1="546" x2="420" y2="546" />
                <line x1="740" y1="546" x2="1120" y2="546" />
              </g>

              {/* =========================================================
                  STAGE 1 (0–35%): HILLS, CLOUDS, TRACKS, STATION & TREES
                  ========================================================= */}

              {/* Background Rolling Hills, Hand-Inked Clouds & Overhead Wires */}
              <g className="js-parallax-bg">
                <path
                  className="js-stage-1"
                  d="M0 305 Q 150 245 310 288 T 650 278 T 980 265 T 1200 292"
                  strokeWidth="1.9"
                />
                <path
                  className="js-stage-1"
                  d="M420 275 Q 530 218 655 268"
                  strokeWidth="1.8"
                />
                {/* Fluffy Hand-Inked Clouds */}
                <path
                  className="js-stage-1"
                  d="M415 92 C415 76 436 68 452 78 C462 60 494 60 506 78 C524 72 544 82 542 98 C554 108 544 122 526 122 L428 122 C410 122 404 102 415 92 Z"
                  fill="#FAF8F4"
                  strokeWidth="2.1"
                />
                <path
                  className="js-stage-1"
                  d="M845 78 C845 64 864 58 876 66 C886 50 914 52 924 68 C940 64 956 74 952 88 C960 98 952 108 936 108 L856 108 C842 108 836 90 845 78 Z"
                  fill="#FAF8F4"
                  strokeWidth="2"
                />
                {/* Telegraph Poles & Wires */}
                <path className="js-stage-1" d="M56 172v124 M42 184h28 M44 200h24" strokeWidth="2.2" />
                <path className="js-stage-1" d="M460 198v90 M448 208h24" strokeWidth="1.9" />
                <path className="js-stage-1" d="M980 185v115 M968 195h24" strokeWidth="1.9" />
                <path
                  className="js-stage-1"
                  d="M56 184 Q 260 228 460 208 Q 720 238 980 195 Q 1090 218 1196 196"
                  strokeWidth="1.5"
                />
                <path
                  className="js-stage-1"
                  d="M56 200 Q 260 242 460 220 Q 720 250 980 208"
                  strokeWidth="1.2"
                />
              </g>

              {/* Lush Leafy Banyan Tree Behind Station (Left-Center) */}
              <g>
                {/* Textured Trunk & Branches */}
                <path
                  className="js-stage-1"
                  d="M324 316 C326 276 322 238 308 206 M346 316 C344 274 352 236 372 204 M334 256 L336 202"
                  strokeWidth="2.8"
                />
                <path className="js-stage-1" d="M332 276v32 M340 260v26" strokeWidth="1.6" />
                {/* Scalloped Leafy Canopy Clusters */}
                <path
                  className="js-stage-1"
                  d="M256 202 C236 186 240 152 268 146 C264 118 296 96 326 108 C346 84 392 92 402 124 C432 124 446 156 426 182 C436 206 410 224 386 216 C362 228 326 226 306 214 C284 224 260 218 256 202 Z"
                  fill="#EAE5DC"
                  strokeWidth="2.8"
                />
                {/* Leaf clusters & inner ink hatch texture */}
                <path
                  className="js-stage-1"
                  d="M276 164 C288 152 308 154 316 166 M332 132 C348 122 368 126 376 140 M372 174 C388 166 406 172 412 186 M298 192 C312 184 328 186 338 196"
                  strokeWidth="1.8"
                />
              </g>

              {/* Lush Tree & Shrubs on Far Right Edge */}
              <g>
                <path
                  className="js-stage-1"
                  d="M1142 426 C1144 374 1140 326 1126 286 M1164 426 C1162 372 1170 326 1186 286"
                  strokeWidth="2.8"
                />
                <path
                  className="js-stage-1"
                  d="M1076 286 C1054 268 1062 230 1094 226 C1098 192 1142 176 1170 198 C1202 194 1222 230 1204 260 C1210 288 1182 308 1152 298 C1128 310 1092 306 1076 286 Z"
                  fill="#EAE5DC"
                  strokeWidth="2.6"
                />
                <path
                  className="js-stage-1"
                  d="M1098 254 C1114 242 1134 246 1144 258 M1152 224 C1168 214 1186 218 1192 232"
                  strokeWidth="1.8"
                />
              </g>

              {/* Tiled-Roof MALGUDI Railway Station Building (Left) */}
              <g>
                {/* Pitched Tiled Roof & Overhang */}
                <path
                  className="js-stage-1"
                  d="M84 244 L214 156 L344 244 L334 256 L214 176 L94 256 Z"
                  fill="#E4DFD5"
                  strokeWidth="2.8"
                />
                {/* Roof Tile Lines */}
                <path
                  className="js-stage-1"
                  d="M132 222 L214 168 L296 222 M162 236 L214 202 L266 236"
                  strokeWidth="1.8"
                />
                {/* Main Plaster Station Walls */}
                <rect
                  className="js-stage-1"
                  x="108"
                  y="246"
                  width="212"
                  height="156"
                  fill="#FAF8F4"
                  strokeWidth="2.8"
                />
                {/* Side Ticket Veranda */}
                <path
                  className="js-stage-1"
                  d="M320 278 L368 292 L368 402 L320 402"
                  fill="#FAF8F4"
                  strokeWidth="2.4"
                />
                {/* Gable Cross-Clock */}
                <circle className="js-stage-1" cx="214" cy="212" r="18" fill="#FAF8F4" strokeWidth="2.4" />
                <path className="js-stage-1" d="M214 198v28 M200 212h28" strokeWidth="2" />
                {/* MALGUDI Signboard */}
                <rect className="js-stage-1" x="150" y="260" width="128" height="36" fill="#FAF8F4" strokeWidth="2.6" />
                <text
                  x="214"
                  y="285"
                  textAnchor="middle"
                  fill="#141414"
                  stroke="none"
                  fontFamily="Space Mono, monospace"
                  fontSize="20"
                  fontWeight="700"
                  letterSpacing="2"
                >
                  MALGUDI
                </text>
                {/* Arched Doorway & Paneled Windows */}
                <path
                  className="js-stage-1"
                  d="M190 402 V334 C190 318 238 318 238 334 V402"
                  fill="#E4DFD5"
                  strokeWidth="2.6"
                />
                <line className="js-stage-1" x1="214" y1="322" x2="214" y2="402" strokeWidth="2" />
                <rect className="js-stage-1" x="128" y="320" width="42" height="44" fill="#FAF8F4" strokeWidth="2.2" />
                <path className="js-stage-1" d="M149 320v44 M128 342h42" strokeWidth="1.8" />
                <rect className="js-stage-1" x="258" y="320" width="42" height="44" fill="#FAF8F4" strokeWidth="2.2" />
                <path className="js-stage-1" d="M279 320v44 M258 342h42" strokeWidth="1.8" />

                {/* Wooden Picket Fence */}
                <path
                  className="js-stage-1"
                  d="M18 352h90 M18 378h90 M30 336l6-10 6 10v66h-12z M54 336l6-10 6 10v66h-12z M78 336l6-10 6 10v66h-12z"
                  fill="#FAF8F4"
                  strokeWidth="2.4"
                />

                {/* Curved Diagonal Railway Tracks & Wooden Sleepers */}
                <path className="js-stage-1" d="M16 520 Q 185 452 346 402" strokeWidth="3" />
                <path className="js-stage-1" d="M32 548 Q 212 468 386 402" strokeWidth="3" />
                <path
                  className="js-stage-1"
                  d="M52 508l26 24 M102 486l24 22 M154 464l22 20 M206 444l20 18 M258 426l18 16 M308 410l16 14"
                  strokeWidth="2.8"
                />
              </g>

              {/* Ground Line, Wildflowers & Grass Tufts */}
              <g>
                <path
                  className="js-stage-1"
                  d="M340 472 Q 580 462 820 474 T 1185 466"
                  strokeWidth="2.4"
                />
                {/* Grass tufts & tiny wildflowers */}
                <path
                  className="js-stage-1"
                  d="M368 472l-6-14 M372 472l2-18 M376 472l8-12 M512 470l-5-12 M517 470l3-16 M522 470l7-11 M716 470l-4-14 M721 470l4-16 M726 470l8-10 M968 470l-5-14 M974 470l3-16 M979 470l7-11"
                  strokeWidth="2"
                />
                <circle className="js-stage-1" cx="372" cy="451" r="3" fill="#FAF8F4" strokeWidth="1.6" />
                <circle className="js-stage-1" cx="722" cy="452" r="3" fill="#FAF8F4" strokeWidth="1.6" />
                <circle className="js-stage-1" cx="974" cy="451" r="3" fill="#FAF8F4" strokeWidth="1.6" />
              </g>

              {/* =========================================================
                  STAGE 2 (35–70%): BUS, STATUE, BICYCLE, POSTBOX & KIDS
                  ========================================================= */}

              {/* Vintage Malgudi Town Bus with Passengers & Luggage Rack */}
              <g>
                <rect
                  className="js-stage-2"
                  x="672"
                  y="246"
                  width="136"
                  height="64"
                  rx="10"
                  fill="#FAF8F4"
                  strokeWidth="2.6"
                />
                {/* Roof Luggage Rack & Bundles */}
                <path className="js-stage-2" d="M686 246v-12h104v12 M706 234c6-10 22-10 28 0 M742 234c8-12 28-12 34 0" strokeWidth="2.2" />
                {/* Bus Windows & Waving Passengers */}
                <rect className="js-stage-2" x="684" y="258" width="24" height="22" strokeWidth="2" />
                <rect className="js-stage-2" x="716" y="258" width="24" height="22" strokeWidth="2" />
                <rect className="js-stage-2" x="748" y="258" width="24" height="22" strokeWidth="2" />
                <rect className="js-stage-2" x="780" y="258" width="20" height="22" strokeWidth="2" />
                <circle className="js-stage-2" cx="696" cy="271" r="4.5" strokeWidth="1.6" />
                <circle className="js-stage-2" cx="728" cy="271" r="4.5" strokeWidth="1.6" />
                <circle className="js-stage-2" cx="760" cy="271" r="4.5" strokeWidth="1.6" />
                {/* Bus Grille, Headlight & Wheels */}
                <line className="js-stage-2" x1="672" y1="290" x2="808" y2="290" strokeWidth="2" />
                <circle className="js-stage-2" cx="702" cy="312" r="12" fill="#141414" strokeWidth="2.4" />
                <circle className="js-stage-2" cx="702" cy="312" r="5" fill="#FAF8F4" strokeWidth="1.6" />
                <circle className="js-stage-2" cx="778" cy="312" r="12" fill="#141414" strokeWidth="2.4" />
                <circle className="js-stage-2" cx="778" cy="312" r="5" fill="#FAF8F4" strokeWidth="1.6" />
              </g>

              {/* Town Square Statue Pedestal (Right-Center) */}
              <g>
                {/* Pedestal & Steps */}
                <rect className="js-stage-2" x="852" y="236" width="114" height="154" fill="#FAF8F4" strokeWidth="2.6" />
                <rect className="js-stage-2" x="832" y="390" width="154" height="22" fill="#EAE5DC" strokeWidth="2.5" />
                <rect className="js-stage-2" x="812" y="412" width="194" height="24" fill="#FAF8F4" strokeWidth="2.5" />
                {/* Plaque Script Lines */}
                <path
                  className="js-stage-2"
                  d="M872 266h74 M872 284h62 M872 302h70 M872 320h54"
                  strokeWidth="1.8"
                />
                {/* Sculpted Figure atop Pedestal */}
                <circle className="js-stage-2" cx="909" cy="140" r="15" fill="#FAF8F4" strokeWidth="2.5" />
                <path
                  className="js-stage-2"
                  d="M888 158h42l8 48h-58z M894 206l-6 30 M922 206l8 30 M888 164l-18 22 M930 164l18-16"
                  fill="#FAF8F4"
                  strokeWidth="2.5"
                />
              </g>

              {/* Classic Red Indian Postbox & Vintage Roadster Bicycle (Right) */}
              <g>
                {/* Iconic Postbox Red Letterbox */}
                <path
                  className="js-stage-2"
                  d="M1076 348 C1076 334 1112 334 1112 348 V438 H1076 Z"
                  fill="#D93829"
                  strokeWidth="2.6"
                />
                <rect className="js-stage-2" x="1072" y="346" width="44" height="9" rx="2" fill="#D93829" strokeWidth="2.4" />
                <rect className="js-stage-2" x="1084" y="366" width="20" height="6" fill="#141414" strokeWidth="1.8" />
                <path className="js-stage-2" d="M1074 438h40v12h-40z" fill="#EAE5DC" strokeWidth="2.4" />

                {/* Vintage Bicycle with Spoked Wheels */}
                <circle className="js-stage-2" cx="998" cy="434" r="24" strokeWidth="2.5" />
                <circle className="js-stage-2" cx="1072" cy="434" r="24" strokeWidth="2.5" />
                <path
                  className="js-stage-2"
                  d="M998 434 L1026 396 L1060 396 L1032 434 Z M1060 396 L1072 434 M1026 396 L1022 384 M1014 384h18 M1058 380h16 M1060 396l2-16"
                  strokeWidth="2.4"
                />
                <path className="js-stage-2" d="M998 410v48 M974 434h48 M1072 410v48 M1048 434h48" strokeWidth="1" />
              </g>

              {/* FOREGROUND EXPRESSIVE STORYBOOK CHARACTERS (NO STICK FIGURES!) */}
              <g className="js-parallax-fg">
                {/* 1. LEFT-CENTER KIDS: Boy kicking Postbox Red ball + Laughing Girl */}
                {/* Boy in striped tee & shorts running with joy */}
                <g>
                  {/* Back leg & front kicking leg */}
                  <path
                    className="js-stage-2"
                    d="M412 430 L394 468 L384 472 M432 428 L452 456 L464 452"
                    strokeWidth="3"
                  />
                  {/* Shorts */}
                  <path
                    className="js-stage-2"
                    d="M404 402h36l6 28h-18l-4-12-4 12h-18z"
                    fill="#141414"
                    strokeWidth="2.4"
                  />
                  {/* Striped T-Shirt Torso */}
                  <path
                    className="js-stage-2"
                    d="M402 356 C412 348 432 348 442 356 L444 402 H400 Z"
                    fill="#FAF8F4"
                    strokeWidth="2.5"
                  />
                  <path className="js-stage-2" d="M402 370h40 M401 384h42" strokeWidth="2.1" />
                  {/* Raised Expressive Arms */}
                  <path
                    className="js-stage-2"
                    d="M402 362 L378 344 L372 336 M442 362 L464 344 L470 338"
                    strokeWidth="2.6"
                  />
                  {/* Expressive Head, Hair in Motion, Eyes & Grin */}
                  <circle className="js-stage-2" cx="422" cy="332" r="17" fill="#FAF8F4" strokeWidth="2.6" />
                  <path
                    className="js-stage-2"
                    d="M406 328 C406 314 432 310 438 322 C442 320 444 314 438 310"
                    fill="#141414"
                    strokeWidth="2.2"
                  />
                  <circle className="js-stage-2" cx="417" cy="331" r="1.6" fill="#141414" />
                  <circle className="js-stage-2" cx="428" cy="331" r="1.6" fill="#141414" />
                  <path className="js-stage-2" d="M416 339 C420 344 428 344 431 339" strokeWidth="2" />
                  {/* Postbox Red Ball */}
                  <circle className="js-stage-2" cx="478" cy="458" r="12" fill="#D93829" strokeWidth="2.4" />
                  <path className="js-stage-2" d="M470 451c6 4 10 8 14 14" strokeWidth="1.5" />
                </g>

                {/* Laughing Girl with twin braids clapping beside the station */}
                <g>
                  {/* Legs & Shoes */}
                  <path className="js-stage-2" d="M498 424 L492 468 H484 M516 424 L524 468 H532" strokeWidth="2.8" />
                  {/* Flared Skirt */}
                  <path
                    className="js-stage-2"
                    d="M492 396h30l14 30h-58z"
                    fill="#EAE5DC"
                    strokeWidth="2.5"
                  />
                  {/* Top */}
                  <path
                    className="js-stage-2"
                    d="M494 358h26l4 38h-34z"
                    fill="#FAF8F4"
                    strokeWidth="2.4"
                  />
                  <path className="js-stage-2" d="M493 374h28" strokeWidth="1.8" />
                  {/* Clapping Arms */}
                  <path className="js-stage-2" d="M494 364 L478 380 L492 384 M520 364 L534 380 L520 384" strokeWidth="2.4" />
                  {/* Head & Twin Braids */}
                  <circle className="js-stage-2" cx="507" cy="336" r="16" fill="#FAF8F4" strokeWidth="2.5" />
                  <path
                    className="js-stage-2"
                    d="M492 332 C494 318 520 318 522 332 M492 334 C482 344 480 356 484 362 M522 334 C532 344 534 356 530 362"
                    strokeWidth="2.6"
                  />
                  <circle className="js-stage-2" cx="502" cy="335" r="1.5" fill="#141414" />
                  <circle className="js-stage-2" cx="513" cy="335" r="1.5" fill="#141414" />
                  <path className="js-stage-2" d="M501 343 Q507 348 513 343" strokeWidth="2" />
                </g>

                {/* 2. CENTER-RIGHT HERO: Swami Running & Flying the Postbox Red Kite */}
                <g>
                  {/* Dynamic Running Legs & Sneakers */}
                  <path
                    className="js-stage-2"
                    d="M598 408 L576 458 L564 464 M618 408 L642 454 L656 456"
                    strokeWidth="3.2"
                  />
                  {/* Shorts */}
                  <path
                    className="js-stage-2"
                    d="M588 378h40l6 32h-18l-6-12-6 12h-20z"
                    fill="#141414"
                    strokeWidth="2.5"
                  />
                  {/* Striped T-Shirt Torso */}
                  <path
                    className="js-stage-2"
                    d="M588 326 C600 318 620 318 632 326 L630 378 H588 Z"
                    fill="#FAF8F4"
                    strokeWidth="2.6"
                  />
                  <path className="js-stage-2" d="M588 340h43 M588 354h42 M588 368h42" strokeWidth="2.2" />
                  {/* Left Arm holding Kite Spool (Charkhi) */}
                  <path className="js-stage-2" d="M588 334 L562 356 L572 368" strokeWidth="2.8" />
                  <rect className="js-stage-2" x="562" y="362" width="16" height="10" rx="2" fill="#E4DFD5" strokeWidth="2.2" />
                  {/* Right Arm Raised Guiding Kite String */}
                  <path className="js-stage-2" d="M630 334 L658 290 L664 280" strokeWidth="2.8" />
                  {/* Expressive Head tilted slightly up */}
                  <circle className="js-stage-2" cx="610" cy="300" r="18" fill="#FAF8F4" strokeWidth="2.7" />
                  <path
                    className="js-stage-2"
                    d="M593 296 C594 278 622 276 628 292 C632 288 634 282 628 278"
                    fill="#141414"
                    strokeWidth="2.4"
                  />
                  <circle className="js-stage-2" cx="606" cy="298" r="1.7" fill="#141414" />
                  <circle className="js-stage-2" cx="618" cy="297" r="1.7" fill="#141414" />
                  <path className="js-stage-2" d="M606 307 C612 312 619 311 622 306" strokeWidth="2.1" />
                </g>

                {/* 3. RIGHT SIDE: Girl Pointing Excitedly Toward the Red Kite */}
                <g>
                  {/* Legs */}
                  <path className="js-stage-2" d="M936 426 L932 470 H924 M954 426 L962 470 H970" strokeWidth="2.8" />
                  {/* Flared Skirt */}
                  <path
                    className="js-stage-2"
                    d="M930 398h30l14 30h-58z"
                    fill="#FAF8F4"
                    strokeWidth="2.5"
                  />
                  <path className="js-stage-2" d="M926 414h38" strokeWidth="1.6" />
                  {/* Striped Shirt */}
                  <path
                    className="js-stage-2"
                    d="M932 360h26l4 38h-34z"
                    fill="#EAE5DC"
                    strokeWidth="2.4"
                  />
                  {/* Left Arm Pointing High Toward Kite */}
                  <path className="js-stage-2" d="M932 366 L892 332 L884 326" strokeWidth="2.6" />
                  <path className="js-stage-2" d="M958 368 L972 396" strokeWidth="2.5" />
                  {/* Head & Ponytail */}
                  <circle className="js-stage-2" cx="945" cy="338" r="16" fill="#FAF8F4" strokeWidth="2.5" />
                  <path
                    className="js-stage-2"
                    d="M930 334 C932 318 958 318 960 334 M960 334 C972 332 978 342 972 354"
                    strokeWidth="2.6"
                  />
                  <circle className="js-stage-2" cx="939" cy="337" r="1.5" fill="#141414" />
                  <circle className="js-stage-2" cx="950" cy="337" r="1.5" fill="#141414" />
                  <path className="js-stage-2" d="M939 345 Q945 350 950 345" strokeWidth="2" />
                </g>
              </g>

              {/* =========================================================
                  STAGE 3 (70–100%): KITE STRING, RED KITE, SUNBEAMS & LYRICS
                  ========================================================= */}

              {/* Long Curved Kite String from Swami's Hand up to the Red Kite */}
              <path
                className="js-stage-3"
                d="M664 280 Q 686 210 732 136"
                strokeWidth="1.9"
              />

              {/* Postbox Red Diamond Kite with Tail Bows (Ambient Breeze Sway) */}
              <g className="js-red-kite js-stage-3-fade">
                <polygon
                  points="732,68 768,112 732,156 696,112"
                  fill="#D93829"
                  stroke="#141414"
                  strokeWidth="3"
                />
                <path d="M732 68v88 M696 112h72" stroke="#141414" strokeWidth="2.2" />
                <path
                  d="M732 156 C722 174 742 184 728 202"
                  stroke="#141414"
                  strokeWidth="2.2"
                />
                <polygon points="728,176 738,184 720,186" fill="#D93829" stroke="#141414" strokeWidth="1.8" />
                <polygon points="732,194 740,202 722,204" fill="#D93829" stroke="#141414" strokeWidth="1.8" />
              </g>

              {/* Bold Retro Graphic Sun & Rotating Sunbeams (Upper Right) */}
              <g className="js-stage-3-fade">
                <g className="js-sun-rays">
                  {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((angle) => (
                    <line
                      key={angle}
                      x1="1088"
                      y1="44"
                      x2="1088"
                      y2="24"
                      stroke="#141414"
                      strokeWidth="3"
                      transform={`rotate(${angle} 1088 88)`}
                    />
                  ))}
                </g>
                <circle cx="1088" cy="88" r="34" fill="#FAF8F4" stroke="#141414" strokeWidth="3" />
                <circle cx="1088" cy="88" r="24" fill="none" stroke="#141414" strokeWidth="1.8" strokeDasharray="4 4" />
              </g>

              {/* Flying Ink Birds in Sky */}
              <path className="js-stage-3" d="M602 96 Q612 86 622 96 Q632 86 642 96" strokeWidth="2.2" />
              <path className="js-stage-3" d="M648 76 Q656 68 664 76 Q672 68 680 76" strokeWidth="2" />
              <path className="js-stage-3" d="M968 118 Q976 110 984 118 Q992 110 1000 118" strokeWidth="2" />

              {/* Iconic Hindi Musical Motif (Upper Left) */}
              <g>
                <text
                  x="56"
                  y="68"
                  fill="#141414"
                  stroke="none"
                  fontFamily="Noto Sans Devanagari, sans-serif"
                  fontSize="26"
                  fontWeight="700"
                  className="js-lyric-reveal"
                >
                  ताss ना ना
                </text>
                <text
                  x="74"
                  y="102"
                  fill="#141414"
                  stroke="none"
                  fontFamily="Noto Sans Devanagari, sans-serif"
                  fontSize="26"
                  fontWeight="700"
                  className="js-lyric-reveal"
                >
                  ताना ना ना
                </text>
                <text
                  x="92"
                  y="136"
                  fill="#D93829"
                  stroke="none"
                  fontFamily="Noto Sans Devanagari, sans-serif"
                  fontSize="28"
                  fontWeight="700"
                  className="js-lyric-reveal"
                >
                  नाsss...
                </text>
                <path
                  className="js-stage-3"
                  d="M214 54l18-8 M222 72l22-2 M218 90l18 8 M248 56c4-10 14-12 16-4 M254 88c4 8 14 8 16 0"
                  strokeWidth="2.4"
                />
              </g>
            </svg>
          )}
        </div>
      </div>

      {/* Our Story & Kitchen Philosophy */}
      <div className={`container ${styles.storyGrid}`}>
        <div className={`ink-box ${styles.storyCard}`}>
          <div className={styles.storyKickerRed}>OUR STORY • BHILAI</div>
          <h3 className={styles.storyTitle}>
            WHERE 1990S NOSTALGIA MEETS PURE VEG COMFORT.
          </h3>
          <p className={styles.storyText}>
            Built around hand-drawn Malgudi Days station stories, Doordarshan evenings, and analog
            vinyl pressings, The 90&apos;s Cafe is Bhilai&apos;s cozy pure-vegetarian living room.
          </p>
        </div>

        <div className={`ink-box ${styles.storyCard}`}>
          <div className={styles.storyKickerGreen}>KITCHEN PHILOSOPHY</div>
          <h3 className={styles.storyTitle}>
            FRESHLY BAKED BREADS. ZERO PRESERVATIVES.
          </h3>
          <p className={styles.storyText}>
            Every sourdough garlic loaf is blistered to order, sauces are slow-simmered in-house,
            and our espresso is pulled fresh from single-origin Chikmagalur dark-roast beans.
          </p>
        </div>
      </div>

      {/* Physical Cafe Seating Bar: Black Backrests + Quilted Saddle Leather */}
      <div className={styles.benchRow}>
        <div className={`container ${styles.backrests}`} aria-hidden="true">
          <div className={styles.backrest} />
          <div className={styles.backrest} />
          <div className={styles.backrest} />
        </div>
        <div className={`leather-quilted ${styles.leatherSeat}`}>
          <div className={`container ${styles.seatMeta}`}>
            <span>QUILTED SADDLE LEATHER BOOTHS • HAND-DRAWN BY LOCAL ARTISTS</span>
            <span>POSTBOX RED KITE EDITION • THE 90&apos;S CAFE BHILAI</span>
          </div>
        </div>
      </div>
    </section>
  );
};
