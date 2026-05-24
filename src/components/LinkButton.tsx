import type { LinkItem } from '../data';

interface LinkButtonProps {
  link: LinkItem;
}

function isExternalUrl(url: string): boolean {
  return url.startsWith('http://') || url.startsWith('https://');
}

export function LinkButton({ link }: LinkButtonProps) {
  const Icon = link.icon;

  const baseClasses =
    'group relative flex items-center justify-between w-full rounded-full border-2 border-[#10002B] px-6 py-4 font-bold transition-all duration-300';

  if (!link.url) {
    return (
      <div
        className={`${baseClasses} bg-[#FF8500]/40 text-[#10002B]/50 shadow-[4px_4px_0px_#10002B]/30 cursor-not-allowed`}
        aria-disabled="true"
      >
        <div className="flex items-center gap-3">
          <Icon className="w-5 h-5" aria-hidden="true" />
          <span className="font-display tracking-tight text-sm sm:text-base">{link.title}</span>
        </div>
        <span className="text-[10px] font-bold uppercase tracking-widest bg-[#10002B]/10 px-2 py-0.5 rounded-full">
          🚧 bientôt
        </span>
      </div>
    );
  }

  const external = isExternalUrl(link.url);

  return (
    <a
      href={link.url}
      className={`${baseClasses} bg-[#FF8500] text-[#10002B] shadow-[4px_4px_0px_#10002B] hover:-translate-y-1 hover:shadow-[6px_6px_0px_#10002B]`}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      <div className="flex items-center gap-3">
        <Icon className="w-5 h-5" aria-hidden="true" />
        <span className="font-display tracking-tight text-sm sm:text-base">{link.title}</span>
      </div>

      <div
        className="flex gap-1 opacity-50 group-hover:opacity-100 transition-opacity"
        aria-hidden="true"
      >
        <div className="w-1.5 h-1.5 rounded-full bg-[#10002B]" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#10002B]" />
        <div className="w-1.5 h-1.5 rounded-full bg-[#10002B]" />
      </div>
    </a>
  );
}
