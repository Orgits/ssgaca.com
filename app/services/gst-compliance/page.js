import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"
import { BreadcrumbSchema, ServiceSchema, FAQSchema, WebPageSchema } from "@/components/seo/StructuredData"

const siblingServices = getSiblingServices("gst-compliance")
const relatedCategories = getRelatedCategories("/services/gst-compliance")

const faqs = [
    { id: 1, question: "What GST services do you provide?", answer: "GST registration, return filing (GSTR-1, GSTR-3B, GSTR-9), ITC reconciliation, e-invoicing, e-way bills, advisory, refunds, and litigation support including representation before the GST Appellate Tribunal (GSTAT)." },
    { id: 2, question: "Do you handle GST litigation?", answer: "Yes, we handle show cause notices, appeals, tribunal proceedings, audits, investigations, and search & seizure cases. We also represent clients before the newly operational GST Appellate Tribunal (GSTAT)." },
    { id: 3, question: "What is ITC reconciliation?", answer: "Matching purchase data with GSTR-2A/2B to avoid ITC loss and ensure accurate credit claims. Regular reconciliation prevents credit leakage and audit issues." },
    { id: 4, question: "Can you help with GST refunds?", answer: "Yes, we assist with export/LUT refunds, inverted duty structure refunds, and excess tax paid refunds, including appeals against refund rejection orders." },
    { id: 5, question: "What is the GST Appellate Tribunal (GSTAT)?", answer: "GSTAT is the dedicated appellate body for GST disputes, operational since February 2026. Appeals must be filed within 3 months under Section 112 with a 20% pre-deposit. We provide full GSTAT representation." },
    { id: 6, question: "How do you handle GST audits and investigations?", answer: "We provide representation during departmental audits, anti-evasion investigations, replies to Section 70 summons, and DGGI inquiries. Our team manages the entire process from notice to resolution." },
]

const serviceData = {
    name: "GST Compliance & Litigation",
    slug: "gst-compliance",
    category: "Tax & GST Litigation, Advisory and Dispute Resolution",
    categorySlug: "taxation",
    image: "/assets/images/services/GST Compliance.png",
    metaTitle: "GST Compliance & Litigation Services | GSTAT Representation — SSGA CAs",
    metaDescription: "End-to-end GST compliance, returns, refunds, and litigation support — including representation before the now-operational GST Appellate Tribunal (GSTAT).",
    h1: "GST Compliance & Litigation Services",
    description: "GST dispute resolution changed in a big way this year: after almost eight years without one, the GST Appellate Tribunal (GSTAT) is finally operational, with the Principal Bench in New Delhi hearing cases since February 2026 and state benches coming online in phases. For any business sitting on an adverse first-appeal order it couldn't previously challenge, that window is open — but it comes with a strict three-month filing clock under Section 112 and a 20% pre-deposit requirement, so timing matters. SSGA CAs handles the full GST lifecycle, from monthly return filing to representation before the GSTAT.",
    sections: [
        {
            heading: "GST Litigation & Dispute Resolution",
            bullets: [
                "Replies to Show Cause Notices under CGST/SGST/IGST",
                "Representation in demand (Sections 73 & 74), scrutiny/audit (Sections 61 & 65), and search-and-seizure (Section 67) proceedings",
                "Personal appearance before GST officers, adjudicating authorities, and appellate forums"
            ]
        },
        {
            heading: "GST Appeals & GSTAT Representation",
            bullets: [
                "Drafting and filing appeals before the Appellate Authority and the GST Appellate Tribunal",
                "Stay applications, recovery matters, and rectification/revision petitions",
                "Handling of remand proceedings and legacy-order appeal filings within the current transitional deadlines"
            ]
        },
        {
            heading: "Audit, Investigation & Enforcement Support",
            bullets: [
                "Representation during departmental audits and anti-evasion investigations",
                "Replies to Section 70 summons and DGGI inquiries",
                "Reconciliation of GSTR-1, GSTR-3B, and GSTR-2A/2B mismatches"
            ]
        },
        {
            heading: "Refunds & Input Tax Credit",
            bullets: [
                "ITC reversal, blocked-credit, and eligibility disputes",
                "Export/LUT and inverted-duty-structure refund claims",
                "Appeals against refund rejection orders"
            ]
        },
        {
            heading: "Routine GST Compliance",
            bullets: [
                "GST registration, amendments, and return filing (GSTR-1, GSTR-3B, GSTR-9)",
                "ITC reconciliation against GSTR-2A/2B to prevent credit loss",
                "E-invoicing and e-way bill compliance",
                "GST structuring advisory to minimize tax leakage"
            ]
        }
    ],
    whyChoose: [
        "Team of GST experts and Chartered Accountants with in-depth knowledge of the new GSTAT framework",
        "Proactive compliance monitoring to avoid last-minute issues",
        "Expertise across multiple industries — manufacturing, trading, IT, real estate, and services",
        "Seamless integration with your accounting systems for accurate filings",
        "End-to-end support from registration to GSTAT representation",
    ],
    ctaText: "Talk to our GST compliance & litigation team →",
    ctaTitle: "Stay GST Compliant with Expert Support",
    ctaSubtitle: "From registration to GSTAT representation, our GST experts handle it all. Avoid penalties, optimize ITC, and ensure timely compliance. Contact us today.",
    ctaHref: "/contact",
}

const breadcrumbs = [
    { name: 'Home', url: 'https://ssgacas.com' },
    { name: 'Services', url: 'https://ssgacas.com/services' },
    { name: 'Tax & GST Litigation, Advisory and Dispute Resolution', url: 'https://ssgacas.com/services/taxation' },
    { name: 'GST Compliance & Litigation', url: 'https://ssgacas.com/services/gst-compliance' },
]

export const metadata = {
    title: serviceData.metaTitle,
    description: serviceData.metaDescription,
    keywords: ["GST Compliance", "GST Registration", "GST Return Filing", "ITC Reconciliation", "GST Litigation", "GST Refunds", "GST Audit", "GSTAT", "GST Appellate Tribunal"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/gst-compliance", siteName: "SSGA CAs", title: serviceData.metaTitle, description: serviceData.metaDescription, images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: serviceData.metaTitle, description: serviceData.metaDescription, images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function GSTCompliancePage() {
    return (
        <>
            <BreadcrumbSchema breadcrumbs={breadcrumbs} />
            <ServiceSchema service={serviceData} category={serviceData.category} />
            <WebPageSchema
                name={`${serviceData.name} | SSGA CAs`}
                description={serviceData.metaDescription}
                url="https://ssgacas.com/services/gst-compliance"
                image="https://ssgacas.com/assets/images/services/GST Compliance.png"
                author="SSGA CAs"
            />
            <FAQSchema faqs={faqs} />
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="GST Compliance & Litigation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">{serviceData.h1}</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Complete GST solutions covering registration, return filing, ITC reconciliation, litigation, refunds, and representation before authorities including GSTAT.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="GST Compliance & Litigation"
                        mainTitle="GST Compliance & Litigation"
                        mainDescription="The Goods and Services Tax (GST) regime has transformed the way businesses in India operate. With frequent changes in rules, multiple return filings, and strict deadlines, ensuring accurate GST compliance is crucial for avoiding penalties and maintaining smooth operations. At SSGA CAs, we provide end-to-end GST compliance services to simplify tax management for your business."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "GST Registration & Amendments – Assistance in obtaining and updating GSTIN",
                            "GST Return Filing – Timely filing of GSTR-1, GSTR-3B, GSTR-9, and other returns",
                            "Input Tax Credit (ITC) Reconciliation – Matching purchase data with GSTR-2A/2B to avoid ITC loss",
                            "E-Invoicing & E-Way Bill Compliance – Ensuring error-free generation and reporting",
                            "GST Advisory & Tax Planning – Structuring transactions to minimize GST impact",
                            "GST Refunds – Assistance with refund claims on exports, inverted duty, or excess tax paid",
                            "Representation before GST Authorities – Handling assessments, audits, and notices",
                            "GST Appellate Tribunal (GSTAT) Representation – Full support for appeals under the new tribunal framework",
                        ]}
                        whyChoose={[
                            "Team of GST experts and Chartered Accountants with in-depth knowledge of the new GSTAT framework",
                            "Proactive compliance monitoring to avoid last-minute issues",
                            "Expertise across multiple industries — manufacturing, trading, IT, real estate, and services",
                            "Seamless integration with your accounting systems for accurate filings",
                            "End-to-end support from registration to GSTAT representation",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Stay GST Compliant with Expert Support"
                        ctaSubtitle="From registration to GSTAT representation, our GST experts handle it all. Avoid penalties, optimize ITC, and ensure timely compliance. Contact us today."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Tax & GST Litigation, Advisory and Dispute Resolution"
                        currentSlug="gst-compliance"
                        currentCategoryHref="/services/taxation"
                    />
                </div>
            </Layout>
        </>
    )
}