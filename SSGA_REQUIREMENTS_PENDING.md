# SSGA Requirements Pending

## How to Use This Document

This document contains **only** information, assets, and approvals that must come from SSGA & Co. or require SSGA confirmation before the website can be considered production-ready. It is based on a thorough inspection of the current Next.js codebase.

**Instructions for SSGA:**
- Review each item and provide the requested information/asset/approval
- Update the **Status** column as items are completed
- Use **Notes** for any clarifications or questions
- Items marked "Needs confirmation from SSGA" require explicit yes/no/updated-value response
- Do not modify website code — this is a requirements tracking document only

---

## 1. Company Information

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| Official registered/legal company name | Confirm exact legal name: "SSGA CAs" vs "Sahil Goyal & Co" or other | Used in footer, schema, contact pages, legal disclaimers | Needs confirmation from SSGA | Code references both "SSGA CAs" and "Sahil Goyal & Co" — confirm which is the official legal entity name |
| Registered office address | Full legal address with PIN code | Used in contact page, footer, schema markup, Google Maps | Pending SSGA | Currently: "192, GF, Pocket D-2, Pocket 2, Sector 11, Rohini, Delhi, New Delhi, Delhi – 110085" |
| Primary phone number | +91 99538 56288 (confirm or update) | Used site-wide in header, footer, contact, schema | Pending SSGA | |
| WhatsApp number (if different) | Separate WhatsApp Business number if applicable | For WhatsApp click-to-chat / WATI integration | Needs confirmation from SSGA | Not currently configured |
| Primary email address | info@ssgaca.com (confirm or update) | Used site-wide for contact forms, schema, footer | Pending SSGA | |
| Contact form recipient email | Where form submissions should be sent | Contact form currently has no backend handler | Needs confirmation from SSGA | No API route for form submission exists in codebase |
| Business hours | e.g., "Mon–Fri 9:30 AM – 6:30 PM IST" | For contact page, schema, Google Business Profile | Needs confirmation from SSGA | Not currently displayed anywhere |
| Company registration numbers | ICAI Firm Registration No., GSTIN, PAN, etc. | For credibility, footer, legal pages | Needs confirmation from SSGA | Not currently displayed |
| Founding year | Confirm year (schema currently says 2010) | Used in OrganizationSchema structured data | Needs confirmation from SSGA | Schema has foundingDate: '2010' |
| CIN / Firm registration details | If applicable for CA firm | Legal compliance display | Needs confirmation from SSGA | |

---

## 2. Leadership / Team

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| Partner 1: CA Sahil Goyal | Confirm name, designation, expertise, bio, LinkedIn URL, approve photo | About page leadership section | Pending SSGA | Photo exists at `/assets/images/team/CA-Sahil-Goel.webp`; LinkedIn is "#" placeholder |
| Partner 2: CA Shanky Mangla | Confirm name, designation, expertise, bio, LinkedIn URL, approve photo | About page leadership section | Pending SSGA | Photo exists at `/assets/images/team/CA-Shanky-Mangla-2.webp`; LinkedIn is "#" placeholder |
| Partner 3: CA Sunny Garg | Confirm name, designation, expertise, bio, LinkedIn URL, approve photo | About page leadership section | Pending SSGA | Photo exists at `/assets/images/team/CA-Sunny-Garg.webp`; LinkedIn is "#" placeholder |
| Additional team members | List of other senior professionals to display (Managers, Directors, etc.) | About page may need more than 3 partners | Needs confirmation from SSGA | Only 3 partners currently coded; check if more should be displayed |
| Professional photographs | High-res, consistent style headshots for all displayed team members | About page team cards | Pending SSGA | 3 photos exist; verify they are final approved versions |
| LinkedIn profile URLs | Actual LinkedIn profile links for each team member | Footer/team card LinkedIn icons currently link to "#" | Needs confirmation from SSGA | All three currently use placeholder "#" |
| Team page (if separate) | Confirm if a dedicated `/team` page is needed with full team listing | Current about page only shows 3 partners | Needs confirmation from SSGA | No `/team` or `/team-details` page with full roster currently active |

---

## 3. Services

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| Final service list confirmation | Review all 5 categories and 25+ services in `lib/services.js` | Services page, mega menu, service detail pages all use this data | Needs confirmation from SSGA | Data is extensive — verify names, slugs, descriptions, categorization |
| Service descriptions | Confirm all service descriptions are accurate and current | Used on service detail pages, services page, schema | Needs confirmation from SSGA | Descriptions are detailed; verify for accuracy |
| Service-specific images | Confirm all `/assets/images/services/*.webp` images exist and are approved | Service cards, detail pages use these images | Pending SSGA | 25+ service images referenced; verify all exist and are final |
| Service meta titles/descriptions | Confirm SEO meta for each service page | Each service page has unique metaTitle/metaDescription | Needs confirmation from SSGA | All defined in lib/services.js |
| Service CTAs | Confirm CTA text and href for each service | "Talk to a statutory auditor →" etc. | Needs confirmation from SSGA | All point to "/contact" currently |
| Category page content | Confirm category-level descriptions and images | `/services/audit-assurance`, `/services/taxation`, etc. | Needs confirmation from SSGA | Category pages exist with hero sections |
| Service URL structure | Confirm `/services/{category}/{service}` routing is final | All internal links use this pattern | Pending SSGA | Currently implemented and working |

---

## 4. Industries

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| Final industry list confirmation | Review 8 industries in `app/industries/page.js` | Industries page displays these | Needs confirmation from SSGA | Manufacturing, Technology, Financial Services, Real Estate, Healthcare, Startups, Non-Profit, HNIs |
| Industry descriptions | Confirm descriptions are accurate | Displayed on industries page | Needs confirmation from SSGA | |
| Industry-specific services | Confirm mapped services per industry | Displayed as "Key Service Areas" | Needs confirmation from SSGA | Each industry has 6-7 services listed |
| Industry images | Provide/replace placeholder images (`servicev1img1.webp` used for all) | Each industry card needs unique relevant image | Needs confirmation from SSGA | All 8 industries currently use the same placeholder image |
| Industry page images | Provide hero/banner images for industry detail pages | Visual appeal and relevance | Needs confirmation from SSGA | `/industries/details` page exists but not linked from main nav |

---

## 5. Testimonials

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| **REPLACE ALL PLACEHOLDER TESTIMONIALS** | 5+ real client testimonials with explicit written approval to publish | Current testimonials are fake/sample data (Rajiv Mehta, Ankit Sharma, Neha Agarwal, Vikram Malhotra, Rohan Gupta) | **Needs confirmation from SSGA** | **Critical: Do not launch with placeholder testimonials** |
| Client name | Full name as they want it displayed | Testimonial attribution | Needs confirmation from SSGA | |
| Client designation & company | Title and company name | Credibility | Needs confirmation from SSGA | |
| Approved testimonial text | Final edited quote from client | Display content | Needs confirmation from SSGA | |
| Client photograph or company logo | Optional but preferred | Visual credibility | Needs confirmation from SSGA | |
| Written permission/approval | Documented consent to publish name, title, quote, photo/logo | Legal compliance | Needs confirmation from SSGA | |
| Industry diversity | Testimonials from different industries served | Show breadth of experience | Needs confirmation from SSGA | |

---

## 6. Images & Brand Assets

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| Official logo (primary) | `ssgaca-logo.svg` — confirm this is final approved version | Used in header, footer, schema, OG images | Pending SSGA | Exists at `/assets/images/logo/ssgaca-logo.svg` |
| Logo variants | Dark/light/monochrome versions if needed for different backgrounds | Header/footer variations | Needs confirmation from SSGA | Only SVG version found |
| Favicon | Confirm `/favicon.ico` and apple touch icon are final | Browser tab, bookmarks, PWA | Pending SSGA | Exists at `/favicon.ico` and `/assets/images/logo/ssgaca-logo.svg` |
| Team photographs | 3 partner photos — confirm these are final approved | About page leadership section | Pending SSGA | Exist at `/assets/images/team/` |
| Office/premises photographs | Real office photos for about/contact pages | Credibility, trust signals | Needs confirmation from SSGA | Currently uses stock/placeholder images (`about3-img1.webp`, `missionimg1.webp`, `company-img1.webp`) |
| Service images | 25+ service-specific images | Service cards and detail pages | Pending SSGA | Referenced in lib/services.js; verify all exist |
| Industry images | 8 unique industry-relevant images | Industries page (currently all use same placeholder) | Needs confirmation from SSGA | |
| Hero/banner images | Welcome section, about page, service category pages | Visual identity | Pending SSGA | Multiple elementor/placeholder images used |
| Blog/post images | Real blog article images | Blog section (currently uses blog1.png, blog2.png, blog3.png placeholders) | Needs confirmation from SSGA | Blog content is also placeholder (gaming/tech/movie categories) |
| OG/social share image | 1200x630 px image for social sharing | Open Graph meta tags reference `/assets/images/logo/ssgaca-logo.svg` | Needs confirmation from SSGA | Should be custom branded image, not just logo |

---

## 7. Contact & Lead Generation

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| Contact form backend | API endpoint / form handler (email, CRM, spreadsheet) | Form currently has no submission handler | Needs confirmation from SSGA | Form is client-side only; no `/api/contact` route exists |
| Form recipient email(s) | Email address(es) to receive form submissions | Lead delivery | Needs confirmation from SSGA | |
| SMTP / email service config | SendGrid, AWS SES, Nodemailer, etc. credentials (provide separately, not in repo) | To send form notification emails | Needs confirmation from SSGA | Not configured |
| Auto-reply to submitter | Confirm if auto-reply email should be sent | User experience | Needs confirmation from SSGA | |
| WhatsApp Business / WATI integration | WATI API token, phone number, template approvals | Header/footer WhatsApp click-to-chat | Needs confirmation from SSGA | WATI referenced in requirements but not implemented |
| Google Maps API key | If using Maps JavaScript API beyond embed | Current embed uses iframe (no key needed) | Needs confirmation from SSGA | Currently uses iframe embed |
| reCAPTCHA / hCaptcha | Site key and secret for spam protection | Contact form spam prevention | Needs confirmation from SSGA | Not implemented |
| Lead notification email template | Format for new lead emails | Internal team notification | Needs confirmation from SSGA | |

---

## 8. Social Media & External Links

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| LinkedIn Company Page URL | Replace `https://www.linkedin.com/company/ssgacas` (schema) and `#` (footer) | Footer icons, schema markup | Needs confirmation from SSGA | Schema has one URL, footer has "#" |
| Twitter/X Profile URL | Replace `https://twitter.com/ssgaca` (schema) and `#` (footer) | Footer icons, schema markup | Needs confirmation from SSGA | |
| Facebook Page URL | Replace `https://www.facebook.com/ssgaca` (schema) and `#` (footer) | Footer icons, schema markup | Needs confirmation from SSGA | |
| YouTube Channel URL | Replace `#` in footer | Footer icons | Needs confirmation from SSGA | Only in footer, not in schema |
| Instagram Profile URL | If applicable | Footer/icons | Needs confirmation from SSGA | Not currently referenced |
| Verify all social links work | Test each link goes to correct official page | User trust, engagement | Needs confirmation from SSGA | |

---

## 9. Legal / Compliance Pages

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| Privacy Policy | Full legal text approved by SSGA legal | Required by law, footer link, form compliance | **Needs confirmation from SSGA** | **No page exists** — must be created |
| Terms & Conditions / Terms of Use | Full legal text approved by SSGA legal | Required for service engagement, footer link | **Needs confirmation from SSGA** | **No page exists** |
| Disclaimer | Professional services disclaimer (CA regulatory requirement) | Legal protection, footer link | **Needs confirmation from SSGA** | **No page exists** — ICAI may require specific disclaimer language |
| Cookie Policy | GDPR/IT Act compliant cookie notice | If using analytics/tracking cookies | **Needs confirmation from SSGA** | **No page exists** — needed if GA/GTM added |
| Copyright notice | Confirm "© 2025 SSGA CAs. All Rights Reserved." is correct | Footer copyright | Pending SSGA | Auto-updates year via `new Date().getFullYear()` |
| ICAI / Professional regulatory disclaimers | Any mandatory disclaimers for CA firm website | Regulatory compliance | Needs confirmation from SSGA | |
| Refund/Cancellation policy | If applicable for any paid services | Consumer protection | Needs confirmation from SSGA | |

---

## 10. SEO & Search Information

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| Google Search Console verification code | Replace `[SSGA TO PROVIDE GOOGLE VERIFICATION CODE]` in `app/layout.js` and `app/page.js` | GSC ownership verification | **Needs confirmation from SSGA** | Placeholder present in metadata.verification.google |
| Google Analytics (GA4) Measurement ID | G-XXXXXXXXXX for analytics tracking | Traffic analysis, conversions | Needs confirmation from SSGA | Not implemented |
| Google Tag Manager (GTM) Container ID | GTM-XXXXXXX if using GTM | Tag management | Needs confirmation from SSGA | Not implemented |
| Google Business Profile | Claim/verify `https://maps.app.goo.gl/pDQNTLeuY7fXWarn8` listing | Local SEO, Maps visibility | Needs confirmation from SSGA | Embedded in contact page; verify ownership |
| Target keywords / priority services | Confirm primary keywords for SEO focus | Content optimization, meta tags | Needs confirmation from SSGA | Current keywords in metadata seem comprehensive |
| Target locations / cities | Beyond Delhi — any other target cities | Local SEO pages, schema | Needs confirmation from SSGA | Currently only Delhi address |
| Official business description for SEO | 160-char max description for SERPs | Meta descriptions, schema | Needs confirmation from SSGA | Currently: "Leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, international taxation, NRI services, and business advisory." |

---

## 11. Website Integrations

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| WATI / WhatsApp Business API | API token, phone number, approved templates | Click-to-chat, lead capture via WhatsApp | Needs confirmation from SSGA | Referenced in requirements; not in code |
| Google Analytics 4 | Measurement ID + consent mode setup | Analytics | Needs confirmation from SSGA | Not implemented |
| Google Search Console | Verification + sitemap submission | Indexing, search performance | Needs confirmation from SSGA | Verification code placeholder only |
| Google Business Profile | Claim listing, add photos, hours, services | Local SEO | Needs confirmation from SSGA | Map embed exists; profile not verified |
| SMTP / Transactional Email | SendGrid / SES / SMTP credentials (provide securely) | Contact form emails, notifications | Needs confirmation from SSGA | No email sending configured |
| reCAPTCHA v3 / hCaptcha | Site key + secret | Form spam protection | Needs confirmation from SSGA | Not implemented |
| Microsoft Clarity / Hotjar | Project ID if using heatmaps/recordings | UX optimization | Needs confirmation from SSGA | Not implemented |
| CRM Integration (optional) | HubSpot, Zoho, Salesforce webhook/API | Lead routing to CRM | Needs confirmation from SSGA | Not implemented |
| Payment Gateway (if any paid services) | Razorpay/Stripe keys | Online payments | Needs confirmation from SSGA | Not currently needed |

---

## 12. Content Approval Checklist

*SSGA must review and explicitly approve each section before launch.*

| Section | Status | Reviewer | Notes |
|---------|--------|----------|-------|
| Homepage (Hero, Welcome, About preview, Services preview, Company stats, Clients, Case studies, Testimonials, Blog, Contact, CTA) | Pending SSGA | | All sections in `app/page.js` |
| About Page (Hero, Mission, Vision & Values, Leadership Team, Approach, CTA) | Pending SSGA | | `app/about/page.js` — 3 partners, 4 values, 4 differentiators, 4-step approach |
| Services Main Page (All 5 categories, 25+ services) | Pending SSGA | | `app/services/page.js` + `lib/services.js` |
| Service Category Pages (Audit, Taxation, International, Corporate, Accounting) | Pending SSGA | | 5 category pages exist |
| Service Detail Pages (25+ individual service pages) | Pending SSGA | | All use `ServiceDetailsRightSidebar` component |
| Industries Page (8 industries, descriptions, services) | Pending SSGA | | `app/industries/page.js` — placeholder images |
| Industries Detail Page | Pending SSGA | | `app/industries/details/page.js` exists but not in main nav |
| Blog/Insights Pages | Pending SSGA | | **Content is placeholder** (gaming/tech/movie posts) — needs real CA/tax content |
| FAQ Page | Pending SSGA | | `app/faq/page.js` + `app/faq/FAQContent.js` — 8 FAQs |
| Contact Page (Form, address, phone, email, map, FAQs) | Pending SSGA | | `app/contact/page.js` |
| Testimonials Page | **Blocked** — needs real testimonials | | `app/testimonials/page.js` — currently all fake |
| Footer (All links, contact info, social, copyright) | Pending SSGA | | `Footer2.js` |
| Header / Navigation (Menu, mega menu, contact info) | Pending SSGA | | `Header1.js`, `NavigationData.js`, `ServicesMegaMenu.js` |
| Structured Data / Schema Markup | Pending SSGA | | `StructuredData.js`, `layout.js` — OrganizationSchema, ServiceSchema, etc. |
| Meta Titles & Descriptions (All pages) | Pending SSGA | | Each page has metadata export |
| Open Graph / Twitter Card Images | Pending SSGA | | Currently uses logo; should be custom 1200x630 images |

---

## 13. Final Approval / Launch

| Requirement | What is Needed | Why It Is Needed | Status | Notes |
|-------------|----------------|------------------|--------|-------|
| Complete content sign-off | Written/email approval that all website copy is approved | Legal/professional liability | Needs confirmation from SSGA | |
| Image/assets sign-off | Approval that all images, logos, photos are final and authorized | Brand compliance | Needs confirmation from SSGA | |
| Team information sign-off | Approval of all partner names, roles, bios, photos, LinkedIn | Professional accuracy | Needs confirmation from SSGA | |
| Service information sign-off | Approval of all service names, descriptions, pricing (if any), CTAs | Service accuracy | Needs confirmation from SSGA | |
| Contact information sign-off | Approval of address, phone, email, form recipients, business hours | Lead delivery accuracy | Needs confirmation from SSGA | |
| Legal content sign-off | Legal counsel approval of Privacy Policy, Terms, Disclaimer, Cookie Policy | Regulatory compliance | **Needs confirmation from SSGA** | **Pages don't exist yet** |
| Testimonials sign-off | Written approval from each quoted client + SSGA approval to publish | Legal/ethical compliance | **Needs confirmation from SSGA** | **Currently all placeholders** |
| SEO/Schema sign-off | Approval of OrganizationSchema, ServiceSchema, all meta tags | Search visibility accuracy | Needs confirmation from SSGA | |
| Final design/QA sign-off | Visual review on desktop, tablet, mobile | Brand consistency | Needs confirmation from SSGA | |
| Domain configuration | Confirm `ssgaca.com` DNS, SSL, hosting target | Go-live prerequisite | Needs confirmation from SSGA | Currently references `https://ssgaca.com` throughout |
| Production deployment approval | Final "go" from authorized SSGA representative | Launch authorization | Needs confirmation from SSGA | |
| Post-launch monitoring plan | Who monitors forms, analytics, uptime for first 2 weeks | Operational readiness | Needs confirmation from SSGA | |

---

## Quick Client Checklist (Highest Priority)

*Complete these first to unblock launch:*

1. [ ] **Privacy Policy, Terms & Conditions, Disclaimer, Cookie Policy** — Legal pages do not exist; required for compliance
2. [ ] **Real Client Testimonials** — Current 5 testimonials are fake placeholders; must be replaced with approved client quotes
3. [ ] **Google Search Console Verification Code** — Placeholder in `app/layout.js:162` and `app/page.js:48`
4. [ ] **Contact Form Backend** — No API handler exists; need SMTP/email service + recipient email(s)
5. [ ] **Social Media URLs** — All footer/social links are "#" placeholders; need real LinkedIn, Twitter, Facebook, YouTube URLs
6. [ ] **WhatsApp Business Number / WATI Config** — If WhatsApp integration desired
7. [ ] **Team LinkedIn URLs** — All 3 partners have "#" placeholder LinkedIn links
8. [ ] **Industry-Specific Images** — All 8 industries use same placeholder image
9. [ ] **Blog Content** — Current blog posts are unrelated placeholder content (gaming/movies/tech)
10. [ ] **Official Company Name Clarification** — "SSGA CAs" vs "Sahil Goyal & Co" used interchangeably
11. [ ] **Business Hours** — Not displayed anywhere
12. [ ] **Professional Registration Numbers** — ICAI Firm Reg No, GSTIN, PAN for credibility
13. [ ] **Google Analytics / GTM Setup** — Not implemented
14. [ ] **Custom OG/Social Share Images** — Currently using logo only (1200x630 branded images needed)
15. [ ] **Final Content Review** — All page copy, service descriptions, team bios, FAQ answers

---

*Document generated from codebase inspection on $(date). Update status columns as items are resolved.*