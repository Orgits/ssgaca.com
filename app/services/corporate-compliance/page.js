import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { getRelatedCategories } from "@/lib/services"

const services = [
    {
        name: "Company Formation",
        href: "/services/corporate-compliance/company-formation",
        description: "End-to-end assistance in company formation to help entrepreneurs and businesses establish a strong legal foundation in India. We simplify the incorporation process, ensuring compliance with the Companies Act, 2013, and all related regulatory requirements.",
        features: [
            "Advisory on choosing the right business structure (Private Limited, Public Limited, Section 8, or One Person Company)",
            "Name approval and incorporation with the Ministry of Corporate Affairs (MCA)",
            "Drafting and filing of Memorandum of Association (MOA) and Articles of Association (AOA)",
            "Obtaining Digital Signature Certificates (DSC) and Director Identification Numbers (DIN)",
            "PAN, TAN, and GST registration support",
            "Post-incorporation compliance and advisory for smooth operations"
        ],
        whyChoose: [
            "Experienced professionals with in-depth knowledge of Indian corporate laws",
            "Hassle-free and time-bound incorporation process",
            "One-stop support from company setup to ongoing compliance"
        ]
    },
    {
        name: "LLP Registration",
        href: "/services/corporate-compliance/llp-registration",
        description: "Complete assistance in LLP (Limited Liability Partnership) Registration, offering businesses the flexibility of a partnership with the benefit of limited liability. LLPs are ideal for professionals, startups, and small businesses looking for a cost-effective and compliance-friendly business structure.",
        features: [
            "Advisory on LLP structure and partner arrangements",
            "Name approval and incorporation with the Ministry of Corporate Affairs (MCA)",
            "Drafting and filing of LLP Agreement",
            "Obtaining Digital Signature Certificates (DSC) and Designated Partner Identification Numbers (DPIN)",
            "PAN, TAN, and GST registration support",
            "Advisory on annual filings and LLP compliance requirements"
        ],
        whyChoose: [
            "In-depth expertise in LLP laws and compliance",
            "Seamless and hassle-free registration process",
            "Customized solutions to meet partner and business needs"
        ]
    },
    {
        name: "ROC Compliances",
        href: "/services/corporate-compliance/roc-compliances",
        description: "Complete support for ROC (Registrar of Companies) Compliances, ensuring that your business remains fully compliant with the requirements of the Companies Act, 2013 and LLP Act. Timely and accurate filings not only help avoid penalties but also enhance corporate credibility.",
        features: [
            "Preparation and filing of annual returns and financial statements (AOC-4, MGT-7, etc.)",
            "Maintenance of statutory registers and records",
            "Filing of resolutions, agreements, and event-based compliances (e.g., change of directors, shareholding, registered office)",
            "Advisory on board meetings, general meetings, and statutory disclosures",
            "Compliance review and secretarial audit support for companies and LLPs"
        ],
        whyChoose: [
            "Expert team of Company Secretaries and Chartered Accountants",
            "Proactive approach to ensure timely filings and error-free compliance",
            "End-to-end solutions for both annual and event-based compliances"
        ]
    },
    {
        name: "Business Restructuring",
        href: "/services/corporate-compliance/business-restructuring",
        description: "Strategic advisory and execution support for business restructuring, helping companies realign their operations, structure, and ownership to achieve efficiency, compliance, and growth. Our focus is to deliver solutions that enhance business value while ensuring regulatory adherence.",
        features: [
            "Mergers, demergers, and amalgamations",
            "Acquisition structuring and buyouts",
            "Capital restructuring, including reduction or reorganization of share capital",
            "Conversion of business entities (e.g., partnership to LLP, private to public company)",
            "Advisory on corporate debt restructuring and revival schemes",
            "Assistance with regulatory approvals from NCLT, ROC, SEBI, RBI, and other authorities"
        ],
        whyChoose: [
            "Experienced professionals with multidisciplinary expertise in tax, legal, and finance",
            "Comprehensive solutions tailored to client needs and industry requirements",
            "End-to-end support from planning and structuring to regulatory compliance and execution"
        ]
    },
    {
        name: "Corporate Governance",
        href: "/services/corporate-compliance/corporate-governance",
        description: "Helping organizations implement strong corporate governance practices that promote transparency, accountability, and ethical decision-making. Effective governance not only ensures compliance with regulatory requirements but also builds stakeholder trust and long-term sustainability.",
        features: [
            "Advisory on compliance with the Companies Act, SEBI, and other regulatory frameworks",
            "Designing and implementing governance structures, policies, and procedures",
            "Support in conducting board and committee meetings with proper documentation",
            "Establishing internal controls and risk management frameworks",
            "Independent evaluation of governance practices and compliance audits"
        ],
        whyChoose: [
            "Team of experienced Chartered Accountants, Company Secretaries, and CPAs",
            "Practical governance solutions tailored to business needs",
            "Focus on improving transparency, efficiency, and accountability"
        ]
    },
]

const relatedCategories = getRelatedCategories("/services/corporate-compliance")

export default function CorporateCompliancePage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Corporate Compliance">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Corporate Compliance Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">End-to-end corporate law solutions from company formation to governance, restructuring, and ongoing ROC compliance.</p>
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
                                                            <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.webp" alt="" /></span> {feature}</p>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                            <div className="border30 margin-t32" />
                                            <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                            <ul>
                                                {service.whyChoose.map((reason, rIndex) => (
                                                    <li key={rIndex} className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12">
                                                        <span><img src="/assets/images/icons/check1.webp" alt="" className="margin-r10" /></span> {reason}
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
                    {/*===== RELATED SERVICES =====*/}
                    {relatedCategories.length > 0 && (
                        <div className="serviceleftblog-section-area section-padding8">
                            <div className="container">
                                <div className="row">
                                    <div className="col-lg-7 m-auto">
                                        <div className="sericeleft text-center margin-b60">
                                            <h1 className="font-lora font-40 lineh-50 weight-600 color-29">Explore Related Services</h1>
                                        </div>
                                    </div>
                                </div>
                                <div className="row g-4">
                                    {relatedCategories.map((service, index) => (
                                        <div key={index} className="col-lg-4 col-md-6">
                                            <div className="related-service-card h-100">
                                                <Link href={service.href} className="d-block h-100 text-decoration-none">
                                                    <div className="related-service-image">
                                                        <img src={service.image} alt={service.name} className="img-fluid w-100" />
                                                    </div>
                                                    <div className="related-service-content p-4">
                                                        <h3 className="font-lora font-20 lineh-28 weight-600 color-29 mb-3">{service.name}</h3>
                                                        <p className="font-ks font-15 lineh-24 weight-500 color-30 mb-3" style={{display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>Explore our specialized services under {service.name.toLowerCase()}.</p>
                                                        <span className="font-ks font-14 lineh-16 weight-600 color-29 d-inline-flex align-items-center">
                                                            View Details <i className="fa-solid fa-arrow-right ms-2"></i>
                                                        </span>
                                                    </div>
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Build a Compliant & Governance-Strong Organization</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our corporate compliance experts ensure your business meets all regulatory requirements while enhancing governance. Contact us today.</p>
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
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors73" />
                    </div>
                </div>
            </Layout>
        </>
    )
}