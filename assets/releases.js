/*
 * The changelog. This one file feeds releases.html and the "latest version" banner and footer on the home page.
 *
 * To publish a release: add an object at the TOP of the array (below any "unreleased" entry), move finished items out of
 * "unreleased" into it, and commit. Newest first. Keep the version in step with the application's package version.
 *
 *   version : "1.4.0"  (major.minor.patch)  or "unreleased" for work that is merged but not yet released
 *   date    : "YYYY-MM-DD" or null
 *   title   : a short headline
 *   summary : one or two sentences
 *   groups  : [{ type: "Added" | "Changed" | "Fixed" | "Security" | "Removed", items: ["…", …] }]
 */
window.RELEASES = [
  {
    version: 'unreleased', date: null, title: 'Coming in the next release',
    summary: 'Fixes and improvements that are already in the code but not yet in a numbered version.',
    groups: [
      { type: 'Fixed', items: ['Creating a new version of a rating table now opens it straight away. Before, the page had to be refreshed by hand.'] },
    ],
  },
  {
    version: '1.3.0', date: '2026-10-31', title: 'Screening, notification channels and leaner AI agents',
    summary: 'Catch problem risks at quote time, hear about events where your team already works, and spend fewer tokens on AI agents.',
    groups: [
      { type: 'Added', items: [
        'Pre-quote checks: screen client names against watch lists (close spellings and company suffixes are tolerated), check formats such as registration numbers, validate VINs, or ask an external service. A hit can be a note, a warning, or send the quote to an underwriter or senior underwriter, who sees exactly what matched. Referred quotes are never auto-approved.',
        'Notification channels: post events (submitted, escalated, approved, rejected, returned, bound, client accepted or declined, SLA reminders and breaches, renewals due, API keys expiring, new releases) to Slack, Microsoft Teams, Discord, a signed generic webhook or WhatsApp. Send each event as it happens or as one daily summary, with retries, a delivery log and a test button.',
        'Each notification channel type can be switched off by the super admin.',
      ] },
      { type: 'Changed', items: ['AI agents now get a short product description by default: required fields briefly, conditional fields with their conditions, optional fields by name. Full detail is available on request.'] },
    ],
  },
  {
    version: '1.2.0', date: '2026-10-31', title: 'Renewals, client acceptance and enterprise sign-in',
    summary: 'Keep the business you already have, let clients accept online, and meet corporate sign-in requirements.',
    groups: [
      { type: 'Added', items: [
        'Renewals: a list of bound quotes whose cover is about to end, a one-click renewal for the next term priced on the current product version with a comparison to the expiring quote, and a one-time reminder to the quote creator.',
        'Client acceptance link: send an approved quote to the client as a private, expiring page showing the price, the conditions, exclusions and warranties, and the PDF. When they accept, the quote is bound and your Bound webhooks and payloads fire. They can also decline with a reason. Links expire with the quote, can be withdrawn, and never show commission.',
        'Single sign-on with OpenID Connect (Entra ID, Okta, Google, Keycloak), with optional account creation on first sign-in and an option to require it for everyone but administrators.',
        'Two-factor enforcement: an insurer can require every user to set up an authenticator app.',
        'API key expiry reminders 14, 7 and 1 days before a key expires.',
      ] },
    ],
  },
  {
    version: '1.1.0', date: '2026-10-31', title: 'See the impact, offer options, understand the book',
    summary: 'Underwriters can test a rate change before publishing it, brokers can price options side by side, and managers get reports.',
    groups: [
      { type: 'Added', items: [
        'Rate-change impact testing: re-price past quotes on a draft product version and see how premiums would move overall, by broker and quote by quote, including quotes that would now be declined or referred.',
        'Quote options: create variants of a priced quote (a higher limit, an extension), compare totals, price lines and differences in one table, and continue with the one the client wants.',
        'Reports: the funnel from created to bound, premium by month, product and broker, approval speed and SLA, referral reasons, Excel export, and scheduled report emails.',
        'Feature switches: a super admin can turn each capability on or off for the whole platform.',
        'What is new: release notes inside the application, announced once to every user.',
      ] },
    ],
  },
  {
    version: '1.0.0', date: null, title: 'The first release',
    summary: 'The complete quote-to-bind platform.',
    groups: [
      { type: 'Added', items: [
        'No-code product builder: forms, rating tables, rating steps, approval chains, test bench and versioned releases with a review step.',
        'Per-risk quoting in the web app, in bulk from Excel and through the API, with exact decimal pricing and reproducible results.',
        'Authority-based approvals with referral rules, adjustments, escalation and optional second approver; branded quote documents with stamps and signature; binding with a policy-ready record.',
        'Conditions, exclusions and warranties library, downstream payload builder, MCP for AI agents, per-user API keys, and webhooks.',
        'Roles, audit trail, English and Arabic, five Gulf currencies, single or multi-tenant.',
      ] },
    ],
  },
];
