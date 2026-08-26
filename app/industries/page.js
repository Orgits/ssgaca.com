import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Industries We Serve | SSGA CAs - Sector-Specific Expertise",
    description: "SSGA CAs provides specialized audit, tax, and advisory services across Manufacturing, Technology, Financial Services, Real Estate, Healthcare, and Startups. Deep sector expertise for tailored solutions.",
    keywords: ["Industry Expertise", "Manufacturing Audit", "Technology Tax Advisory", "Financial Services Compliance", "Real Estate Taxation", "Healthcare Advisory", "Startup Services"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgaca.com/industries",
        siteName: "SSGA CAs",
        title: "Industries We Serve | SSGA CAs - Sector-Specific Expertise",
        description: "SSGA CAs provides specialized audit, tax, and advisory services across diverse industries with deep sector expertise.",
        images: [
            {
                url: "/assets/images/logo/ssgaca-logo.svg",
                width: 1200,
                height: 630,
                alt: "SSGA CAs Industries",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Industries We Serve | SSGA CAs - Sector-Specific Expertise",
        description: "SSGA CAs provides specialized audit, tax, and advisory services across diverse industries with deep sector expertise.",
        images: ["/assets/images/logo/logo3.webp"],
    },
}

const industries = [
    {
        name: "Manufacturing & Industrial",
        description: "Audit, tax, and compliance solutions for manufacturers dealing with complex supply chains, inventory valuation, and regulatory requirements.",
        services: [
            "Statutory & Internal Audit for manufacturing entities",
            "GST compliance for multi-state operations",
            "Transfer pricing for inter-company transactions",
            "Cost audit and cost record maintenance",
            "Inventory valuation and physical verification",
            "Capital expenditure and fixed asset management"
        ]
    },
    {
        name: "Technology & IT Services",
        description: "Specialized advisory for tech companies on transfer pricing, international taxation, revenue recognition, and startup compliance.",
        services: [
            "Transfer pricing for software/IT services",
            "Revenue recognition (Ind AS 115) advisory",
            "R&D tax incentives and Section 80-IA benefits",
            "ESOP structuring and compliance",
            "Cross-border transaction structuring",
            "Startup India recognition and compliance"
        ]
    },
    {
        name: "Financial Services",
        description: "Regulatory compliance, risk assessment, and audit services for NBFCs, fintech companies, and financial intermediaries.",
        services: [
            "RBI regulatory compliance and reporting",
            "Ind AS implementation for financial instruments",
            "Internal audit and risk-based audit",
            "NBFC prudential norms compliance",
            "Fintech regulatory advisory",
            "Governance and board advisory"
        ]
    },
    {
        name: "Real Estate & Construction",
        description: "Tax structuring, GST compliance, capital gains advisory, and project finance support for real estate developers and contractors.",
        services: [
            "GST on construction services and works contracts",
            "Capital gains and Section 54/54F advisory",
            "Joint development agreement structuring",
            "REIT/InvIT compliance and setup",
            "Project finance and lending documentation",
            "RERA compliance and reporting"
        ]
    },
    {
        name: "Healthcare & Pharmaceuticals",
        description: "Compliance, audit, and tax advisory for hospitals, pharma companies, and healthcare providers navigating complex regulations.",
        services: [
            "GST on healthcare services and exemptions",
            "Drug pricing and DPCO compliance",
            "Clinical trial accounting and taxation",
            "Hospital finance and revenue management",
            "Foreign collaboration and FDI in pharma",
            "Section 80-IB/IE deductions for hospitals"
        ]
    },
    {
        name: "Startups & E-Commerce",
        description: "End-to-end support for company formation, fundraising compliance, ESOP structuring, and scale-up advisory for high-growth ventures.",
        services: [
            "Company/LLP incorporation and compliance",
            "Fundraising (angel, VC, PE) documentation",
            "ESOP design, valuation, and compliance",
            "GST on e-commerce and marketplace models",
            "Angel tax (Section 56) advisory",
            "Virtual CFO and financial modeling"
        ]
    },
    {
        name: "Not-for-Profit & NGOs",
        description: "Specialized compliance, FCRA registration, 12A/80G certification, and grant management for non-profit organizations and social enterprises.",
        services: [
            "FCRA registration and compliance",
            "Section 12A/80G registration and renewal",
            "Grant fund accounting and utilization",
            "Form 10B/10BB audit and filing",
            "Foreign contribution reporting",
            "Governance and board advisory"
        ]
    },
    {
        name: "High Net-Worth Individuals (HNIs)",
        description: "Personal tax planning, wealth structuring, succession planning, and cross-border tax advisory for high net-worth individuals and family offices.",
        services: [
            "Personal tax planning and optimization",
            "Wealth and succession planning",
            "Family office setup and compliance",
            "Cross-border tax and residency advisory",
            "Real estate and investment structuring",
            "Philanthropy and charitable giving"
        ]
    },
]

export default function IndustriesPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Industries We Serve">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Industries We Serve</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Deep sector expertise across diverse industries. Our professionals combine technical excellence with industry-specific insights to deliver tailored solutions.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                {industries.map((industry, index) => (
                                    <div className="col-lg-12 margin-b60" key={index}>
                                        <div className="serviceauthior-area p-0">
                                            <div className="row align-items-center">
                                                <div className="col-lg-6">
                                                    <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">{industry.name}</h1>
                                                    <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">{industry.description}</p>
                                                    <div className="border30" />
                                                    <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Key Service Areas</h1>
                                                    <div className="row">
                                                        {industry.services.map((service, sIndex) => (
                                                            <div className="col-lg-6 margin-b16" key={sIndex}>
                                                                <div className="checkservice-area">
                                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><i className="fa-solid fa-check text-primary me-2" /></span> {service}</p>
                                                                </div>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="service3-imag1">
                                                        <img src="/assets/images/sectionimg/servicev1img1.webp" alt={industry.name} />
                                                    </div>
                                                </div>
                                            </div>
                                            {index < industries.length - 1 && <hr className="margin-t60 margin-b60" />}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/*===== VIEW ALL INDUSTRIES LINK =====*/}
                    <div className="text-center margin-b40" data-aos="fade-up" data-aos-duration={800}>
                        <Link href="/industries/details" className="theme6-btn6 font-ks lineh-16 weight-700 color font-16 d-inline-flex align-items-center border rounded-pill px-4 py-3">
                            View All Industries & Services
                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                        </Link>
                    </div>
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Industry-Specific Expertise for Your Business</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our professionals understand the unique challenges of your sector. Contact us to discuss how we can support your industry-specific needs.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Schedule Consultation
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Contact Us
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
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