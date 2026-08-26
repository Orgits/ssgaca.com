import Layout from "@/components/layout/Layout"
import Link from "next/link"

const services = [
    {
        name: "NRI Tax Filing",
        href: "/services/nri-services/nri-tax-filing",
        description: "Managing taxes from abroad can be complex. At SSGA CAs, we simplify NRI tax filing and ensure full compliance with Indian laws while maximizing benefits available under the Income Tax Act.",
        features: [
            "Assess your residential status and tax liability",
            "Compute income & apply eligible deductions",
            "Optimize tax exposure with DTAA benefits",
            "File the right ITR (ITR-2/3) on time",
            "Assist in TDS refund claims & repatriation of funds abroad",
            "Guidance on tax exemptions, deductions, and foreign tax credits",
            "Lower/Nil TDS certificate assistance to reduce upfront tax liability"
        ],
        whyChoose: [
            "Expertise in NRI taxation with years of experience",
            "End-to-end support – from tax planning to compliance",
            "Hassle-free filing with maximum refund optimization",
            "Quick turnaround and reliable advisory"
        ]
    },
    {
        name: "Foreign Remittance Compliance",
        href: "/services/nri-services/foreign-remittance-compliance",
        description: "With globalization, cross-border transactions have become routine for individuals and businesses. However, every remittance from India is strictly regulated under FEMA (Foreign Exchange Management Act) and monitored by the Reserve Bank of India (RBI). At SSGA CAs, we ensure your foreign remittances are compliant, seamless, and tax-efficient.",
        features: [
            "Form 15CA & 15CB Certification – Tax clearance certificates for remittances",
            "Verification of TDS applicability on foreign payments",
            "Advisory on FEMA & RBI guidelines for outward remittances",
            "Assistance with Liberalized Remittance Scheme (LRS) transactions",
            "End-to-end documentation support to avoid banking hurdles",
            "Tax optimization by analyzing DTAA benefits before remittance",
            "Remittance for investments abroad, education expenses, property purchase, NRO repatriation"
        ],
        whyChoose: [
            "Team of CAs, CS, and FEMA experts with cross-border experience",
            "Quick certification turnaround for urgent transactions",
            "Error-free documentation to ensure smooth bank processing",
            "Comprehensive compliance advisory for individuals and corporates"
        ]
    },
    {
        name: "Property Taxation for NRIs",
        href: "/services/nri-services/property-taxation-nri",
        description: "Owning property in India is one of the most common forms of investment by NRIs. However, taxation on property income, sale, and repatriation of funds involves complex rules under the Income Tax Act and FEMA regulations. At SSGA CAs, we provide complete property taxation services for NRIs to ensure compliance while optimizing tax efficiency.",
        features: [
            "Computation of rental income and tax filing",
            "Guidance on capital gains tax and reinvestment planning (Section 54/54EC/54F)",
            "Assistance in obtaining Lower/Nil TDS Certificates",
            "FEMA & RBI compliance for repatriation of funds",
            "End-to-end documentation (Form 15CA/15CB, TDS compliance, DSC filing)",
            "Advisory on DTAA benefits to avoid double taxation",
            "Short-term and long-term capital gains advisory with indexation benefits"
        ],
        whyChoose: [
            "Specialized expertise in NRI property taxation",
            "One-stop solution covering income tax + FEMA compliance",
            "Quick repatriation support with error-free certifications",
            "Strategic tax planning to minimize liabilities"
        ]
    },
]

export default function NRIServicesPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="NRI Services">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">NRI Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Specialized tax and compliance services for Non-Resident Indians covering tax filing, foreign remittances, and property taxation.</p>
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
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Simplify Your Cross-Border Tax & Compliance</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Expert NRI services for tax filing, remittance compliance, and property taxation. Contact us for stress-free compliance.</p>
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