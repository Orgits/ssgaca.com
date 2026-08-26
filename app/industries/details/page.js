import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Industries We Serve | SSGA CAs - Deep Sector Expertise Across Diverse Industries",
    description: "SSGA CAs provides specialized audit, tax, and advisory services across Manufacturing, Technology, Financial Services, Real Estate, Healthcare, Startups, and more. Deep sector expertise for tailored solutions.",
    keywords: ["Industry Expertise", "Manufacturing Audit", "Technology Tax Advisory", "Financial Services Compliance", "Real Estate Taxation", "Healthcare Advisory", "Startup Services", "SSGA CAs"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgaca.com/industries/details",
        siteName: "SSGA CAs",
        title: "Industries We Serve | SSGA CAs - Deep Sector Expertise Across Diverse Industries",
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
        title: "Industries We Serve | SSGA CAs - Deep Sector Expertise Across Diverse Industries",
        description: "SSGA CAs provides specialized audit, tax, and advisory services across diverse industries with deep sector expertise.",
        images: ["/assets/images/logo/ssgaca-logo.svg"],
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
            "Capital expenditure and fixed asset management",
            "Indirect tax optimization for supply chain",
            "Environmental compliance and ESG reporting"
        ],
        challenges: [
            "Complex multi-state GST compliance",
            "Transfer pricing for related party transactions",
            "Inventory valuation accuracy",
            "Cost record maintenance under Companies Act",
            "Capital allowance optimization"
        ],
        image: "/assets/images/sectionimg/servicev1img1.webp"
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
            "Startup India recognition and compliance",
            "Equalization levy and digital services tax",
            "Data privacy and cybersecurity compliance"
        ],
        challenges: [
            "Transfer pricing for intangible assets",
            "Revenue recognition for SaaS models",
            "R&D credit optimization",
            "ESOP valuation and tax implications",
            "Cross-border data flow regulations"
        ],
        image: "/assets/images/sectionimg/servicev1img1.webp"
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
            "Governance and board advisory",
            "AML/KYC compliance framework",
            "Stress testing and capital adequacy"
        ],
        challenges: [
            "Evolving RBI regulatory landscape",
            "Ind AS 109 financial instruments complexity",
            "Fintech licensing and compliance",
            "AML/KYC framework implementation",
            "Corporate governance standards"
        ],
        image: "/assets/images/sectionimg/servicev1img1.webp"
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
            "RERA compliance and reporting",
            "Input tax credit optimization",
            "Long-term capital gains planning"
        ],
        challenges: [
            "GST on works contracts and composite supply",
            "Capital gains on property transactions",
            "JDA taxation and stamp duty",
            "RERA compliance and project registration",
            "REIT/InvIT structuring and listing"
        ],
        image: "/assets/images/sectionimg/servicev1img1.webp"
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
            "Section 80-IB/IE deductions for hospitals",
            "Transfer pricing for pharma MNCs",
            "Medical device regulatory compliance"
        ],
        challenges: [
            "GST exemption vs zero-rating complexity",
            "DPCO price control compliance",
            "Clinical trial tax treatment",
            "FDI policy in pharmaceutical sector",
            "Hospital revenue recognition"
        ],
        image: "/assets/images/sectionimg/servicev1img1.webp"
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
            "Virtual CFO and financial modeling",
            "Startup India recognition and benefits",
            "Cross-border expansion structuring"
        ],
        challenges: [
            "Angel tax and valuation disputes",
            "ESOP accounting and tax implications",
            "GST on marketplace vs inventory models",
            "Fundraising compliance and documentation",
            "Scale-up organizational restructuring"
        ],
        image: "/assets/images/sectionimg/servicev1img1.webp"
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
            "Governance and board advisory",
            "CSR fund monitoring and reporting",
            "Social impact assessment"
        ],
        challenges: [
            "FCRA renewal and compliance",
            "12A/80G registration process",
            "Grant fund utilization tracking",
            "Foreign contribution regulation",
            "Board governance for non-profits"
        ],
        image: "/assets/images/sectionimg/servicev1img1.webp"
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
            "Philanthropy and charitable giving",
            "Trust and estate planning",
            "International tax compliance (FATCA/CRS)"
        ],
        challenges: [
            "Complex personal tax optimization",
            "Succession and estate planning",
            "Cross-border residency rules",
            "Family office structuring",
            "Global reporting requirements"
        ],
        image: "/assets/images/sectionimg/servicev1img1.webp"
    },
]

export default function IndustriesDetailsPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Industries We Serve">
                <div>
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8">
                                    <div className="serviceauthior-area p-0">
                                        <img src="/assets/images/sectionimg/servicev1img1.webp" alt="Industries We Serve" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Industries We Serve</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">SSGA CAs provides specialized audit, tax, and advisory services across diverse industries. Our professionals combine technical excellence with deep sector-specific insights to deliver tailored solutions that address the unique challenges and opportunities of each industry.</p>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">With 9+ years of experience serving 500+ clients across 10+ industries, we understand the regulatory landscape, operational complexities, and strategic imperatives that define each sector. Our integrated approach ensures that industry-specific nuances are considered in every engagement.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">Sector-Specific Expertise</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b24">Our industry coverage spans traditional and emerging sectors, each supported by dedicated professionals with deep domain knowledge:</p>
                                        
                                        {industries.map((industry, index) => (
                                            <div key={index} className="margin-b40" style={{ borderBottom: index < industries.length - 1 ? '1px solid #eaeaea' : 'none', paddingBottom: index < industries.length - 1 ? '40px' : '0' }}>
                                                <h2 className="font-lora font-28 lineh-38 weight-600 color-29 margin-b16">{industry.name}</h2>
                                                <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">{industry.description}</p>
                                                
                                                <h3 className="font-lora font-22 lineh-30 weight-600 color-29 margin-b16">Key Service Areas</h3>
                                                <div className="row margin-b20">
                                                    {industry.services.map((service, sIndex) => (
                                                        <div className="col-lg-6 margin-b12" key={sIndex}>
                                                            <div className="checkservice-area">
                                                                <p className="font-ks font-15 lineh-22 weight-500 color-29"><i className="fa-solid fa-check text-primary me-2" /> {service}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                                
                                                <h3 className="font-lora font-22 lineh-30 weight-600 color-29 margin-b16 margin-t24">Industry-Specific Challenges We Address</h3>
                                                <div className="row margin-b20">
                                                    {industry.challenges.map((challenge, cIndex) => (
                                                        <div className="col-lg-6 margin-b12" key={cIndex}>
                                                            <div className="checkservice-area">
                                                                <p className="font-ks font-15 lineh-22 weight-500 color-30"><i className="fa-solid fa-arrow-right text-primary me-2" style={{ fontSize: '12px' }} /> {challenge}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}

                                        <div className="border30" />
                                        <h1 className="font-lora font-24 lineh-34 weight-600 color-29 margin-b20">Why Choose SSGA CAs for Industry-Specific Advisory?</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">Our industry expertise goes beyond technical knowledge. We combine deep sector understanding with cross-functional capabilities to deliver holistic solutions:</p>
                                        <div className="row">
                                            <div className="col-lg-6">
                                                <div className="checkservice-area">
                                                    <ul>
                                                        <li><p className="font-ks font-15 lineh-24 weight-500 color-29"><i className="fa-solid fa-check text-primary me-2" /> Cross-domain expertise (Audit + Tax + Advisory)</p></li>
                                                        <li><p className="font-ks font-15 lineh-24 weight-500 color-29"><i className="fa-solid fa-check text-primary me-2" /> Proactive regulatory monitoring</p></li>
                                                        <li><p className="font-ks font-15 lineh-24 weight-500 color-29"><i className="fa-solid fa-check text-primary me-2" /> Technology-driven service delivery</p></li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="checkservice-area">
                                                    <ul>
                                                        <li><p className="font-ks font-15 lineh-24 weight-500 color-29"><i className="fa-solid fa-check text-primary me-2" /> Dedicated industry specialist teams</p></li>
                                                        <li><p className="font-ks font-15 lineh-24 weight-500 color-29"><i className="fa-solid fa-check text-primary me-2" /> Practical, implementation-focused advice</p></li>
                                                        <li><p className="font-ks font-15 lineh-24 weight-500 color-29"><i className="fa-solid fa-check text-primary me-2" /> Long-term partnership approach</p></li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="secrch-areacase">
                                        <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b24">Quick Navigation</h1>
                                        <div className="caseinput-area" style={{ position: 'relative' }}>
                                            <select className="form-select" style={{ paddingRight: '40px' }}>
                                                <option value="">Select Industry</option>
                                                {industries.map((industry, index) => (
                                                    <option key={index} value={industry.name}>{industry.name}</option>
                                                ))}
                                            </select>
                                            <span className="position-absolute end-0 top-50 translate-middle-y me-3"><i className="fa-solid fa-chevron-down text-muted" /></span>
                                        </div>
                                    </div>
                                    <div className="tags-area margin-t32">
                                        <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b24">Industry Sectors</h1>
                                        <div className="d-flex flex-wrap gap-2">
                                            {industries.map((industry, index) => (
                                                <Link key={index} href="#{industry.name.toLowerCase().replace(/[&]/g, '').replace(/\s+/g, '-')}" className="font-ks font-14 lineh-20 weight-500 color-29 px-3 py-2 border rounded-pill bg-light hover-bg-primary hover-text-white transition-all">{industry.name}</Link>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="needed-section margin-t32">
                                        <h1 className="font-lora font-24 lineh-30 weight-600 color-29 margin-b24">Need Industry-Specific Advisory?</h1>
                                        <Link href="tel:+919953856288" className="font-16 weight-700 color font-ks lineh-16 d-block margin-b16"><img src="/assets/images/icons/phone9.svg" alt="" className="me-2" />+91 99538 56288</Link>
                                        <Link href="mailto:info@ssgaca.com" className="font-16 weight-500 color-30 font-ks lineh-16 d-block"><img src="/assets/images/icons/email4.svg" alt="" className="me-2" />info@ssgaca.com</Link>
                                    </div>
                                    <div className="quito-contact margin-t32">
                                        <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b20">Request a Consultation</h1>
                                        <div className="row">
                                            <div className="col-lg-12">
                                                <div className="quitoinput">
                                                    <input type="text" placeholder="Your Name" />
                                                </div>
                                                <div className="quitoinput">
                                                    <input type="email" placeholder="Email Address" />
                                                </div>
                                                <div className="quitoinput">
                                                    <input type="tel" placeholder="Phone Number" />
                                                </div>
                                                <div className="quitoinput">
                                                    <select className="form-select" style={{ padding: '12px 16px' }}>
                                                        <option value="">Select Industry</option>
                                                        {industries.map((industry, index) => (
                                                            <option key={index} value={industry.name}>{industry.name}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                                <div className="quitoinput">
                                                    <textarea cols={30} rows={4} placeholder="Briefly describe your requirements" />
                                                </div>
                                                <button type="submit" className="quitobtn font-ks font-16 lineh-16 weight-700 color w-100">Submit Now <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span></button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*===== RELATED INDUSTRIES / CASE STUDIES =====*/}
                    <div className="faq-section-area section-padding8">
                        <img src="/assets/images/elementor/elementor23.webp" alt="" className="elementor24" />
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="faq-textarea margin-b60 text-center">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b">Explore Our Industry Work</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">See how we've helped clients across sectors achieve compliance excellence and strategic growth.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="row g-4">
                                {industries.slice(0, 3).map((industry, index) => (
                                    <div key={index} className="col-lg-4">
                                        <div className="single-portfolio singlecase h-100">
                                            <div className="portfolio-images singleportfolio">
                                                <img src={industry.image} alt={industry.name} className="img-fluid w-100" style={{ height: '200px', objectFit: 'cover' }} />
                                            </div>
                                            <div className="portfolio-textarea p-4">
                                                <h1 className="font-24 weight-600 font-outfit lineh-32 color-29 margin-b14">{industry.name}</h1>
                                                <p className="font-ks font-15 lineh-24 weight-500 color-30 margin-b20">{industry.description.substring(0, 120)}...</p>
                                                <div className="portfolio-visible-textarea margin-t">
                                                    <p className="font-ks font-14 lineh-22 weight-400 color-30">{industry.services.slice(0, 2).join(', ')} and more.</p>
                                                    <Link href="/contact" className="font-14 font-ks weight-700 color lineh-24 ts text-uppercase margin-t20 d-inline-block learn-more1 learn-more">GET IN TOUCH <span className="ms-1"><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor23.webp" alt="" className="elementor25" />
                    </div>
                    {/*===== CTA SECTION =====*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b text-capitalize">Industry-Specific Expertise for Your Business</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our professionals understand the unique challenges of your sector. Contact us to discuss how we can support your industry-specific needs.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction d-flex flex-column flex-lg-row gap-3 justify-content-lg-end">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            Schedule Consultation
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </Link>
                                        <Link href="tel:+919953856288" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            Call Us Now
                                            <span className="ms-2"><i className="fa-solid fa-phone" /></span>
                                        </Link>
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