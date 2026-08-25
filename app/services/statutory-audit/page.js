import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories, getServiceBySlug } from "@/lib/services"
import { BreadcrumbSchema, ServiceSchema, FAQSchema, WebPageSchema } from "@/components/seo/StructuredData"

const service = getServiceBySlug("statutory-audit")
const siblingServices = getSiblingServices("statutory-audit")
const relatedCategories = getRelatedCategories("/services/audit-assurance")

const faqs = [
    { id: 1, question: "What is a statutory audit?", answer: "A statutory audit is a legally required examination of a company's financial statements to ensure they present a true and fair view, in compliance with the Companies Act, 2013 and applicable accounting standards." },
    { id: 2, question: "Who needs a statutory audit?", answer: "All companies registered under the Companies Act, 2013 are required to undergo statutory audit annually, regardless of size or turnover. This includes private limited, public limited, and one-person companies." },
    { id: 3, question: "What does the statutory audit process involve?", answer: "The process involves: 1) Planning & risk assessment, 2) Understanding internal controls, 3) Substantive testing of transactions and balances, 4) Review of financial statement disclosures, 5) Issuing the audit report with opinion." },
    { id: 4, question: "How long does a statutory audit take?", answer: "Timeline varies based on company size and complexity. Typically 4-8 weeks for planning and fieldwork, plus 1-2 weeks for reporting. We provide a detailed timeline during the planning phase based on your specific requirements." },
    { id: 5, question: "What is the difference between statutory and internal audit?", answer: "Statutory audit is legally mandated and focuses on financial statement opinion. Internal audit is voluntary, focuses on risk management and internal controls, and reports to management/audit committee. Both complement each other for robust governance." },
    { id: 6, question: "Do you provide audit services for non-profits?", answer: "Yes, we provide statutory audit services for Section 8 companies, trusts, societies, and other non-profit organizations, including FCRA audit, Form 10B/10BB, and compliance with Income Tax Act requirements for charitable institutions." },
    { id: 7, question: "What happens if audit findings are adverse?", answer: "Adverse findings are communicated to management and the audit committee with specific recommendations. We work collaboratively to address deficiencies, improve controls, and ensure corrective actions are implemented before the next audit cycle." },
    { id: 8, question: "How do I engage SSGA CAs for statutory audit?", answer: "Contact us through our website, call +91 99538 56288, or email info@ssgaca.com. We'll schedule a discovery meeting to understand your requirements, propose a tailored audit plan with timeline and fees, and upon agreement, commence the engagement." },
]

const breadcrumbs = [
    { name: 'Home', url: 'https://ssgacas.com' },
    { name: 'Services', url: 'https://ssgacas.com/services' },
    { name: 'Audit & Assurance Services', url: 'https://ssgacas.com/services/audit-assurance' },
    { name: service?.name || 'Statutory Audit', url: `https://ssgacas.com/services/audit-assurance/${service?.slug || 'statutory-audit'}` },
]

const serviceUrl = `https://ssgacas.com/services/audit-assurance/${service?.slug || 'statutory-audit'}`

export const metadata = {
    title: service?.metaTitle || "Statutory Audit Services | SSGA CAs",
    description: service?.metaDescription || "Independent Statutory Audit services per Companies Act 2013 - financial statement verification, internal controls evaluation, compliance certification, and governance enhancement for companies and LLPs.",
    keywords: ["Statutory Audit", "Companies Act Audit", "Financial Statement Audit", "Internal Controls", "ROC Compliance", "LLP Audit"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { 
        type: "website", 
        locale: "en_IN", 
        url: serviceUrl, 
        siteName: "SSGA CAs", 
        title: service?.metaTitle || "Statutory Audit Services | SSGA CAs", 
        description: service?.metaDescription || "Independent and reliable Statutory Audit services in compliance with Companies Act.", 
        images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] 
    },
    twitter: { card: "summary_large_image", title: service?.metaTitle || "Statutory Audit Services | SSGA CAs", description: service?.metaDescription || "Independent and reliable Statutory Audit services in compliance with Companies Act.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
    alternates: {
        canonical: serviceUrl,
    },
}

export default function StatutoryAuditPage() {
    return (
        <>
            <BreadcrumbSchema breadcrumbs={breadcrumbs} />
            {service && <ServiceSchema service={service} category={service.category} categorySlug="audit-assurance" />}
            <WebPageSchema
                name={`${service?.name || 'Statutory Audit'} | SSGA CAs`}
                description={service?.metaDescription || "Independent Statutory Audit services per Companies Act 2013"}
                url={serviceUrl}
                image={service?.image ? `https://ssgacas.com${service.image}` : undefined}
                author="SSGA CAs"
            />
            {faqs.length > 0 && <FAQSchema faqs={faqs} />}
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle={service?.name || "Statutory Audit"}>
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">{service?.h1 || "Statutory Audit Services"}</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Independent, reliable audit services ensuring compliance with Companies Act and building stakeholder confidence.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle={service?.name || "Statutory Audit"}
                        mainTitle={service?.h1 || "Statutory Audit Services"}
                        mainDescription={service?.description || "At SSGA CAs, we provide independent and reliable Statutory Audit services in compliance with the Companies Act and applicable regulatory requirements. Our audit approach goes beyond ensuring statutory compliance — we focus on enhancing transparency, building stakeholder confidence, and identifying opportunities for better governance."}
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={service?.sections?.[0]?.bullets || [
                            "Examination of financial statements to ensure true and fair presentation",
                            "Compliance check with the provisions of the Companies Act, 2013 and applicable accounting standards",
                            "Evaluation of internal controls and reporting on deficiencies",
                            "Guidance on strengthening accounting and financial reporting systems",
                            "Certification and reporting as per statutory requirements",
                        ]}
                        approaches={[
                            { title: "Internal Audit", href: "/services/audit-assurance/internal-audit", icon: "/assets/images/icons/stragig1.svg", description: "Strengthen internal controls and improve risk management through systematic process audits." },
                            { title: "Forensic Audit", href: "/services/audit-assurance/forensic-audit", icon: "/assets/images/icons/approach1.svg", description: "Specialized fraud investigation and financial irregularity detection with litigation support." },
                        ]}
                        whyChoose={[
                            "Experienced team of CAs, CS, and CPAs with strong technical expertise",
                            "Transparent and systematic audit methodology",
                            "Industry-specific insights to add value beyond compliance",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Ensure Statutory Compliance with Confidence"
                        ctaSubtitle="Our statutory audit services help businesses meet legal obligations while gaining actionable insights to improve efficiency and governance."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Audit & Assurance Services"
                        currentSlug="statutory-audit"
                        currentCategoryHref="/services/audit-assurance"
                    />
                </div>
            </Layout>
        </>
    )
}