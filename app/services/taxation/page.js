import Layout from "@/components/layout/Layout"
import Link from "next/link"

const services = [
    {
        name: "Income Tax Litigation",
        href: "/services/taxation/income-tax-litigation",
        description: "Expert representation and advisory services in all matters relating to Income Tax Litigation. Our experienced team assists clients in managing disputes with tax authorities at every stage — from assessment to appellate levels — ensuring compliance, clarity, and effective resolution.",
        features: [
            "Drafting and filing of appeals before CIT(A), ITAT, High Court, and Supreme Court",
            "Representation during assessment and reassessment proceedings",
            "Handling of penalty and prosecution matters under the Income Tax Act",
            "Advisory on complex tax issues and interpretation of provisions",
            "Assistance in advance ruling and settlement commission matters"
        ],
        whyChoose: [
            "Experienced tax professionals with deep litigation expertise",
            "Strong representation backed by research-driven strategies",
            "End-to-end support — from filing to final resolution"
        ]
    },
    {
        name: "Corporate Law Disputes",
        href: "/services/taxation/corporate-law-disputes",
        description: "Expert advisory and representation in Corporate Law Disputes, helping businesses resolve conflicts related to governance, shareholders, directors, and compliance matters. Our team ensures that disputes are managed efficiently while minimizing disruption to operations.",
        features: [
            "Handling shareholder and director disputes",
            "Resolution of conflicts arising from corporate governance issues",
            "Advisory on compliance and regulatory matters under the Companies Act",
            "Representation before NCLT, NCLAT, and other tribunals",
            "Support in mediation, negotiation, and settlement processes"
        ],
        whyChoose: [
            "Experienced professionals well-versed in corporate laws and regulations",
            "Practical solutions tailored to business objectives",
            "Strong representation and proactive dispute management"
        ]
    },
    {
        name: "Personal Tax Filing",
        href: "/services/taxation/personal-tax-filing",
        description: "Making personal tax filing simple, accurate, and stress-free. Whether you are a salaried individual, self-employed professional, or investor, our experts ensure maximum tax savings while keeping you fully compliant.",
        features: [
            "Filing of ITR for Salaried, Self-Employed, and Investors",
            "Computation of Income from salary, house property, capital gains, business/profession, and other sources",
            "Tax Planning & Optimization — Claim deductions under 80C, 80D, HRA, LTA, etc.",
            "Capital Gains Advisory — Guidance on sale of shares, mutual funds, and property",
            "Foreign Income & DTAA Relief — Tax compliance for NRIs and residents with overseas income",
            "TDS Reconciliation — Verification of Form 16/26AS and rectification of mismatches",
            "Advance Tax & Refunds — Assistance with tax liability computation and refund claims"
        ],
        whyChoose: [
            "Experienced Chartered Accountants with deep tax expertise",
            "Personalized guidance for each taxpayer's unique situation",
            "Hassle-free filing with quick turnaround",
            "Assistance in handling tax notices, scrutiny, and assessments",
            "Reliable advisory for NRIs, senior citizens, and high-net-worth individuals"
        ]
    },
    {
        name: "Corporate Tax Filing",
        href: "/services/taxation/corporate-tax-filing",
        description: "Comprehensive corporate tax filing services to ensure your company remains fully compliant while optimizing tax efficiency. From startups to large corporations, we deliver tailored solutions that align with your business goals.",
        features: [
            "Computation of Total Income & Tax Liability as per applicable laws",
            "Filing of ITR for Companies (ITR-6 / ITR-7, as applicable)",
            "Minimum Alternate Tax (MAT) & AMT Compliance",
            "TDS/TCS Reconciliation with Form 26AS and GST returns",
            "Advisory on Deductions & Incentives available under Income Tax Act",
            "Transfer Pricing Compliance for international transactions",
            "Assistance with Tax Assessments, Appeals & Litigation",
            "Advance Tax & Quarterly Filings for accurate compliance"
        ],
        whyChoose: [
            "Team of experienced Chartered Accountants and tax professionals",
            "Industry-specific expertise for manufacturing, services, IT, real estate, startups, and more",
            "End-to-end support covering compliance, advisory, and litigation",
            "Efficient and accurate filings with quick turnaround",
            "Strategic advisory to minimize tax risks and maximize savings"
        ]
    },
]

export default function TaxationPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Taxation & Litigation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Taxation & Litigation Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Expert representation and advisory across income tax litigation, corporate disputes, and tax compliance for individuals and corporations.</p>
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Resolve Tax Disputes with Confidence</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our litigation experts provide strong representation and strategic advisory. Contact us to discuss your tax matters.</p>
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