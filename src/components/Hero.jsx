import { useEffect, useRef } from 'react';
import { HERO_ARCH_IMAGE } from '../data/siteData';

export default function Hero() {
  const bgRef = useRef(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const y = window.scrollY;
        if (bgRef.current && y < window.innerHeight * 1.2) {
          bgRef.current.style.transform = `translate3d(0, ${y * 0.18}px, 0) scale(1.04)`;
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative min-h-[calc(100vh-72px)] min-h-[calc(100dvh-72px)] md:min-h-screen md:min-h-[100dvh] flex items-center md:items-end text-[#f4efe8] bg-[var(--dark)] overflow-hidden pt-20 pb-8 md:pt-32 md:pb-16 lg:pb-24"
    >
      <div
        ref={bgRef}
        className="absolute -inset-[6%] bg-[#16120e] will-change-transform"
        style={{
          backgroundImage: 'linear-gradient(160deg, #211a14 0%, #14100c 70%)',
        }}
      />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to top, rgba(20,16,12,0.85), transparent 55%)',
        }}
      />

      <div
        aria-hidden="true"
        className="hidden md:block animate-float absolute right-[max(5vw,1.25rem)] top-[18vh] w-[min(34vw,380px)] aspect-[3/4.4] border border-[rgba(201,164,106,0.5)] rounded-t-full overflow-hidden shadow-[inset_0_0_90px_rgba(201,164,106,0.18)] z-[1]"
      >
        <img
          src={HERO_ARCH_IMAGE}
          alt=""
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-[14px] border border-[rgba(201,164,106,0.35)] rounded-t-full pointer-events-none" />
      </div>

      <div className="wrap relative z-[2]">
        <div className="eyebrow rv">Interior Design · Cairo &amp; Dubai</div>
        <h1
          className="rv text-[clamp(3.2rem,11vw,9.5rem)] mt-5 mb-8 max-w-[11ch]"
          style={{ '--d': '0.15s' }}
        >
          Spaces for <em>everyday</em> rituals
        </h1>
        <p className="rv max-w-[34rem] text-[rgba(244,239,232,0.78)]" style={{ '--d': '0.3s' }}>
          Every line, every texture, every touch meticulously designed. We don’t just finish spaces
          — we complete experiences.
        </p>
        <div className="rv flex flex-wrap gap-5 sm:gap-10 items-center mt-9" style={{ '--d': '0.45s' }}>
          <a className="btn-editorial" href="#work">
            View selected work
          </a>
          <a className="btn-editorial" href="#contact">
            Start a project
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="scroll-drip max-[720px]:hidden absolute z-[2] right-[max(5vw,1.25rem)] bottom-[clamp(3rem,8vh,6rem)] [writing-mode:vertical-rl] text-[0.65rem] tracking-[0.35em] uppercase flex items-center gap-4"
      >
        Scroll
      </div>
    </section>
  );
}
