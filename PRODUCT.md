# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Delegated by the founder ("assumi autonomamente le decisioni tecniche reversibili"). Chosen: Astro 7 (static pages) + TypeScript + plain CSS design tokens, one server endpoint for the lead form through the portable `@astrojs/node` adapter. Hosting is deliberately undecided (founder: "decidi più avanti"); see `docs/DEPLOYMENT.md` and `docs/decisions/`.

A parallel prototype was also requested on Lovable (separate project in the founder's Lovable workspace). This repository is the source of truth for the production site.

## Users

Owners of Italian small and medium businesses (PMI): local shops, service companies, artisans, repair and assistance firms, professionals. Many have an outdated website or none, receive few online requests, or lose time on repetitive admin work. They are curious about AI but have no in-house technical skills and do not know terms like LLM, API, RAG or MCP. They visit to understand in a few seconds who Orqestra is, what it solves for them, whether it is credible, and how to start a conversation.

Initial geographic focus: Perugia, Bastia Umbra and Umbria, without excluding the rest of Italy. Appliance repair/assistance is a niche still being validated, never presented as the only sector served.

## Product Purpose

Orqestra is a bootstrap, AI-first technology company launching commercially in January 2027. The website is its primary B2B client-acquisition tool: it must generate qualified requests for a free, no-commitment first conversation, convey credibility, explain the offer, reduce objections and differentiate Orqestra from traditional web agencies. Success = qualified leads through the contact form.

## Positioning

A technology partner, not a "web agency" (that word is never the brand's name). The name comes from orchestra/orchestration: different tools, intelligences, agents and processes coordinated toward one result. Tagline: "Many intelligences. One direction." AI is the lever used to build solutions, not the reason a client buys: the client buys clarity, reliability, opportunity and efficiency.

## Operating Context

Three sellable pillars at launch:

- **Orqestra Web**: business websites, restyling, landing pages, maintenance. Preferred model: annual subscription including site and maintenance (internal hypothesis around 800 €/year, NOT published).
- **Orqestra SEO**: keyword analysis, technical/on-page/local SEO, Google Business Profile, content strategy, monitoring. Basic SEO is included in a site; continuous SEO is sold separately.
- **Orqestra Automation**: lead handling, communications, appointments, AI assistants, admin automation, integrations, designed after process analysis with human supervision on critical steps.

Future only (never presented as operational): Orqestra Labs (autonomous agents, multi-agent systems, proprietary software, SaaS).

Method: Discover, Design, Build, Launch (after client approval), Optimize.

## Capabilities and Constraints

- No real contacts, VAT number, legal seat, phone, WhatsApp, social profiles, domain, prices or contract terms exist yet: all are centralised in config and hidden while empty.
- No email/CRM service is active; the form must never show a success it did not achieve.
- No analytics or tracking before the legal basis is defined.
- No physical office: no invented address for local SEO.
- Budget is minimal: no paid services without founder approval.

## Brand Commitments

- Name: Orqestra. Tagline: "Many intelligences. One direction." Italian claim: "Orchestriamo la tecnologia. Trasformiamo il tuo business."
- Voice: Italian, second person singular, competent, clear, direct, reassuring, concrete. No hype words without concrete meaning.
- Founder palette (binding reference, may be refined for contrast): #0B0D12, #12151D, #191D27, #F5F7FA, #A0A7B5, accent #9692FF, light accent #C6C3FF, borders #272C38.
- Quality references (not to copy): Linear, Stripe, Vercel, Anthropic, OpenAI, Notion, Apple, Palantir, Framer.

## Evidence on Hand

None yet. Absences future work must not fabricate: testimonials, client logos, case studies, statistics, years of experience, team members, certifications, partnerships, measured results. Informal phone interest exists but is not a contract and is not shown. The first demo project (fictional appliance repair business near Perugia) is in development: shown only as "in sviluppo".

## Product Principles

1. Credibility over promises: every claim on the page is true today.
2. Sell the outcome, translate the technology.
3. Clarity for a traditional business owner beats technical impressiveness.
4. Performance and accessibility are part of the brand promise (Orqestra sells websites).
5. Build for the future ecosystem without advertising it as present.

## Accessibility & Inclusion

Target WCAG 2.2 AA: keyboard navigation, visible focus, contrast, labelled fields, screen-reader support, prefers-reduced-motion respected, accessible mobile menu.
