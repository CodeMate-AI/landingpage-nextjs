import { useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { FaGithub, FaGitlab, FaBitbucket } from 'react-icons/fa6';
import { VscAzureDevops } from 'react-icons/vsc';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, Check, FileText, GitPullRequest, SquareTerminal, CodeXml, PanelsTopLeft } from 'lucide-react';
import { ENTERPRISE_ARCHITECTURE_DATA, TOOLBOX_DATA } from '@/data/landingData';
import styles from './EnterpriseLifecycle.module.css';

const { lifecycle } = ENTERPRISE_ARCHITECTURE_DATA;
const reviewPlatforms = [
  { name: 'GitHub', Icon: FaGithub }, { name: 'GitLab', Icon: FaGitlab },
  { name: 'Bitbucket', Icon: FaBitbucket }, { name: 'Azure DevOps', Icon: VscAzureDevops },
];
type Product = keyof typeof lifecycle;
const products = TOOLBOX_DATA.products.filter(
  (product): product is typeof product & { id: Product } => Object.hasOwn(lifecycle, product.id),
);
const marks = {
  work: 'h-[18px] w-6', build: 'size-6 scale-[2.1]', cora: 'size-7',
  'cora-cli': 'size-7', 'pr-review': 'size-5',
};
const icons = { work: FileText, build: PanelsTopLeft, cora: CodeXml, 'cora-cli': SquareTerminal, 'pr-review': GitPullRequest };

function Example({ product }: { product: Product }) {
  switch (product) {
    case 'work':
      return (
        <>
          <p className="mb-4 text-lg font-semibold tracking-tight sm:text-xl">Monthly invoice export</p>
          <ul className="space-y-3 text-sm text-zinc-300 sm:text-base">
            {['Filter invoices by billing month', 'Include invoice ID, client and total', 'Download the results as CSV'].map(line => (
              <li key={line} className="flex items-start gap-3"><Check className="mt-1 shrink-0 text-sky-400" size={16} />{line}</li>
            ))}
          </ul>
        </>
      );
    case 'build':
      return (
        <>
          <p className="mb-3 flex items-center justify-between text-sm font-medium">November invoices <span className="text-xs text-sky-300">CSV preview</span></p>
          <table className="w-full text-left text-xs tabular-nums sm:text-sm">
            <thead className="text-zinc-400"><tr><th className="py-2">Invoice</th><th>Client</th><th className="text-right">Total</th></tr></thead>
            <tbody>
              {['Northline', 'White Pine', 'Beacon'].map((name, index) => (
                <tr key={name} className="border-t border-white/10"><td className="py-2">#{824 - index}</td><td>{name}</td><td className="text-right">{['$485.00', '$714.50', '$329.25'][index]}</td></tr>
              ))}
            </tbody>
          </table>
        </>
      );
    case 'cora':
      return (
        <pre translate="no" className="text-xs leading-loose whitespace-pre-wrap text-slate-300 sm:text-sm">
          <span className="text-sky-300">export async function</span>{' exportCSV(month: string) {\n  const rows = await invoices.forMonth(month);\n  return toCSV(rows, [\n    '}<span className="text-emerald-300">{`'id', 'client', 'total'`}</span>{'\n  ]);\n}'}
        </pre>
      );
    case 'cora-cli':
      return (
        <div className="space-y-3 font-mono text-xs text-zinc-300 sm:text-sm">
          <p className="mb-5 text-white" translate="no"><span className="text-sky-300">$</span> npm test -- invoices</p>
          {['Filters by month', 'Preserves decimal totals', 'Quotes names with commas'].map(test => (
            <p key={test}><span className="mr-3 text-emerald-300">PASS</span>{test}</p>
          ))}
        </div>
      );
    case 'pr-review':
      return (
        <>
          <p className="mb-3 font-mono text-xs text-sky-300" translate="no">invoices.test.ts</p>
          <p className="text-lg font-medium">What if the month has no invoices?</p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">Add a test for an empty result. The export should still include the column headers so finance can import the file.</p>
        </>
      );
  }
}

export default function EnterpriseLifecycle() {
  const showcase = useRef<HTMLDivElement>(null);
  const visible = useInView(showcase, { amount: 0.35 });
  const [held, setHeld] = useState(false);
  const [index, setIndex] = useState(0);
  const { id, link } = products[index];
  const product = lifecycle[id];
  const Icon = icons[id];

  return (
    <div ref={showcase} data-running={visible} className={`${styles.showcase} mx-auto max-w-[1360px]`}>
      <h3 className="text-center text-2xl font-medium tracking-tight sm:text-3xl xl:text-4xl 2xl:text-[40px]">AI across the SDLC</h3>
      <fieldset className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 sm:gap-x-8 lg:mt-12 lg:gap-x-12">
        <legend className="sr-only">Explore an invoice export feature by product</legend>
        {products.map((item, position) => (
          <label key={item.id} className="relative cursor-pointer">
            <input
              className="peer sr-only"
              type="radio"
              name="enterprise-product"
              checked={position === index}
              onClick={() => setHeld(true)}
              onChange={() => {
                setIndex(position);
                setHeld(true);
              }}
            />
            <span translate="no" className="flex items-center gap-2 py-3 text-sm font-medium text-zinc-400 transition-colors peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-sky-300 hover:text-white sm:text-base xl:text-xl">
              <Image src={item.logo} width={64} height={64} alt="" className={`object-contain ${marks[item.id]}`} />
              {lifecycle[item.id].title}
            </span>
            {position === index && (
              <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden rounded-full bg-sky-300/20">
                <span
                  className={held ? 'block h-full bg-sky-400' : styles.progress}
                  onAnimationEnd={() => setIndex(current => (current + 1) % products.length)}
                />
              </span>
            )}
          </label>
        ))}
      </fieldset>
      <div aria-live={held ? 'polite' : 'off'} className="mt-6 grid items-center gap-7 rounded-2xl border border-white/10 bg-[radial-gradient(ellipse_at_85%_110%,#103553,transparent_60%),linear-gradient(115deg,#101114,#070a0f)] p-5 sm:p-9 lg:grid-cols-[.9fr_1.1fr] lg:gap-14 lg:p-12 xl:p-16">
        <div>
          <p className="text-sm font-medium text-sky-300">Example workflow · Invoice export</p>
          <h4 className="mt-3 text-2xl font-medium tracking-tight text-balance xl:text-3xl">{product.headline}</h4>
          <p className="mt-3 max-w-[48ch] text-sm leading-relaxed text-pretty text-zinc-300 sm:text-base 2xl:text-lg">{product.detail}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Link href={link} className="inline-flex items-center gap-2 text-sm font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-sky-300">
              {product.action} <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            {id === 'pr-review' && (
              <ul aria-label="Supported review platforms" className="flex items-center gap-4 text-zinc-300 sm:border-l sm:border-white/20 sm:pl-5">
                {reviewPlatforms.map(({ name, Icon }) => (
                  <li key={name} title={name}>
                    <Icon size={21} aria-hidden="true" />
                    <span className="sr-only" translate="no">{name}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
        <div className="min-w-0 overflow-hidden rounded-xl border border-white/15 bg-[#0c1016] font-(family-name:--font-inter) shadow-[0_20px_48px_#0005]">
          <div className="flex items-center gap-2 border-b border-white/10 bg-white/[.03] px-4 py-3 text-sm text-zinc-300 sm:px-6">
            <Icon size={16} aria-hidden="true" />{product.artifact}
          </div>
          <div className="min-h-57 p-4 sm:p-6"><Example product={id} /></div>
        </div>
      </div>
    </div>
  );
}
