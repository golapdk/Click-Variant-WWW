// One entry per help screenshot. name = <help slug>-<n>. Routes are dashboard routes (demo workspace).
// before: clicks to make first ({ click: 'css' | 'text=Exact text' }). waitFor: what must show.
// highlight: what the step talks about (coral box). clip + clipTo ('panel' | 'card'): crop to that area.
export const C = '/home/containers/121'; // demo website (seed-demo.mjs); re-check after a fresh seed

export const SHOTS = [
  { name: 'install-on-any-website-1', route: C, before: [{ click: 'text=Settings' }, { click: 'text=View snippet' }], waitFor: 'text=Container details', highlight: 'text=Copy', clip: 'text=Container details', clipTo: 'panel' },
];
