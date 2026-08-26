import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Personal Tax Filing Services | SSGA CAs",
    description: "Personal income tax filing for salaried, self-employed, and investors. Tax planning, capital gains advisory, foreign income & DTAA relief, TDS reconciliation, advance tax & refunds.",
    keywords: ["Personal Tax Filing", "ITR Filing", "Tax Planning", "Capital Gains", "DTAA Relief", "TDS Reconciliation"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/personal-tax-filing", siteName: "SSGA CAs", title: "Personal Tax Filing Services | SSGA CAs", description: "Personal income tax filing for salaried, self-employed, and investors.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Personal Tax Filing Services | SSGA CAs", description: "Personal income tax filing for salaried, self-employed, and investors.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("personal-tax-filing")
const relatedCategories = getRelatedCategories("/services/taxation")

const faqs = [
    { id: 1, question: "Who should file personal tax returns?", answer: "Salaried individuals, self-employed professionals, and investors with income above the basic exemption limit." },
    { id: 2, question: "What deductions can I claim?", answer: "Section 80C, 80D, HRA, LTA, standard deduction, and other eligible deductions based on your income sources." },
    { id: 3, question: "Do you handle capital gains?", answer: "Yes, we provide advisory on sale of shares, mutual funds, and property for capital gains optimization." },
    { id: 4, question: "Can you help with tax notices?", answer: "Yes, we assist in handling tax notices, scrutiny, and assessments." },
]

export default function PersonalTaxFilingPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Personal Tax Filing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Personal Tax Filing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Simple, accurate, and stress-free personal tax filing with maximum tax savings and full compliance.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Personal Tax Filing"
                        mainTitle="Personal Tax Filing"
                        mainDescription="Filing income tax returns can be confusing with ever-changing rules, deductions, and compliance requirements. At SSGA CAs, we make personal tax filing simple, accurate, and stress-free. Whether you are a salaried individual, self-employed professional, or investor, our experts ensure maximum tax savings while keeping you fully compliant."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Filing of ITR for Salaried, Self-Employed, and Investors",
                            "Computation of Income from salary, house property, capital gains, business/profession, and other sources",
                            "Tax Planning & Optimization — Claim deductions under 80C, 80D, HRA, LTA, etc.",
                            "Capital Gains Advisory — Guidance on sale of shares, mutual funds, and property",
                            "Foreign Income & DTAA Relief — Tax compliance for NRIs and residents with overseas income",
                            "TDS Reconciliation — Verification of Form 16/26AS and rectification of mismatches",
                            "Advance Tax & Refunds — Assistance with tax liability computation and refund claims",
                        ]}
                        whyChoose={[
                            "Experienced Chartered Accountants with deep tax expertise",
                            "Personalized guidance for each taxpayer's unique situation",
                            "Hassle-free filing with quick turnaround",
                            "Assistance in handling tax notices, scrutiny, and assessments",
                            "Reliable advisory for NRIs, senior citizens, and high-net-worth individuals",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Simplify Your Personal Tax Filing"
                        ctaSubtitle="Claim eligible deductions, get faster refunds, and maintain a clean tax record. Our experts handle everything from computation to filing."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Taxation & Litigation Services"
                    
                        currentSlug="personal-tax-filing"
                        currentCategoryHref="/services/taxation"/>
                </div>
            </Layout>
        </>
    )
}