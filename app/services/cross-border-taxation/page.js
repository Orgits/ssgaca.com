import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Cross-Border Taxation Services | SSGA CAs",
    description: "Expert advisory on Cross-Border Taxation to help businesses and individuals navigate complex international tax rules. Compliance and tax efficiency for global transactions.",
    keywords: ["Cross-Border Taxation", "International Tax", "FEMA", "RBI", "Foreign Tax Credit", "Treaty Benefits"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/cross-border-taxation", siteName: "SSGA CAs", title: "Cross-Border Taxation Services | SSGA CAs", description: "Expert cross-border tax advisory for global operations.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Cross-Border Taxation Services | SSGA CAs", description: "Expert cross-border tax advisory for global operations.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("cross-border-taxation")
const relatedCategories = getRelatedCategories("/services/international-taxation")

const faqs = [
    { id: 1, question: "What is cross-border taxation?", answer: "Cross-border taxation deals with tax implications of international transactions, foreign income, investments, and remittances." },
    { id: 2, question: "How do you help with FEMA/RBI compliance?", answer: "We provide guidance on compliance with FEMA, RBI, and Indian tax regulations for cross-border transactions." },
    { id: 3, question: "Can you assist with foreign tax credits?", answer: "Yes, we help claim foreign tax credits and treaty benefits for taxes paid overseas." },
    { id: 4, question: "What transactions do you cover?", answer: "We cover royalty income, service fees, FDI repatriation, cross-border investments, and more." },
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
                        mainDescription="At SSGA CAs, we provide expert advisory on Cross-Border Taxation to help businesses and individuals navigate complex international tax rules. Our services ensure compliance while optimizing tax efficiency for global transactions and operations."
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
                        currentCategoryHref="/services/international-taxation"/>
                </div>
            </Layout>
        </>
    )
}