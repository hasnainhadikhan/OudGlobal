import { Droplet } from 'lucide-react';

interface LoaderProps {
  visible: boolean;
  onHidden: () => void;
}

/** Branded, oud-themed full-screen loader with a fade-out transition. */
export default function Loader({ visible, onHidden }: LoaderProps) {
  return (
    <div
      onTransitionEnd={() => {
        if (!visible) onHidden();
      }}
      className={`fixed inset-0 z-[100] grid place-items-center bg-black transition-opacity duration-500 ${
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex flex-col items-center">
        <p className="text-[10px] tracking-[0.5em] uppercase text-[color:var(--gold)]/70 mb-5">
          Arabian Oud
        </p>

        {/* Oud droplet with rising rings */}
        <div className="relative mb-7 grid place-items-center">
          <span className="absolute h-16 w-16 rounded-full bg-[color:var(--gold)]/20 animate-ping" />
          <span className="absolute h-16 w-16 rounded-full border border-[color:var(--gold)]/30" />
          <span className="relative grid h-14 w-14 place-items-center rounded-full border border-[color:var(--gold)]/50 text-[color:var(--gold)]">
            <Droplet size={22} className="animate-pulse" />
          </span>
        </div>

        <h1 className="font-anton text-3xl md:text-4xl tracking-[0.28em] uppercase text-white">
          OUDGLOBAL
        </h1>

        {/* Indeterminate gold progress bar */}
        <div className="mt-6 h-px w-44 overflow-hidden bg-white/10">
          <span className="block h-full w-1/2 bg-[color:var(--gold)] animate-[loaderbar_1.3s_ease-in-out_infinite]" />
        </div>
      </div>
    </div>
  );
}
