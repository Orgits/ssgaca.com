import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Resident Director Services | SSGA CAs",
    description: "Resident Director services for foreign companies entering India — qualified resident director appointment (182+ days stay), statutory compliance, board meeting support, ROC liaison, corporate governance oversight.",
    keywords: ["Resident Director", "Foreign Company India", "Companies Act 2013", "182 Days Stay", "Board Meetings", "ROC Compliance", "India Entry"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/resident-director-services", siteName: "SSGA CAs", title: "Resident Director Services | SSGA CAs", description: "Qualified Resident Director for foreign companies incorporating in India.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Resident Director Services | SSGA CAs", description: "Qualified Resident Director for foreign companies incorporating in India.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("resident-director-services")
const relatedCategories = getRelatedCategories("/services/business-infrastructure")

const faqs = [
    { id: 1, question: "Why is a Resident Director required?", answer: "Companies Act, 2013 mandates at least one director who has stayed in India for 182+ days in the previous calendar year." },
    { id: 2, question: "Can a foreign national be a Resident Director?", answer: "Yes, if they meet the 182-day stay requirement in India." },
    { id: 3, question: "What does the Resident Director do?", answer: "Signs forms/resolutions, attends board meetings, liaises with authorities, and ensures corporate governance oversight." },
    { id: 4, question: "Is confidentiality maintained?", answer: "Yes, complete confidentiality and professionalism in handling company affairs." },
]

export default function ResidentDirectorServicesPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Resident Director Services">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Resident Director Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Meet the mandatory Resident Director requirement for foreign companies in India.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Resident Director Services"
                        mainTitle="Resident Director Services"
                        mainDescription="According to the Companies Act, 2013, every company incorporated in India must have at least one Resident Director — a person who has stayed in India for a minimum of 182 days during the previous calendar year. For foreign companies and startups entering India, fulfilling this requirement can be challenging. At SSGA CAs, we provide Resident Director Services to ensure smooth company incorporation and ongoing compliance."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Appointing a qualified Resident Director in compliance with Indian laws",
                            "Ensuring statutory compliance with ROC and regulatory authorities",
                            "Maintaining confidentiality & integrity of company affairs",
                            "Support in Board Meetings & Filings – Signing necessary forms, resolutions, and documents",
                            "Liaison with Authorities – Assisting in communication with banks, ROC, and government bodies",
                            "Corporate Governance Oversight – Ensuring the company operates within legal frameworks",
                        ]}
                        whyChoose={[
                            "Experienced panel of professionals available as Resident Directors",
                            "Complete confidentiality and professionalism in handling company matters",
                            "Support not just for incorporation, but also for ongoing compliance and governance",
                            "One-stop solution covering company formation, taxation, FEMA, and compliance for foreign businesses",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Enter India Market with Compliance Confidence"
                        ctaSubtitle="Qualified Resident Directors, full statutory compliance, and ongoing governance support for your Indian entity."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Business Infrastructure Services"
                    
                        currentSlug="resident-director-services"
                        currentCategoryHref="/services/business-infrastructure"/>
                </div>
            </Layout>
        </>
    )
}