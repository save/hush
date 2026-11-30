import { motion } from 'motion/react';
import manifest from '../../../manifest.json';
import { LINKS, Logo, icons } from './brand';
import { BrowserIcon, useBrowser } from './browser';

const EASE = [0.32, 0.72, 0, 1] as const;

export function Install() {
  const browser = useBrowser();
  return (
    <motion.div
      initial={{ opacity: 0, y: 14, filter: 'blur(6px)' }}
      whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, ease: EASE }}
      className="relative mx-auto mt-12 flex max-w-md flex-col items-center text-center"
    >
      <a
        href={LINKS.chrome}
        className="inline-flex h-12 items-center gap-2.5 rounded-full bg-white px-6 text-[15px] font-medium text-black transition-transform active:scale-[0.97]"
      >
        <BrowserIcon browser={browser} className="size-4" />
        Add to {browser.name}
        <span className="text-black/40">· free</span>
      </a>
      <p className="mt-5 text-[12.5px] leading-relaxed text-faint">
        Version {manifest.version} · Chrome, Brave, Edge, Arc and Opera
      </p>
      <a href={LINKS.github} className="mt-3 inline-flex items-center gap-1.5 text-[12.5px] text-dim transition-colors hover:text-fg">
        <Logo icon={icons.github} className="size-3.5" />
        Or build it from the source
      </a>
    </motion.div>
  );
}
