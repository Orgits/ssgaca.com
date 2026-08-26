
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Cross-Border Taxation Services | SSGA CAs",
    description: "Expert advisory on cross-border taxation - foreign income taxation, FEMA/RBI compliance, tax-efficient structuring, foreign tax credits, treaty benefits, and dispute representation.",
    keywords: ["Cross-Border Taxation", "International Tax", "FEMA Compliance", "RBI Regulations", "Foreign Tax Credit", "Tax Treaty"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/international-taxation/cross-border-taxation", siteName: "SSGA CAs", title: "Cross-Border Taxation Services | SSGA CAs", description: "Expert advisory on cross-border taxation for global transactions and operations.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Cross-Border Taxation Services | SSGA CAs", description: "Expert advisory on cross-border taxation for global transactions and operations.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Transfer Pricing", href: "/services/international-taxation/transfer-pricing" },
    { name: "DTAA Advisory", href: "/services/international-taxation/dtaa" },
    { name: "Expat Taxation", href: "/services/international-taxation/expat-taxation" },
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
    { id: 1, question: "What is cross-border taxation?", answer: "Cross-border taxation deals with tax implications of international transactions, foreign income, investments, and operations. It involves Indian tax laws, foreign tax laws, tax treaties (DTAAs), and international regulations." },
    { id: 2, question: "What services do you provide for cross-border transactions?", answer: "We provide advisory on taxation of foreign income/investments, FEMA/RBI compliance, tax-efficient structuring, foreign tax credits, treaty benefits, and representation in cross-border tax disputes." },
    { id: 3, question: "How do DTAAs help in cross-border taxation?", answer: "Double Taxation Avoidance Agreements (DTAAs) prevent income from being taxed twice in two countries. They provide reduced withholding tax rates, tax credits, and exemption mechanisms for cross-border income." },
    { id: 4, question: "What is FEMA compliance?", answer: "FEMA (Foreign Exchange Management Act) regulates cross-border transactions, foreign investments, and remittances. Compliance includes approvals, reporting, and adherence to sectoral caps and conditions." },
    { id: 5, question: "Can you help with foreign tax credit claims?", answer: "Yes, we assist in claiming foreign tax credits under Indian tax laws and relevant DTAAs to avoid double taxation on the same income." },
    { id: 6, question: "Do you advise on inbound and outbound investments?", answer: "Yes, we provide tax and regulatory advisory for both inbound (foreign investment into India) and outbound (Indian investment abroad) transactions." },
    { id: 7, question: "What is the role of transfer pricing in cross-border taxation?", answer: "Transfer pricing ensures that cross-border related-party transactions are priced at arm's length. It's a critical compliance area for multinational enterprises with international transactions." },
    { id: 8, question: "How do you handle cross-border tax disputes?", answer: "We provide representation before Indian tax authorities, assistance with advance rulings, mutual agreement procedures (MAP) under DTAAs, and appellate representation." },
]

export default function CrossBorderTaxationPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Cross-Border Taxation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Cross-Border Taxation</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Navigate complex international tax rules with compliance and tax efficiency for global operations.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Cross-Border Taxation"
                        mainTitle="Cross-Border Taxation"
                        mainDescription="We provide expert advisory on Cross-Border Taxation to help businesses and individuals navigate complex international tax rules. Our services ensure compliance while optimizing tax efficiency for global transactions and operations."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Advisory on taxation of foreign income, investments, and remittances",
                            "Guidance on compliance with FEMA, RBI, and Indian tax regulations",
                            "Structuring cross-border transactions to minimize tax exposure",
                            "Assistance with foreign tax credits and treaty benefits",
                            "Representation before tax authorities in cross-border disputes",
                        ]}
                        whyChoose={[
                            "Experienced professionals with expertise in international taxation and compliance",
                            "Practical, tailored solutions to optimize tax outcomes",
                            "End-to-end support for global business operations",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Manage Global Tax Obligations with Confidence"
                        ctaSubtitle="With our Cross-Border Taxation services, clients can confidently manage international tax obligations, mitigate risks, and achieve strategic business goals."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="International Taxation Services"
                        currentSlug="cross-border-taxation"
                        currentCategoryHref="/services/international-taxation"
                    />
                </div>
            </Layout>
        </>
    )
}