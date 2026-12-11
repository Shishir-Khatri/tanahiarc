import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Contact from './components/Contact';
import {
  CONTACT_INFO,
  MARQUEE_ITEMS,
  PORTRAIT_IMAGE,
  PROCESS_STEPS,
  PROJECTS,
  SERVICES,
  STUDIO_STATS,
} from './data/siteData';

export default function App() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    document.body.classList.add('lock');
    const timer = setTimeout(() => {
      setLoaded(true);
      document.body.classList.remove('lock');
    }, 1700);
    return () => {
      clearTimeout(timer);
      document.body.classList.remove('lock');
    };
  }, []);

  useEffect(() => {
    if (!loaded) return;
    const els = document.querySelectorAll('.rv, .clip');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loaded]);

  const year = new Date().getFullYear();

  return (
    <>
      <a
        href="#main"
        className="absolute -left-[999px] top-0 bg-[var(--gold)] text-[#15110e] px-4 py-2.5 z-[200] focus:left-0"
      >
        Skip to content
      </a>

      {/* Loader */}
      <div
        id="loader"
        aria-hidden="true"
        className={`fixed inset-0 z-[100] bg-[var(--dark)] text-[#efe8dd] grid place-items-center transition-all duration-1000 ease-[var(--ease)] ${
          loaded ? '-translate-y-full invisible' : ''
        }`}
      >
        <div className="text-center">
          <b className="block font-[family-name:var(--serif)] font-light text-[clamp(2rem,6vw,3.4rem)] leading-none tracking-[0.3em] uppercase pl-[0.3em] animate-rise">
            Tanahi
          </b>
          <span className="block mt-5 mx-auto w-[min(220px,60vw)] h-px bg-[rgba(239,232,221,0.2)] relative overflow-hidden">
            <span className="block absolute inset-0 bg-[#c9a46a] -translate-x-full animate-bar" />
          </span>
        </div>
      </div>

      <Navbar />

      <main id="main">
        <Hero />

        {/* Marquee */}
        <div
          aria-hidden="true"
          className="border-y border-[var(--line)] overflow-hidden py-5 whitespace-nowrap"
        >
          <div className="inline-flex gap-12 animate-mq font-[family-name:var(--serif)] font-light italic text-[clamp(1.4rem,3vw,2.2rem)]">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={idx}>
                {item}
                <span className="text-[var(--gold)] ml-12 text-[0.7em] not-italic">✦</span>
              </span>
            ))}
          </div>
        </div>

        {/* Studio / About */}
        <section id="studio" className="py-[clamp(5rem,12vw,10rem)]">
          <div className="wrap grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-[clamp(2rem,7vw,7rem)] items-center">
            <div className="relative w-full overflow-hidden bg-[var(--bg2)] aspect-[4/5] border border-[var(--line)] max-md:max-w-[420px] rv group">
              <img
                src={PORTRAIT_IMAGE}
                alt="Tanahi Architectural studio interior"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-[1.6s] ease-[var(--ease)] group-hover:scale-[1.06]"
              />
            </div>

            <div>
              <div className="eyebrow rv">The Studio</div>
              <h2 className="rv text-[clamp(2.4rem,6vw,4.6rem)] mt-5 mb-8">
                Quiet luxury, <em>precisely</em> made
              </h2>
              <p className="rv text-[var(--mute)] max-w-[32rem]">
                Tanahi Architectural is a design studio working between Cairo and Dubai. We shape
                homes and intimate spaces where proportion, material and light do the talking.
              </p>
              <p className="rv text-[var(--mute)] max-w-[32rem] mt-5">
                From the first sketch to the last fixture, each project is led with the same
                discipline: restraint in form, richness in texture, and an obsession with how a
                space feels to live in every day.
              </p>
              <div className="rv grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-[var(--line)]">
                {STUDIO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <b className="block font-[family-name:var(--serif)] font-light text-[2.2rem] leading-none text-[var(--ink)]">
                      {stat.value}
                    </b>
                    <small className="text-[0.68rem] tracking-[0.2em] uppercase text-[var(--mute)]">
                      {stat.label}
                    </small>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="bg-[var(--bg2)] py-[clamp(5rem,12vw,10rem)]">
          <div className="wrap">
            <div className="flex justify-between items-end gap-8 flex-wrap mb-16">
              <div>
                <div className="eyebrow rv">Expertise</div>
                <h2 className="rv text-[clamp(2.4rem,6vw,4.6rem)] mt-5">
                  What we <em>design</em>
                </h2>
              </div>
            </div>

            <ul className="list-none p-0 border-t border-[var(--line)]">
              {SERVICES.map((svc) => (
                <li
                  key={svc.num}
                  className="rv grid grid-cols-[2.6rem_1fr] sm:grid-cols-[4rem_1fr_1.2fr] gap-6 items-baseline py-9 border-b border-[var(--line)] hover:pl-5 hover:text-[var(--gold)]"
                  style={{
                    transition:
                      'opacity 1.2s var(--ease), transform 1.2s var(--ease), padding-left 0.5s var(--ease), color 0.4s ease',
                  }}
                >
                  <small className="font-[family-name:var(--sans)] text-[0.8rem] tracking-[0.2em] text-[var(--gold)]">
                    {svc.num}
                  </small>
                  <h3 className="text-[clamp(1.7rem,3.4vw,2.6rem)]">{svc.title}</h3>
                  <p className="text-[var(--mute)] text-[0.95rem] max-sm:col-start-2">{svc.desc}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Work */}
        <section id="work" className="py-[clamp(5rem,12vw,10rem)]">
          <div className="wrap">
            <div className="flex justify-between items-end gap-8 flex-wrap mb-16">
              <div>
                <div className="eyebrow rv">Portfolio</div>
                <h2 className="rv text-[clamp(2.4rem,6vw,4.6rem)] mt-5">
                  Selected <em>projects</em>
                </h2>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-[clamp(1rem,2.4vw,2rem)]">
              {PROJECTS.map((project, index) => {
                const layoutClasses = [
                  'md:col-start-1 md:col-end-8',
                  'md:col-start-8 md:col-end-13 md:mt-16',
                  'md:col-start-1 md:col-end-6',
                  'md:col-start-6 md:col-end-13',
                ][index];
                const aspectClass =
                  index === 0 || index === 3 ? 'aspect-[5/4]' : 'aspect-[4/5]';

                return (
                  <a
                    key={project.id}
                    href="#contact"
                    style={{ '--d': project.delay }}
                    className={`rv block group max-md:mb-10 ${layoutClasses}`}
                  >
                    <div className={`relative overflow-hidden bg-[var(--bg2)] ${aspectClass}`}>
                      <div
                        className="absolute inset-0 bg-cover bg-center transition-transform duration-[1.6s] ease-[var(--ease)] group-hover:scale-[1.06]"
                        style={{
                          backgroundImage: `url(${project.image})`,
                        }}
                      />
                    </div>
                    <h3 className="text-[1.9rem] mt-5">{project.title}</h3>
                    <p className="text-[0.72rem] tracking-[0.22em] uppercase text-[var(--mute)] mt-2">
                      {project.meta}
                    </p>
                  </a>
                );
              })}
            </div>

            <div className="rv text-center mt-20">
              <a
                className="btn-editorial text-[var(--ink)]"
                href={CONTACT_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Follow the work on Instagram
              </a>
            </div>
          </div>
        </section>

        {/* Process */}
        <section id="process" className="bg-[var(--dark)] text-[#efe8dd] py-[clamp(5rem,12vw,10rem)]">
          <div className="wrap">
            <div className="flex justify-between items-end gap-8 flex-wrap mb-16">
              <div>
                <div className="eyebrow rv">Method</div>
                <h2 className="rv text-[clamp(2.4rem,6vw,4.6rem)] mt-5">
                  How we <em>work</em>
                </h2>
              </div>
              <p className="rv text-[#a09585] max-w-[26rem]">
                A clear, collaborative path from first conversation to final detail.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.numeral}
                  style={{ '--d': step.delay }}
                  className="rv border-t border-[rgba(239,232,221,0.2)] pt-6"
                >
                  <b className="font-[family-name:var(--serif)] font-light italic text-[3.2rem] leading-none text-[#c9a46a]">
                    {step.numeral}
                  </b>
                  <h3 className="text-[1.6rem] mt-5 mb-2.5">{step.title}</h3>
                  <p className="text-[#a09585] text-[0.92rem]">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="border-t border-[var(--line)] py-10 text-[0.78rem] text-[var(--mute)]">
        <div className="wrap flex justify-between flex-wrap gap-4">
          <span>© {year} Tanahi Architectural. All rights reserved.</span>
          <span>
            Cairo · Dubai ·{' '}
            <a
              href={CONTACT_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[var(--gold)] transition-colors"
            >
              Instagram
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}
