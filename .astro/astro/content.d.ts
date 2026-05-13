declare module 'astro:content' {
	interface RenderResult {
		Content: import('astro/runtime/server/index.js').AstroComponentFactory;
		headings: import('astro').MarkdownHeading[];
		remarkPluginFrontmatter: Record<string, any>;
	}
	interface Render {
		'.md': Promise<RenderResult>;
	}

	export interface RenderedContent {
		html: string;
		metadata?: {
			imagePaths: Array<string>;
			[key: string]: unknown;
		};
	}
}

declare module 'astro:content' {
	type Flatten<T> = T extends { [K: string]: infer U } ? U : never;

	export type CollectionKey = keyof AnyEntryMap;
	export type CollectionEntry<C extends CollectionKey> = Flatten<AnyEntryMap[C]>;

	export type ContentCollectionKey = keyof ContentEntryMap;
	export type DataCollectionKey = keyof DataEntryMap;

	type AllValuesOf<T> = T extends any ? T[keyof T] : never;
	type ValidContentEntrySlug<C extends keyof ContentEntryMap> = AllValuesOf<
		ContentEntryMap[C]
	>['slug'];

	/** @deprecated Use `getEntry` instead. */
	export function getEntryBySlug<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		// Note that this has to accept a regular string too, for SSR
		entrySlug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;

	/** @deprecated Use `getEntry` instead. */
	export function getDataEntryById<C extends keyof DataEntryMap, E extends keyof DataEntryMap[C]>(
		collection: C,
		entryId: E,
	): Promise<CollectionEntry<C>>;

	export function getCollection<C extends keyof AnyEntryMap, E extends CollectionEntry<C>>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => entry is E,
	): Promise<E[]>;
	export function getCollection<C extends keyof AnyEntryMap>(
		collection: C,
		filter?: (entry: CollectionEntry<C>) => unknown,
	): Promise<CollectionEntry<C>[]>;

	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(entry: {
		collection: C;
		slug: E;
	}): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(entry: {
		collection: C;
		id: E;
	}): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof ContentEntryMap,
		E extends ValidContentEntrySlug<C> | (string & {}),
	>(
		collection: C,
		slug: E,
	): E extends ValidContentEntrySlug<C>
		? Promise<CollectionEntry<C>>
		: Promise<CollectionEntry<C> | undefined>;
	export function getEntry<
		C extends keyof DataEntryMap,
		E extends keyof DataEntryMap[C] | (string & {}),
	>(
		collection: C,
		id: E,
	): E extends keyof DataEntryMap[C]
		? Promise<DataEntryMap[C][E]>
		: Promise<CollectionEntry<C> | undefined>;

	/** Resolve an array of entry references from the same collection */
	export function getEntries<C extends keyof ContentEntryMap>(
		entries: {
			collection: C;
			slug: ValidContentEntrySlug<C>;
		}[],
	): Promise<CollectionEntry<C>[]>;
	export function getEntries<C extends keyof DataEntryMap>(
		entries: {
			collection: C;
			id: keyof DataEntryMap[C];
		}[],
	): Promise<CollectionEntry<C>[]>;

	export function render<C extends keyof AnyEntryMap>(
		entry: AnyEntryMap[C][string],
	): Promise<RenderResult>;

	export function reference<C extends keyof AnyEntryMap>(
		collection: C,
	): import('astro/zod').ZodEffects<
		import('astro/zod').ZodString,
		C extends keyof ContentEntryMap
			? {
					collection: C;
					slug: ValidContentEntrySlug<C>;
				}
			: {
					collection: C;
					id: keyof DataEntryMap[C];
				}
	>;
	// Allow generic `string` to avoid excessive type errors in the config
	// if `dev` is not running to update as you edit.
	// Invalid collection names will be caught at build time.
	export function reference<C extends string>(
		collection: C,
	): import('astro/zod').ZodEffects<import('astro/zod').ZodString, never>;

	type ReturnTypeOrOriginal<T> = T extends (...args: any[]) => infer R ? R : T;
	type InferEntrySchema<C extends keyof AnyEntryMap> = import('astro/zod').infer<
		ReturnTypeOrOriginal<Required<ContentConfig['collections'][C]>['schema']>
	>;

	type ContentEntryMap = {
		"blog": {
"2026-04-13-ab-testing-for-saas-founders.md": {
	id: "2026-04-13-ab-testing-for-saas-founders.md";
  slug: "2026-04-13-ab-testing-for-saas-founders";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-13-agentic-ai-ab-testing-2026.md": {
	id: "2026-04-13-agentic-ai-ab-testing-2026.md";
  slug: "2026-04-13-agentic-ai-ab-testing-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-13-cheapest-ab-testing-tool-2026.md": {
	id: "2026-04-13-cheapest-ab-testing-tool-2026.md";
  slug: "2026-04-13-cheapest-ab-testing-tool-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-13-shopify-ab-testing-2026.md": {
	id: "2026-04-13-shopify-ab-testing-2026.md";
  slug: "2026-04-13-shopify-ab-testing-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-13-vwo-alternative-2026.md": {
	id: "2026-04-13-vwo-alternative-2026.md";
  slug: "2026-04-13-vwo-alternative-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-17-ab-testing-mobile-apps-2026.md": {
	id: "2026-04-17-ab-testing-mobile-apps-2026.md";
  slug: "2026-04-17-ab-testing-mobile-apps-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-23-ab-testing-low-traffic-startups.md": {
	id: "2026-04-23-ab-testing-low-traffic-startups.md";
  slug: "ab-testing-low-traffic-startups";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-23-landing-page-optimization-india.md": {
	id: "2026-04-23-landing-page-optimization-india.md";
  slug: "landing-page-optimization-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-23-minimum-detectable-effect-ab-testing.md": {
	id: "2026-04-23-minimum-detectable-effect-ab-testing.md";
  slug: "minimum-detectable-effect-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-23-redirect-url-testing-guide.md": {
	id: "2026-04-23-redirect-url-testing-guide.md";
  slug: "redirect-url-testing-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-23-revenue-per-visitor-ab-testing.md": {
	id: "2026-04-23-revenue-per-visitor-ab-testing.md";
  slug: "revenue-per-visitor-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-24-ab-testing-for-startups-zero-engineering-budget.md": {
	id: "2026-04-24-ab-testing-for-startups-zero-engineering-budget.md";
  slug: "ab-testing-for-startups-zero-engineering-budget";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-24-banner-testing-announcement-bars.md": {
	id: "2026-04-24-banner-testing-announcement-bars.md";
  slug: "banner-testing-announcement-bars";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-24-best-cro-practices-indian-d2c.md": {
	id: "2026-04-24-best-cro-practices-indian-d2c.md";
  slug: "best-cro-practices-indian-d2c";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-24-conversion-rate-optimization-checklist.md": {
	id: "2026-04-24-conversion-rate-optimization-checklist.md";
  slug: "conversion-optimization-test-checklist";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-24-cro-agency-vs-cro-tool.md": {
	id: "2026-04-24-cro-agency-vs-cro-tool.md";
  slug: "cro-agency-vs-cro-tool";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-25-ab-test-calculator-guide.md": {
	id: "2026-04-25-ab-test-calculator-guide.md";
  slug: "2026-04-25-ab-test-calculator-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-25-ab-testing-saas-onboarding.md": {
	id: "2026-04-25-ab-testing-saas-onboarding.md";
  slug: "2026-04-25-ab-testing-saas-onboarding";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-25-cro-audit-checklist-2026.md": {
	id: "2026-04-25-cro-audit-checklist-2026.md";
  slug: "2026-04-25-cro-audit-checklist-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-25-exit-intent-popup-examples.md": {
	id: "2026-04-25-exit-intent-popup-examples.md";
  slug: "2026-04-25-exit-intent-popup-examples";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-25-heatmap-tool-india-2026.md": {
	id: "2026-04-25-heatmap-tool-india-2026.md";
  slug: "2026-04-25-heatmap-tool-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-27-ab-testing-fintech-india.md": {
	id: "2026-04-27-ab-testing-fintech-india.md";
  slug: "2026-04-27-ab-testing-fintech-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-27-ab-testing-framework.md": {
	id: "2026-04-27-ab-testing-framework.md";
  slug: "2026-04-27-ab-testing-framework";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-27-feature-flag-ab-testing.md": {
	id: "2026-04-27-feature-flag-ab-testing.md";
  slug: "2026-04-27-feature-flag-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-27-framer-ab-testing.md": {
	id: "2026-04-27-framer-ab-testing.md";
  slug: "2026-04-27-framer-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-27-google-optimize-alternative-2026.md": {
	id: "2026-04-27-google-optimize-alternative-2026.md";
  slug: "2026-04-27-google-optimize-alternative-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-04-27-website-testing-tool-india.md": {
	id: "2026-04-27-website-testing-tool-india.md";
  slug: "2026-04-27-website-testing-tool-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-04-ab-testing-react-apps-2026.md": {
	id: "2026-05-04-ab-testing-react-apps-2026.md";
  slug: "2026-05-04-ab-testing-react-apps-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-04-cookieless-ab-testing-dpdp-india.md": {
	id: "2026-05-04-cookieless-ab-testing-dpdp-india.md";
  slug: "2026-05-04-cookieless-ab-testing-dpdp-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-04-cro-roi-calculator-guide.md": {
	id: "2026-05-04-cro-roi-calculator-guide.md";
  slug: "2026-05-04-cro-roi-calculator-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-04-first-click-testing-guide.md": {
	id: "2026-05-04-first-click-testing-guide.md";
  slug: "2026-05-04-first-click-testing-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-04-no-code-ab-testing-guide.md": {
	id: "2026-05-04-no-code-ab-testing-guide.md";
  slug: "2026-05-04-no-code-ab-testing-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-05-convert-com-alternative-2026.md": {
	id: "2026-05-05-convert-com-alternative-2026.md";
  slug: "2026-05-05-convert-com-alternative-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-05-funnel-analysis-ab-testing.md": {
	id: "2026-05-05-funnel-analysis-ab-testing.md";
  slug: "2026-05-05-funnel-analysis-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-05-growthbook-vs-pulsecro-comparison-2026.md": {
	id: "2026-05-05-growthbook-vs-pulsecro-comparison-2026.md";
  slug: "2026-05-05-growthbook-vs-pulsecro-comparison-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-05-statsig-vs-pulsecro-marketing-2026.md": {
	id: "2026-05-05-statsig-vs-pulsecro-marketing-2026.md";
  slug: "2026-05-05-statsig-vs-pulsecro-marketing-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-05-vwo-mtu-series-b-india.md": {
	id: "2026-05-05-vwo-mtu-series-b-india.md";
  slug: "2026-05-05-vwo-mtu-series-b-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-06-ab-testing-insurance-india.md": {
	id: "2026-05-06-ab-testing-insurance-india.md";
  slug: "2026-05-06-ab-testing-insurance-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-06-conversion-rate-optimization-mumbai.md": {
	id: "2026-05-06-conversion-rate-optimization-mumbai.md";
  slug: "2026-05-06-conversion-rate-optimization-mumbai";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-06-cro-checklist-india-2026.md": {
	id: "2026-05-06-cro-checklist-india-2026.md";
  slug: "2026-05-06-cro-checklist-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-06-cro-tool-philippines-2026.md": {
	id: "2026-05-06-cro-tool-philippines-2026.md";
  slug: "2026-05-06-cro-tool-philippines-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-06-vwo-vs-optimizely-india-2026.md": {
	id: "2026-05-06-vwo-vs-optimizely-india-2026.md";
  slug: "2026-05-06-vwo-vs-optimizely-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-07-cro-malaysia-2026.md": {
	id: "2026-05-07-cro-malaysia-2026.md";
  slug: "2026-05-07-cro-malaysia-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-07-fintech-cro-india-2026.md": {
	id: "2026-05-07-fintech-cro-india-2026.md";
  slug: "2026-05-07-fintech-cro-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-07-health-wellness-cro-india-2026.md": {
	id: "2026-05-07-health-wellness-cro-india-2026.md";
  slug: "2026-05-07-health-wellness-cro-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-07-hyderabad-cro-guide-2026.md": {
	id: "2026-05-07-hyderabad-cro-guide-2026.md";
  slug: "2026-05-07-hyderabad-cro-guide-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"2026-05-07-vietnam-cro-2026.md": {
	id: "2026-05-07-vietnam-cro-2026.md";
  slug: "2026-05-07-vietnam-cro-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-tasty-alternative-2026.md": {
	id: "ab-tasty-alternative-2026.md";
  slug: "ab-tasty-alternative-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-tasty-alternative-startups.md": {
	id: "ab-tasty-alternative-startups.md";
  slug: "ab-tasty-alternative-startups";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-test-pricing-page-best-practices.md": {
	id: "ab-test-pricing-page-best-practices.md";
  slug: "ab-test-pricing-page-best-practices";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-b2b-saas-demo-pages.md": {
	id: "ab-testing-b2b-saas-demo-pages.md";
  slug: "ab-testing-b2b-saas-demo-pages";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-ecommerce-guide.md": {
	id: "ab-testing-ecommerce-guide.md";
  slug: "ab-testing-ecommerce-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-edtech-india.md": {
	id: "ab-testing-edtech-india.md";
  slug: "ab-testing-edtech-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-for-agencies.md": {
	id: "ab-testing-for-agencies.md";
  slug: "ab-testing-for-agencies";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-for-ai.md": {
	id: "ab-testing-for-ai.md";
  slug: "ab-testing-for-ai";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-for-startups-2026.md": {
	id: "ab-testing-for-startups-2026.md";
  slug: "ab-testing-for-startups-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-for-startups.md": {
	id: "ab-testing-for-startups.md";
  slug: "ab-testing-for-startups";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-healthcare-india.md": {
	id: "ab-testing-healthcare-india.md";
  slug: "ab-testing-healthcare-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-indian-d2c-brands.md": {
	id: "ab-testing-indian-d2c-brands.md";
  slug: "ab-testing-indian-d2c-brands";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-indian-gaming-apps-2026.md": {
	id: "ab-testing-indian-gaming-apps-2026.md";
  slug: "ab-testing-indian-gaming-apps-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-mistakes-to-avoid.md": {
	id: "ab-testing-mistakes-to-avoid.md";
  slug: "ab-testing-mistakes-to-avoid";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-sample-size-calculator.md": {
	id: "ab-testing-sample-size-calculator.md";
  slug: "ab-testing-sample-size-calculator";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-singapore-2026.md": {
	id: "ab-testing-singapore-2026.md";
  slug: "ab-testing-singapore-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-small-business-2026.md": {
	id: "ab-testing-small-business-2026.md";
  slug: "ab-testing-small-business-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-subscription-d2c-brands.md": {
	id: "ab-testing-subscription-d2c-brands.md";
  slug: "ab-testing-subscription-d2c-brands";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-vs-session-recording.md": {
	id: "ab-testing-vs-session-recording.md";
  slug: "ab-testing-vs-session-recording";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ab-testing-without-developers-2026.md": {
	id: "ab-testing-without-developers-2026.md";
  slug: "ab-testing-without-developers-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"affordable-ab-testing-2026.md": {
	id: "affordable-ab-testing-2026.md";
  slug: "affordable-ab-testing-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"affordable-cro-tool-india-2026.md": {
	id: "affordable-cro-tool-india-2026.md";
  slug: "affordable-cro-tool-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"b2b-saas-demo-page-ab-testing-2026.md": {
	id: "b2b-saas-demo-page-ab-testing-2026.md";
  slug: "b2b-saas-demo-page-ab-testing-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"b2b-saas-landing-page-ab-testing.md": {
	id: "b2b-saas-landing-page-ab-testing.md";
  slug: "b2b-saas-landing-page-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"bangkok-thailand-cro-guide-2026.md": {
	id: "bangkok-thailand-cro-guide-2026.md";
  slug: "bangkok-thailand-cro-guide-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"best-ab-testing-tools-india-2026.md": {
	id: "best-ab-testing-tools-india-2026.md";
  slug: "best-ab-testing-tools-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"bnpl-checkout-ab-testing-india-2026.md": {
	id: "bnpl-checkout-ab-testing-india-2026.md";
  slug: "bnpl-checkout-ab-testing-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"cart-abandonment-recovery-india-2026.md": {
	id: "cart-abandonment-recovery-india-2026.md";
  slug: "cart-abandonment-recovery-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"checkout-ab-testing-d2c-india.md": {
	id: "checkout-ab-testing-d2c-india.md";
  slug: "checkout-ab-testing-d2c-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"chennai-saas-cro-guide-2026.md": {
	id: "chennai-saas-cro-guide-2026.md";
  slug: "chennai-saas-cro-guide-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"cod-to-prepaid-conversion-india-2026.md": {
	id: "cod-to-prepaid-conversion-india-2026.md";
  slug: "cod-to-prepaid-conversion-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"conversion-rate-optimization-bangalore.md": {
	id: "conversion-rate-optimization-bangalore.md";
  slug: "conversion-rate-optimization-bangalore";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"conversion-rate-optimization-checklist.md": {
	id: "conversion-rate-optimization-checklist.md";
  slug: "conversion-rate-optimization-checklist";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"conversion-rate-optimization-india.md": {
	id: "conversion-rate-optimization-india.md";
  slug: "conversion-rate-optimization-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"cookieless-ab-testing-2026.md": {
	id: "cookieless-ab-testing-2026.md";
  slug: "cookieless-ab-testing-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"cro-fintech-india-dpdp.md": {
	id: "cro-fintech-india-dpdp.md";
  slug: "cro-fintech-india-dpdp";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"cro-indonesia-ecommerce-2026.md": {
	id: "cro-indonesia-ecommerce-2026.md";
  slug: "cro-indonesia-ecommerce-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"cro-saas-india-2026.md": {
	id: "cro-saas-india-2026.md";
  slug: "cro-saas-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"cro-tool-southeast-asia-2026.md": {
	id: "cro-tool-southeast-asia-2026.md";
  slug: "cro-tool-southeast-asia-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"d2c-brand-aggregator-cro-2026.md": {
	id: "d2c-brand-aggregator-cro-2026.md";
  slug: "d2c-brand-aggregator-cro-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"ecommerce-conversion-rate-india-benchmark.md": {
	id: "ecommerce-conversion-rate-india-benchmark.md";
  slug: "ecommerce-conversion-rate-india-benchmark";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"edtech-subscription-conversion-india.md": {
	id: "edtech-subscription-conversion-india.md";
  slug: "edtech-subscription-conversion-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"exit-intent-popup-ab-testing.md": {
	id: "exit-intent-popup-ab-testing.md";
  slug: "exit-intent-popup-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"exit-intent-popup-tools-2026.md": {
	id: "exit-intent-popup-tools-2026.md";
  slug: "exit-intent-popup-tools-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"free-ab-testing-tool-2026.md": {
	id: "free-ab-testing-tool-2026.md";
  slug: "free-ab-testing-tool-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"free-trial-vs-demo-cta-b2b-saas.md": {
	id: "free-trial-vs-demo-cta-b2b-saas.md";
  slug: "free-trial-vs-demo-cta-b2b-saas";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"google-optimize-alternative-2026.md": {
	id: "google-optimize-alternative-2026.md";
  slug: "google-optimize-alternative-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"google-tag-manager-ab-testing-2026.md": {
	id: "google-tag-manager-ab-testing-2026.md";
  slug: "google-tag-manager-ab-testing-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"growthbook-alternative-2026.md": {
	id: "growthbook-alternative-2026.md";
  slug: "growthbook-alternative-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"growthbook-alternative.md": {
	id: "growthbook-alternative.md";
  slug: "growthbook-alternative";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"heatmap-vs-session-recording.md": {
	id: "heatmap-vs-session-recording.md";
  slug: "heatmap-vs-session-recording";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"hotjar-alternative-india.md": {
	id: "hotjar-alternative-india.md";
  slug: "hotjar-alternative-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"how-long-to-run-ab-test.md": {
	id: "how-long-to-run-ab-test.md";
  slug: "how-long-to-run-ab-test";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"jakarta-indonesia-cro-guide-2026.md": {
	id: "jakarta-indonesia-cro-guide-2026.md";
  slug: "jakarta-indonesia-cro-guide-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"landing-page-ab-testing-2026.md": {
	id: "landing-page-ab-testing-2026.md";
  slug: "landing-page-ab-testing-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"landing-page-ab-testing-guide.md": {
	id: "landing-page-ab-testing-guide.md";
  slug: "landing-page-ab-testing-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"mobile-ab-testing-india-2026.md": {
	id: "mobile-ab-testing-india-2026.md";
  slug: "mobile-ab-testing-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"multi-language-ab-testing-india-2026.md": {
	id: "multi-language-ab-testing-india-2026.md";
  slug: "multi-language-ab-testing-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"multivariate-testing-vs-ab-testing.md": {
	id: "multivariate-testing-vs-ab-testing.md";
  slug: "multivariate-testing-vs-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"no-code-ab-testing-tool.md": {
	id: "no-code-ab-testing-tool.md";
  slug: "no-code-ab-testing-tool";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"onboarding-funnel-optimization.md": {
	id: "onboarding-funnel-optimization.md";
  slug: "onboarding-funnel-optimization";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"optimizely-alternative-india-2026.md": {
	id: "optimizely-alternative-india-2026.md";
  slug: "optimizely-alternative-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"optimizely-alternative-startups-2026.md": {
	id: "optimizely-alternative-startups-2026.md";
  slug: "optimizely-alternative-startups-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"popup-ab-testing-guide.md": {
	id: "popup-ab-testing-guide.md";
  slug: "popup-ab-testing-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"popup-template-builder-guide-2026.md": {
	id: "popup-template-builder-guide-2026.md";
  slug: "popup-template-builder-guide-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"popup-template-guide.md": {
	id: "popup-template-guide.md";
  slug: "popup-template-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"popup-template-shopify-india.md": {
	id: "popup-template-shopify-india.md";
  slug: "popup-template-shopify-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"posthog-alternative-marketers.md": {
	id: "posthog-alternative-marketers.md";
  slug: "posthog-alternative-marketers";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"proptech-cro-india.md": {
	id: "proptech-cro-india.md";
  slug: "proptech-cro-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"pulsecro-vs-vwo-comparison.md": {
	id: "pulsecro-vs-vwo-comparison.md";
  slug: "pulsecro-vs-vwo-comparison";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"pune-saas-cro-guide-2026.md": {
	id: "pune-saas-cro-guide-2026.md";
  slug: "pune-saas-cro-guide-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"saas-pricing-page-ab-test.md": {
	id: "saas-pricing-page-ab-test.md";
  slug: "saas-pricing-page-ab-test";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"saas-pricing-page-ab-testing-india-2026.md": {
	id: "saas-pricing-page-ab-testing-india-2026.md";
  slug: "saas-pricing-page-ab-testing-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"saas-validation-testing.md": {
	id: "saas-validation-testing.md";
  slug: "saas-validation-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"shopify-ab-testing-india.md": {
	id: "shopify-ab-testing-india.md";
  slug: "shopify-ab-testing-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"shopify-exit-intent-popup-free.md": {
	id: "shopify-exit-intent-popup-free.md";
  slug: "shopify-exit-intent-popup-free";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"split-testing-vs-ab-testing.md": {
	id: "split-testing-vs-ab-testing.md";
  slug: "split-testing-vs-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"statistical-significance-ab-testing.md": {
	id: "statistical-significance-ab-testing.md";
  slug: "statistical-significance-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"statsig-alternative-2026.md": {
	id: "statsig-alternative-2026.md";
  slug: "statsig-alternative-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"upi-payment-ab-testing.md": {
	id: "upi-payment-ab-testing.md";
  slug: "upi-payment-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"visual-ab-testing-2026.md": {
	id: "visual-ab-testing-2026.md";
  slug: "visual-ab-testing-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"vwo-alternative-india-2026.md": {
	id: "vwo-alternative-india-2026.md";
  slug: "vwo-alternative-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"vwo-alternative-india.md": {
	id: "vwo-alternative-india.md";
  slug: "vwo-alternative-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"vwo-mtu-billing-guide.md": {
	id: "vwo-mtu-billing-guide.md";
  slug: "vwo-mtu-billing-guide";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"vwo-pricing-2026-mtu-cap.md": {
	id: "vwo-pricing-2026-mtu-cap.md";
  slug: "vwo-pricing-2026-mtu-cap";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"vwo-renewal-price-india-2026.md": {
	id: "vwo-renewal-price-india-2026.md";
  slug: "vwo-renewal-price-india-2026";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"webflow-ab-testing.md": {
	id: "webflow-ab-testing.md";
  slug: "webflow-ab-testing";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"what-to-ab-test-first.md": {
	id: "what-to-ab-test-first.md";
  slug: "what-to-ab-test-first";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
"whatsapp-vs-web-checkout-india.md": {
	id: "whatsapp-vs-web-checkout-india.md";
  slug: "whatsapp-vs-web-checkout-india";
  body: string;
  collection: "blog";
  data: InferEntrySchema<"blog">
} & { render(): Render[".md"] };
};

	};

	type DataEntryMap = {
		
	};

	type AnyEntryMap = ContentEntryMap & DataEntryMap;

	export type ContentConfig = typeof import("../../src/content/config.js");
}
