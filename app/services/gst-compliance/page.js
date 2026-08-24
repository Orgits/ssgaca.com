import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "GST Compliance Services | SSGA CAs",
    description: "Complete GST solutions including registration, return filing, ITC reconciliation, litigation, appeals, refunds, and representation before GST authorities.",
    keywords: ["GST Compliance", "GST Registration", "GST Return Filing", "ITC Reconciliation", "GST Litigation", "GST Refunds", "GST Audit"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/gst-compliance", siteName: "SSGA CAs", title: "GST Compliance Services | SSGA CAs", description: "Complete GST solutions including registration, returns, litigation, appeals, and ITC reconciliation.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "GST Compliance Services | SSGA CAs", description: "Complete GST solutions including registration, returns, litigation, appeals, and ITC reconciliation.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("gst-compliance")
const relatedCategories = getRelatedCategories("/services/gst-compliance")

const faqs = [
    { id: 1, question: "What GST services do you provide?", answer: "GST registration, return filing (GSTR-1, GSTR-3B, GSTR-9), ITC reconciliation, e-invoicing, e-way bills, advisory, refunds, and litigation support." },
    { id: 2, question: "Do you handle GST litigation?", answer: "Yes, we handle show cause notices, appeals, tribunal proceedings, audits, investigations, and search & seizure cases." },
    { id: 3, question: "What is ITC reconciliation?", answer: "Matching purchase data with GSTR-2A/2B to avoid ITC loss and ensure accurate credit claims." },
    { id: 4, question: "Can you help with GST refunds?", answer: "Yes, we assist with export/LUT refunds, inverted duty structure refunds, and excess tax paid refunds." },
]

export default function GSTCompliancePage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="GST Compliance">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">GST Compliance</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Complete GST solutions covering registration, return filing, ITC reconciliation, litigation, refunds, and representation before authorities.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="GST Compliance"
                        mainTitle="GST Compliance"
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
                        ]}
                        whyChoose={[
                            "Team of GST experts and Chartered Accountants with in-depth knowledge",
                            "Proactive compliance monitoring to avoid last-minute issues",
                            "Expertise across multiple industries – manufacturing, trading, IT, real estate, and services",
                            "Seamless integration with your accounting systems for accurate filings",
                            "End-to-end support from registration to litigation",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Stay GST Compliant with Expert Support"
                        ctaSubtitle="From registration to litigation, our GST experts handle it all. Avoid penalties, optimize ITC, and ensure timely compliance. Contact us today."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="GST Compliance Services"
                    
                        currentSlug="gst-compliance"
                        currentCategoryHref="/services/gst-compliance"/>
                </div>
            </Layout>
        </>
    )
}