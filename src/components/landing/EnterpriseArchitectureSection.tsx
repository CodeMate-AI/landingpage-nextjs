'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight, ArrowUpRight, BookOpen, Check, CircleCheck, Cloud, FileCode2,
  FileText, GitBranch, GitPullRequest, MessageSquare, Network, Server, Ticket,
} from 'lucide-react';
import { ENTERPRISE_ARCHITECTURE_DATA } from '@/data/landingData';
import { SECTION_PY } from '@/lib/section-spacing';
import EnterpriseLifecycle from './EnterpriseLifecycle';

const { capabilities, deployments } = ENTERPRISE_ARCHITECTURE_DATA;
const icons = {
  local: Server, cloud: Cloud, hybrid: Network,
};
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300';
const heading = 'text-3xl font-medium tracking-tight text-balance sm:text-4xl xl:text-5xl leading-[1.15]';
const body = 'text-sm leading-relaxed text-pretty text-zinc-300 sm:text-base 2xl:text-lg';

function EnterpriseHorizon() {
  return (
    <div aria-hidden="true" className="pointer-events-none relative -z-10 mx-auto h-[clamp(175px,24vw,440px)]">
      <div className="absolute top-0 left-1/2 aspect-[2] w-[145vw] max-w-[2200px] -translate-x-1/2 sm:w-screen [mask-image:linear-gradient(transparent,black_12%,black_27%,transparent_59%)]">
        {/* Adapted night map: Solar System Scope, CC BY 4.0. Attribution embedded in the WebP. */}
        <Image src="/hp/enterprise-earth.webp" alt="" fill unoptimized />
        <svg viewBox="0 0 1000 500" className="absolute inset-0 size-full motion-reduce:hidden" fill="none">
          {['M173 148 Q349 26 531 137', 'M531 137 Q637 60 715 210', 'M308 181 Q432 82 531 137'].map((d, index) => (
            <motion.path
              key={d}
              d={d}
              stroke="#90d5ff"
              strokeOpacity=".65"
              strokeWidth=".8"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: index * 0.25 }}
            />
          ))}
        </svg>
      </div>
    </div>
  );
}

function WorkflowDetail({ id }: { id: typeof capabilities[number]['id'] }) {
  switch (id) {
    case 'agents':
      return (
        <div className="space-y-3">
          {['Implement CSV export', 'Run invoice tests', 'Review changes'].map(task => (
            <div key={task} className="flex items-center gap-2.5">
              <CircleCheck size={15} className="text-emerald-300/80" />
              {task}
            </div>
          ))}
        </div>
      );
    case 'people':
      return (
        <div>
          <div className="flex items-center gap-2 font-medium"><MessageSquare size={15} /> Reviewer</div>
          <p className="mt-2 border-l border-zinc-600 pl-3 text-zinc-400">“Verified the headers are there even with no invoices.”</p>
          <div className="mt-2 flex items-center gap-2 text-emerald-300/80"><Check size={15} /> Approved</div>
        </div>
      );
    case 'tools':
      return (
        <div className="relative space-y-3 before:absolute before:top-3 before:bottom-3 before:left-[7px] before:w-px before:bg-white/20">
          {[
            { Icon: Ticket, label: 'FIN-248 · Export invoices' },
            { Icon: GitBranch, label: 'feature/invoice-export' },
            { Icon: GitPullRequest, label: 'Pull request #248' },
          ].map(({ Icon, label }) => (
            <div key={label} className="relative flex items-center gap-2.5">
              <Icon size={15} className="box-content bg-[#0b0c0e] py-0.5 text-zinc-400" />{label}
            </div>
          ))}
        </div>
      );
    case 'context':
      return (
        <div className="space-y-3">
          {[
            { Icon: BookOpen, label: 'Billing guidelines' },
            { Icon: FileText, label: 'CSV specification' },
            { Icon: FileCode2, label: 'invoices.ts' },
          ].map(({ Icon, label }) => (
            <div key={label} className="flex items-center gap-2.5">
              <Icon size={15} className="text-zinc-400" />{label}
              <Check size={14} className="ml-auto text-sky-300/80" />
            </div>
          ))}
        </div>
      );
  }
}

function Orchestration() {
  return (
    <section aria-labelledby="orchestration-heading" className="mx-auto max-w-[1360px] py-5 sm:py-8">
      <h3 id="orchestration-heading" className="text-2xl font-medium tracking-tight text-balance sm:text-3xl xl:text-4xl 2xl:text-[40px]">
        Enterprise AI orchestration
      </h3>
      <ul className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:mt-9 sm:grid-cols-2 xl:grid-cols-4">
        {capabilities.map(({ id, title, detail }) => (
          <li key={id} className="flex flex-col bg-[#0b0c0e] p-6 2xl:p-7">
            <h4 className="text-xl font-medium tracking-tight">{title}</h4>
            <p className="mt-2 mb-6 text-sm leading-relaxed text-pretty text-zinc-400 2xl:text-base">{detail}</p>
            <div className="mt-auto grid min-h-32 content-center border-t border-white/10 pt-5 font-(family-name:--font-inter) text-sm leading-5 text-zinc-300">
              <span className="sr-only">Invoice export example</span>
              <WorkflowDetail id={id} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function EnterpriseArchitectureSection() {
  return (
    <section id="enterprise" aria-labelledby="enterprise-heading" className={`isolate scroll-mt-10 overflow-hidden bg-black px-4 text-white sm:px-8 md:scroll-mt-4 lg:scroll-mt-0 2xl:px-[90px] ${SECTION_PY}`}>
      <div className="mx-auto max-w-[1740px] space-y-6 sm:space-y-8 xl:space-y-12">
        <div>
          <header className="flex flex-col items-center text-center">
            <h2 id="enterprise-heading" className="text-4xl leading-tight font-semibold tracking-tight text-balance sm:text-[44px] md:text-5xl lg:text-[54px] 2xl:text-[64px]">
              <span translate="no">CodeMate</span> for{' '}
              <span className="bg-linear-to-b from-[#00BFFF] to-[#1E90FF] bg-clip-text text-transparent">Enterprise</span>
            </h2>
            <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-balance text-zinc-300 sm:text-lg lg:text-xl 2xl:text-2xl">
              Give every team AI agents that understand your codebase, follow your review rules and run on your infrastructure.
            </p>
            <Link href="/contact" className={`group mt-7 inline-flex h-12 items-center gap-3 rounded-md bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 lg:text-base ${focus}`}>
              Talk to sales <ArrowRight size={18} className="motion-safe:transition-transform motion-safe:group-hover:translate-x-1" aria-hidden="true" />
            </Link>
          </header>
          <EnterpriseHorizon />
          <EnterpriseLifecycle />
        </div>

        <Orchestration />

        <div className="relative isolate mx-auto max-w-[1360px] overflow-hidden rounded-2xl border border-white/10 bg-[#070b11] px-5 pb-7 sm:px-10 sm:pb-10 xl:px-16 xl:pb-14">
          {/* Color-graded from https://images.unsplash.com/photo-1558494949-ef010cbdcc31 */}
          <div className="relative -z-10 -mx-5 -mb-10 aspect-[2] sm:absolute sm:inset-y-0 sm:-right-[12%] sm:m-0 sm:aspect-auto sm:h-[85%] sm:w-[85%]">
            <Image src="/hp/enterprise-infrastructure.webp" fill alt="" sizes="(max-width: 1440px) 90vw, 1200px" className="object-cover" />
            <div className="absolute inset-0 bg-linear-to-t from-[#070b11] to-transparent to-60%" />
            <div className="absolute inset-0 hidden bg-linear-to-r from-[#070b11] via-[#070b11]/85 via-25% to-transparent to-75% sm:block" />
          </div>
          <div className="pb-9 sm:py-14 lg:py-20">
            <p className="mb-4 font-medium text-sky-400">Models & deployment</p>
            <h3 className={`${heading} max-w-[17ch]`}>Choose your model. Decide where it runs.</h3>
            <p className={`mt-5 max-w-[42ch] sm:w-1/2 ${body}`}>Use a custom model or fine-tune one for your codebase. Match deployment to your data policies and compute needs.</p>
            <Link href="/contact" className={`mt-6 inline-flex items-center gap-2 text-sm font-medium hover:underline lg:text-base ${focus}`}>
              Discuss deployment <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
          <dl className="grid gap-7 border-t border-white/20 pt-7 sm:grid-cols-3 lg:gap-12 lg:pt-10">
            {deployments.map(({ id, title, detail }) => {
              const Icon = icons[id];
              return (
                <div key={id}>
                  <dt className="flex items-center gap-3 text-lg font-medium tracking-tight xl:text-xl 2xl:text-2xl">
                    <Icon size={24} strokeWidth={1.6} className="shrink-0 text-sky-400" aria-hidden="true" />
                    {title}
                  </dt>
                  <dd className={`mt-3 ${body}`}>{detail}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
