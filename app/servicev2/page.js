import Layout from "@/components/layout/Layout"
import Link from "next/link"

const services = [
    {
        name: "Bookkeeping Services",
        description: "Professional bookkeeping - transaction recording, bank reconciliation, AP/AR management, general ledger maintenance, financial reporting.",
        image: "/assets/images/services/Bookkeeping Services.webp",
        href: "/services/accounting-finance/bookkeeping"
    },
    {
        name: "Payroll Processing",
        description: "Comprehensive payroll processing - salary structuring, statutory compliance (PF, ESI, PT, TDS, LWF), payslip generation, tax planning.",
        image: "/assets/images/services/Payroll Processing.webp",
        href: "/services/accounting-finance/payroll-processing"
    },
    {
        name: "Virtual CFO Services",
        description: "Strategic Virtual CFO - financial planning & budgeting, cash flow management, accounting oversight, investor relations & fundraising.",
        image: "/assets/images/services/Virtual CFO Services.webp",
        href: "/services/accounting-finance/virtual-cfo"
    },
    {
        name: "Statutory Audit",
        description: "Independent examination of financial statements for true and fair presentation in compliance with the Companies Act and accounting standards.",
        image: "/assets/images/services/Statutory Audit.webp",
        href: "/services/audit-assurance/statutory-audit"
    },
    {
        name: "Internal Audit",
        description: "Strengthen internal controls, improve risk management, and enhance operational efficiency through systematic process audits.",
        image: "/assets/images/services/Internal Audit.webp",
        href: "/services/audit-assurance/internal-audit"
    },
    {
        name: "Forensic Audit",
        description: "Specialized investigation of fraud, financial misconduct, and irregularities with litigation support and dispute resolution.",
        image: "/assets/images/services/forensic audit.webp",
        href: "/services/audit-assurance/forensic-audit"
    },
    {
        name: "Due Diligence",
        description: "Comprehensive financial, tax, legal, and operational due diligence for mergers, acquisitions, and strategic investments.",
        image: "/assets/images/services/Due Diligence.webp",
        href: "/services/audit-assurance/due-diligence"
    },
    {
        name: "Risk Assessment",
        description: "Proactive identification and management of financial, operational, compliance, and strategic risks with mitigation strategies.",
        image: "/assets/images/services/Risk Assessment.webp",
        href: "/services/audit-assurance/risk-assessment"
    },
    {
        name: "Virtual Office Services",
        description: "Premium business address for company registration/GST/ROC, mail handling & forwarding, dedicated phone/reception, meeting room access.",
        image: "/assets/images/services/Virtual Office Services.webp",
        href: "/services/business-infrastructure/virtual-office"
    },
    {
        name: "Resident Director Services",
        description: "Qualified Resident Director appointment (182+ days stay), statutory compliance, board meeting support, ROC liaison for foreign companies.",
        image: "/assets/images/services/Resident Director Services.webp",
        href: "/services/business-infrastructure/resident-director"
    },
    {
        name: "Company Formation",
        description: "End-to-end company formation - Private Limited, Public Limited, Section 8, OPC. Name approval, MCA incorporation, MOA/AOA drafting.",
        image: "/assets/images/services/Company Formation.webp",
        href: "/services/corporate-compliance/company-formation"
    },
    {
        name: "LLP Registration",
        description: "Complete LLP registration - structure advisory, name approval, MCA incorporation, LLP Agreement drafting, DSC/DPIN, PAN/TAN/GST.",
        image: "/assets/images/services/LLP Registration.webp",
        href: "/services/corporate-compliance/llp-registration"
    },
    {
        name: "ROC Compliances",
        description: "Complete ROC compliance - annual returns (AOC-4, MGT-7), statutory registers, event-based filings, board meetings, secretarial audit.",
        image: "/assets/images/services/ROC Compliances.webp",
        href: "/services/corporate-compliance/roc-compliances"
    },
    {
        name: "Business Restructuring",
        description: "Strategic business restructuring - mergers, demergers, amalgamations, acquisition structuring, capital restructuring, NCLT/ROC/SEBI/RBI approvals.",
        image: "/assets/images/services/Business Restructuring.webp",
        href: "/services/corporate-compliance/business-restructuring"
    },
    {
        name: "Corporate Governance",
        description: "Corporate governance advisory - Companies Act/SEBI compliance, governance structures & policies, board/committee meetings, internal controls.",
        image: "/assets/images/services/Corporate Governance.webp",
        href: "/services/corporate-compliance/corporate-governance"
    },
    {
        name: "Transfer Pricing",
        description: "Comprehensive transfer pricing documentation, benchmarking studies, APA support, and dispute resolution for related party transactions.",
        image: "/assets/images/services/Transfer Pricing.webp",
        href: "/services/international-taxation/transfer-pricing"
    },
    {
        name: "DTAA Advisory",
        description: "Double Taxation Avoidance Agreement analysis, treaty benefits, residence certification, and cross-border tax optimization.",
        image: "/assets/images/services/DTAA Double Taxation Avoidance Agreement.webp",
        href: "/services/international-taxation/dtaa"
    },
    {
        name: "Cross-Border Taxation",
        description: "Tax structuring for cross-border investments, M&A, financing, and operations with multi-jurisdictional compliance.",
        image: "/assets/images/services/Cross-Border Taxation.webp",
        href: "/services/international-taxation/cross-border-taxation"
    },
    {
        name: "Expat Taxation",
        description: "Personal tax compliance for expatriates including residency planning, tax equalization, and social security optimization.",
        image: "/assets/images/services/Expat Taxation.webp",
        href: "/services/international-taxation/expat-taxation"
    },
    {
        name: "Foreign Investment Compliance",
        description: "FDI compliance, ODI reporting, ECB regulations, and FEMA advisory for inbound and outbound investments.",
        image: "/assets/images/services/Foreign Investment Compliance.webp",
        href: "/services/international-taxation/foreign-investment-compliance"
    },
    {
        name: "Foreign Remittance Compliance",
        description: "FEMA/RBI compliant foreign remittance - Form 15CA/15CB certification, TDS verification, LRS transactions, DTAA tax optimization.",
        image: "/assets/images/services/Foreign Remittance Compliance.webp",
        href: "/services/nri-services/foreign-remittance-compliance"
    },
    {
        name: "NRI Tax Filing",
        description: "Simplified NRI tax filing - residential status assessment, income computation, DTAA benefits, ITR-2/3 filing, TDS refund claims.",
        image: "/assets/images/services/NRI Tax Filing.webp",
        href: "/services/nri-services/nri-tax-filing"
    },
    {
        name: "Property Taxation for NRIs",
        description: "NRI property tax services - rental income computation, capital gains (STCG/LTCG), Section 54/54EC/54F reinvestment, repatriation support.",
        image: "/assets/images/services/Property Taxation for NRIs.webp",
        href: "/services/nri-services/property-taxation-nri"
    },
    {
        name: "Corporate Law Disputes",
        description: "Expert advisory and representation in corporate law disputes - shareholder/director disputes, governance issues, NCLT/NCLAT representation.",
        image: "/assets/images/services/corporate law dispute.webp",
        href: "/services/taxation/corporate-law-disputes"
    },
    {
        name: "Corporate Tax Filing",
        description: "Comprehensive corporate tax filing - ITR-6/ITR-7, MAT/AMT compliance, TDS/TCS reconciliation, transfer pricing compliance, tax assessments.",
        image: "/assets/images/services/Corporate Tax Filing.webp",
        href: "/services/taxation/corporate-tax-filing"
    },
    {
        name: "Income Tax Litigation",
        description: "Expert representation in income tax litigation at all levels - CIT(A), ITAT, High Court, Supreme Court. Assessment proceedings, penalty matters.",
        image: "/assets/images/services/Income tax litigation.webp",
        href: "/services/taxation/income-tax-litigation"
    },
    {
        name: "Personal Tax Filing",
        description: "Personal income tax filing for salaried, self-employed, and investors. Tax planning, capital gains advisory, foreign income & DTAA relief.",
        image: "/assets/images/services/Personal Tax Filing.webp",
        href: "/services/taxation/personal-tax-filing"
    },
    {
        name: "GST Compliance",
        description: "Complete GST solutions including registration, return filing, ITC reconciliation, litigation support, refunds, and representation before GST authorities.",
        image: "/assets/images/services/GST Compliance.webp",
        href: "/services/gst-compliance"
    },
]

export default function ServiceV2Page() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Our Services">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Comprehensive Professional Services for Your Business Success</h1>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                {services.map((service, index) => (
                                    <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-duration={800 + index * 100}>
                                        <div className="service3-boxarea margin-b30 bgservice2">
                                            <div className="row">
                                                <div className="col-lg-6 ">
                                                    <div className="service3-text2">
                                                        <Link href={service.href}>
                                                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">{service.name}</h1>
                                                        </Link>
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">{service.description}</p>
                                                        <Link href={service.href} className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2">Learn More <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="service3-imag1">
                                                        <img src={service.image} alt={service.name} />
                                                    </div>
                                                </div>
                                            </div>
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Need Help Choosing the Right Service?</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our experts can guide you to the most suitable solutions for your specific business requirements. Schedule a consultation to discuss your needs.</p>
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