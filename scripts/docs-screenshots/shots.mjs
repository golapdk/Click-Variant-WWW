// One entry per help screenshot. name = <help slug>-<n>. Routes are dashboard routes (demo workspace).
// before: clicks to make first ({ click: 'css' | 'text=Exact text' }). waitFor: what must show.
// highlight: what the step talks about (coral box). clip + clipTo ('panel' | 'card'): crop to that area.
import { demoIds } from './demo-ids.mjs';
const ID = demoIds(); // from the last `node scripts/docs-screenshots/seed-demo.mjs` run
export const C = '/home/containers/' + ID.container;
export const AB = C + '/experiments/' + ID.exps.ab; // demo A/B test
const EXP = (k) => C + '/experiments/' + ID.exps[k];
const WS = '/workspace/' + ID.workspace;

export const SHOTS = [
  { name: 'install-on-any-website-1', route: C, before: [{ click: 'text=Settings' }, { click: 'text=View snippet' }], waitFor: 'text=Container details', highlight: 'text=Copy', clip: 'text=Container details', clipTo: 'panel' },
  { name: 'check-it-works-1', route: C, before: [{ click: 'text=Settings' }], waitFor: 'text=Snippet installed & verified', highlight: { sel: 'text=Snippet installed & verified', to: 'card' }, clip: 'text=Container details', clipTo: 'panel' },
  { name: 'goals-1', route: C + '/custom-objectives', before: [{ click: 'text=New Objective' }, { type: ['input[placeholder="e.g. Signup form submission"]', 'Add to cart click'] }, { type: ['input[placeholder="e.g. #submit-btn or .checkout-cta"]', 'button.add-to-cart'] }], waitFor: 'text=Create objective', highlight: 'text=Create objective', clip: 'input[placeholder="e.g. Signup form submission"]', clipTo: 'panel' },
  { name: 'goals-2', route: AB, waitFor: 'text=Primary objective', highlight: { sel: 'text=Primary objective', to: 'card' } },
  { name: 'custom-events-1', route: C + '/custom-objectives', before: [{ click: 'text=New Objective' }, { type: ['input[placeholder="e.g. Signup form submission"]', 'Account created'] }, { select: ['select', '53'] }, { type: ['input[placeholder="e.g. account_created"]', 'account_created'] }], waitFor: 'input[placeholder="e.g. account_created"]', highlight: { sel: 'input[placeholder="e.g. account_created"]', to: 'card' }, clip: 'input[placeholder="e.g. Signup form submission"]', clipTo: 'panel' },
  { name: 'track-across-subdomains-1', route: C, before: [{ click: 'text=Settings' }], waitFor: 'text=Track across subdomains', highlight: { sel: 'text=Track across subdomains', to: 'card' }, clip: 'text=Container details', clipTo: 'panel' },
  { name: 'funnels-1', route: C + '/custom-objectives', before: [{ click: 'text=Edit@3' }], waitFor: 'input[placeholder="e.g. account_created"]', highlight: { sel: 'text=Sequential steps', to: 'card' }, clip: 'input[placeholder="e.g. Signup form submission"]', clipTo: 'panel' },
  { name: 'create-a-popup-1', route: C, before: [{ click: 'text=New Experience' }, { type: ['input[placeholder="e.g. Homepage hero test"]', 'Newsletter popup'] }, { click: 'text=Show an offer or message' }], waitFor: 'text=Create experience', highlight: { sel: 'text=Show an offer or message', to: 'card' }, clip: 'text=New experience', clipTo: 'panel' },
  { name: 'create-a-popup-2', route: EXP('popup') + '/popup-editor', waitFor: 'text=Save Popup', settle: 1500, highlight: 'text=3. Trigger & Display' },
  { name: 'create-a-banner-1', route: EXP('banner'), waitFor: 'text=Banner template', clip: 'text=Banner template', clipTo: 'card' },
  { name: 'create-a-slide-in-1', route: EXP('slideIn') + '/slide-in-editor', before: [{ click: 'text=3. Trigger & Display' }], waitFor: 'text=Panel position', settle: 1500, highlight: { sel: 'text=Trigger', to: 'card' } },
  { name: 'targeting-and-audience-1', route: EXP('redirect'), before: [{ click: 'button:has(path[d^="M11 5H6"])' }], waitFor: 'text=Activate On', highlight: { sel: 'text=Current Rule', to: null }, clip: 'text=Activate On', clipTo: 'panel' },
  { name: 'form-analytics-1', route: EXP('redirect'), waitFor: 'text=Form Analytics', highlight: { sel: 'text=Form Analytics', to: null }, clip: 'text=Form Analytics', clipTo: 'card' },
  { name: 'sample-size-and-winner-1', route: AB + '/reports', waitFor: 'text=Result so far', settle: 2000, highlight: 'text=Deploy Winner', clip: 'text=Result so far', clipTo: 'card' },
  { name: 'workspaces-and-websites-1', route: '/home', before: [{ click: 'text=Demo Store Pro+ owner' }], waitFor: 'text=New Workspace', highlight: { sel: 'text=New Workspace', to: null } },
  { name: 'invite-your-team-and-roles-1', route: WS + '/settings?tab=members', before: [{ type: ['input[placeholder="email@example.com"]', 'sam@demo-store.test'] }], waitFor: 'text=Invite a Member', highlight: { sel: 'text=Invite a Member', to: 'card' } },
  { name: 'add-an-inline-lead-form-1', route: C, before: [{ click: 'text=New Experience' }, { click: 'text=Collect leads with a form' }], waitFor: 'text=Create experience', highlight: { sel: 'text=Collect leads with a form', to: 'card' }, clip: 'text=New experience', clipTo: 'panel' },
  { name: 'create-an-exit-intent-popup-1', route: C, before: [{ click: 'text=New Experience' }, { click: 'text=Stop visitors leaving' }], waitFor: 'text=Create experience', highlight: { sel: 'text=Stop visitors leaving', to: 'card' }, clip: 'text=New experience', clipTo: 'panel' },
  { name: 'run-an-ab-test-1', route: C, before: [{ click: 'text=New Experience' }, { type: ['input[placeholder="e.g. Homepage hero test"]', 'Homepage headline test'] }], waitFor: 'text=Create experience', highlight: { sel: 'text=Test a change to a page', to: 'card' }, clip: 'text=New experience', clipTo: 'panel' },
  { name: 'run-a-heatmap-1', route: C, before: [{ click: 'text=New Experience' }, { click: 'text=See where people click' }], waitFor: 'text=Create experience', highlight: { sel: 'text=See where people click', to: 'card' }, clip: 'text=New experience', clipTo: 'panel' },
  { name: 'run-a-redirect-test-1', route: EXP('redirect'), waitFor: 'text=Redirect URL', highlight: 'text=Set URL', clip: 'text=Redirect URL', clipTo: 'card' },
  { name: 'preview-a-variant-1', route: AB, waitFor: 'text=Variants', highlight: 'text=View@2', clip: 'text=Variants', clipTo: 'card' },
  { name: 'reading-your-results-1', route: AB + '/reports', waitFor: 'text=All Variants', settle: 2000, clip: 'text=Result so far', clipTo: 'card' },
  { name: 'share-a-report-1', route: AB + '/reports', before: [{ click: 'text=Export' }], waitFor: 'text=Share Report Link', settle: 800, highlight: 'text=Share Report Link' },
  { name: 'first-10-minutes-1', route: '/home', waitFor: 'text=Overview', settle: 1500, highlight: 'text=New container' },
  { name: 'consent-mode-1', route: C, before: [{ click: 'text=Settings' }], waitFor: 'text=Wait for visitor consent (GDPR)', highlight: { sel: 'text=Wait for visitor consent (GDPR)', to: 'card' }, clip: 'text=Container details', clipTo: 'panel' },
  { name: 'google-analytics-4-1', route: C, before: [{ click: 'text=Settings' }], waitFor: 'text=Analytics Integrations', highlight: { sel: 'text=Measurement ID', to: null }, clip: 'text=Container details', clipTo: 'panel' },
  { name: 'experiment-webhooks-1', route: C, before: [{ click: 'text=Settings' }], waitFor: 'text=Experiment webhook', highlight: 'text=Experiment webhook', clip: 'text=Container details', clipTo: 'panel' },
  { name: 'plans-limits-and-billing-1', route: WS + '/settings?tab=billing', waitFor: 'text=Billing', settle: 2000 },
];
