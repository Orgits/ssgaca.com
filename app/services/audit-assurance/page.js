import Layout from "@/components/layout/Layout"
import Link from "next/link"

const services = [
    {
        name: "Statutory Audit",
        href: "/services/audit-assurance/statutory-audit",
        description: "Independent and reliable statutory audit services in compliance with the Companies Act and applicable regulatory requirements. Our audit approach goes beyond ensuring statutory compliance — we focus on enhancing transparency, building stakeholder confidence, and identifying opportunities for better governance.",
        features: [
            "Examination of financial statements to ensure true and fair presentation",
            "Compliance check with the provisions of the Companies Act, 2013 and applicable accounting standards",
            "Evaluation of internal controls and reporting on deficiencies",
            "Guidance on strengthening accounting and financial reporting systems",
            "Certification and reporting as per statutory requirements"
        ],
        whyChoose: [
            "Experienced team of CAs, CS, and CPAs with strong technical expertise",
            "Transparent and systematic audit methodology",
            "Industry-specific insights to add value beyond compliance"
        ]
    },
    {
        name: "Internal Audit",
        href: "/services/audit-assurance/internal-audit",
        description: "Internal audit services designed to help organizations strengthen their internal controls, improve risk management, and enhance operational efficiency. We partner with management to identify gaps, recommend solutions, and support sustainable business growth.",
        features: [
            "Review and evaluation of internal control systems",
            "Assessment of risk management framework",
            "Process audits for procurement, sales, HR, and other key functions",
            "Compliance with internal policies and regulatory requirements",
            "Recommendations for cost savings and efficiency improvements",
            "Continuous monitoring and reporting for timely decision-making"
        ],
        whyChoose: [
            "Independent and objective review by experienced professionals",
            "Customized audit programs tailored to your industry and business size",
            "Practical recommendations to strengthen governance and processes"
        ]
    },
    {
        name: "Forensic Audit",
        href: "/services/audit-assurance/forensic-audit",
        description: "Specialized forensic audit services to help organizations detect fraud, investigate financial irregularities, and prevent future risks. Our forensic experts combine accounting, auditing, and investigative skills to uncover the truth behind complex financial transactions.",
        features: [
            "Investigation of suspected fraud, misappropriation, or financial misconduct",
            "Analysis of accounting records, electronic data, and supporting documents",
            "Tracing of funds and identification of irregular transactions",
            "Assistance in litigation support and dispute resolution",
            "Recommendations for strengthening anti-fraud controls and compliance systems"
        ],
        whyChoose: [
            "Team of highly skilled CAs, CS, and forensic experts",
            "Use of modern tools and data analytics for accurate results",
            "Confidential and objective approach to sensitive investigations"
        ]
    },
    {
        name: "Due Diligence",
        href: "/services/audit-assurance/due-diligence",
        description: "Comprehensive due diligence services to help investors, acquirers, and business partners make informed decisions with confidence. Whether it's a merger, acquisition, joint venture, or strategic investment, our due diligence process ensures transparency, accuracy, and risk mitigation.",
        features: [
            "Financial Due Diligence: Review of financial statements, cash flows, and accounting practices",
            "Tax Due Diligence: Verification of tax compliance, liabilities, and potential exposures",
            "Legal & Compliance Review: Examination of statutory records, regulatory filings, and corporate governance practices",
            "Operational Due Diligence: Assessment of processes, systems, and internal controls",
            "Risk Assessment: Identification of red flags and potential deal-breakers"
        ],
        whyChoose: [
            "Independent and unbiased reporting for clear decision-making",
            "Detailed analysis tailored to your transaction requirements",
            "Expert guidance to negotiate better deals and minimize risks"
        ]
    },
    {
        name: "Risk Assessment",
        href: "/services/audit-assurance/risk-assessment",
        description: "Comprehensive risk assessment services to help organizations proactively identify, evaluate, and manage potential threats to their business operations. Our approach is designed to safeguard businesses from financial, operational, compliance, and strategic risks while enhancing resilience and long-term sustainability.",
        features: [
            "Identification of key risk areas across business functions",
            "Evaluation of internal controls and governance mechanisms",
            "Analysis of financial, regulatory, and operational vulnerabilities",
            "Industry-specific risk benchmarking and impact assessment",
            "Recommendations for mitigation strategies and business continuity planning"
        ],
        whyChoose: [
            "Expertise across diverse industries with practical insights",
            "Structured methodology ensuring thorough risk coverage",
            "Actionable solutions tailored to your business environment"
        ]
    },
]

export default function AuditAssurancePage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Audit & Assurance">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Audit & Assurance Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Independent, reliable, and value-adding audit services that go beyond compliance to enhance governance and stakeholder confidence.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                {services.map((service, index) => (
                                    <div className="col-lg-12 margin-b60" key={index}>
                                        <div className="serviceauthior-area p-0">
                                            <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">{service.name}</h1>
                                            <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">{service.description}</p>
                                            <div className="border30" />
                                            <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                            <div className="row">
                                                {service.features.map((feature, fIndex) => (
                                                    <div className="col-lg-6 margin-b16" key={fIndex}>
                                                        <div className="checkservice-area">
                                                            <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> {feature}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="border30 margin-t32" />
                                            <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                            <ul>
                                                {service.whyChoose.map((reason, rIndex) => (
                                                    <li key={rIndex} className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12">
                                                        <span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> {reason}
                                                    </li>
                                                ))}
                                            </ul>
                                            {index < services.length - 1 && <hr className="margin-t60 margin-b60" />}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Ensure Compliance & Strengthen Governance</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Partner with SSGA CAs for audit and assurance services that add real value to your business. Contact us to discuss your requirements.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Schedule Consultation
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Get a Quote
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors73" />
                    </div>
                </div>
            </Layout>
        </>
    )
}