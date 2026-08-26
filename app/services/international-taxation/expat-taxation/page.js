
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Expat Taxation Services | SSGA CAs",
    description: "Specialized expat taxation services - income tax filing for expatriates, tax exemptions & deductions, foreign tax credits, FEMA/RBI compliance, relocation structuring, and dispute representation.",
    keywords: ["Expat Taxation", "Expatriate Tax", "Foreign Tax Credit", "Relocation Tax", "NRI Tax", "FEMA Compliance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/international-taxation/expat-taxation", siteName: "SSGA CAs", title: "Expat Taxation Services | SSGA CAs", description: "Specialized expat taxation services for individuals working abroad or relocating to India.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Expat Taxation Services | SSGA CAs", description: "Specialized expat taxation services for individuals working abroad or relocating to India.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Cross-Border Taxation", href: "/services/international-taxation/cross-border-taxation" },
    { name: "Transfer Pricing", href: "/services/international-taxation/transfer-pricing" },
    { name: "DTAA Advisory", href: "/services/international-taxation/dtaa" },
    { name: "Foreign Investment Compliance", href: "/services/international-taxation/foreign-investment-compliance" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "Who is considered an expatriate for tax purposes?", answer: "An expatriate is an individual living and working in a country other than their country of citizenship. In India, expatriates include foreign nationals working in India and Indian citizens working abroad." },
    { id: 2, question: "What tax services do you provide for expatriates?", answer: "We provide income tax filing, tax planning, residential status assessment, exemption/deduction optimization, foreign tax credit claims, FEMA/RBI compliance, relocation structuring, and dispute representation." },
    { id: 3, question: "How is residential status determined for expatriates?", answer: "Residential status is determined based on physical presence in India during the financial year and preceding years. It determines taxability of global income vs. Indian income only." },
    { id: 4, question: "Can expatriates claim foreign tax credits?", answer: "Yes, resident expatriates can claim foreign tax credits for taxes paid abroad on income that is also taxable in India, subject to DTAA provisions and domestic law conditions." },
    { id: 5, question: "What are the tax implications of relocation?", answer: "Relocation involves tax considerations for salary structuring, allowances, perquisites, stock options, social security, and double taxation. We help structure compensation packages for tax efficiency." },
    { id: 6, question: "Do you handle social security agreements?", answer: "Yes, we advise on Social Security Agreements (SSAs) India has with various countries, which can exempt expatriates from Indian PF contributions under certain conditions." },
    { id: 7, question: "What is the filing deadline for expatriates?", answer: "The due date for filing ITR for expatriates is typically July 31 of the assessment year (or October 31 if audit is required). We ensure timely compliance." },
    { id: 8, question: "Can you assist with tax equalization policies?", answer: "Yes, we work with multinational companies to design and implement tax equalization and tax protection policies for their internationally mobile employees." },
]

export default function ExpatTaxationPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Expat Taxation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Expat Taxation</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Specialized tax services for expatriates in India and Indians working overseas.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Expat Taxation"
                        mainTitle="Expat Taxation"
                        mainDescription="We provide specialized Expat Taxation services for individuals working abroad or relocating to India. Our advisory ensures compliance with Indian and foreign tax laws while optimizing tax efficiency."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Income tax filing and advisory for expatriates in India and Indians working overseas",
                            "Guidance on claiming tax exemptions, deductions, and foreign tax credits",
                            "Structuring relocation, compensation, and benefits packages to minimize tax liability",
                            "Compliance with FEMA and RBI regulations on foreign remittances and repatriation",
                            "Representation before Indian tax authorities in case of notices or disputes",
                        ]}
                        whyChoose={[
                            "Experienced professionals with deep understanding of global taxation rules",
                            "Practical, tailored solutions for expatriates and multinational employees",
                            "End-to-end support from planning and filing to dispute resolution",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Stay Compliant Across Borders"
                        ctaSubtitle="With our Expat Taxation services, expatriates and international assignees can stay compliant, reduce tax exposure, and manage their cross-border finances efficiently."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="International Taxation Services"
                        currentSlug="expat-taxation"
                        currentCategoryHref="/services/international-taxation"
                    />
                </div>
            </Layout>
        </>
    )
}