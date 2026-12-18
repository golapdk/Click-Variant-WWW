export type FeatureLink = {
  label: string;
  href: string;
};

export type FeatureDetail = {
  slug: 'visual-editor' | 'ab-testing' | 'heatmaps' | 'popups' | 'lead-forms';
  name: string;
  seoTitle: string;
  description: string;
  headline: string;
  intro: string;
  secondaryAction: FeatureLink;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    portrait?: boolean;
  };
  imageCaption: string;
  capabilities: { title: string; text: string }[];
  useCases: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  planRows: { feature: string; free: string; pro: string; plus: string }[];
  limitations: string[];
  resources: FeatureLink[];
  faqs: { q: string; a: string }[];
};

export const featureSummaries = [
  {
    slug: 'heatmaps',
    name: 'Heatmaps',
    outcome: 'See what visitors use, ignore and never reach.',
    description: 'Click, dead-click, rage-click and scroll maps show you where a page creates friction.',
    action: 'Start with your most important page',
  },
  {
    slug: 'visual-editor',
    name: 'Visual editor',
    outcome: 'Change a page variant without waiting for a developer.',
    description: 'Edit text, images, links and styles directly, then preview your variant at different screen widths.',
    action: 'Make the change you want to test',
  },
  {
    slug: 'popups',
    name: 'Popups',
    outcome: 'Show a useful message at the right moment.',
    description: 'Use templates, triggers and frequency controls to present an offer or collect a lead.',
    action: 'Catch interest before it disappears',
  },
  {
    slug: 'lead-forms',
    name: 'Lead forms',
    outcome: 'Turn page visits into enquiries and sign-ups.',
    description: 'Add inline forms, study field drop-off and send leads to your existing marketing tools.',
    action: 'Build a form without rebuilding your page',
  },
  {
    slug: 'ab-testing',
    name: 'A/B testing',
    outcome: 'Find out which page version actually works.',
    description: 'Edit visually, split traffic and read reports that distinguish evidence from noise.',
    action: 'Validate the change before rolling it out',
  },
] as const;

export const featurePages: FeatureDetail[] = [
  {
    slug: 'visual-editor',
    name: 'Visual editor',
    seoTitle: 'No-Code Visual Editor for Website A/B Tests',
    description: 'Edit headlines, images, links and styles for A/B-test variants without code. Preview desktop, tablet and mobile versions, then save and test.',
    headline: 'Change the page you want to test, without writing code.',
    intro: 'Select text, buttons or images on your page and edit a variant directly. Check the result at different screen widths, save your changes and use the variant in an A/B test.',
    secondaryAction: { label: 'See how the editor works', href: '/help/run-an-ab-test/' },
    image: {
      src: '/help/images/run-an-ab-test-1.webp',
      alt: 'Starting an A/B test with Test a change to a page selected in PulseCRO',
      width: 512,
      height: 900,
      portrait: true,
    },
    imageCaption: 'Start by choosing Test a change to a page. Adding a variant opens your page in the visual editor.',
    capabilities: [
      { title: 'Select and edit page elements', text: 'Click text, buttons or images on your page. Change the content, image or link, and hide, delete or duplicate elements when the variant needs it.' },
      { title: 'Adjust the presentation', text: 'Change colors, fonts, styles and layout in the visual editor. HTML editing is also available for more advanced variant changes.' },
      { title: 'Check every screen width', text: 'Switch between desktop, tablet and mobile widths while editing. Preview the variant on your real page before visitors enter the test.' },
      { title: 'Reverse a mistaken change', text: 'Use Undo or the change history while you work. Save and close the editor when the variant is ready, then return to edit it later.' },
    ],
    useCases: [
      { title: 'Sharper value proposition', text: 'Rewrite a landing-page headline to make the offer clearer, then compare it with the current message.' },
      { title: 'More useful call to action', text: 'Change button copy, placement or styling without asking a developer to produce another version of the page.' },
      { title: 'Different product presentation', text: 'Replace an image, clarify supporting copy or adjust the layout around a product or plan.' },
      { title: 'Simpler page experience', text: 'Hide or remove distracting elements in a variant and measure whether the focused page performs better.' },
    ],
    steps: [
      { title: 'Create a variant', text: 'Choose Test a change to a page, enter a page on your container’s domain and add a variant to open the editor.' },
      { title: 'Edit and preview', text: 'Select an element, make a meaningful change and check the variant at desktop, tablet and mobile widths.' },
      { title: 'Save and test', text: 'Save and close the editor, choose a primary objective and preview the variant before starting the A/B test.' },
    ],
    planRows: [
      { feature: 'Visual variant editing', free: 'Included', pro: 'Included', plus: 'Included' },
      { feature: 'Text, image, link and style controls', free: 'Included', pro: 'Included', plus: 'Included' },
      { feature: 'Desktop, tablet and mobile editing widths', free: 'Included', pro: 'Included', plus: 'Included' },
      { feature: 'A/B tests using edited variants', free: 'Included', pro: 'Included', plus: 'Included' },
    ],
    limitations: [
      'The editor changes an A/B-test variant, not the original page in your CMS or website theme.',
      'PulseCRO is not a general website builder. Backend changes, custom functionality and some custom event tracking still require a developer.',
      'The PulseCRO snippet must be installed once, and the editor page must be on your container’s domain.',
      'No server-side or SDK experiments and no feature flags. The visual editor is for client-side page variants.',
    ],
    resources: [
      { label: 'Run an A/B test with the visual editor', href: '/help/run-an-ab-test/' },
      { label: 'Preview a variant before going live', href: '/help/preview-a-variant/' },
      { label: 'Install PulseCRO on your website', href: '/help/install-on-any-website/' },
      { label: 'Explore A/B testing and reports', href: '/features/ab-testing/' },
    ],
    faqs: [
      { q: 'Is the visual editor available on the free plan?', a: 'Yes. Visual A/B testing is included on Free with one live experience plus one standalone heatmap, one website and 10,000 events per month.' },
      { q: 'Does the editor change my original website?', a: 'No. You edit a variant used in an A/B test. Your original page remains the control until you choose and deploy a winning variant.' },
      { q: 'Do I need a developer to use the visual editor?', a: 'Not for everyday text, image, link and style changes. You need the PulseCRO snippet installed once, and custom functionality or event tracking can require developer help.' },
      { q: 'Can I check the variant on mobile before starting?', a: 'Yes. Switch between desktop, tablet and mobile widths in the editor, then preview the variant on your real page before starting the test.' },
    ],
  },
  {
    slug: 'ab-testing',
    name: 'A/B testing',
    seoTitle: 'No-Code A/B Testing Software for Small Businesses',
    description: 'Run visual A/B tests and redirect tests with goals, heatmaps and clear reports. Start free with no credit card and no developer for everyday edits.',
    headline: 'Know which page change works before you roll it out.',
    intro: 'Create a variant with a point-and-click editor, choose the conversion that matters and split your traffic. PulseCRO reports the result plainly, including when it is too early to call a winner.',
    secondaryAction: { label: 'See an example report', href: '/demo-report/' },
    image: {
      src: '/images/app/ab-report.webp',
      alt: 'PulseCRO A/B test report with conversion rates, uplift and probability to be best',
      width: 1100,
      height: 933,
    },
    imageCaption: 'A real PulseCRO report from a demo store with example data. It shows when more evidence is needed.',
    capabilities: [
      { title: 'Edit without code', text: 'Change text, colors, fonts, images, layout or HTML in the visual editor. Preview the variant on desktop, tablet and mobile before visitors see it.' },
      { title: 'Test pages or page designs', text: 'Run an A/B test on one page, or use a redirect test on Pro to compare completely different page URLs.' },
      { title: 'Measure a real business goal', text: 'Track clicks, form submissions, custom events, revenue and funnel steps. Your primary objective decides the winner.' },
      { title: 'Read the evidence, not a guess', text: 'See conversion rate, uplift, Bayesian P(Best) and frequentist significance. Deploy Winner stays locked until the report meets its requirements.' },
    ],
    useCases: [
      { title: 'Landing-page message', text: 'Compare a benefit-led headline with your current one and measure demo requests, sign-ups or orders.' },
      { title: 'Call to action', text: 'Test button copy, placement or color without waiting for a developer to produce each version.' },
      { title: 'Lead form', text: 'Compare a short form with a more detailed version and watch both submissions and field drop-off.' },
      { title: 'Page redesign', text: 'Use a Pro redirect test when the new page is already built at a different URL.' },
    ],
    steps: [
      { title: 'Create a variant', text: 'Choose Test a change to a page, open the visual editor and make one meaningful change.' },
      { title: 'Choose success and traffic', text: 'Add a primary objective, preview the variant and use the sample-size estimate to plan the run.' },
      { title: 'Read the report', text: 'Compare variants and uncertainty. Deploy only when the evidence clears your confidence and data requirements.' },
    ],
    planRows: [
      { feature: 'Visual A/B testing', free: 'Included', pro: 'Included', plus: 'Included' },
      { feature: 'Redirect tests', free: 'Not included', pro: 'Included', plus: 'Included' },
      { feature: 'Heatmap overlay on A/B results', free: 'Not included', pro: 'Included', plus: 'Included' },
      { feature: 'Report export and sharing', free: 'Not included', pro: 'Included', plus: 'Included' },
      { feature: 'AI auto-optimization', free: 'Not included', pro: 'Not included', plus: 'Included' },
    ],
    limitations: [
      'No server-side or SDK experiments, and no feature flags. GrowthBook is the more suitable recommendation for that work.',
      'No session recordings. Heatmaps show aggregate clicks and scrolling, not individual visitor journeys.',
      'Low traffic cannot support a dependable answer quickly. Use the sample-size calculator before starting, or begin with heatmaps and lead capture.',
      'A report can remain inconclusive. PulseCRO will not manufacture a winner from noisy data.',
    ],
    resources: [
      { label: 'Run an A/B test with the visual editor', href: '/help/run-an-ab-test/' },
      { label: 'Run a redirect test', href: '/help/run-a-redirect-test/' },
      { label: 'Estimate your sample size', href: '/tools/sample-size-calculator/' },
      { label: 'Read your results', href: '/help/reading-your-results/' },
    ],
    faqs: [
      { q: 'Is visual A/B testing available on the free plan?', a: 'Yes. Free includes visual A/B testing with one live experience plus one standalone heatmap, one website and 10,000 events per month. Redirect tests, report sharing and heatmaps on A/B results require Pro.' },
      { q: 'Do I need a developer for every variant?', a: 'No. Everyday text, image and style changes are made in the visual editor. You still need the PulseCRO snippet installed once, and custom event tracking can require help from your site developer.' },
      { q: 'When does PulseCRO call a winner?', a: 'The leading variant must pass your winner confidence threshold and the report’s data requirements. A higher conversion rate alone is not enough. If the evidence is weak, the report says so.' },
      { q: 'What should I do if my site has little traffic?', a: 'Start with a heatmap, improve obvious friction and use popups or lead forms. Use the sample-size calculator to understand the required visitors before committing to a test.' },
    ],
  },
  {
    slug: 'heatmaps',
    name: 'Heatmaps',
    seoTitle: 'Free Heatmap Software: Clicks, Scroll, Rage & Dead Clicks',
    description: 'See where visitors click, stop scrolling and get frustrated with free click, dead-click, rage-click and scroll heatmaps. Start with one live heatmap free.',
    headline: 'See where your page loses visitors’ attention.',
    intro: 'PulseCRO heatmaps show which elements visitors click, which ones they mistake for buttons and how far they scroll. Use that evidence to fix friction or decide what to test next.',
    secondaryAction: { label: 'Open the free heatmap guide', href: '/tools/free-heatmap/' },
    image: {
      src: '/help/images/run-a-heatmap-1.webp',
      alt: 'Creating a heatmap by selecting See where people click in PulseCRO',
      width: 512,
      height: 900,
      portrait: true,
    },
    imageCaption: 'Create a heatmap by choosing See where people click in New Experience.',
    capabilities: [
      { title: 'Click maps', text: 'See which buttons, links and page elements attract clicks, and which important elements are ignored.' },
      { title: 'Dead and rage clicks', text: 'Find clicks on non-interactive elements and fast repeated clicks that can signal confusion or frustration.' },
      { title: 'Scroll maps', text: 'Check how far visitors travel down the page and whether important content is positioned where people actually see it.' },
      { title: 'Device and date filters', text: 'Compare desktop, tablet and mobile behavior, and review the last 7, 30 or 90 days or all recorded data.' },
    ],
    useCases: [
      { title: 'Missed CTA', text: 'See whether visitors notice your main sign-up, demo or add-to-cart button on each device.' },
      { title: 'Confusing design', text: 'Find images, headings or decorative elements that visitors repeatedly mistake for interactive controls.' },
      { title: 'Buried information', text: 'Check whether delivery details, pricing, proof or form instructions appear beyond the point most visitors scroll.' },
      { title: 'A better test hypothesis', text: 'Turn an observed problem into a specific page change, then validate it with an A/B test when traffic allows.' },
    ],
    steps: [
      { title: 'Choose one important page', text: 'Select See where people click, enter the page URL and start the experience. No variants or goals are needed.' },
      { title: 'Collect normal behavior', text: 'Let the heatmap gather real visits, then compare device types and a useful date range.' },
      { title: 'Fix or test the friction', text: 'Address obvious confusion first. Convert a suspected issue into an A/B-test hypothesis when the answer is uncertain.' },
    ],
    planRows: [
      { feature: 'Standalone heatmaps', free: '1 live alongside 1 experience', pro: '1 live alongside 20 experiences', plus: 'Unlimited' },
      { feature: 'Heatmap clicks per month', free: '10,000', pro: '200,000', plus: 'Unlimited' },
      { feature: 'Click, dead-click, rage-click and scroll maps', free: 'Included', pro: 'Included', plus: 'Included' },
      { feature: 'Heatmap overlay on A/B results', free: 'Not included', pro: 'Included', plus: 'Included' },
    ],
    limitations: [
      'Heatmaps are not session recordings. You cannot watch an individual visitor’s journey.',
      'Heatmaps are not eye tracking. They report clicks and scrolling, not where someone looked.',
      'A small sample can be misleading. Give the page a few days of normal traffic before drawing conclusions.',
      'Free and Pro each include one live standalone heatmap alongside the other live experiences in those plans.',
    ],
    resources: [
      { label: 'Run and read a heatmap', href: '/help/run-a-heatmap/' },
      { label: 'Free heatmap setup guide', href: '/tools/free-heatmap/' },
      { label: 'Choose where an experience runs', href: '/help/targeting-and-audience/' },
      { label: 'Create an A/B test from your finding', href: '/features/ab-testing/' },
    ],
    faqs: [
      { q: 'Is the heatmap really free?', a: 'Yes. Every plan includes click, dead-click, rage-click and scroll maps. Free includes 10,000 heatmap clicks per month, and one live heatmap does not use up your one live experience allowance.' },
      { q: 'Can a heatmap run beside a popup or A/B test?', a: 'Yes. The standalone heatmap can run alongside another live experience on the free plan. Seeing a heatmap for each variant inside A/B-test results requires Pro.' },
      { q: 'What is the difference between a dead click and a rage click?', a: 'A dead click happens on something that is not interactive. A rage click is a fast series of repeated clicks on the same spot. Both can reveal friction, but they need to be read in context.' },
      { q: 'What happens when I reach the click limit?', a: 'Your website keeps working. PulseCRO stops recording new heatmap clicks until the next month or an upgrade. The monthly allowance is separate from form and popup lead storage.' },
    ],
  },
  {
    slug: 'popups',
    name: 'Popups',
    seoTitle: 'No-Code Popup Builder With Exit Intent & Targeting',
    description: 'Build popups, exit-intent offers, slide-ins and banners with templates, triggers and lead capture. Start free with no credit card and edit without code.',
    headline: 'Show the right message before the visit slips away.',
    intro: 'Create an offer, announcement or sign-up popup from a ready-made template. Choose when it appears, how often it returns and which action you want to measure.',
    secondaryAction: { label: 'Browse popup templates', href: '/templates/' },
    image: {
      src: '/help/images/create-a-popup-2.webp',
      alt: 'PulseCRO popup template library with newsletter, discount and exit-save templates',
      width: 1440,
      height: 900,
    },
    imageCaption: 'The PulseCRO popup template library on a demo store. Every template is editable.',
    capabilities: [
      { title: 'Templates or custom code', text: 'Start with 31 templates for sign-ups, offers, feedback and announcements, or create your own design with HTML, CSS and JavaScript.' },
      { title: 'Four display triggers', text: 'Show a popup after a time delay, at a scroll depth, after an element click or when a visitor intends to leave. Free includes the time trigger; Pro includes all four.' },
      { title: 'Exit popups, slide-ins and banners', text: 'Use a dedicated exit-intent popup on any plan and a slide-in with the free branding link. Pro removes branding and adds announcement banners, audience rules and scheduling.' },
      { title: 'Response and lift measurement', text: 'Track impressions, CTA clicks, dismissals and form submissions. Keep a control group with Measure the lift when you want to evaluate incremental impact.' },
    ],
    useCases: [
      { title: 'Email sign-up', text: 'Offer a relevant guide or newsletter after a visitor has spent time on the page, then save or send the lead.' },
      { title: 'Leaving shopper', text: 'Present a delivery detail, useful resource or honest offer when someone intends to leave a product or cart page.' },
      { title: 'Announcement', text: 'Use a Pro banner for a launch, sale, maintenance message or cookie notice without editing your theme.' },
      { title: 'Quick feedback', text: 'Ask a short question or use the NPS template to understand what visitors need from the page.' },
    ],
    steps: [
      { title: 'Pick the experience', text: 'Choose a popup or dedicated exit-intent popup, then select a template or start with custom code.' },
      { title: 'Set content and behavior', text: 'Edit the message and buttons, choose a trigger and limit frequency. Once per session is a sensible starting point.' },
      { title: 'Target and measure', text: 'Choose the pages, add an objective and review responses. Use audience rules on Pro when the message needs a narrower group.' },
    ],
    planRows: [
      { feature: 'Dedicated exit-intent popup', free: 'Included', pro: 'Included', plus: 'Included' },
      { feature: 'Standard popup triggers', free: 'Time delay only', pro: 'All 4 triggers', plus: 'All 4 triggers' },
      { feature: 'Slide-ins', free: 'Included with PulseCRO link', pro: 'Included without PulseCRO link', plus: 'Included without PulseCRO link' },
      { feature: 'Banners', free: 'Not included', pro: 'Included without PulseCRO link', plus: 'Included without PulseCRO link' },
      { feature: 'Audience rules and scheduling', free: 'Not included', pro: 'Included', plus: 'Included' },
      { feature: 'AI popup copy', free: 'Not included', pro: 'Not included', plus: 'Included' },
    ],
    limitations: [
      'Free standard popups use the time trigger only. Scroll, click and additional standard-popup trigger options require Pro.',
      'Mobile exit intent uses a fast upward scroll or a return to the tab because phones have no mouse leaving the window.',
      'PulseCRO does not provide multi-language popups or a template marketplace.',
      'On Free, popups, exit-intent popups and slide-ins carry a small Powered by PulseCRO link. Pro removes the branding and adds banners.',
    ],
    resources: [
      { label: 'Create a popup', href: '/help/create-a-popup/' },
      { label: 'Create an exit-intent popup', href: '/help/create-an-exit-intent-popup/' },
      { label: 'Generate popup copy ideas', href: '/tools/popup-copy-generator/' },
      { label: 'Send leads to your CRM or email tool', href: '/help/send-leads-to-hubspot-mailchimp-klaviyo-brevo/' },
    ],
    faqs: [
      { q: 'Are exit-intent popups free?', a: 'Yes. Dedicated exit-intent popups are available on every plan. The small Powered by PulseCRO link remains until Pro. Standard popups on Free use the time trigger only.' },
      { q: 'How does exit intent work on mobile?', a: 'On phones, the popup can appear when a visitor scrolls back up quickly or returns to the tab after switching away. It arms only after your chosen activation delay.' },
      { q: 'Can I collect and export leads?', a: 'Yes. Leads from popups, slide-ins and forms are saved in PulseCRO and can be exported. Pro can also send email leads to HubSpot, Mailchimp, Klaviyo, Brevo, Zapier or Make.' },
      { q: 'How do I avoid showing the popup too often?', a: 'Use Once per session as the default, then choose a trigger that matches engagement. Once a week, once ever and every visit are also available, so test the experience before launching.' },
    ],
  },
  {
    slug: 'lead-forms',
    name: 'Lead forms',
    seoTitle: 'Lead Form Builder With Analytics & CRM Integrations',
    description: 'Build inline lead forms, add multi-step flows and CAPTCHA, analyze field drop-off and send leads to HubSpot, Mailchimp, Klaviyo or Brevo. Start free.',
    headline: 'Capture more enquiries without rebuilding your website.',
    intro: 'Add an inline form exactly where you want it, see which fields cause drop-off and keep every submission in PulseCRO. Connect your email tool or CRM when you are ready.',
    secondaryAction: { label: 'Grade your landing page', href: '/tools/landing-page-grader/' },
    image: {
      src: '/help/images/add-an-inline-lead-form-1.webp',
      alt: 'Creating an inline lead form with Collect leads with a form selected in PulseCRO',
      width: 512,
      height: 900,
      portrait: true,
    },
    imageCaption: 'Start an inline form by choosing Collect leads with a form in New Experience.',
    capabilities: [
      { title: 'Inline form builder', text: 'Choose a quick-start template or build a custom form, style it and paste a small placeholder where the form should appear.' },
      { title: 'Multi-step forms and CAPTCHA', text: 'Pro adds unlimited fields, multi-step flows, CAPTCHA, email notifications and webhooks. Free supports up to three fields.' },
      { title: 'Field-level analytics', text: 'See the submission rate and a field drop-off funnel for PulseCRO forms or your existing forms. PulseCRO records field use, not what was typed.' },
      { title: 'Exports and integrations', text: 'Export submissions as CSV or send email leads to HubSpot, Mailchimp, Klaviyo, Brevo, Zapier or Make on Pro.' },
    ],
    useCases: [
      { title: 'Demo or enquiry form', text: 'Place a focused form on a service or SaaS landing page and choose the confirmation message or redirect.' },
      { title: 'Resource download', text: 'Collect an email address beside a useful guide or checklist and send the lead to your email platform.' },
      { title: 'Shorter first step', text: 'Use a Pro multi-step form to separate easy contact details from harder qualification questions.' },
      { title: 'Fix an existing form', text: 'Turn on Form Analytics to find the field where visitors stop, then remove it, make it optional or test a new version.' },
    ],
    steps: [
      { title: 'Build the form', text: 'Choose Collect leads with a form, add fields, set styling, button text and the after-submit behavior.' },
      { title: 'Place it on the page', text: 'Paste the embed placeholder where the form belongs, set page targeting and start the experience.' },
      { title: 'Learn from submissions', text: 'Review entries and field drop-off, export leads or connect your CRM. Improve the form and test the change.' },
    ],
    planRows: [
      { feature: 'Fields per form', free: 'Up to 3', pro: 'Unlimited', plus: 'Unlimited' },
      { feature: 'Multi-step forms and CAPTCHA', free: 'Not included', pro: 'Included', plus: 'Included' },
      { feature: 'Lifetime submissions per form', free: '1,000', pro: '10,000', plus: 'Unlimited' },
      { feature: 'CRM and email-tool integrations', free: 'Not included', pro: 'Included', plus: 'Included' },
      { feature: 'Progressive profiling', free: 'Not included', pro: 'Not included', plus: 'Included' },
    ],
    limitations: [
      'Form analytics records that a field was used, not the text entered into it.',
      'Submissions above the lifetime form allowance are saved but hidden until you upgrade. They are not deleted.',
      'Only leads with an email address are sent to connected CRM and email tools. The lead remains in PulseCRO if the connected tool is unavailable.',
      'Free supports up to three fields and does not include multi-step forms, CAPTCHA or CRM integrations.',
    ],
    resources: [
      { label: 'Add an inline lead form', href: '/help/add-an-inline-lead-form/' },
      { label: 'Understand form analytics', href: '/help/form-analytics/' },
      { label: 'Connect HubSpot, Mailchimp, Klaviyo or Brevo', href: '/help/send-leads-to-hubspot-mailchimp-klaviyo-brevo/' },
      { label: 'Send leads through Zapier or Make', href: '/help/send-leads-to-zapier-or-make/' },
    ],
    faqs: [
      { q: 'How many fields can I add for free?', a: 'Free supports up to three fields per form and 1,000 lifetime submissions per form. Pro adds unlimited fields, multi-step forms, CAPTCHA and 10,000 submissions per form. Pro Plus is unlimited.' },
      { q: 'What happens if I pass the submission limit?', a: 'Additional submissions are saved but hidden until you upgrade. They are not deleted. Leads also remain saved when your workspace reaches its separate monthly event limit.' },
      { q: 'Can I analyze a form I already have?', a: 'Yes. Form Analytics works on your existing forms as well as forms built in PulseCRO. It shows submission rate and field drop-off without recording what visitors type.' },
      { q: 'Can leads go straight to my CRM?', a: 'Pro can send leads with an email address to HubSpot, Mailchimp, Klaviyo or Brevo using your own account credentials. Webhooks for Zapier or Make are also available.' },
    ],
  },
];
