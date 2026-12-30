import type { HairlineFigureName } from '@/components/hairline/HairlineFigure';

// A product label that floats in the hero, then folds to its icon and lands beside the About statement on scroll
export interface HeroProductChip {
  name: string;
  logo: string;
  logoClass: string; // Drawn size; it differs because the logo files have different empty margins
  heroClass: string; // Resting place in the hero
  drift: { x: number; y: number }; // How far the label glides from its hero place, in px on wide screens
  aboutClass: string; // Landing place, measured from the About statement box; it keeps the hero's top to bottom order so icons never cross
}

export const HERO_DATA = {
  titleItalic: 'Build & Launch',
  titleRegular: 'Digital Products Faster',
  description:
    'CodeMate helps teams build and ship software faster across the entire software development lifecycle; while keeping their data, code, intelligence, and AI under their control.',
  ctaText: 'Download Toolbox',
  ctaLink: '/download',
  // Below xl the labels sit in rows above and below the headline and land around and above the "About Us" label, because the sides have no room for them
  chips: [
    {
      name: 'PR Review Agent',
      logo: '/logos/brand/codemate-pr-review-logo.svg',
      logoClass: 'w-[26px]',
      heroClass: 'left-[4%] top-[14%] sm:left-[8%] sm:top-[18.5%] xl:left-[14.9%] xl:top-[30.9%]',
      drift: { x: 21, y: -22 },
      aboutClass: 'left-[2%] -top-[104px] sm:left-[8%] xl:left-[calc(50%-398px)] xl:-top-[97px]',
    },
    {
      name: 'CodeMate CORA',
      logo: '/logos/brand/codemate-cora-logo.png',
      logoClass: 'w-[34px]',
      heroClass: 'left-[48%] top-[17.5%] sm:left-[70%] sm:top-[19.5%] xl:left-[66.8%] xl:top-[20.5%]',
      drift: { x: 52, y: 30 },
      aboutClass: 'right-[2%] -top-[104px] sm:right-[8%] xl:right-auto xl:left-[calc(50%+501px)] xl:-top-[97px]',
    },
    {
      name: 'CodeMate Build',
      logo: '/logos/brand/codemate-build-logo.png',
      logoClass: 'w-[24px] scale-[2.1]',
      heroClass: 'left-[14%] top-[23.5%] sm:left-[40%] sm:top-[16.5%] xl:left-[78.9%] xl:top-[42.6%]',
      drift: { x: 23, y: 30 },
      aboutClass: 'left-[14%] -top-[160px] sm:left-[22%] xl:left-[calc(50%+411px)] xl:top-[3px]',
    },
    {
      name: 'CodeMate Work',
      logo: '/logos/brand/codemate-work-logo.png',
      logoClass: 'w-[26px]',
      heroClass: 'left-[6%] top-[79%] sm:left-[10%] sm:top-[79%] xl:left-[11.4%] xl:top-[54.7%]',
      drift: { x: -20, y: -20 },
      aboutClass: 'left-[35%] -top-[160px] sm:left-[38%] xl:left-[calc(50%-458px)] xl:-top-[7px]',
    },
    {
      name: 'Cora CLI',
      logo: '/logos/brand/codemate-cora-logo.png',
      logoClass: 'w-[34px]',
      heroClass: 'left-[26%] top-[92%] sm:left-[40%] sm:top-[88%] xl:left-[27.5%] xl:top-[77.3%]',
      drift: { x: -20, y: 18 },
      aboutClass: 'right-[35%] -top-[160px] sm:right-[38%] xl:right-auto xl:left-[calc(50%-558px)] xl:top-[123px]',
    },
    {
      name: 'CodeMate Cloud Agent',
      logo: '/logos/brand/codemate-work-logo.png', // The C0 mark, which Work also uses
      logoClass: 'w-[26px]',
      heroClass: 'left-[44%] top-[85.5%] sm:left-[64%] sm:top-[80%] xl:left-[73.1%] xl:top-[66.5%]',
      drift: { x: -20, y: 0 },
      aboutClass: 'right-[14%] -top-[160px] sm:right-[22%] xl:right-auto xl:left-[calc(50%+468px)] xl:top-[176px]',
    },
  ] satisfies HeroProductChip[],
};

// One phrase of the About statement with its coloured icon disc
export interface AboutTopic {
  text: string;
  icon: string;
  discClass: string;
  iconClass: string; // Icon width as a share of the disc, so both scale together
  after: string; // Punctuation or joining word that follows the disc
}

export const ABOUT_DATA = {
  label: 'About Us',
  statementLineOne: 'CodeMate works within your',
  statementLineTwo: 'environment understanding your',
  topics: [
    { text: 'Code', icon: '/home/icon-code.svg', discClass: 'bg-[#3b82f6]', iconClass: 'w-[45%]', after: ',' },
    { text: 'Tools', icon: '/home/icon-tools.svg', discClass: 'bg-[#47ba58]', iconClass: 'w-[44%]', after: ',' },
    { text: 'Workflows', icon: '/home/icon-workflows.svg', discClass: 'bg-[#c1fd20]', iconClass: 'w-[47%]', after: '&' },
    { text: 'Organisational Knowledge', icon: '/home/icon-knowledge.svg', discClass: 'bg-[#0088c8]', iconClass: 'w-[50%]', after: '' },
  ] satisfies AboutTopic[],
  developers: { value: '1.2L+', label: 'Trusted by developers across the globe and from startups to Fortune 500 companies' },
  commitment: {
    label: 'Commitment to measurable',
    value: '100%',
    quote: 'Their automation strategy completely reshaped how we work. It’s efficient, intelligent, and seamless.',
  },
  adaptability: { label: 'Adaptability', value: '68%', detail: 'Had a positive experience' },
  countries: { label: 'Countries', value: '20+' },
};

export interface ToolboxProduct {
  id: string;
  name: string;
  badge?: string;
  description: string;
  logo: string;
  previewImage: string;
  previewCentered?: boolean; // Keeps the middle of the image in view when the card is narrower than the image
  link: string;
  isExternal: boolean;
}

export interface ToolboxSectionData {
  overline: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  products: ToolboxProduct[];
}

export const TOOLBOX_DATA: ToolboxSectionData = {
  overline: 'Introducing CodeMate AI',
  titlePrefix: 'One ',
  titleHighlight: 'Toolbox.',
  titleSuffix: ' Your entire SDLC.',
  products: [
    {
      id: 'work',
      name: 'Work',
      description:
        'Turns deep research and feasibility into production-ready code through AI-driven intelligence.',
      logo: '/logos/brand/codemate-work-logo.png',
      previewImage: '/work/work-prompt-to-priorities.webp',
      previewCentered: true,
      link: 'https://app.codemate.ai/work',
      isExternal: true,
    },
    {
      id: 'build',
      name: 'Build',
      description:
        'Turns prompts and Figma designs into deployable apps instantly with full design mode support.',
      logo: '/logos/brand/codemate-build-logo.png',
      previewImage: '/build/build-prompt-to-site.webp',
      link: 'http://build.codemate.ai/',
      isExternal: true,
    },
    {
      id: 'cora',
      name: 'Cora',
      description:
        'End-to-end AI coding agent for writing, securing, and quality-gating code directly in your IDE.',
      logo: '/logos/brand/codemate-cora-logo.png',
      previewImage: '/cora/cora-toolbox.webp',
      link: '/download',
      isExternal: false,
    },
    {
      id: 'cora-cli',
      name: 'Cora CLI',
      description:
        'Run code and scripts instantly through an AI-powered command-line interface directly in your terminal.',
      logo: '/logos/brand/codemate-cora-logo.png',
      previewImage: '/cora-cli/cora-cli-goals.webp',
      link: '/download',
      isExternal: false,
    },
    {
      id: 'pr-review',
      name: 'PR Review Agent',
      description:
        'Automates code reviews and security analysis across GitHub, GitLab, Bitbucket, and Azure DevOps.',
      logo: '/logos/brand/codemate-pr-review-logo.svg',
      previewImage: '/pr-review/pr-review-toolbox.webp',
      link: 'https://github.com/apps/codemate-ai-pr-review-agent',
      isExternal: true,
    },
  ],
};

export interface AcademySectionData {
  overline: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  highlights: {
    title: string;
    description: string;
    badge: string;
  }[];
}

export const ACADEMY_DATA: AcademySectionData = {
  overline: 'Empower Next-Gen Engineers',
  titlePrefix: 'CodeMate ',
  titleHighlight: 'Academy.',
  titleSuffix: ' Master Modern AI Development.',
  description:
    'AI-powered classroom management, curriculum pathways, and hands-on coding labs built for universities, educators, and aspiring software engineers.',
  ctaText: 'Explore Academy',
  ctaLink: 'https://edu.codemate.ai/',
  highlights: [
    {
      title: 'Interactive AI Labs',
      description:
        'Real-time automated grading, intelligent code suggestions, and guided problem solving for students.',
      badge: 'Interactive',
    },
    {
      title: 'University & Enterprise MoUs',
      description:
        'Partnered with leading institutions like GLA University to bridge academic training with industry-ready AI development.',
      badge: 'Accredited',
    },
    {
      title: 'Comprehensive Curriculums',
      description:
        'From software engineering fundamentals to advanced LLM-powered autonomous agent architectures.',
      badge: 'Full Stack',
    },
  ],
};

export interface ProductFeatureCard {
  id: string;
  title: string;
  description: string;
  image: string;
  imageFit?: 'contain' | 'cover' | 'fill';
  // Interactive Hairline figure shown in place of the image when set
  figure?: HairlineFigureName;
}

export interface ProductTabItem {
  id: string;
  tabName: string;
  productLabel: string;
  headline: string;
  description: string;
  cards: ProductFeatureCard[];
}

export interface ProductTabsSectionData {
  tabs: ProductTabItem[];
}

export const PRODUCT_TABS_DATA: ProductTabsSectionData = {
  tabs: [
    {
      id: 'work',
      tabName: 'Work',
      productLabel: 'CodeMate Work',
      headline: 'Think before you develop.',
      description:
        'Turn ideas, requirements, and scattered information into clear, actionable plans for software development.',
      cards: [
        // Ordered to highlight the updated Work views first, served as lossless WebP for faster loading
        {
          id: 'work-1',
          title: 'Usage & Activity',
          description:
            'Monitor requests, token usage, and activity trends right from your Work home screen.',
          image: '/work/work-usage-activity.webp',
        },
        {
          id: 'work-2',
          title: 'MCP Connectors',
          description:
            'Connect external services through MCP to bring relevant information and workflows into Work.',
          image: '/work/work-connected-tools.webp',
          figure: 'connectors',
        },
        {
          id: 'work-3',
          title: 'Rules & Context',
          description:
            'Define instructions, attach files, and reference remote resources to guide how Work handles tasks.',
          image: '/work/work-rules-context.webp',
          figure: 'rulebook',
        },
        {
          id: 'work-4',
          title: 'Resources & Knowledge Base',
          description:
            'Organize files, documents, and project resources in one searchable workspace.',
          image: '/work/work-resources-knowledge.webp',
          figure: 'library',
        },
        {
          id: 'work-5',
          title: 'Incognito Mode',
          description:
            'Start private chats that stay out of your history, search, and saved documents.',
          image: '/work/work-incognito-mode.webp',
        },
        {
          id: 'work-6',
          title: 'Projects',
          description:
            'Group related chats, files, and context into dedicated projects you can revisit anytime.',
          image: '/work/work-projects.webp',
        },
        {
          id: 'work-7',
          title: 'Preferences',
          description:
            'Customize default instructions, nickname, and home screen charts to fit how you work.',
          image: '/work/work-preferences.webp',
        },
      ],
    },
    {
      id: 'build',
      tabName: 'Build',
      productLabel: 'CodeMate Build',
      headline: 'From idea to working software.',
      description:
        'Turn natural-language prompts and visual designs into functional applications, faster.',
      cards: [
        // Ordered along the end-to-end Build workflow, served as lossless 16:9 WebP
        {
          id: 'build-1',
          title: 'Build Home',
          description:
            'Start from a prompt or template and jump straight back into your recent projects.',
          image: '/build/build-home.webp',
        },
        {
          id: 'build-2',
          title: 'Design Mode',
          description:
            'Edit elements, refine layouts, and prompt targeted changes directly on the interactive canvas.',
          image: '/build/build-design-mode.webp',
          figure: 'design-mode',
        },
        {
          id: 'build-3',
          title: 'Prototype Mode',
          description:
            'Turn your screens into interactive prototypes right from the side panel, ready to test and export.',
          image: '/build/build-prototype-mode.webp',
          figure: 'prompt-to-app',
        },
        {
          id: 'build-4',
          title: 'Figma to Prototype',
          description:
            'Import a Figma frame or file URL and translate visual designs into working interfaces.',
          image: '/build/build-figma-to-prototype.webp',
          figure: 'design-to-code',
        },
        {
          id: 'build-5',
          title: 'Play Mode',
          description:
            'Preview your designs full-screen and test interactions across desktop, tablet, and mobile views.',
          image: '/build/build-play-mode.webp',
        },
        {
          id: 'build-6',
          title: 'Share & Publish',
          description:
            'Share a link, open the live site, download source files, or publish updates in one click.',
          image: '/build/build-share-publish.webp',
        },
        // Visual rules card sits alongside Skills in the Build workflow
        {
          id: 'build-7',
          title: 'Design Systems',
          description:
            'Keep one source of truth for colors, typography, spacing, components, and motion across generated screens.',
          image: '/build/build-design-systems.webp',
        },
        {
          id: 'build-8',
          title: 'Skills',
          description:
            'Apply reusable design and prototyping instructions, or add custom skills for Build.',
          image: '/build/build-skills.webp',
        },
        {
          id: 'build-9',
          title: 'My Projects',
          description:
            'Browse, search, and filter all your Design, App, and Figma builds in one workspace.',
          image: '/build/build-my-projects.webp',
        },
        {
          id: 'build-10',
          title: 'Community Showcase',
          description:
            'Explore, search, and get inspired by builds published by the CodeMate community.',
          image: '/build/build-community-showcase.webp',
        },
      ],
    },
    {
      id: 'cora',
      tabName: 'CORA',
      productLabel: 'CodeMate CORA',
      headline: 'Give your codebase an AI engineer.',
      description:
        'Work with an AI coding agent that understands your codebase and helps you implement, debug, and improve software.',
      cards: [
        {
          id: 'cora-15',
          title: 'Cora in Your IDE',
          description:
            'Keep Cora open beside your code and move from a question to a change without leaving the editor.',
          image: '/cora/cora-in-your-ide.webp',
        },
        {
          id: 'cora-7',
          title: 'Modes for Every Task',
          description:
            'Ask questions, plan a change, write code or review it. Switch modes from the message box.',
          image: '/cora/cora-modes.webp',
        },
        {
          id: 'cora-8',
          title: 'Choose Your Models',
          description:
            'Pick one model for the main task and another for its subtasks, right from the message box.',
          image: '/cora/cora-models.webp',
        },
        {
          id: 'cora-16',
          title: 'Memory & Context',
          description:
            'Type @ to point Cora at files, terminals, Git, past chats and MCP tools, or recall what it remembers.',
          image: '/cora/cora-context-memory.webp',
        },
        {
          id: 'cora-17',
          title: 'Slash Commands',
          description:
            'Type / to manage permissions, MCP servers, rules, workflows and skills, or check your chat status.',
          image: '/cora/cora-slash-commands.webp',
        },
        {
          id: 'cora-9',
          title: 'Skills',
          description:
            'Add your own skills, such as accessibility audits or responsive polish, and turn each one on or off.',
          image: '/cora/cora-skills.webp',
        },
        {
          id: 'cora-10',
          title: 'Rules',
          description:
            'Add your own instructions for one project or for all your work, and Cora follows them as it codes.',
          image: '/cora/cora-rules.webp',
        },
        {
          id: 'cora-11',
          title: 'Workflows',
          description:
            'Save your own steps for common tasks, such as bug fixes and UI reviews, and reuse them whenever you need.',
          image: '/cora/cora-workflows.webp',
        },
        {
          id: 'cora-12',
          title: 'MCP Servers',
          description:
            'Connect GitHub, Google Docs, your file system and other tools, so Cora can work with them from your IDE.',
          image: '/cora/cora-mcp-servers.webp',
        },
        {
          id: 'cora-18',
          title: 'Approvals',
          description:
            'Decide what Cora can do without asking, from reading files to running commands and using MCP tools.',
          image: '/cora/cora-approvals.webp',
        },
        {
          id: 'cora-13',
          title: 'Chat History & Forks',
          description:
            'Search past chats by project and month, fork a conversation to try another direction and clear old ones.',
          image: '/cora/cora-chat-history.webp',
        },
        {
          id: 'cora-14',
          title: 'Usage & Activity',
          description:
            'See your token usage over the last 30 days, your daily average and your most active days.',
          image: '/cora/cora-usage-activity.webp',
        },
        {
          id: 'cora-19',
          title: 'Appearance',
          description:
            'Make the chat your own with wallpapers, a compact or expanded message box and in-chat todos.',
          image: '/cora/cora-appearance.webp',
        },
        {
          id: 'cora-6',
          title: 'Commit Message Generation',
          description:
            'Generate a commit message with the Cora extension.',
          image: '/cora/cora-commit-prompt-generation.png',
          figure: 'commit',
        },
      ],
    },
    {
      id: 'cora-cli',
      tabName: 'Cora CLI',
      productLabel: 'CodeMate Cora CLI',
      headline: 'Your terminal, with intelligence.',
      description:
        'Use natural language to work with your terminal, troubleshoot errors, and improve code without leaving the command line.',
      cards: [
        {
          id: 'cli-14',
          title: 'Cora in Your Terminal',
          description:
            'Run Cora in PowerShell, Bash or Command Prompt, and ask for what you need in plain language.',
          image: '/cora-cli/cora-cli-terminal.webp',
        },
        {
          id: 'cli-7',
          title: 'Slash Commands',
          description:
            'Type / to review changes, rewind to an earlier prompt, fork a conversation or start a new one.',
          image: '/cora-cli/cora-cli-slash-commands.webp',
        },
        {
          id: 'cli-8',
          title: 'Choose Your Models',
          description:
            'Pick one model for the main work and another for subtasks, and set how much effort each puts in.',
          image: '/cora-cli/cora-cli-models.webp',
        },
        {
          id: 'cli-6',
          title: 'Work Toward a Goal',
          description:
            'Set a goal and Cora plans, runs commands and edits code over several turns until it is met.',
          image: '/cora-cli/cora-cli-goals.webp',
        },
        {
          id: 'cli-9',
          title: 'MCP Servers',
          description:
            'Connect GitHub, Google Docs, your file system and other tools, and manage them from the terminal.',
          image: '/cora-cli/cora-cli-mcp-servers.webp',
        },
        {
          id: 'cli-10',
          title: 'Skills',
          description:
            'Add your own skills and call them by name, for one project or for everything you work on.',
          image: '/cora-cli/cora-cli-skills.webp',
        },
        {
          id: 'cli-11',
          title: 'Rules',
          description:
            'Add your own standing instructions for Cora to follow every turn, and switch any of them on or off.',
          image: '/cora-cli/cora-cli-rules.webp',
        },
        {
          id: 'cli-12',
          title: 'Workflows',
          description:
            'Save your own procedures, such as a UI review or a mobile layout check, and run them by name.',
          image: '/cora-cli/cora-cli-workflows.webp',
        },
        {
          id: 'cli-13',
          title: 'Keyboard Shortcuts',
          description:
            'Switch modes, paste an image, rewind or start a new session without leaving the keyboard.',
          image: '/cora-cli/cora-cli-shortcuts.webp',
        },
      ],
    },
    /*
    {
      id: 'academy',
      tabName: 'Academy',
      productLabel: 'CodeMate Academy',
      headline: 'Master Modern AI Development.',
      description:
        'Classrooms, curriculum pathways, and hands-on coding labs for universities, educators, and developers.',
      cards: [
        {
          id: 'academy-1',
          title: 'Coding Playground',
          description:
            'Interactive notebook and editor support hands-on coding, debugging, and experimentation.',
          image: '/academy/academy-playground.png',
        },
        {
          id: 'academy-2',
          title: 'CodeMate Chatbot',
          description:
            'Built-in AI assistant helps students solve assignments and learn faster.',
          image: '/academy/academy-chatbot.png',
        },
        {
          id: 'academy-3',
          title: 'Offline Learning Support',
          description:
            'Resource syncing and local storage keep learning usable without internet.',
          image: '/academy/academy-offline-support.png',
        },
        {
          id: 'academy-4',
          title: 'Structured Courses',
          description:
            'Guided modules organize topics, resources, and progress into clear learning paths.',
          image: '/academy/academy-courses.png',
        },
        {
          id: 'academy-5',
          title: 'Certification Tracking',
          description:
            'Earn certifications that demonstrate industry-relevant skills and practical understanding of real-world enterprise workflows.',
          image: '/academy/academy-certification.png',
        },
      ],
    },
    */
    {
      id: 'pr-review',
      tabName: 'PR Review Agent',
      productLabel: 'CodeMate PR Review Agent',
      headline: 'Every pull request, reviewed.',
      description:
        'Automate code reviews with actionable feedback on correctness, maintainability, security, and performance: directly in your pull request.',
      cards: [
        {
          id: 'pr-5',
          title: 'PR Title Generation',
          description:
            'Give every pull request a clear title based on what changed in the code.',
          image: '/pr-review/pr-title.webp',
        },
        {
          id: 'pr-6',
          title: 'PR Description Generation',
          description:
            'Get the change type and a short summary written into the pull request for you.',
          image: '/pr-review/pr-description.webp',
        },
        {
          id: 'pr-7',
          title: 'Inline Code Review',
          description:
            'Get comments on the exact lines that need attention, each labeled by type and severity.',
          image: '/pr-review/pr-inline-comments.webp',
        },
        {
          id: 'pr-8',
          title: 'Suggested Fixes',
          description:
            'See the current code and a proposed fix together, right in the pull request.',
          image: '/pr-review/pr-suggested-fixes.webp',
        },
        {
          id: 'pr-9',
          title: 'Copy Prompt for Cora',
          description:
            'Copy a ready-made prompt for each finding and paste it into Cora or any other AI assistant to fix it.',
          image: '/pr-review/pr-cora-prompt.webp',
        },
        {
          id: 'pr-10',
          title: 'Code Analysis',
          description:
            'Compare how the code behaves before and after the change, scenario by scenario.',
          image: '/pr-review/pr-code-analysis.webp',
        },
        {
          id: 'pr-11',
          title: 'Changes Walkthrough',
          description:
            'See what changed in each file, grouped by type, with a one-line summary.',
          image: '/pr-review/pr-walkthrough.webp',
        },
        {
          id: 'pr-12',
          title: 'Review Summary',
          description:
            'Check which files and commits were reviewed and how many findings were posted.',
          image: '/pr-review/pr-review-summary.webp',
        },
      ],
    },
  ],
};

export interface SocialProofMetric {
  id: string;
  value: number;
  suffix: string;
  label: string;
}

export interface PartnerLogoItem {
  id: string;
  name: string;
  logo: string;
  className?: string;
}

export interface SocialProofSectionData {
  titleHighlight: string;
  titlePrefix: string;
  userCountValue: number;
  userCountSuffix: string;
  titleSuffix?: string;
  subtitle: string;
  metrics: SocialProofMetric[];
  partners: PartnerLogoItem[];
}

export const SOCIAL_PROOF_DATA: SocialProofSectionData = {
  titleHighlight: 'Trusted',
  titlePrefix: 'by',
  userCountValue: 100000,
  userCountSuffix: '+',
  titleSuffix: 'by 100,000+',
  subtitle: 'Developers across the globe and from startups to Fortune 500 companies',
  metrics: [
    {
      id: 'stat-coding',
      value: 55,
      suffix: '%',
      label: 'Faster coding',
    },
    {
      id: 'stat-quality',
      value: 39,
      suffix: '%',
      label: 'Improvement in code quality',
    },
    {
      id: 'stat-experience',
      value: 68,
      suffix: '%',
      label: 'Had a positive experience',
    },
  ],
  partners: [
    {
      id: 'dell',
      name: 'Dell',
      logo: '/logos/partners/dell.svg',
      className: 'object-contain size-[30vw] lg:size-[12vw] opacity-100 brightness-150 lg:mt-0 shrink-0',
    },
    {
      id: 'qual',
      name: 'Qualcomm',
      logo: '/logos/partners/qualcomm.svg',
      className: 'object-contain w-[65vw] lg:w-[20vw] mb-[2vw] opacity-100 brightness-150 lg:mt-9 shrink-0',
    },
    {
      id: 'paypal',
      name: 'PayPal',
      logo: '/logos/partners/paypal.svg',
      className: 'object-contain w-[40vw] lg:w-[18vw] opacity-100 brightness-150 shrink-0',
    },
    {
      id: 'amazon',
      name: 'Amazon',
      logo: '/logos/partners/amazon.svg',
      className: 'object-contain w-[40vw] lg:w-[18vw] opacity-100 brightness-150 mt-5 lg:mt-10 shrink-0',
    },
    {
      id: 'fampay',
      name: 'FamPay',
      logo: '/logos/partners/fampay.svg',
      className: 'object-contain w-[45vw] lg:w-[20vw] opacity-100 brightness-150 shrink-0',
    },
    {
      id: 'inno',
      name: 'Innovaccer',
      logo: '/logos/partners/innovaccer.svg',
      className: 'object-contain w-[50vw] lg:w-[20vw] opacity-100 brightness-150 shrink-0',
    },
    {
      id: 'maruti',
      name: 'Maruti Suzuki',
      logo: '/logos/partners/maruti-suzuki.svg',
      className: 'object-contain w-[64vw] lg:w-[26vw] opacity-100 brightness-150 shrink-0',
    },
    {
      id: 'atl',
      name: 'Atlassian',
      logo: '/logos/partners/atlassian.svg',
      className: 'object-contain w-[50vw] lg:w-[20vw] opacity-100 brightness-150 shrink-0',
    },
  ],
};

export const ENTERPRISE_ARCHITECTURE_DATA = {
  // Product names use the same casing as TOOLBOX_DATA, so both sections name each product the same way
  // `image` is a product screenshot; `zoom` enlarges it and `left`/`top` (percent) set the point where the close-up starts
  // Build has a separate `panelImage`, so its design can fill the card at any height with the panel beside it
  lifecycle: {
    work: {
      title: 'Work', headline: 'Turn a request into a plan.',
      detail: 'Work connects to the tools your business teams already use, from Slack and Jira to your CRM and ERP, and turns what it finds into a clear plan.',
      action: 'Open Work', tools: ['Slack', 'Gmail', 'Jira', 'Google Drive', 'Notion'],
      image: '/work/work-connected-tools.webp', imageAlt: 'Connectors screen in CodeMate Work', width: 1920, height: 1080, zoom: 1.68, left: 21.5, top: 6,
    },
    build: {
      title: 'Build', headline: 'Turn designs into prototypes.',
      detail: 'Import a Figma frame or describe an idea. Build turns it into a working interface your team can try before engineering starts.',
      action: 'Open Build', tools: ['Figma'],
      image: '/build/build-prototype-design.webp', imageAlt: 'Film archive page designed in CodeMate Build',
      panelImage: '/build/build-prototype-panel.webp', panelAlt: 'Create a prototype panel in CodeMate Build',
    },
    cora: {
      title: 'Cora', headline: 'Implement it in your IDE.',
      detail: 'Ask Cora to write, debug and refactor code in VS Code, Antigravity, Windsurf or JetBrains. It reads your codebase and shows each change for you to review.',
      action: 'Download Cora', tools: ['VS Code', 'Antigravity', 'Windsurf', 'IntelliJ IDEA', 'JetBrains'],
      image: '/cora/cora-agentic-coding.png', imageAlt: 'Cora editing code inside an IDE', width: 1920, height: 1080, zoom: 1.7, left: 0, top: 4.5,
    },
    'cora-cli': {
      title: 'Cora CLI', headline: 'Work from the terminal.',
      detail: 'Ask questions, fix bugs and run tests without leaving your shell. Cora CLI works in Bash, PowerShell and Command Prompt.',
      action: 'Download Cora CLI', tools: ['Bash', 'PowerShell', 'Command Prompt'],
      image: '/cora-cli/cora-cli-natural-language-commands.png', imageAlt: 'Cora CLI answering a question about a codebase', width: 1920, height: 1080, zoom: 1.8, left: 0, top: 0,
    },
    'pr-review': {
      title: 'PR Review Agent', headline: 'Catch gaps before merge.',
      detail: 'The agent writes the pull request title and summary, then checks the code against your team’s review rules. Copy a ready-made prompt for any suggested fix straight into your coding agent.',
      action: 'Get PR Review Agent', tools: ['GitHub', 'GitLab', 'Bitbucket', 'Azure DevOps'],
      image: '/pr-review/pr-actionable-improvements.png', imageAlt: 'Suggested change from the PR Review Agent', width: 1500, height: 900, zoom: 1.6, left: 9.5, top: 17,
    },
  },
  capabilities: [
    {
      title: 'Agent orchestration',
      detail: 'Agents automatically hand off code changes for testing and review.',
    },
    {
      title: 'Human-in-the-loop',
      detail: 'Engineers inspect the changes, request revisions and decide what gets merged.',
    },
    {
      title: 'Enterprise integrations',
      detail: 'Connect your issue tracker and repositories to trace each ticket to its pull request.',
    },
    {
      title: 'Shared context & knowledge',
      detail: 'Agents use your code, docs and team standards so you don’t have to repeat instructions.',
    },
  ],
  deployments: [
    {
      title: 'On-premises',
      detail: 'Run agents on servers you manage when code must stay inside your network.',
    },
    {
      title: 'Cloud',
      detail: 'Add capacity for busy release cycles without maintaining your own servers.',
    },
    {
      title: 'Hybrid',
      detail: 'Keep core services on private infrastructure and run prototypes in the cloud.',
    },
  ],
} as const;

export interface WatchActionSectionData {
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  title: string;
  description: string;
  buttonText: string;
  youtubeVideoId: string;
}

export const WATCH_ACTION_DATA: WatchActionSectionData = {
  titlePrefix: 'Watch ',
  titleHighlight: 'CodeMate',
  titleSuffix: ' in Action',
  title: 'Watch CodeMate in Action',
  // Caption shown under the Watch CodeMate video
  description:
    'From developers to non-developers, it acts like your autonomous teammate that assists you in shipping code with AI.',
  buttonText: 'Watch Video',
  youtubeVideoId: 'ux5jJgNkslE',
};


// CodeMate Dev Box scroll film: one chapter per stage of the box coming apart and back together
// Copy rule for this section: headline of 6 words at most, one line of 14 words at most
export interface DevBoxChapter {
  id: string;
  label: string;
  headline: string;
  body: string;
  showStack?: boolean; // Shows the layer list under this chapter, timed to the fully exploded box
}

// Lines naming HP's ZGX Nano and CodeMate AI live in DevBoxSection with translate="no" spans
export interface DevBoxSectionData {
  introLabel: string;
  introTitlePrefix: string;
  introTitleHighlight: string;
  titlePrefix: string;
  titleHighlight: string;
  support: string;
  chapters: DevBoxChapter[];
  stackLabel: string;
  stack: string[];
  stackTools: string;
  specs: DevBoxSpec[];
}

// One ZGX Nano hardware fact for the closing beat: a short value over a one-line label
export interface DevBoxSpec {
  value: string;
  label: string;
}

export const DEVBOX_DATA: DevBoxSectionData = {
  // Opening beat, shown over the closed box before the film starts
  introLabel: 'CodeMate Dev Box',
  introTitlePrefix: 'One box. A complete ', // Only the noun phrase is highlighted, so the plain part runs through "A complete"
  introTitleHighlight: 'AI Co-Worker.',
  // Closing beat, above the ZGX Nano specs
  titlePrefix: 'Sovereign AI. ',
  titleHighlight: 'On your desk.',
  support: 'Your AI Co-Worker, on hardware you own.',
  chapters: [
    {
      id: 'understand',
      label: 'Understand',
      headline: 'Context, from day one.',
      body: 'It reads your code, tools and workflows, so you never start from zero.',
    },
    {
      id: 'remember',
      label: 'Remember',
      headline: 'Gets sharper every sprint.',
      body: "It keeps your team's knowledge and learns how you work.",
    },
    {
      id: 'work-with-you',
      label: 'Work with you',
      headline: 'Plans, builds, tests, reviews.',
      body: 'Less time explaining. More time shipping.',
      showStack: true,
    },
    {
      id: 'specialists',
      label: 'Specialists',
      headline: 'A specialist for every task.',
      body: 'Purpose-built models and agents. Fixed-fee pricing, no token bills.',
    },
  ],
  stackLabel: 'Inside the box',
  // The AI Co-Worker's layers, top to bottom; the hardware itself is the box on screen, so it is not listed
  stack: ['Local Models & Memory', 'Agent Runtime', 'Context & Orchestration', 'AI System OS'],
  stackTools: 'Plugs into your IDE, Git, design and project tools', // The four tool kinds it connects to; "boards" is avoided since it reads like circuit boards next to hardware
  // HP ZGX Nano G1n published specs; the 128 GB is unified CPU and GPU memory, so the GPU can use all of it
  specs: [
    { value: 'Blackwell', label: 'NVIDIA GB10 Superchip' },
    { value: '128 GB', label: 'Unified memory' },
    { value: '1 PFLOP', label: 'FP4 AI compute' },
    { value: '200B', label: 'Parameters, run locally' },
  ],
};
