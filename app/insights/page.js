import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Insights & Knowledge Center | SSGA CAs - Tax, Audit & Compliance Updates",
    description: "Stay informed with SSGA CAs' latest insights on tax updates, transfer pricing, GST, NRI taxation, corporate governance, and virtual CFO services. Expert analysis and regulatory updates.",
    keywords: ["Tax Updates", "Transfer Pricing", "GST Compliance", "NRI Taxation", "Corporate Governance", "Virtual CFO", "Regulatory Updates", "SSGA CAs Insights"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgaca.com/insights",
        siteName: "SSGA CAs",
        title: "Insights & Knowledge Center | SSGA CAs - Tax, Audit & Compliance Updates",
        description: "Stay informed with SSGA CAs' latest insights on tax updates, transfer pricing, GST, NRI taxation, corporate governance, and virtual CFO services.",
        images: [
            {
                url: "/assets/images/logo/ssgaca-logo.svg",
                width: 1200,
                height: 630,
                alt: "SSGA CAs Insights",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Insights & Knowledge Center | SSGA CAs - Tax, Audit & Compliance Updates",
        description: "Stay informed with SSGA CAs' latest insights on tax updates, transfer pricing, GST, NRI taxation, corporate governance, and virtual CFO services.",
        images: ["/assets/images/logo/logo3.webp"],
    },
}

const insights = [
    {
        title: "Union Budget 2024: Key Tax Highlights for Businesses",
        date: "[SSGA TO PROVIDE DATE]",
        category: "Tax Updates",
        href: "/insights/budget-2024-key-highlights",
        excerpt: "A comprehensive analysis of the key tax proposals in the Union Budget 2024 and their impact on corporate taxation, personal tax, and GST compliance.",
        image: "/assets/images/sectionimg/blog2-img.webp"
    },
    {
        title: "Transfer Pricing Documentation: Compliance Requirements & Best Practices",
        date: "[SSGA TO PROVIDE DATE]",
        category: "International Tax",
        href: "/insights/transfer-pricing-documentation",
        excerpt: "Understanding the mandatory documentation requirements for transfer pricing compliance in India and practical tips for maintaining contemporaneous records.",
        image: "/assets/images/sectionimg/blog2-img.webp"
    },
    {
        title: "GST Amnesty Scheme: Opportunity for Taxpayers to Regularize Past Non-Compliance",
        date: "[SSGA TO PROVIDE DATE]",
        category: "GST",
        href: "/insights/gst-amnesty-scheme",
        excerpt: "Overview of the GST amnesty scheme, eligibility criteria, procedural requirements, and strategic considerations for businesses with historical GST issues.",
        image: "/assets/images/sectionimg/blog2-img.webp"
    },
    {
        title: "NRI Tax Filing Simplified: A Complete Guide for FY 2023-24",
        date: "[SSGA TO PROVIDE DATE]",
        category: "NRI Services",
        href: "/insights/nri-tax-filing-guide",
        excerpt: "Step-by-step guide for NRIs on residential status determination, taxable income computation, DTAA benefits, and ITR filing requirements.",
        image: "/assets/images/sectionimg/blog2-img.webp"
    },
    {
        title: "Corporate Governance Best Practices for Private Companies",
        date: "[SSGA TO PROVIDE DATE]",
        category: "Corporate Compliance",
        href: "/insights/corporate-governance-private-companies",
        excerpt: "Essential governance frameworks, board processes, and compliance requirements for private limited companies under the Companies Act, 2013.",
        image: "/assets/images/sectionimg/blog2-img.webp"
    },
    {
        title: "Virtual CFO Services: When and Why Your Business Needs One",
        date: "[SSGA TO PROVIDE DATE]",
        category: "Accounting & Finance",
        href: "/insights/virtual-cfo-services-guide",
        excerpt: "Understanding the role of a Virtual CFO, engagement models, and how strategic financial leadership can drive growth for SMEs and startups.",
        image: "/assets/images/sectionimg/blog2-img.webp"
    },
]

export default function InsightsPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Insights">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Insights & Knowledge Center</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Stay informed with our latest articles, guides, and regulatory updates across tax, audit, compliance, and advisory domains.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="blog2-scetion-area section-padding5">
                        <div className="container">
                            <div className="row">
                                {insights.map((insight, index) => (
                                    <div className="col-lg-6 margin-b40" key={index}>
                                        <div className="blog-auhtor2-text" data-aos="zoom-in" data-aos-duration={1000 + index * 200}>
                                            <div className="blog2-ahtuor2">
                                                <div className="blog-date-list margin-b">
                                                    <img src="/assets/images/icons/daterane.webp" alt="" className="ts" />
                                                    <Link href="#" className="font-16 lineh-16 font-outfit weight-500 color-17 ts">{insight.date}</Link>
                                                </div>
                                                <span className="font-ks font-14 weight-600 color-29 margin-b10 d-inline-block">{insight.category}</span>
                                                <Link href={insight.href}>
                                                    <h1 className="font-20 font-outfit color-17 lineh-28 weight-600 margin-b14 ts">{insight.title}</h1>
                                                </Link>
                                                <p className="font-16 font-outfit lineh-26 weight-400 color-17 margin-b24 ts">{insight.excerpt}</p>
                                                <Link href={insight.href} className="font-16 font-outfit weight-700 color-17 ts lineh-26 text-uppercase d-inline-block learn-more">READ MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="row">
                                <div className="col-lg-12 text-center margin-t40">
                                    <Link href="/insights/all" className="theme-btn5 font-outfit font-16 weight-700">View All Insights <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Stay Updated with Expert Insights</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Subscribe to our newsletter for the latest regulatory updates, tax changes, and industry insights delivered straight to your inbox.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <form>
                                            <div className="input1-area">
                                                <input type="email" placeholder="Enter your email" />
                                            </div>
                                            <div className="theme5-btn">
                                                <button type="submit" className="font-16 weight-700 lineh-16 color font-outfit">Subscribe <span><i className="fa-solid fa-arrow-right-long" /></span></button>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors73" />
                    </div>
                </div>
            </Layout>
        </>
    )
}