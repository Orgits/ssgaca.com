import Layout from "@/components/layout/Layout"
import Link from "next/link"

const services = [
    {
        name: "Transfer Pricing",
        href: "/services/international-taxation/transfer-pricing",
        description: "Comprehensive transfer pricing services to ensure compliance with Indian and international tax regulations while optimizing global operations. Our services ensure all cross-border and related-party transactions meet the arm's length standard and are fully documented to withstand regulatory scrutiny.",
        features: [
            "Arm's Length Pricing: Determination of fair pricing for international and domestic related-party transactions in line with OECD and Indian regulations",
            "Documentation Compliance: Preparation and maintenance of transfer pricing documentation, master file, and country-by-country reporting",
            "Benchmarking Analysis: Conducting industry-specific and transaction-based benchmarking studies to substantiate pricing policies",
            "Dispute Resolution: Representation before tax authorities and appellate bodies for transfer pricing audits, adjustments, and litigation",
            "Safe Harbor Rules: Advisory on applicability of safe harbor provisions to simplify compliance and reduce litigation risk"
        ],
        whyChoose: [
            "Deep expertise in both domestic and international transfer pricing frameworks",
            "Research-driven approach with sector-specific insights",
            "Customized solutions aligned with your global business structure"
        ]
    },
    {
        name: "DTAA Advisory",
        href: "/services/international-taxation/dtaa",
        description: "Specialized advisory on Double Taxation Avoidance Agreements to help businesses and individuals avoid being taxed twice on the same income in different countries. Our services ensure compliance with international tax treaties while optimizing tax liability.",
        features: [
            "Advisory on applicability of DTAA provisions for cross-border income",
            "Assistance in claiming tax relief and exemptions under DTAA",
            "Guidance on withholding tax and foreign tax credit",
            "Representation before tax authorities for DTAA-related disputes",
            "Structuring international transactions to ensure tax efficiency"
        ],
        whyChoose: [
            "Expert team with deep knowledge of international tax laws and treaties",
            "Practical solutions to maximize tax savings and compliance",
            "Support throughout the entire DTAA compliance process"
        ]
    },
    {
        name: "Cross-Border Taxation",
        href: "/services/international-taxation/cross-border-taxation",
        description: "Expert advisory on cross-border taxation to help businesses and individuals navigate complex international tax rules. Our services ensure compliance while optimizing tax efficiency for global transactions and operations.",
        features: [
            "Advisory on taxation of foreign income, investments, and remittances",
            "Guidance on compliance with FEMA, RBI, and Indian tax regulations",
            "Structuring cross-border transactions to minimize tax exposure",
            "Assistance with foreign tax credits and treaty benefits",
            "Representation before tax authorities in cross-border disputes"
        ],
        whyChoose: [
            "Experienced professionals with expertise in international taxation and compliance",
            "Practical, tailored solutions to optimize tax outcomes",
            "End-to-end support for global business operations"
        ]
    },
    {
        name: "Expat Taxation",
        href: "/services/international-taxation/expat-taxation",
        description: "Specialized expatriate taxation services for individuals working abroad or relocating to India. Our advisory ensures compliance with Indian and foreign tax laws while optimizing tax efficiency.",
        features: [
            "Income tax filing and advisory for expatriates in India and Indians working overseas",
            "Guidance on claiming tax exemptions, deductions, and foreign tax credits",
            "Structuring relocation, compensation, and benefits packages to minimize tax liability",
            "Compliance with FEMA and RBI regulations on foreign remittances and repatriation",
            "Representation before Indian tax authorities in case of notices or disputes"
        ],
        whyChoose: [
            "Experienced professionals with deep understanding of global taxation rules",
            "Practical, tailored solutions for expatriates and multinational employees",
            "End-to-end support from planning and filing to dispute resolution"
        ]
    },
    {
        name: "Foreign Investment Compliance",
        href: "/services/international-taxation/foreign-investment-compliance",
        description: "Expert advisory on foreign investment compliance to help businesses and investors adhere to Indian regulations while making cross-border investments. Our services ensure smooth operations and full compliance with regulatory requirements.",
        features: [
            "Advisory on compliance with FEMA and RBI regulations",
            "Guidance on FDI policy requirements for various sectors",
            "Assistance with approvals, filings, and reporting for foreign investments",
            "Structuring transactions to meet regulatory standards and minimize risk",
            "Support during audits and regulatory inspections"
        ],
        whyChoose: [
            "Experienced professionals with in-depth knowledge of foreign investment laws",
            "Practical solutions for smooth and compliant investment operations",
            "End-to-end support from planning and structuring to reporting and compliance"
        ]
    },
]

export default function InternationalTaxationPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="International Taxation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">International Taxation Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Cross-border tax expertise covering transfer pricing, DTAA, expat taxation, and foreign investment compliance for global operations.</p>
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Navigate Global Tax Complexity with Confidence</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our international tax experts ensure compliance and optimization for your cross-border operations. Contact us for tailored advisory.</p>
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