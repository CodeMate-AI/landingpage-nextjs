import { useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { FaBitbucket, FaFigma, FaGithub, FaGitlab, FaGoogleDrive, FaJira, FaSlack } from 'react-icons/fa6';
import { RiTerminalBoxFill } from 'react-icons/ri';
import { SiGmail, SiIntellijidea, SiNotion } from 'react-icons/si';
import { VscAzureDevops, VscVscode } from 'react-icons/vsc';
import { ENTERPRISE_ARCHITECTURE_DATA, TOOLBOX_DATA } from '@/data/landingData';
import Stack from './Stack';
import { AntigravityIcon, BashIcon, JetBrainsIcon, PowerShellIcon, WindsurfIcon } from './ToolIcons';
import styles from './EnterpriseLifecycle.module.css';

const { lifecycle } = ENTERPRISE_ARCHITECTURE_DATA;
type Product = keyof typeof lifecycle;
const products = TOOLBOX_DATA.products.filter(
  (product): product is typeof product & { id: Product } => Object.hasOwn(lifecycle, product.id),
);
const marks = {
  work: 'h-[18px] w-6', build: 'size-6 scale-[2.1]', cora: 'size-7',
  'cora-cli': 'size-7', 'pr-review': 'size-5',
};
// One-colour marks, so every product's row matches
const toolIcons = {
  Slack: FaSlack, Gmail: SiGmail, Jira: FaJira, 'Google Drive': FaGoogleDrive, Notion: SiNotion,
  Figma: FaFigma, 'VS Code': VscVscode, 'IntelliJ IDEA': SiIntellijidea,
  Antigravity: AntigravityIcon, Windsurf: WindsurfIcon, JetBrains: JetBrainsIcon,
  Bash: BashIcon, PowerShell: PowerShellIcon, 'Command Prompt': RiTerminalBoxFill,
  GitHub: FaGithub, GitLab: FaGitlab, Bitbucket: FaBitbucket, 'Azure DevOps': VscAzureDevops,
};

function CloseUp({ id }: { id: Product }) {
  if (id === 'build') {
    const { image, imageAlt, panelImage, panelAlt } = lifecycle.build;
    // The design trims at its sides and the panel at its bottom, so neither leaves empty canvas in a taller card
    return (
      <div className="absolute inset-0 grid grid-cols-[76%_24%]">
        <div className="relative">
          <Image src={image} alt={imageAlt} fill quality={95} sizes="(min-width: 1025px) 700px, 100vw" className="object-cover" />
        </div>
        <div className="relative border-l border-black">
          <Image src={panelImage} alt={panelAlt} fill quality={95} sizes="(min-width: 1025px) 330px, 50vw" className="object-cover object-top" />
        </div>
      </div>
    );
  }

  const { image, imageAlt, width, height, zoom, left, top } = lifecycle[id];
  return (
    <Image
      src={image}
      alt={imageAlt}
      width={width}
      height={height}
      quality={95}
      sizes="(min-width: 1025px) 1200px, 170vw"
      className="absolute top-0 left-0 h-auto max-w-none"
      style={{ width: `${zoom * 100}%`, transform: `translate(-${left}%, -${top}%)` }}
    />
  );
}

function ProductPanel({ id, link }: { id: Product; link: string }) {
  const { headline, detail, action, tools } = lifecycle[id];

  return (
    <div className="grid h-full grid-rows-[auto_1fr] gap-8 pt-6 pl-5 sm:pt-9 sm:pl-9 lg:grid-cols-[.9fr_1.1fr] lg:grid-rows-1 lg:gap-14 lg:pt-12 lg:pl-12 xl:pt-16 xl:pl-16">
      <div className="self-center pr-5 sm:pr-9 lg:pr-0 lg:pb-12 xl:pb-16">
        <h4 className="text-lg font-medium tracking-tight text-balance sm:text-2xl xl:text-3xl">{headline}</h4>
        <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-pretty text-zinc-300 sm:text-base 2xl:text-lg">{detail}</p>
        <div className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-4 min-[360px]:flex-nowrap sm:gap-x-5">
          <Link href={link} className="inline-flex items-center gap-1.5 text-sm font-semibold whitespace-nowrap hover:underline sm:gap-2 focus-visible:outline-2 focus-visible:outline-sky-300">
            {action} <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
          {/* Smaller icons on phones, so the longest link and its icons share one line; below 360px they move under the link */}
          <ul aria-label="Works with" className="flex basis-full items-center gap-1.5 text-zinc-300 min-[360px]:basis-auto min-[360px]:border-l min-[360px]:border-white/20 min-[360px]:pl-2.5 min-[375px]:gap-2 sm:gap-4 sm:pl-5 [&_svg]:size-4 min-[375px]:[&_svg]:size-[18px] sm:[&_svg]:size-[21px]">
            {tools.map(tool => {
              const Icon = toolIcons[tool];
              return (
                <li key={tool}>
                  <Icon size={21} aria-hidden="true" />
                  <span className="sr-only" translate="no">{tool}</span>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
      {/* Runs off the card's right and bottom edges, so the screenshot reads as a close-up of a larger window */}
      {/* When stacked, it stays on the bottom edge, so it sits in the same place on every card whatever the text length */}
      <div className="relative aspect-4/3 self-end overflow-hidden rounded-tl-xl border-t border-l border-white/15 bg-[#0c1016] shadow-[0_20px_48px_#0005] sm:aspect-16/10 lg:aspect-auto lg:min-h-88 lg:self-stretch 2xl:min-h-100">
        <CloseUp id={id} />
      </div>
    </div>
  );
}

export default function EnterpriseLifecycle() {
  const showcase = useRef<HTMLDivElement>(null);
  const visible = useInView(showcase, { amount: 0.35 });
  const [index, setIndex] = useState(0);
  // Counts clicks on the tabs: each one restarts the timer, so a chosen product always gets its full time
  const [picks, setPicks] = useState(0);
  const [isPicked, setIsPicked] = useState(false);

  const showNext = () => {
    setIndex(current => (current + 1) % products.length);
    setIsPicked(false);
  };

  return (
    <div ref={showcase} data-running={visible} className={`${styles.showcase} mx-auto max-w-[1360px]`}>
      <h3 className="text-center text-[22px] font-medium tracking-tight sm:text-3xl xl:text-4xl 2xl:text-[40px]">AI across the SDLC</h3>
      <fieldset className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8 lg:mt-12 lg:gap-x-12">
        <legend className="sr-only">Choose a product</legend>
        {products.map((item, position) => (
          <label key={item.id} className="relative cursor-pointer">
            <input
              className="peer sr-only"
              type="radio"
              name="enterprise-product"
              checked={position === index}
              onChange={() => {
                setIndex(position);
                setIsPicked(true);
              }}
              onClick={() => setPicks(count => count + 1)}
            />
            <span translate="no" className="flex items-center gap-2 py-3 text-[13px] font-medium text-zinc-400 transition-colors peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-sky-300 hover:text-white sm:text-base xl:text-xl">
              <Image src={item.logo} width={64} height={64} alt="" className={`object-contain ${marks[item.id]}`} />
              {lifecycle[item.id].title}
            </span>
            {position === index && (
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden rounded-full bg-sky-300/20">
                <span key={picks} className={styles.progress} onAnimationEnd={showNext} />
              </span>
            )}
          </label>
        ))}
      </fieldset>
      <div
        className={`${styles.card} mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_85%_110%,#103553,transparent_60%),linear-gradient(115deg,#101114,#070a0f)]`}
      >
        <Stack
          active={products[index].id}
          items={products.map(({ id, link }) => ({ id, content: <ProductPanel id={id} link={link} /> }))}
        />
      </div>
      {/* Reads out the new headline after a manual switch, but stays quiet while the tabs rotate */}
      <p className="sr-only" aria-live="polite">{isPicked && lifecycle[products[index].id].headline}</p>
    </div>
  );
}
