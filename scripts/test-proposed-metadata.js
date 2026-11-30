const fs = require('fs');

const ARIAL_METRICS = {
  ' ': 278, '!': 278, '"': 355, '#': 556, '$': 556, '%': 889, '&': 667, '\'': 191,
  '(': 333, ')': 333, '*': 389, '+': 584, ',': 278, '-': 333, '.': 278, '/': 278,
  '0': 556, '1': 556, '2': 556, '3': 556, '4': 556, '5': 556, '6': 556, '7': 556,
  '8': 556, '9': 556, ':': 278, ';': 278, '<': 584, '=': 584, '>': 584, '?': 556,
  '@': 1015,
  'A': 667, 'B': 667, 'C': 722, 'D': 722, 'E': 667, 'F': 611, 'G': 778, 'H': 722,
  'I': 278, 'J': 500, 'K': 667, 'L': 556, 'M': 833, 'N': 722, 'O': 778, 'P': 667,
  'Q': 778, 'R': 722, 'S': 667, 'T': 611, 'U': 722, 'V': 667, 'W': 944, 'X': 667,
  'Y': 667, 'Z': 611,
  '[': 278, '\\': 278, ']': 278, '^': 469, '_': 556, '`': 333,
  'a': 556, 'b': 556, 'c': 500, 'd': 556, 'e': 556, 'f': 278, 'g': 556, 'h': 556,
  'i': 222, 'j': 222, 'k': 500, 'l': 222, 'm': 833, 'n': 556, 'o': 556, 'p': 556,
  'q': 556, 'r': 333, 's': 500, 't': 278, 'u': 556, 'v': 500, 'w': 722, 'x': 500,
  'y': 500, 'z': 500,
  '{': 334, '|': 260, '}': 334, '~': 584,
  '–': 556, '—': 1000, '‘': 222, '’': 222, '“': 355, '”': 355, '…': 1000
};

function getPixelWidth(text, fontSize) {
  if (!text) return 0;
  let width = 0;
  for (const char of text) {
    const charWidth = ARIAL_METRICS[char] !== undefined ? ARIAL_METRICS[char] : 556;
    width += (charWidth / 1000) * fontSize;
  }
  return Math.round(width);
}

const proposals = [
  {
    slug: '5-steps-to-create-website-with-ai-1-day',
    primaryKeyword: 'create a website with AI',
    metaTitle: 'How to Create a Website With AI in 1 Day: 5 Easy Steps',
    metaDescription: 'Learn how to create a website with AI in just 1 day. Follow this 5-step expert workflow to design, build, and launch a fast site without coding.'
  },
  {
    slug: 'ai-agent-development-cost',
    primaryKeyword: 'AI agent development cost',
    metaTitle: 'AI Agent Development Cost in 2026: Pricing & Budget Guide',
    metaDescription: 'Discover AI agent development costs in 2026. Explore pricing by complexity, hourly rates, hidden fees, and practical ways to budget your build.'
  },
  {
    slug: 'ai-agents-for-small-businesses',
    primaryKeyword: 'AI agents for small businesses',
    metaTitle: 'AI Agents for Small Businesses: 2026 Automation Guide',
    metaDescription: 'Discover how AI agents for small businesses automate daily tasks, cut costs, and fuel growth. Explore top tools, real use cases, and setup tips.'
  },
  {
    slug: 'ai-chatbot-development-cost',
    primaryKeyword: 'AI chatbot development cost',
    metaTitle: 'AI Chatbot Development Cost in 2026: Pricing Guide',
    metaDescription: 'Discover true AI chatbot development costs in 2026. Compare pricing by complexity, key cost factors, maintenance fees, and custom estimates.'
  },
  {
    slug: 'ai-mvp-development',
    primaryKeyword: 'AI MVP development',
    metaTitle: 'AI MVP Development: What to Build First for Fast Growth',
    metaDescription: 'Plan your AI MVP development the right way. Discover which core features to build first, avoid over-engineering, and test customer demand fast.'
  },
  {
    slug: 'ai-tools-for-reducing-operational-costs-in-restaurants',
    primaryKeyword: 'AI tools to reduce restaurant operational costs',
    metaTitle: 'AI Tools to Reduce Restaurant Operational Costs: 11 Picks',
    metaDescription: 'Discover top AI tools to reduce restaurant operational costs. Cut food waste, automate shift scheduling, optimize inventory, and boost profit.'
  },
  {
    slug: 'cost-of-ai-in-healthcare',
    primaryKeyword: 'cost of AI in healthcare',
    metaTitle: 'Cost of AI in Healthcare: 2026 Pricing & ROI Guide',
    metaDescription: 'Explore the true cost of AI in healthcare in 2026. Understand pricing by solution type, HIPAA compliance, integration fees, and expected ROI.'
  },
  {
    slug: 'cost-to-build-ai-for-project-management',
    primaryKeyword: 'cost to build AI for project management',
    metaTitle: 'Cost to Build AI for Project Management: 2026 Pricing',
    metaDescription: 'What does it cost to build AI for project management in 2026? Compare real price tiers, custom builds vs. off-the-shelf tools, and key cost drivers.'
  },
  {
    slug: 'hiring-ai-specialist',
    primaryKeyword: 'hiring an AI specialist',
    metaTitle: 'Hiring an AI Specialist in 2026: 5 Costly Red Flags',
    metaDescription: 'Avoid expensive hiring mistakes in 2026. Discover 5 critical red flags, vetting tips, and proven interview questions to hire the right AI specialist.'
  },
  {
    slug: 'how-ai-agent-workflow-automation',
    primaryKeyword: 'AI agent workflow automation',
    metaTitle: 'AI Agent Workflow Automation in Software Development',
    metaDescription: 'Discover how AI agent workflow automation transforms software development. Speed up coding, automate unit tests, and streamline code reviews.'
  },
  {
    slug: 'how-to-automate-business-process-with-ai',
    primaryKeyword: 'automate business processes with AI',
    metaTitle: 'How to Automate Business Processes With AI: 7 Steps',
    metaDescription: 'Learn how to automate business processes with AI in 7 steps. Map workflows, connect your tools, add human approval gates, and track real ROI.'
  },
  {
    slug: 'how-to-build-ai-agents-without-coding',
    primaryKeyword: 'build AI agents without coding',
    metaTitle: 'How to Build AI Agents Without Coding: 2026 Guide',
    metaDescription: 'Learn how to build AI agents without coding in 2026. Compare top no-code platforms, follow simple setup steps, and automate daily tasks easily.'
  },
  {
    slug: 'how-to-plan-an-ai-system-in-7-days',
    primaryKeyword: 'plan an AI system',
    metaTitle: 'How to Plan an AI System in 7 Days: Practical Roadmap',
    metaDescription: 'Plan a production-ready AI system in one week. Follow this 7-day roadmap to define problems, audit data, select architecture, and budget smartly.'
  },
  {
    slug: 'integrate-ai-into-human-workflows',
    primaryKeyword: 'integrate AI into human workflows',
    metaTitle: 'Integrate AI Into Human Workflows: The 2026 Guide',
    metaDescription: 'Learn how to integrate AI into human workflows. Empower your team, remove shadow AI risks, and boost daily productivity with human oversight.'
  },
  {
    slug: 'what-jobs-will-ai-replace-by-2030',
    primaryKeyword: 'what jobs will AI replace by 2030',
    metaTitle: 'What Jobs Will AI Replace by 2030? Complete Guide',
    metaDescription: 'Discover what jobs AI will replace by 2030. Explore which careers face the highest automation risk, skills AI cannot replicate, and how to adapt.'
  },
  {
    slug: 'when-ai-is-overkill-your-business',
    primaryKeyword: 'when AI is overkill for your business',
    metaTitle: 'When AI Is Overkill for Your Business: How to Avoid It',
    metaDescription: 'Learn when AI is overkill for your business and avoid costly mistakes. Discover when simple rules, CRMs, or basic APIs work better than AI models.'
  },
  {
    slug: 'when-should-i-use-ai-vs-when-should-i-skip-it',
    primaryKeyword: 'when to use AI vs when to skip it',
    metaTitle: 'When to Use AI vs. When to Skip It: Practical Guide',
    metaDescription: 'Learn when to use AI and when to skip it in your business. Discover high-ROI use cases, tasks to avoid, and a clear framework for smart decisions.'
  },
  {
    slug: 'why-business-ai-projects-fail-after-demo',
    primaryKeyword: 'why business AI projects fail after demo',
    metaTitle: 'Why Business AI Projects Fail After the Demo (And Fixes)',
    metaDescription: 'Why do business AI projects fail after the demo? Discover the 7 real causes and a practical 6-step framework to build reliable production systems.'
  }
];

let failed = false;

console.log('| Slug | Title Chars (<=60) | Title Px (<=580) | Desc Chars (<=160) | Desc Px (<=920) | Result |');
console.log('|---|---:|---:|---:|---:|---|');

proposals.forEach(p => {
  const tChars = p.metaTitle.length;
  const tPx = getPixelWidth(p.metaTitle, 20);
  const dChars = p.metaDescription.length;
  const dPx = getPixelWidth(p.metaDescription, 14);

  const tValid = tChars <= 60 && tPx <= 580;
  const dValid = dChars <= 160 && dPx <= 920;

  const status = (tValid && dValid) ? 'PASS' : 'FAIL';
  if (status === 'FAIL') failed = true;

  console.log(`| ${p.slug} | ${tChars} | ${tPx}px | ${dChars} | ${dPx}px | ${status} |`);
});

if (failed) {
  console.log('\n❌ Some proposals failed validation!');
  process.exit(1);
} else {
  console.log('\n✅ ALL 18 PROPOSALS PASS BOTH CHARACTER AND PIXEL VALIDATION!');
  fs.writeFileSync('validated_metadata.json', JSON.stringify(proposals, null, 2));
}
