
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Personal Tax Filing Services | SSGA CAs",
    description: "Personal income tax filing for salaried, self-employed, and investors. Tax planning, capital gains advisory, foreign income & DTAA relief, TDS reconciliation, advance tax & refunds.",
    keywords: ["Personal Tax Filing", "ITR Filing", "Tax Planning", "Capital Gains", "DTAA Relief", "TDS Reconciliation"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/taxation/personal-tax-filing", siteName: "SSGA CAs", title: "Personal Tax Filing Services | SSGA CAs", description: "Personal income tax filing for salaried, self-employed, and investors.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Personal Tax Filing Services | SSGA CAs", description: "Personal income tax filing for salaried, self-employed, and investors.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Corporate Tax Filing", href: "/services/taxation/corporate-tax-filing" },
    { name: "Income Tax Litigation", href: "/services/taxation/income-tax-litigation" },
    { name: "Corporate Law Disputes", href: "/services/taxation/corporate-law-disputes" },
]

const relatedCategories = [
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "Who needs to file personal income tax returns?", answer: "Individuals with total income exceeding the basic exemption limit (₹2.5 lakh for below 60 years, ₹3 lakh for 60-80 years, ₹5 lakh for above 80 years) must file ITR. Certain conditions also mandate filing regardless of income level." },
    { id: 2, question: "Which ITR form should I use?", answer: "ITR-1 (Sahaj) for salaried with income up to ₹50 lakh; ITR-2 for individuals/HUFs without business income; ITR-3 for business/professional income; ITR-4 (Sugam) for presumptive taxation. We help determine the correct form." },
    { id: 3, question: "What deductions can I claim?", answer: "Common deductions: Section 80C (up to ₹1.5 lakh - PPF, ELSS, LIC, tuition), 80D (health insurance), 80E (education loan interest), 80G (donations), HRA, LTA, standard deduction (₹50,000), and more based on eligibility." },
    { id: 4, question: "How are capital gains taxed?", answer: "Short-term capital gains (STCG) on equity (held <12 months) at 15%; long-term (LTCG) above ₹1 lakh at 10%. For property: STCG (<24 months) at slab rates; LTCG (≥24 months) at 20% with indexation." },
    { id: 5, question: "Can you help with TDS mismatches in Form 26AS?", answer: "Yes, we perform TDS reconciliation with Form 16/26AS/AIS, identify mismatches, and assist in rectification through employer/deductor or tax authority channels." },
    { id: 6, question: "What about foreign income for residents?", answer: "Resident Indians are taxed on global income. We assist with foreign income reporting, DTAA relief claims, foreign tax credits, and compliance with FEMA/RBI for foreign assets (Schedule FA, Form 67)." },
    { id: 7, question: "Do you handle tax notices and scrutiny?", answer: "Yes, we provide assistance in responding to tax notices, scrutiny assessments, survey proceedings, and represent clients before tax authorities for personal tax matters." },
    { id: 8, question: "When is the filing deadline?", answer: "Due date is July 31 of assessment year for non-audit cases (October 31 for audit cases). Belated returns can be filed until December 31 with late fee. We ensure timely compliance." },
]

export default function PersonalTaxFilingPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Personal Tax Filing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Personal Tax Filing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Simple, accurate, and stress-free personal tax filing with maximum tax savings and full compliance.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Personal Tax Filing"
                        mainTitle="Personal Tax Filing"
                        mainDescription="Filing income tax returns can be confusing with ever-changing rules, deductions, and compliance requirements. We make personal tax filing simple, accurate, and stress-free. Whether you are a salaried individual, self-employed professional, or investor, our experts ensure maximum tax savings while keeping you fully compliant."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Filing of ITR for Salaried, Self-Employed, and Investors",
                            "Computation of Income from salary, house property, capital gains, business/profession, and other sources",
                            "Tax Planning & Optimization — Claim deductions under 80C, 80D, HRA, LTA, etc.",
                            "Capital Gains Advisory — Guidance on sale of shares, mutual funds, and property",
                            "Foreign Income & DTAA Relief — Tax compliance for NRIs and residents with overseas income",
                            "TDS Reconciliation — Verification of Form 16/26AS and rectification of mismatches",
                            "Advance Tax & Refunds — Assistance with tax liability computation and refund claims",
                        ]}
                        whyChoose={[
                            "Experienced Chartered Accountants with deep tax expertise",
                            "Personalized guidance for each taxpayer's unique situation",
                            "Hassle-free filing with quick turnaround",
                            "Assistance in handling tax notices, scrutiny, and assessments",
                            "Reliable advisory for NRIs, senior citizens, and high-net-worth individuals",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Simplify Your Personal Tax Filing"
                        ctaSubtitle="Claim eligible deductions, get faster refunds, and maintain a clean tax record. Our experts handle everything from computation to filing."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Taxation & Litigation Services"
                        currentSlug="personal-tax-filing"
                        currentCategoryHref="/services/taxation"
                    />
                </div>
            </Layout>
        </>
    )
}