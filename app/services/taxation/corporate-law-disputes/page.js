
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Corporate Law Disputes | SSGA CAs",
    description: "Expert advisory and representation in corporate law disputes - shareholder/director disputes, governance issues, NCLT/NCLAT representation, mediation and settlement.",
    keywords: ["Corporate Law Disputes", "Shareholder Disputes", "Director Disputes", "NCLT", "NCLAT", "Corporate Governance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/taxation/corporate-law-disputes", siteName: "SSGA CAs", title: "Corporate Law Disputes | SSGA CAs", description: "Expert advisory and representation in corporate law disputes.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Corporate Law Disputes | SSGA CAs", description: "Expert advisory and representation in corporate law disputes.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Corporate Tax Filing", href: "/services/taxation/corporate-tax-filing" },
    { name: "Income Tax Litigation", href: "/services/taxation/income-tax-litigation" },
    { name: "Personal Tax Filing", href: "/services/taxation/personal-tax-filing" },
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
    { id: 1, question: "What types of corporate disputes do you handle?", answer: "We handle shareholder disputes, director disputes, governance conflicts, oppression & mismanagement cases, class action suits, and disputes arising from mergers, acquisitions, and restructuring." },
    { id: 2, question: "What is the role of NCLT/NCLAT in corporate disputes?", answer: "NCLT (National Company Law Tribunal) is the primary adjudicating authority for corporate disputes under the Companies Act. NCLAT is the appellate tribunal. We represent clients at both levels." },
    { id: 3, question: "Can you help with shareholder agreements?", answer: "Yes, we assist in drafting, reviewing, and enforcing shareholder agreements, including drag-along/tag-along rights, pre-emption rights, dispute resolution mechanisms, and exit provisions." },
    { id: 4, question: "What is oppression and mismanagement?", answer: "Under Section 241-242 of the Companies Act, members can petition NCLT if company affairs are conducted in a manner prejudicial to public interest or oppressive to members. We represent petitioners and respondents." },
    { id: 5, question: "Do you handle director disqualification matters?", answer: "Yes, we advise on director disqualification under Section 164, represent directors in disqualification proceedings, and assist with compounding and rectification." },
    { id: 6, question: "Can disputes be resolved without litigation?", answer: "Absolutely. We prioritize mediation, negotiation, and settlement to resolve disputes efficiently. Many corporate disputes are resolved through structured negotiation or arbitration." },
    { id: 7, question: "What about related party transaction disputes?", answer: "We handle disputes arising from related party transactions, including valuation challenges, approval process compliance, and arm's length pricing issues." },
    { id: 8, question: "How do you approach corporate dispute resolution?", answer: "We follow a strategic approach: legal assessment, risk evaluation, strategy formulation, negotiation/mediation, and if necessary, aggressive representation in tribunals and courts." },
]

export default function CorporateLawDisputesPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Corporate Law Disputes">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Corporate Law Disputes</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Expert advisory and representation in corporate disputes - governance, shareholders, directors, compliance matters.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Corporate Law Disputes"
                        mainTitle="Corporate Law Disputes"
                        mainDescription="We provide expert advisory and representation in Corporate Law Disputes, helping businesses resolve conflicts related to governance, shareholders, directors, and compliance matters. Our team ensures that disputes are managed efficiently while minimizing disruption to operations."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Handling shareholder and director disputes",
                            "Resolution of conflicts arising from corporate governance issues",
                            "Advisory on compliance and regulatory matters under the Companies Act",
                            "Representation before NCLT, NCLAT, and other tribunals",
                            "Support in mediation, negotiation, and settlement processes",
                        ]}
                        whyChoose={[
                            "Experienced professionals well-versed in corporate laws and regulations",
                            "Practical solutions tailored to business objectives",
                            "Strong representation and proactive dispute management",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Resolve Corporate Disputes Effectively"
                        ctaSubtitle="By leveraging our expertise, companies can resolve disputes effectively, ensure compliance, and maintain smooth corporate operations."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Taxation & Litigation Services"
                        currentSlug="corporate-law-disputes"
                        currentCategoryHref="/services/taxation"
                    />
                </div>
            </Layout>
        </>
    )
}