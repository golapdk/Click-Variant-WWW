# PulseCRO design system

## Pulse Signal

The marketing site uses navy for structure, cobalt for evidence and links, orange for primary actions, cyan for observation, and white or ice surfaces for reading.

- Ink: `#172554`
- Cobalt: `#0047AB`
- Signal orange: `#FF7E42`
- Amber: `#FFB343`
- Cyan: `#42EAFF`
- Ice: `#F5F9FF`

Primary orange buttons use navy text. Body copy remains dark navy at sufficient contrast on light surfaces; secondary copy on dark surfaces uses white with controlled opacity.

Legacy `brand-*` utilities alias the same palette: brand navy is ink, brand purple is cobalt, and brand coral is signal orange. Dark hero bands use an ink-to-cobalt gradient; action gradients move from signal orange to amber with navy labels. Text emphasis is solid cobalt on light surfaces and cyan on dark surfaces, not gradient text. Code blocks use the high-contrast GitHub Dark theme.

## Typography and layout

Inter Variable is the site font. Display headings are bold, tightly tracked and balanced, with body copy kept within a readable measure. The shared feature template uses a maximum-width container, responsive horizontal padding and generous section spacing.

On desktop, the feature hero pairs outcome-led copy with real product imagery. On mobile, copy and actions stack before the image. Plan comparisons become stacked definitions on small screens and semantic tables on larger screens.

## Components

Feature pages share breadcrumb navigation, a two-column product hero, anchor navigation, border-top capability and use-case lists, a dark three-step workflow band, plan comparisons, limitations, related resources, FAQs and a closing action panel.

Real product screenshots sit inside cyan-tinted framed panels with a soft offset shadow. Captions explain exactly what the image shows; setup screens are not presented as results or editor interfaces. Illustrative values must be labelled, and customer evidence must not be invented.

## Interaction and accessibility

Navigation and calls to action use descriptive labels and visible keyboard focus. Meaning is not carried by color alone. Tables retain semantic headers, horizontal overflow is contained where needed, and content remains readable at 390px and 1440px widths.

The feature-page finish check covers desktop and mobile renders, canonical URLs, internal links, plan accuracy, metadata, image dimensions and alternative text.
