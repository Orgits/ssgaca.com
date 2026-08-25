import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"
import { BreadcrumbSchema, ServiceSchema, FAQSchema, WebPageSchema } from "@/components/seo/StructuredData"

const siblingServices = getSiblingServices("company-formation")
const relatedCategories = getRelatedCategories("/services/corporate-compliance")

const faqs = [
    { id: 1, question: "What types of companies can you help form?", answer: "We assist with Private Limited Company, Public Limited Company, One Person Company (OPC), and Section 8 Company (non-profit) formation." },
    { id: 2, question: "How long does company incorporation take?", answer: "Typically 7-15 business days for name approval and MCA incorporation, depending on document readiness and MCA processing times." },
    { id: 3, question: "What documents are required for company formation?", answer: "Identity and address proof of directors/shareholders, DSC, DIN, registered office proof, and other KYC documents. We provide a complete checklist based on your structure." },
    { id: 4, question: "Do you handle post-incorporation compliance?", answer: "Yes, we provide post-incorporation compliance including PAN/TAN/GST registration, first board meeting, statutory registers, and ongoing compliance support." },
    { id: 5, question: "Can foreign nationals be directors?", answer: "Yes, foreign nationals can be directors in Indian companies. They need to obtain DIN and DSC, and at least one director must be a Resident Director (182 days stay in India)." },
    { id: 6, question: "What is the minimum capital requirement?", answer: "There is no minimum paid-up capital requirement for Private Limited Companies under the current Companies Act. You can start with any capital amount." },
    { id: 7, question: "Do you help choose the right business structure?", answer: "Yes, we provide advisory on choosing the right structure (Private Limited, Public Limited, OPC, Section 8, LLP) based on your business goals, ownership, and compliance preferences." },
    { id: 8, question: "What are the ongoing compliance requirements?", answer: "Annual ROC filings (AOC-4, MGT-7), statutory register maintenance, board meetings, AGM, tax filings, and event-based compliances. We offer complete ongoing compliance management." },
]

const serviceData = {
    name: "Company Formation",
    slug: "company-formation",
    category: "Corporate & Secretarial Services",
    categorySlug: "corporate-compliance",
    image: "/assets/images/services/Company Formation.png",
    metaTitle: "Company Incorporation Services India | Pvt Ltd, OPC, Section 8 — SSGA CAs",
    metaDescription: "End-to-end company formation — structure advisory, MCA incorporation, MOA/AOA drafting, and PAN/TAN/GST registration from SSGA CAs.",
    h1: "Company Formation Services",
    description: "Choosing the wrong business structure at incorporation is one of the more expensive mistakes to fix later. SSGA CAs guides founders through structure selection first, then handles the entire incorporation process so the paperwork doesn't hold up launch.",
    sections: [
        {
            heading: "Our company formation services include:",
            bullets: [
                "Advisory on the right structure — Private Limited, Public Limited, Section 8 (non-profit), or One Person Company",
                "Name approval and incorporation filing with the Ministry of Corporate Affairs (MCA)",
                "Drafting of the Memorandum of Association (MOA) and Articles of Association (AOA)",
                "Digital Signature Certificate (DSC) and Director Identification Number (DIN) applications",
                "PAN, TAN, and GST registration support",
                "Post-incorporation compliance advisory so year one starts clean"
            ]
        }
    ],
    whyChoose: [
        "Experienced professionals with in-depth knowledge of Indian corporate laws",
        "Hassle-free and time-bound incorporation process",
        "One-stop support from company setup to ongoing compliance",
    ],
    ctaText: "Start your company incorporation →",
    ctaTitle: "Start Your Business Journey with Confidence",
    ctaSubtitle: "With our Company Formation services, businesses can start their journey with confidence, backed by strong legal and regulatory support.",
    ctaHref: "/contact",
}

const breadcrumbs = [
    { name: 'Home', url: 'https://ssgacas.com' },
    { name: 'Services', url: 'https://ssgacas.com/services' },
    { name: 'Corporate & Secretarial Services', url: 'https://ssgacas.com/services/corporate-compliance' },
    { name: 'Company Formation', url: 'https://ssgacas.com/services/corporate-compliance/company-formation' },
]

export const metadata = {
    title: serviceData.metaTitle,
    description: serviceData.metaDescription,
    keywords: ["Company Formation", "Company Incorporation", "Private Limited Company", "OPC", "Section 8 Company", "MCA Registration"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/corporate-compliance/company-formation", siteName: "SSGA CAs", title: serviceData.metaTitle, description: serviceData.metaDescription, images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: serviceData.metaTitle, description: serviceData.metaDescription, images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function CompanyFormationPage() {
    return (
        <>
            <BreadcrumbSchema breadcrumbs={breadcrumbs} />
            <ServiceSchema service={serviceData} category={serviceData.category} />
            <WebPageSchema
                name={`${serviceData.name} | SSGA CAs`}
                description={serviceData.metaDescription}
                url="https://ssgacas.com/services/corporate-compliance/company-formation"
                image="https://ssgacas.com/assets/images/services/Company Formation.png"
                author="SSGA CAs"
            />
            <FAQSchema faqs={faqs} />
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Company Formation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">{serviceData.h1}</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Establish a strong legal foundation with end-to-end incorporation services.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Company Formation"
                        mainTitle="Company Formation"
                        mainDescription="We offer end-to-end assistance in Company Formation to help entrepreneurs and businesses establish a strong legal foundation in India. We simplify the incorporation process, ensuring compliance with the Companies Act, 2013, and all related regulatory requirements."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Advisory on choosing the right business structure (Private Limited, Public Limited, Section 8, or One Person Company)",
                            "Name approval and incorporation with the Ministry of Corporate Affairs (MCA)",
                            "Drafting and filing of Memorandum of Association (MOA) and Articles of Association (AOA)",
                            "Obtaining Digital Signature Certificates (DSC) and Director Identification Numbers (DIN)",
                            "PAN, TAN, and GST registration support",
                            "Post-incorporation compliance and advisory for smooth operations",
                        ]}
                        whyChoose={[
                            "Experienced professionals with in-depth knowledge of Indian corporate laws",
                            "Hassle-free and time-bound incorporation process",
                            "One-stop support from company setup to ongoing compliance",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Start Your Business Journey with Confidence"
                        ctaSubtitle="With our Company Formation services, businesses can start their journey with confidence, backed by strong legal and regulatory support."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Corporate & Secretarial Services"
                        currentSlug="company-formation"
                        currentCategoryHref="/services/corporate-compliance"
                    />
                </div>
            </Layout>
        </>
    )
}