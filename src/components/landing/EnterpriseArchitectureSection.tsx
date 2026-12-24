'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { ENTERPRISE_ARCHITECTURE_DATA } from '@/data/landingData';
import { SECTION_PY } from '@/lib/section-spacing';
import EnterpriseLifecycle from './EnterpriseLifecycle';
import AgentPortrait from './AgentPortrait';

const { capabilities, deployments } = ENTERPRISE_ARCHITECTURE_DATA;
const focus = 'focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300';
// On phones the section steps down 30, 22, 18, 16px, so its titles match the other sections and leave room for the text
const heading = 'text-[22px] font-medium tracking-tight text-balance sm:text-4xl xl:text-5xl leading-[1.15]';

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

function Orchestration() {
  return (
    <section aria-labelledby="orchestration-heading" className="relative mx-auto max-w-[1360px] py-6 sm:py-10 lg:grid lg:grid-cols-[1fr_26%] lg:items-center lg:gap-10 xl:gap-16">
      <div>
        {/* Below desktop the robot sits beside the title, so the row keeps its height and the list never runs under it */}
        <h3 id="orchestration-heading" className={`${heading} scroll-mt-28 max-lg:flex max-lg:min-h-16 max-lg:w-[72%] max-lg:items-center`}>
          Enterprise AI orchestration
        </h3>
        <dl className="mt-8 grid gap-x-10 gap-y-6 sm:mt-12 sm:grid-cols-2 sm:gap-y-9 xl:gap-x-16">
          {capabilities.map(({ title, detail }) => (
            <div key={title} className="border-t border-white/15 pt-4 sm:pt-5">
              <dt className="text-base font-medium tracking-tight sm:text-xl xl:text-[22px]">{title}</dt>
              <dd className="mt-2 max-w-[42ch] text-sm leading-relaxed text-pretty text-zinc-400 sm:text-base">{detail}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="absolute top-3 right-0 w-24 opacity-60 sm:top-2 sm:w-32 lg:static lg:mt-10 lg:w-full lg:opacity-70">
        <AgentPortrait />
      </div>
    </section>
  );
}

function DeploymentOptions() {
  return (
    <section
      id="deployment"
      aria-labelledby="deployment-heading"
      className="mx-auto grid max-w-[1360px] scroll-mt-28 items-start gap-y-7 pt-6 sm:pt-8 lg:grid-cols-[42%_1fr] lg:grid-rows-[auto_1fr] lg:gap-x-[6%] lg:content-center"
    >
      <div>
        <h3 id="deployment-heading" className="text-[22px] leading-[1.15] font-medium tracking-tight sm:text-4xl lg:text-[min(3.25vw,2.875rem)]">Models &amp; deployment</h3>
        <p className="mt-4 max-w-[52ch] text-base leading-relaxed text-pretty text-zinc-300 lg:max-w-[40ch] xl:text-lg">
          Use your own model or fine-tune one for your codebase. Decide which workloads stay inside your network.
        </p>
      </div>
      <dl className="divide-y divide-white/15 border-y border-white/15 lg:col-start-2 lg:row-span-2">
        {deployments.map(({ title, detail }) => (
          <div key={title} className="grid gap-1.5 py-5 sm:grid-cols-[minmax(9rem,1fr)_2.4fr] sm:items-baseline sm:gap-6 sm:py-6">
            <dt className="text-base font-medium tracking-tight sm:text-lg xl:text-xl">{title}</dt>
            <dd className="text-sm leading-relaxed text-pretty text-zinc-400 sm:text-base">{detail}</dd>
          </div>
        ))}
      </dl>
      <Link href="/contact" className={`group inline-flex h-12 items-center gap-3 justify-self-start rounded-md bg-white px-6 text-sm font-semibold text-black transition-colors hover:bg-zinc-200 ${focus}`}>
        Discuss deployment <ArrowUpRight size={17} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
      </Link>
    </section>
  );
}

export default function EnterpriseArchitectureSection() {
  return (
    <section id="enterprise" aria-labelledby="enterprise-heading" className={`isolate scroll-mt-10 overflow-hidden bg-black px-4 text-white sm:px-8 md:scroll-mt-4 lg:scroll-mt-0 2xl:px-[90px] ${SECTION_PY}`}>
      <div className="mx-auto max-w-[1740px] space-y-6 sm:space-y-8 xl:space-y-12">
        <div>
          <header className="flex flex-col items-center text-center">
            <h2 id="enterprise-heading" className="text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-[44px] md:text-5xl lg:text-[54px] 2xl:text-[64px]">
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

        <DeploymentOptions />
      </div>
    </section>
  );
}
