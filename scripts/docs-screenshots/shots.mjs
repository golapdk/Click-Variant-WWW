// One entry per help screenshot. name = <help slug>-<n>. Routes are dashboard routes (demo workspace).
// before: clicks to make first ({ click: 'css' | 'text=Exact text' }). waitFor: what must show.
// highlight: what the step talks about (coral box). clip + clipTo ('panel' | 'card'): crop to that area.
export const C = '/home/containers/121';
export const AB = C + '/experiments/317'; // demo A/B test // demo website (seed-demo.mjs); re-check after a fresh seed

export const SHOTS = [
  { name: 'install-on-any-website-1', route: C, before: [{ click: 'text=Settings' }, { click: 'text=View snippet' }], waitFor: 'text=Container details', highlight: 'text=Copy', clip: 'text=Container details', clipTo: 'panel' },
  { name: 'check-it-works-1', route: C, before: [{ click: 'text=Settings' }], waitFor: 'text=Snippet installed & verified', highlight: { sel: 'text=Snippet installed & verified', to: 'card' }, clip: 'text=Container details', clipTo: 'panel' },
  { name: 'goals-1', route: C + '/custom-objectives', before: [{ click: 'text=New Objective' }, { type: ['input[placeholder="e.g. Signup form submission"]', 'Add to cart click'] }, { type: ['input[placeholder="e.g. #submit-btn or .checkout-cta"]', 'button.add-to-cart'] }], waitFor: 'text=Create objective', highlight: 'text=Create objective', clip: 'input[placeholder="e.g. Signup form submission"]', clipTo: 'panel' },
  { name: 'goals-2', route: AB, waitFor: 'text=Primary objective', highlight: { sel: 'text=Primary objective', to: 'card' } },
  { name: 'custom-events-1', route: C + '/custom-objectives', before: [{ click: 'text=New Objective' }, { type: ['input[placeholder="e.g. Signup form submission"]', 'Account created'] }, { select: ['select', '53'] }, { type: ['input[placeholder="e.g. account_created"]', 'account_created'] }], waitFor: 'input[placeholder="e.g. account_created"]', highlight: { sel: 'input[placeholder="e.g. account_created"]', to: 'card' }, clip: 'input[placeholder="e.g. Signup form submission"]', clipTo: 'panel' },
  { name: 'track-across-subdomains-1', route: C, before: [{ click: 'text=Settings' }], waitFor: 'text=Track across subdomains', highlight: { sel: 'text=Track across subdomains', to: 'card' }, clip: 'text=Container details', clipTo: 'panel' },
  { name: 'funnels-1', route: C + '/custom-objectives', before: [{ click: 'text=Edit@3' }], waitFor: 'input[placeholder="e.g. account_created"]', highlight: { sel: 'text=Sequential steps', to: 'card' }, clip: 'input[placeholder="e.g. Signup form submission"]', clipTo: 'panel' },
];
