import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Property Taxation for NRIs | SSGA CAs",
    description: "Complete property taxation services for NRIs — rental income computation, capital gains (STCG/LTCG), Section 54/54EC/54F reinvestment, repatriation, Form 15CA/15CB.",
    keywords: ["NRI Property Tax", "Rental Income", "Capital Gains", "Section 54", "Section 54EC", "Repatriation", "Form 15CA", "Form 15CB"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/property-taxation-for-nris", siteName: "SSGA CAs", title: "Property Taxation for NRIs | SSGA CAs", description: "Complete property taxation services for NRIs with compliance and tax efficiency.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Property Taxation for NRIs | SSGA CAs", description: "Complete property taxation services for NRIs with compliance and tax efficiency.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("property-taxation-for-nris")
const relatedCategories = getRelatedCategories("/services/nri-services")

const faqs = [
    { id: 1, question: "How is rental income taxed for NRIs?", answer: "Rental income is taxable in India at applicable slab rates with standard deduction of 30%, municipal taxes, and home loan interest allowed." },
    { id: 2, question: "What are capital gains on property sale?", answer: "STCG (within 24 months) at slab rates, LTCG (after 24 months) at 20% with indexation. Section 54/54EC/54F benefits available for reinvestment." },
    { id: 3, question: "Can NRIs repatriate sale proceeds?", answer: "Yes, through NRO accounts after tax clearance with Form 15CA/15CB certification." },
    { id: 4, question: "Is inherited property taxed?", answer: "No tax at inheritance, but capital gains tax applies when the property is sold." },
]

export default function PropertyTaxationForNRIsPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Property Taxation for NRIs">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Property Taxation for NRIs</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Complete property tax compliance and optimization for NRI property investments in India.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Property Taxation for NRIs"
                        mainTitle="Property Taxation for NRIs"
                        mainDescription="Owning property in India is one of the most common forms of investment by NRIs. However, taxation on property income, sale, and repatriation of funds involves complex rules under the Income Tax Act and FEMA regulations. At SSGA CAs, we provide complete property taxation services for NRIs to ensure compliance while optimizing tax efficiency."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Computation of rental income and tax filing",
                            "Guidance on capital gains tax and reinvestment planning (Section 54/54EC/54F)",
                            "Assistance in obtaining Lower/Nil TDS Certificates",
                            "FEMA & RBI compliance for repatriation of funds",
                            "End-to-end documentation (Form 15CA/15CB, TDS compliance, DSC filing)",
                            "Advisory on DTAA benefits to avoid double taxation",
                        ]}
                        whyChoose={[
                            "Specialized expertise in NRI property taxation",
                            "One-stop solution covering income tax + FEMA compliance",
                            "Quick repatriation support with error-free certifications",
                            "Strategic tax planning to minimize liabilities",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Optimize Your NRI Property Investments"
                        ctaSubtitle="Specialized expertise in NRI property taxation. One-stop solution covering income tax + FEMA compliance with quick repatriation support."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="NRI Services"
                    
                        currentSlug="property-taxation-for-nris"
                        currentCategoryHref="/services/nri-services"/>
                </div>
            </Layout>
        </>
    )
}