import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Expat Taxation Services | SSGA CAs",
    description: "Specialized Expat Taxation services for individuals working abroad or relocating to India. Compliance with Indian and foreign tax laws while optimizing tax efficiency.",
    keywords: ["Expat Taxation", "Expatriate Tax", "Foreign Tax Credit", "FEMA", "RBI", "Relocation Tax"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/expat-taxation", siteName: "SSGA CAs", title: "Expat Taxation Services | SSGA CAs", description: "Specialized expat tax services for cross-border compliance.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Expat Taxation Services | SSGA CAs", description: "Specialized expat tax services for cross-border compliance.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("expat-taxation")
const relatedCategories = getRelatedCategories("/services/international-taxation")

const faqs = [
    { id: 1, question: "Who needs expat tax services?", answer: "Expatriates in India, Indians working overseas, and multinational employees with cross-border tax obligations." },
    { id: 2, question: "What tax services do you provide for expats?", answer: "Income tax filing, guidance on exemptions and foreign tax credits, relocation structuring, FEMA/RBI compliance, and representation before tax authorities." },
    { id: 3, question: "How does DTAA help expatriates?", answer: "DTAA provides relief from double taxation through exemptions, reduced withholding tax, and foreign tax credits." },
    { id: 4, question: "Do you handle social security agreements?", answer: "Yes, we assist with social security agreements and Certificate of Coverage for international employees." },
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
                        mainDescription="At SSGA CAs, we provide specialized Expat Taxation services for individuals working abroad or relocating to India. Our advisory ensures compliance with Indian and foreign tax laws while optimizing tax efficiency."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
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
                        currentCategoryHref="/services/international-taxation"/>
                </div>
            </Layout>
        </>
    )
}