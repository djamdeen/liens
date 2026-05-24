import { useState } from 'react';
import { LinkButton } from './components/LinkButton';
import { LINKS_DATA } from './data';
import bannerUrl from './assets/banner.png';
import logoUrl from './assets/logo.png';

const LOGO_FALLBACK =
  'https://ui-avatars.com/api/?name=DD&background=ffffff&color=7B2CBF&font-size=0.5&bold=true';

export default function App() {
  const [logoSrc, setLogoSrc] = useState(logoUrl);

  return (
    <div className="min-h-screen bg-[#F0F2F5] flex justify-center sm:py-12 font-sans">
      <div className="w-full max-w-[400px] min-h-screen sm:min-h-0 bg-[#240046] sm:rounded-3xl relative shadow-2xl flex flex-col overflow-hidden">
        <div className="h-[240px] w-full flex-shrink-0 relative">
          <img
            src={bannerUrl}
            alt="Bannière — Djam Deen, développeur"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#240046]/20 mix-blend-multiply" aria-hidden="true" />
        </div>

        <div className="bg-[#E0AAFF] pt-16 pb-0 select-none flex-shrink-0 relative text-center flex flex-col items-center">
          <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-[100px] h-[100px] rounded-full border-4 border-[#E0AAFF] bg-[#E0AAFF] shadow-xl flex items-center justify-center p-2 z-10 overflow-hidden">
            <img
              src={logoSrc}
              onError={() => setLogoSrc(LOGO_FALLBACK)}
              alt="Logo Djam Deen"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="px-8 mt-2 space-y-3 pb-8">
            <h1 className="text-2xl font-display font-bold text-[#7B2CBF] tracking-wide uppercase leading-tight">
              Djamal ALIDOU MADOUGOU
            </h1>
            <h2 className="text-lg font-bold text-[#10002B]">
              <span className="opacity-60">aka</span> Djam Deen
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-2 py-1">
              <span className="px-3 py-1 bg-[#FF8500] text-[#10002B] rounded-full text-xs font-bold tracking-wide shadow-sm border border-[#10002B]">
                Developer
              </span>
              <span className="px-3 py-1 bg-[#FF8500] text-[#10002B] rounded-full text-xs font-bold tracking-wide shadow-sm border border-[#10002B]">
                Builder
              </span>
              <span className="px-3 py-1 bg-[#FF8500] text-[#10002B] rounded-full text-xs font-bold tracking-wide shadow-sm border border-[#10002B]">
                Innovator
              </span>
            </div>

            <p className="text-[#10002B] text-[14px] sm:text-[15px] font-medium leading-relaxed mt-3">
              Technologie, innovation, impact réel. Je transforme des idées en produits, des
              frustrations en solutions — des choses qui existent vraiment et qui servent
              vraiment. Parce que les solutions dont l&apos;Afrique a besoin peuvent naître ici,
              par nous.
            </p>

            <blockquote className="mt-5 p-4 sm:p-5 bg-white/40 rounded-2xl border border-white/60 shadow-sm relative text-center">
              <p className="font-display italic font-bold text-[#7B2CBF] text-[15px] leading-snug">
                &quot;Les gens assez fous pour croire qu&apos;ils peuvent changer le monde sont ceux
                qui y arrivent.&quot;
              </p>
              <cite className="block mt-2 text-[10px] sm:text-xs font-bold text-[#10002B] opacity-70 uppercase tracking-widest not-italic">
                — Steve Jobs
              </cite>
            </blockquote>
          </div>

          <div className="w-full -mb-1 relative z-20" aria-hidden="true">
            <svg
              viewBox="0 0 1440 320"
              className="w-full h-[60px] block"
              preserveAspectRatio="none"
            >
              <path
                fill="#240046"
                fillOpacity="1"
                d="M0,224L60,208C120,192,240,160,360,160C480,160,600,192,720,186.7C840,181,960,139,1080,133.3C1200,128,1320,160,1380,176L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
              />
            </svg>
          </div>
        </div>

        <div className="flex-1 bg-[#240046] px-8 pt-6 pb-12 space-y-5">
          <nav className="flex flex-col gap-5" aria-label="Liens et réseaux sociaux">
            {LINKS_DATA.map((link) => (
              <LinkButton key={link.id} link={link} />
            ))}
          </nav>

          <footer className="w-full pt-10 pb-4 flex justify-center">
            <p className="text-[#E0AAFF] text-xs font-bold opacity-70">
              © {new Date().getFullYear()} • Djam Deen
            </p>
          </footer>
        </div>
      </div>
    </div>
  );
}
