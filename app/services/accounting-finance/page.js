import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { getRelatedCategories } from "@/lib/services"

const services = [
    {
        name: "Bookkeeping Services",
        href: "/services/accounting-finance/bookkeeping",
        description: "Accurate and timely bookkeeping is the foundation of strong financial management. At SSGA CAs, we provide professional bookkeeping services that help businesses maintain error-free records, ensure compliance, and make informed financial decisions. Whether you are a startup, SME, or growing enterprise, we act as your extended finance team.",
        features: [
            "Recording & Classification of Transactions – Day-to-day accounting of sales, purchases, expenses, and receipts",
            "Bank Reconciliation – Regular reconciliation of bank accounts with books of accounts",
            "Accounts Payable & Receivable Management – Tracking invoices, vendor payments, and customer collections",
            "General Ledger Maintenance – Error-free ledgers for accurate reporting",
            "Financial Reporting – Preparation of trial balance, profit & loss, and balance sheet",
            "Compliance-Ready Accounts – Books maintained in line with Indian tax and regulatory requirements"
        ],
        whyChoose: [
            "Experienced team of Chartered Accountants and professionals",
            "Expertise in cloud-based accounting tools (Zoho Books, QuickBooks, Tally, etc.)",
            "Cost-effective outsourcing with flexible engagement models",
            "Accuracy, confidentiality, and compliance guaranteed",
            "Scalable solutions for startups, SMEs, and enterprises"
        ]
    },
    {
        name: "Payroll Processing",
        href: "/services/accounting-finance/payroll-processing",
        description: "Managing payroll is more than just calculating salaries — it involves compliance, accuracy, and employee satisfaction. At SSGA CAs, we offer comprehensive payroll processing solutions that ensure your employees are paid on time, statutory deductions are managed correctly, and compliance is never compromised.",
        features: [
            "Salary Structuring & Computation – Gross pay, allowances, deductions, and net pay calculation",
            "Statutory Compliance – PF, ESI, PT, TDS, and Labour Welfare Fund deductions and filings",
            "Payslip Generation & Distribution – Secure and timely payslips for employees",
            "Tax Planning for Employees – Assistance in investment declarations and exemptions",
            "Leave & Attendance Integration – Linking payroll with attendance systems for accuracy",
            "Full & Final Settlements – Smooth exit process for resigning employees",
            "Compliance Reports – Monthly/quarterly reports for management review"
        ],
        whyChoose: [
            "Accuracy & confidentiality ensured with secure systems",
            "Expertise in cloud payroll and HR solutions",
            "Scalable services for startups, SMEs, and corporates",
            "Dedicated support for both employer and employee queries",
            "Cost-effective outsourcing with timely delivery"
        ]
    },
    {
        name: "Virtual CFO Services",
        href: "/services/accounting-finance/virtual-cfo",
        description: "In today's competitive business environment, financial expertise is crucial for growth — but not every organization can afford a full-time CFO. At SSGA CAs, we offer Virtual CFO Services that bring you the strategic insights of an experienced CFO without the cost of hiring in-house. We act as your trusted financial partner, helping you manage, monitor, and grow your business with confidence.",
        features: [
            "Financial Planning & Budgeting – Strategic planning to optimize resources and achieve growth targets",
            "Cash Flow & Working Capital Management – Ensuring liquidity and efficiency",
            "Accounting & Compliance Oversight – Review of accounts, compliance monitoring, and internal controls",
            "Investor Relations & Fundraising Support – Assistance with pitch decks, financial modeling, and due diligence",
            "Management Reporting – Monthly/quarterly MIS, dashboards, and performance reviews",
            "Risk Management & Governance – Identifying financial risks and implementing safeguards",
            "Tax & Regulatory Advisory – Ensuring compliance with Income Tax, GST, and FEMA regulations"
        ],
        whyChoose: [
            "Experienced team of CAs, CS, and financial strategists",
            "Customizable engagement models based on your business needs",
            "Hands-on support for startups, SMEs, and family businesses",
            "Focus on both compliance and long-term strategy",
            "Proven expertise in multi-sector industries"
        ]
    },
]

const relatedCategories = getRelatedCategories("/services/accounting-finance")

export default function AccountingFinancePage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Accounting & Finance">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Accounting & Finance Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Professional bookkeeping, payroll processing, and virtual CFO services to streamline your financial operations and drive growth.</p>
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
                                                        {/* <span><img src="/assets/images/icons/check1.webp" alt="" className="margin-r10" /></span> {reason} */}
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Transform Your Financial Operations</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Outsource your accounting and finance to experts who understand your business. From bookkeeping to strategic CFO advisory, we've got you covered.</p>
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