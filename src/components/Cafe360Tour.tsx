import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls } from '@react-three/drei';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Eye, Navigation, RefreshCw } from 'lucide-react';
import { CAFE_INFO, PANORAMA_VIEWS, type PanoramaView } from '../data/cafeData';
import styles from './Cafe360Tour.module.css';

gsap.registerPlugin(ScrollTrigger);

interface SphereSceneProps {
  view: PanoramaView;
  scrollProgressRef: React.MutableRefObject<number>;
  angleTextRef: React.MutableRefObject<HTMLSpanElement | null>;
  onTextureReady: () => void;
  onTextureError: () => void;
}

const PanoramaSphereScene: React.FC<SphereSceneProps> = ({
  view,
  scrollProgressRef,
  angleTextRef,
  onTextureReady,
  onTextureError,
}) => {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);
  const lastScrollAngleRef = useRef(0);
  const isUserDraggingRef = useRef(false);

  useEffect(() => {
    let active = true;
    const loader = new THREE.TextureLoader();
    loader.setCrossOrigin('anonymous');

    loader.load(
      view.textureUrl,
      (loaded) => {
        if (!active) {
          loaded.dispose();
          return;
        }
        loaded.colorSpace = THREE.SRGBColorSpace;
        loaded.needsUpdate = true;
        setTexture((prev) => {
          prev?.dispose();
          return loaded;
        });
        onTextureReady();
      },
      undefined,
      () => {
        if (!active) return;
        onTextureError();
      }
    );

    return () => {
      active = false;
    };
  }, [view.textureUrl, onTextureReady, onTextureError]);

  useEffect(() => {
    return () => {
      texture?.dispose();
    };
  }, [texture]);

  useEffect(() => {
    const initialRad = THREE.MathUtils.degToRad(view.heading);
    lastScrollAngleRef.current = scrollProgressRef.current * Math.PI * 2;
    if (controlsRef.current) {
      controlsRef.current.setAzimuthalAngle(-initialRad);
      controlsRef.current.update();
    } else {
      camera.rotation.y = -initialRad;
    }
  }, [view.id, view.heading, camera, scrollProgressRef]);

  useFrame((_, rawDelta) => {
    const deltaTime = Math.min(rawDelta, 0.05);
    const targetScrollAngle = scrollProgressRef.current * Math.PI * 2;
    const scrollDelta = targetScrollAngle - lastScrollAngleRef.current;

    // Strict Left-to-Right (L -> R) pan:
    // Idle auto-drift (+0.08 rad/s visual L->R) + GSAP ScrollTrigger 360deg L->R sweep
    const autoDrift = isUserDraggingRef.current ? 0 : deltaTime * 0.08;
    const totalStep = scrollDelta + autoDrift;

    if (Math.abs(totalStep) > 0.00001) {
      if (controlsRef.current) {
        const currentAzimuth = controlsRef.current.getAzimuthalAngle();
        controlsRef.current.setAzimuthalAngle(currentAzimuth - totalStep);
        controlsRef.current.update();
      } else {
        camera.rotation.y -= totalStep;
      }
      lastScrollAngleRef.current = targetScrollAngle;
    }

    if (angleTextRef.current) {
      const azimuth = controlsRef.current
        ? -controlsRef.current.getAzimuthalAngle()
        : -camera.rotation.y;
      const deg = ((Math.round(THREE.MathUtils.radToDeg(azimuth)) % 360) + 360) % 360;
      angleTextRef.current.textContent = `PAN: L → R • ${String(deg).padStart(3, '0')}° • 21.2094° N, 81.3260° E`;
    }
  });

  return (
    <>
      <OrbitControls
        ref={controlsRef}
        enableZoom={false}
        enablePan={false}
        enableDamping
        dampingFactor={0.07}
        rotateSpeed={-0.45}
        onStart={() => {
          isUserDraggingRef.current = true;
        }}
        onEnd={() => {
          isUserDraggingRef.current = false;
        }}
      />
      {texture && (
        <mesh scale={[-1, 1, 1]}>
          <sphereGeometry args={[500, 60, 40]} />
          <meshBasicMaterial map={texture} side={THREE.BackSide} />
        </mesh>
      )}

      {/* Interactive 3D Floating Hotspots */}
      {texture &&
        view.hotspots.map((hs) => (
          <Html key={hs.id} position={hs.position} center distanceFactor={280}>
            <div className={styles.hotspotTag}>
              <span className={styles.hotspotTitle}>● {hs.label}</span>
              <span className={styles.hotspotDetail}>{hs.detail}</span>
            </div>
          </Html>
        ))}
    </>
  );
};

interface Cafe360TourProps {
  enablePin?: boolean;
}

export const Cafe360Tour: React.FC<Cafe360TourProps> = ({ enablePin = true }) => {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const iframeTiltRef = useRef<HTMLDivElement>(null);
  const vhsFlashRef = useRef<HTMLDivElement>(null);
  const angleTextRef = useRef<HTMLSpanElement | null>(null);
  const scrollProgressRef = useRef(0);

  const [activeViewIndex, setActiveViewIndex] = useState(0);
  const [renderMode, setRenderMode] = useState<'sphere' | 'embed'>('sphere');
  const [textureLoaded, setTextureLoaded] = useState(false);
  const [corsFallbackTriggered, setCorsFallbackTriggered] = useState(false);

  const activeView = PANORAMA_VIEWS[activeViewIndex] ?? PANORAMA_VIEWS[0];
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${CAFE_INFO.name} ${CAFE_INFO.address}`
  )}`;

  const handleTextureReady = useCallback(() => {
    setTextureLoaded(true);
  }, []);

  const handleTextureError = useCallback(() => {
    setCorsFallbackTriggered(true);
    setRenderMode('embed');
  }, []);

  const handleSwitchView = (index: number) => {
    if (index === activeViewIndex) return;
    if (PANORAMA_VIEWS[index]?.mode === 'pano' && renderMode === 'sphere') {
      setTextureLoaded(false);
    }
    setActiveViewIndex(index);

    // 0.35s horizontal VHS scanline flash
    if (vhsFlashRef.current) {
      gsap.fromTo(
        vhsFlashRef.current,
        { opacity: 0.92, y: -12 },
        { opacity: 0, y: 0, duration: 0.35, ease: 'power2.out' }
      );
    }
  };

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !pinRef.current) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      gsap.from('.js-360-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 82%',
          once: true,
        },
      });

      const updateTiltAndProgress = (progress: number) => {
        scrollProgressRef.current = progress;

        if (iframeTiltRef.current && (renderMode === 'embed' || activeView.mode === 'map')) {
          const rotY = (progress - 0.5) * 6;
          const rotX = (0.5 - progress) * 2.5;
          gsap.set(iframeTiltRef.current, {
            rotateY: rotY,
            rotateX: rotX,
            scale: 1.01,
          });
        }

        if ((renderMode === 'embed' || activeView.mode === 'map') && angleTextRef.current) {
          const deg = Math.round((activeView.heading + progress * 360) % 360);
          angleTextRef.current.textContent = `PAN: L → R • ${String(deg).padStart(3, '0')}° • 21.2094° N, 81.3260° E`;
        }
      };

      if (enablePin) {
        mm.add('(min-width: 1024px)', () => {
          ScrollTrigger.create({
            trigger: pinRef.current,
            start: 'top top',
            end: '+=1550',
            pin: true,
            scrub: 1.2,
            onUpdate: (self) => updateTiltAndProgress(self.progress),
          });
        });

        mm.add('(max-width: 1023px)', () => {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2,
            onUpdate: (self) => updateTiltAndProgress(self.progress),
          });
        });
      } else {
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2,
          onUpdate: (self) => updateTiltAndProgress(self.progress),
        });
      }
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, [enablePin, renderMode, activeView.heading, activeView.mode]);

  const showMapOrEmbed = activeView.mode === 'map' || renderMode === 'embed';

  return (
    <section
      ref={sectionRef}
      id="cafe-360-tour"
      className={styles.section}
      aria-label="Interactive 360 Degree Cafe Interior Tour"
    >
      <div ref={pinRef} className={styles.pinStage}>
        <div className="container">
          <div className={`${styles.headerRow} js-360-reveal`}>
            <div>
              <div className={styles.kicker}>360° LEFT-TO-RIGHT EXPLORER • BHILAI</div>
              <h2 className={styles.title}>STEP INSIDE THE 90&apos;S CAFE.</h2>
            </div>

            <div className="stamp-pill stamp-pill--green">
              <Compass size={14} /> PAN: L → R • 21.2094° N, 81.3260° E
            </div>
          </div>

          <div className={`${styles.controlsBar} js-360-reveal`}>
            <div className={styles.tabs} role="tablist" aria-label="360 degree cafe views">
              {PANORAMA_VIEWS.map((view, idx) => (
                <button
                  key={view.id}
                  type="button"
                  role="tab"
                  aria-selected={activeViewIndex === idx}
                  onClick={() => handleSwitchView(idx)}
                  className={`${styles.tabBtn} ${
                    activeViewIndex === idx ? styles.tabBtnActive : ''
                  }`}
                >
                  <span className={styles.cassetteReel} aria-hidden="true" />
                  <span>{view.tabLabel}</span>
                </button>
              ))}
            </div>

            <div className={styles.rightActions}>
              {activeView.mode === 'pano' && (
                <button
                  type="button"
                  className={styles.modePillBtn}
                  onClick={() =>
                    setRenderMode((prev) => (prev === 'sphere' ? 'embed' : 'sphere'))
                  }
                >
                  <Eye size={14} />
                  <span>
                    {renderMode === 'sphere' ? 'SWITCH TO STREET VIEW' : 'SWITCH TO 3D SPHERE'}
                  </span>
                </button>
              )}

              <a
                href={directionsUrl}
                target="_blank"
                rel="noreferrer"
                className={`${styles.modePillBtn} ${styles.directionsBtn}`}
              >
                <Navigation size={14} />
                <span>GET DIRECTIONS ↗</span>
              </a>
            </div>
          </div>

          <div className={`${styles.viewportShell} js-360-reveal`}>
            {!showMapOrEmbed ? (
              <div className={styles.sceneLayer}>
                {!textureLoaded && (
                  <div className={styles.loadingCover}>
                    <RefreshCw size={20} className="vinyl-disc-spin" />
                    <span>LOADING 360° EQUIRECTANGULAR INTERIOR...</span>
                  </div>
                )}
                <Canvas
                  camera={{ position: [0, 0, 0.1], fov: 72, near: 0.1, far: 1000 }}
                  dpr={[1, 1.75]}
                  gl={{ antialias: true, powerPreference: 'high-performance' }}
                >
                  <PanoramaSphereScene
                    view={activeView}
                    scrollProgressRef={scrollProgressRef}
                    angleTextRef={angleTextRef}
                    onTextureReady={handleTextureReady}
                    onTextureError={handleTextureError}
                  />
                </Canvas>
              </div>
            ) : (
              <div ref={iframeTiltRef} className={styles.iframeWrap}>
                <iframe
                  key={activeView.panoId}
                  src={activeView.embedUrl}
                  title={`360° Explorer — ${activeView.title}`}
                  className={styles.streetViewIframe}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}

            {/* 0.35s VHS Scanline Flash */}
            <div ref={vhsFlashRef} className={styles.vhsFlash} aria-hidden="true" />

            {/* Retro Camera Viewfinder HUD Overlay */}
            <div className={styles.hudOverlay} aria-hidden="true">
              <div className={styles.cornerTL} />
              <div className={styles.cornerTR} />
              <div className={styles.cornerBL} />
              <div className={styles.cornerBR} />
              <div className={styles.reticle}>[ + ]</div>

              <div className={styles.hudTop}>
                <div className={styles.hudPill}>
                  <span className={styles.recDot} />
                  <span>{activeView.panoId}</span>
                </div>
                <div className={styles.hudPill}>
                  <span ref={angleTextRef}>
                    PAN: L → R • {Math.round(activeView.heading)}° • 21.2094° N, 81.3260° E
                  </span>
                </div>
              </div>

              <div className={styles.hudBottom}>
                <div className={styles.hintBanner}>
                  SCROLL TO PAN LEFT → RIGHT 360° OR DRAG TO EXPLORE
                </div>
                <div className={styles.hudPill}>
                  {activeView.mode === 'map'
                    ? 'SHIVAJI CHOWK 3D MAP'
                    : corsFallbackTriggered
                      ? 'STREET VIEW 360° (AUTO-FALLBACK)'
                      : renderMode === 'sphere'
                        ? 'THREE.JS 360° SPHERE (L → R)'
                        : 'GOOGLE STREET VIEW 360°'}
                </div>
              </div>
            </div>
          </div>

          <div className={styles.roomMeta}>
            <span>
              <strong>{activeView.title}</strong> — {activeView.subtitle}
            </span>
            <span>
              {CAFE_INFO.landmark.toUpperCase()} • {activeView.lat}, {activeView.lng}
            </span>
          </div>

          <div className="ink-divider" style={{ marginTop: '1rem' }} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
};
