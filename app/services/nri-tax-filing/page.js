import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "NRI Tax Filing Services | SSGA CAs",
    description: "Simplified NRI tax filing — residential status assessment, income computation, DTAA benefits, ITR-2/3 filing, TDS refund claims, repatriation support.",
    keywords: ["NRI Tax Filing", "NRI ITR", "DTAA Benefits", "TDS Refund", "Repatriation", "Non-Resident Indian Tax"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/nri-tax-filing", siteName: "SSGA CAs", title: "NRI Tax Filing Services | SSGA CAs", description: "Simplified NRI tax filing with maximum refund optimization and full compliance.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "NRI Tax Filing Services | SSGA CAs", description: "Simplified NRI tax filing with maximum refund optimization and full compliance.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("nri-tax-filing")
const relatedCategories = getRelatedCategories("/services/nri-services")

const faqs = [
    { id: 1, question: "Do NRIs need to file tax returns in India?", answer: "Yes, if they earn income in India above ₹2.5 lakh, have capital gains, or wish to claim TDS refund." },
    { id: 2, question: "Which ITR form do NRIs use?", answer: "NRIs typically file ITR-2 or ITR-3 depending on their income sources." },
    { id: 3, question: "Can NRIs claim DTAA benefits?", answer: "Yes, NRIs can claim tax relief under DTAA to avoid double taxation on income earned in India." },
    { id: 4, question: "What income is taxable for NRIs?", answer: "Only income earned or received in India — salary in India, rental income, interest on NRO deposits, capital gains on Indian assets." },
]

export default function NRITaxFilingPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="NRI Tax Filing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">NRI Tax Filing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Simplify NRI tax filing with expert guidance and maximum refund optimization.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="NRI Tax Filing"
                        mainTitle="NRI Tax Filing"
                        mainDescription="Managing taxes from abroad can be complex. At SSGA CAs, we simplify NRI tax filing and ensure full compliance with Indian laws while maximizing benefits available under the Income Tax Act."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Assess your residential status and tax liability",
                            "Compute income & apply eligible deductions",
                            "Optimize tax exposure with DTAA benefits",
                            "File the right ITR (ITR-2/3) on time",
                            "Assist in TDS refund claims & repatriation of funds abroad",
                        ]}
                        whyChoose={[
                            "Expertise in NRI taxation with years of experience",
                            "End-to-end support – from tax planning to compliance",
                            "Hassle-free filing with maximum refund optimization",
                            "Quick turnaround and reliable advisory",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Simplify Your NRI Tax Filing"
                        ctaSubtitle="End-to-end support – from tax planning to compliance. Hassle-free filing with maximum refund optimization."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="NRI Services"
                    
                        currentSlug="nri-tax-filing"
                        currentCategoryHref="/services/nri-services"/>
                </div>
            </Layout>
        </>
    )
}