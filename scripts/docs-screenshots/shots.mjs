// One entry per help screenshot. name = <help slug>-<n>. Routes are dashboard routes (demo workspace).
// before: clicks to make first ({ click: 'css' | 'text=Exact text' }). waitFor: what must show.
// highlight: what the step talks about (coral box). clip + clipTo ('panel' | 'card'): crop to that area.
export const C = '/home/containers/121';
export const AB = C + '/experiments/317'; // demo A/B test
// Demo workspace id is 101 on this machine (seed-demo.mjs prints it); update if you re-seed from scratch. // demo website (seed-demo.mjs); re-check after a fresh seed

export const SHOTS = [
  { name: 'install-on-any-website-1', route: C, before: [{ click: 'text=Settings' }, { click: 'text=View snippet' }], waitFor: 'text=Container details', highlight: 'text=Copy', clip: 'text=Container details', clipTo: 'panel' },
  { name: 'check-it-works-1', route: C, before: [{ click: 'text=Settings' }], waitFor: 'text=Snippet installed & verified', highlight: { sel: 'text=Snippet installed & verified', to: 'card' }, clip: 'text=Container details', clipTo: 'panel' },
  { name: 'goals-1', route: C + '/custom-objectives', before: [{ click: 'text=New Objective' }, { type: ['input[placeholder="e.g. Signup form submission"]', 'Add to cart click'] }, { type: ['input[placeholder="e.g. #submit-btn or .checkout-cta"]', 'button.add-to-cart'] }], waitFor: 'text=Create objective', highlight: 'text=Create objective', clip: 'input[placeholder="e.g. Signup form submission"]', clipTo: 'panel' },
  { name: 'goals-2', route: AB, waitFor: 'text=Primary objective', highlight: { sel: 'text=Primary objective', to: 'card' } },
  { name: 'custom-events-1', route: C + '/custom-objectives', before: [{ click: 'text=New Objective' }, { type: ['input[placeholder="e.g. Signup form submission"]', 'Account created'] }, { select: ['select', '53'] }, { type: ['input[placeholder="e.g. account_created"]', 'account_created'] }], waitFor: 'input[placeholder="e.g. account_created"]', highlight: { sel: 'input[placeholder="e.g. account_created"]', to: 'card' }, clip: 'input[placeholder="e.g. Signup form submission"]', clipTo: 'panel' },
  { name: 'track-across-subdomains-1', route: C, before: [{ click: 'text=Settings' }], waitFor: 'text=Track across subdomains', highlight: { sel: 'text=Track across subdomains', to: 'card' }, clip: 'text=Container details', clipTo: 'panel' },
  { name: 'funnels-1', route: C + '/custom-objectives', before: [{ click: 'text=Edit@3' }], waitFor: 'input[placeholder="e.g. account_created"]', highlight: { sel: 'text=Sequential steps', to: 'card' }, clip: 'input[placeholder="e.g. Signup form submission"]', clipTo: 'panel' },
  { name: 'create-a-popup-1', route: C, before: [{ click: 'text=New Experience' }, { type: ['input[placeholder="e.g. Homepage hero test"]', 'Newsletter popup'] }, { click: 'text=Show an offer or message' }], waitFor: 'text=Create experience', highlight: { sel: 'text=Show an offer or message', to: 'card' }, clip: 'text=New experience', clipTo: 'panel' },
  { name: 'create-a-popup-2', route: C + '/experiments/320/popup-editor', waitFor: 'text=Save Popup', settle: 1500, highlight: 'text=3. Trigger & Display' },
  { name: 'create-a-banner-1', route: C + '/experiments/321', waitFor: 'text=Banner template', clip: 'text=Banner template', clipTo: 'card' },
  { name: 'create-a-slide-in-1', route: C + '/experiments/322/slide-in-editor', before: [{ click: 'text=3. Trigger & Display' }], waitFor: 'text=Panel position', settle: 1500, highlight: { sel: 'text=Trigger', to: 'card' } },
  { name: 'targeting-and-audience-1', route: C + '/experiments/318', before: [{ click: 'button:has(path[d^="M11 5H6"])' }], waitFor: 'text=Activate On', highlight: { sel: 'text=Current Rule', to: null }, clip: 'text=Activate On', clipTo: 'panel' },
  { name: 'form-analytics-1', route: C + '/experiments/318', waitFor: 'text=Form Analytics', highlight: { sel: 'text=Form Analytics', to: null }, clip: 'text=Form Analytics', clipTo: 'card' },
  { name: 'sample-size-and-winner-1', route: AB + '/reports', waitFor: 'text=Result so far', settle: 2000, highlight: 'text=Deploy Winner', clip: 'text=Result so far', clipTo: 'card' },
  { name: 'workspaces-and-websites-1', route: '/home', before: [{ click: 'text=Demo Store Pro+ owner' }], waitFor: 'text=New Workspace', highlight: { sel: 'text=New Workspace', to: null } },
  { name: 'invite-your-team-and-roles-1', route: '/workspace/101/settings?tab=members', before: [{ type: ['input[placeholder="email@example.com"]', 'sam@demo-store.test'] }], waitFor: 'text=Invite a Member', highlight: { sel: 'text=Invite a Member', to: 'card' } },
];
