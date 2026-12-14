// "Alternative to" pages. Rules: no competitor prices (they change; link readers to the vendor), say plainly what
// PulseCRO does not do, and date every claim. PulseCRO facts come from src/data/llms-base.txt and the pricing page.
const CHECKED = '2026-12-14';
const SIGNUP = 'https://app.pulsecro.com/auth/sign-up';

export const ALTERNATIVES = [
  {
    slug: 'hotjar',
    name: 'Hotjar',
    checkedOn: CHECKED,
    title: 'Hotjar alternative: free heatmaps, popups and A/B tests',
    description: 'Looking for a Hotjar alternative? PulseCRO gives you free heatmaps, exit-intent popups, lead forms and A/B tests with one line of code. See what is different.',
    summary: 'Hotjar is known for heatmaps, session recordings and on-site surveys. PulseCRO also shows heatmaps, and then goes one step further: it lets you change the page, catch leaving visitors with a popup, and run an A/B test to see which version wins. It does not record sessions.',
    chooseThem: [
      'You need session recordings to watch individual visits.',
      'Your main job is collecting survey and feedback answers from visitors.',
    ],
    chooseUs: [
      'You want to act on what you see: edit the page, run a popup or test a new headline without a developer.',
      'You want a free plan with a heatmap, an exit-intent popup and an A/B test, with clear prices in US dollars or Indian rupees.',
      'You want one tool for heatmaps, popups, lead forms and A/B tests instead of several.',
    ],
    rows: [
      { feature: 'Click and scroll heatmaps', us: 'Yes', them: 'Yes' },
      { feature: 'Session recordings', us: 'No', them: 'Yes' },
      { feature: 'A/B tests', us: 'Yes, with a visual editor', them: 'Not an A/B testing tool' },
      { feature: 'Exit-intent popups for leads', us: 'Yes, 31 free templates', them: 'Surveys and feedback widgets' },
      { feature: 'Lead forms', us: 'Yes', them: 'Feedback forms and surveys' },
      { feature: 'Free plan', us: 'Yes, 1 website, 1 live experiment and 1 heatmap', them: 'Yes, check their site for current limits' },
      { feature: 'Install', us: 'One line of code, WordPress, Shopify and Google Tag Manager', them: 'One tracking code' },
    ],
    faq: [
      { q: 'Is PulseCRO a Hotjar alternative?', a: 'For heatmaps, yes. PulseCRO also adds exit-intent popups, lead forms and A/B tests. It does not offer session recordings, so if watching individual visits is essential, keep Hotjar or another recording tool alongside it.' },
      { q: 'Can I use PulseCRO and Hotjar together?', a: 'Yes. They run side by side. Many teams keep recordings in one tool and use PulseCRO to change the page and test the fix.' },
      { q: 'How do I switch from Hotjar?', a: 'Add the PulseCRO snippet, create a heatmap for the page you care about, and keep your old tool running until you are happy. Nothing needs to be exported.' },
      { q: 'Is the PulseCRO heatmap free?', a: 'Yes. The free plan includes one heatmap, one live experiment and an exit-intent popup, for one website.' },
    ],
  },
  {
    slug: 'vwo',
    name: 'VWO',
    checkedOn: CHECKED,
    title: 'VWO alternative: simple A/B testing with a free plan',
    description: 'Want a simpler VWO alternative? PulseCRO is a no-code A/B testing, heatmap and popup tool with a free plan and flat monthly prices in USD or INR.',
    summary: 'VWO is a broad experimentation platform aimed at larger teams, with many testing types and add-on products. PulseCRO is deliberately smaller: a visual editor, A/B tests, heatmaps, exit-intent popups and lead forms, set up in minutes, with a free plan to start.',
    chooseThem: [
      'You need advanced testing such as server-side experiments or complex personalisation.',
      'You have a dedicated optimisation team and want a large feature set.',
    ],
    chooseUs: [
      'You are a small team or a solo marketer who wants to launch a first test today, without a developer or a sales call.',
      'You want to see the price before you sign up: free, then $20 or $99 a month (about ₹1,856 or ₹9,188).',
      'You want heatmaps, popups and tests in one place, with results that say plainly when the data is not solid yet.',
    ],
    rows: [
      { feature: 'Visual editor for A/B tests', us: 'Yes', them: 'Yes' },
      { feature: 'Heatmaps', us: 'Yes', them: 'Yes' },
      { feature: 'Exit-intent popups', us: 'Yes, free', them: 'Check their current plans' },
      { feature: 'Server-side testing and feature flags', us: 'No', them: 'Yes, on their developer products' },
      { feature: 'Session recordings', us: 'No', them: 'Yes' },
      { feature: 'Free plan', us: 'Yes, no credit card', them: 'Check their site for current offers' },
      { feature: 'Pricing in Indian rupees', us: 'Yes', them: 'Check their site' },
      { feature: 'Typical setup', us: 'Minutes, self-serve', them: 'Self-serve or sales-led, depending on the plan' },
    ],
    faq: [
      { q: 'Is PulseCRO a good VWO alternative?', a: 'If you mainly want to run website A/B tests, heatmaps and popups without a developer, yes. If you need server-side experiments, feature flags or enterprise personalisation, VWO is the broader tool.' },
      { q: 'What does PulseCRO cost compared with VWO?', a: 'PulseCRO is free for one website, then $20 or $99 a month. For VWO, check their current pricing page, because plans change.' },
      { q: 'Can I move my tests from VWO?', a: 'Tests are rebuilt in the PulseCRO visual editor, which usually takes minutes per test. Keep your old tool live until the new one has data.' },
      { q: 'Does PulseCRO report statistical significance?', a: 'Yes. Results use Bayesian and frequentist methods, and the report says when to keep running instead of calling a false win.' },
    ],
  },
  {
    slug: 'google-optimize',
    name: 'Google Optimize',
    checkedOn: CHECKED,
    title: 'Google Optimize alternative: a free A/B testing tool',
    description: 'Google Optimize shut down on 30 September 2023. PulseCRO is a free A/B testing alternative with a visual editor, heatmaps and exit-intent popups.',
    summary: 'Google Optimize was retired on 30 September 2023. PulseCRO is a free replacement for the same job: change a page with a visual editor, split traffic between versions and see which one converts better. It also sends results to Google Analytics 4.',
    chooseThem: [
      'Google Optimize is no longer available, so there is nothing to choose. Teams that used it need a new tool.',
      'If you only ran very simple tests, any current tool with a visual editor will do the job.',
    ],
    chooseUs: [
      'You want the same point-and-click testing you had in Optimize, on a free plan.',
      'You want your results in Google Analytics 4, so your existing reports still work.',
      'You also want heatmaps and exit-intent popups next to your tests.',
    ],
    rows: [
      { feature: 'Still available', us: 'Yes', them: 'No, shut down 30 September 2023' },
      { feature: 'Visual editor for A/B tests', us: 'Yes', them: 'Yes, before it closed' },
      { feature: 'Free plan', us: 'Yes, 1 website, 1 live experiment and 1 heatmap', them: 'Was free; no longer offered' },
      { feature: 'Google Analytics 4 events', us: 'Yes, experiment events sent to GA4', them: 'Not applicable' },
      { feature: 'Redirect tests', us: 'Yes, on Pro', them: 'Yes, before it closed' },
      { feature: 'Heatmaps and exit-intent popups', us: 'Yes', them: 'No' },
      { feature: 'Session recordings', us: 'No', them: 'No' },
    ],
    faq: [
      { q: 'What replaced Google Optimize?', a: 'Google did not release a direct replacement. It pointed teams to third-party testing tools that work with Google Analytics 4. PulseCRO is one of them, with a free plan.' },
      { q: 'Does PulseCRO work with Google Analytics 4?', a: 'Yes. When a visitor is placed in a version, PulseCRO sends events you can use in GA4 reports. See the Google Analytics 4 help article for setup.' },
      { q: 'Do I need a developer to move my tests?', a: 'No. Install one snippet and rebuild each test in the visual editor.' },
      { q: 'Is it really free?', a: 'The free plan covers one website, one live experiment and one heatmap, with no credit card. You pay only if you need more.' },
    ],
  },
  {
    slug: 'optimizely',
    name: 'Optimizely',
    checkedOn: CHECKED,
    title: 'Optimizely alternative for small teams: free A/B testing',
    description: 'Looking for an Optimizely alternative without a sales call? PulseCRO is a no-code A/B testing, heatmap and popup tool with a free plan and clear prices.',
    summary: 'Optimizely is an enterprise experimentation and personalisation platform, built for large teams with developers and a budget to match. PulseCRO covers the part most small teams actually need: a visual editor, A/B tests, heatmaps, exit-intent popups and lead forms, live in minutes, with a free plan.',
    chooseThem: [
      'You need server-side experiments, feature flags or advanced personalisation across many products.',
      'You have a dedicated experimentation team, developers and an enterprise budget.',
    ],
    chooseUs: [
      'You are a small or mid-size team that wants to launch a first test this week, without a sales call or a developer.',
      'You want to see the price before you sign up: free, then $20 or $99 a month (about ₹1,856 or ₹9,188).',
      'You want heatmaps, popups and tests in one place, with results that say plainly when the data is not solid yet.',
    ],
    rows: [
      { feature: 'Visual editor for A/B tests', us: 'Yes', them: 'Yes' },
      { feature: 'Server-side testing and feature flags', us: 'No', them: 'Yes, on their developer products' },
      { feature: 'Advanced personalisation', us: 'No', them: 'Yes' },
      { feature: 'Heatmaps', us: 'Yes', them: 'Check their current products' },
      { feature: 'Exit-intent popups and lead forms', us: 'Yes, free templates', them: 'Check their current products' },
      { feature: 'Free plan', us: 'Yes, no credit card', them: 'Check their site' },
      { feature: 'Pricing', us: 'Published: free, $20 or $99 a month', them: 'Check their site; plans are usually quoted by sales' },
      { feature: 'Typical setup', us: 'Minutes, self-serve', them: 'Usually guided by their team' },
    ],
    faq: [
      { q: 'Is PulseCRO an Optimizely alternative?', a: 'For website A/B tests, heatmaps and popups, yes. For server-side experiments, feature flags and enterprise personalisation, Optimizely is the broader platform and PulseCRO is not a replacement.' },
      { q: 'What does PulseCRO cost compared with Optimizely?', a: 'PulseCRO is free for one website, then $20 or $99 a month. For Optimizely, check their current pricing, because plans change and are often quoted by their sales team.' },
      { q: 'Can I move my experiments over?', a: 'Experiments are rebuilt in the PulseCRO visual editor, which usually takes minutes per test. Keep your old tool live until the new one has data.' },
      { q: 'Do I need a developer?', a: 'No. Install one snippet, then build and launch tests in the visual editor.' },
    ],
  },
];

export const SIGNUP_URL = SIGNUP;
