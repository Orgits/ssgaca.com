import Layout from "@/components/layout/Layout"
import Link from "next/link"

const services = [
    {
        category: "Audit & Assurance",
        icon: "/assets/images/icons/icon2.svg",
        href: "/services/audit-assurance",
        services: [
            { name: "Statutory Audit", href: "/services/audit-assurance/statutory-audit" },
            { name: "Internal Audit", href: "/services/audit-assurance/internal-audit" },
            { name: "Forensic Audit", href: "/services/audit-assurance/forensic-audit" },
            { name: "Due Diligence", href: "/services/audit-assurance/due-diligence" },
            { name: "Risk Assessment", href: "/services/audit-assurance/risk-assessment" },
        ]
    },
    {
        category: "Taxation & Litigation",
        icon: "/assets/images/icons/icon1.svg",
        href: "/services/taxation",
        services: [
            { name: "Income Tax Litigation", href: "/services/taxation/income-tax-litigation" },
            { name: "Corporate Law Disputes", href: "/services/taxation/corporate-law-disputes" },
            { name: "Personal Tax Filing", href: "/services/taxation/personal-tax-filing" },
            { name: "Corporate Tax Filing", href: "/services/taxation/corporate-tax-filing" },
        ]
    },
    {
        category: "International Taxation",
        icon: "/assets/images/icons/icon3.svg",
        href: "/services/international-taxation",
        services: [
            { name: "Transfer Pricing", href: "/services/international-taxation/transfer-pricing" },
            { name: "DTAA Advisory", href: "/services/international-taxation/dtaa" },
            { name: "Cross-Border Taxation", href: "/services/international-taxation/cross-border-taxation" },
            { name: "Expat Taxation", href: "/services/international-taxation/expat-taxation" },
            { name: "Foreign Investment Compliance", href: "/services/international-taxation/foreign-investment-compliance" },
        ]
    },
    {
        category: "Corporate Compliance",
        icon: "/assets/images/icons/icon4.png",
        href: "/services/corporate-compliance",
        services: [
            { name: "Company Formation", href: "/services/corporate-compliance/company-formation" },
            { name: "LLP Registration", href: "/services/corporate-compliance/llp-registration" },
            { name: "ROC Compliances", href: "/services/corporate-compliance/roc-compliances" },
            { name: "Business Restructuring", href: "/services/corporate-compliance/business-restructuring" },
            { name: "Corporate Governance", href: "/services/corporate-compliance/corporate-governance" },
        ]
    },
    {
        category: "NRI Services",
        icon: "/assets/images/icons/icon5.png",
        href: "/services/nri-services",
        services: [
            { name: "NRI Tax Filing", href: "/services/nri-services/nri-tax-filing" },
            { name: "Foreign Remittance Compliance", href: "/services/nri-services/foreign-remittance-compliance" },
            { name: "Property Taxation for NRIs", href: "/services/nri-services/property-taxation-nri" },
        ]
    },
    {
        category: "Accounting & Finance",
        icon: "/assets/images/icons/icon6.png",
        href: "/services/accounting-finance",
        services: [
            { name: "Bookkeeping Services", href: "/services/accounting-finance/bookkeeping" },
            { name: "Payroll Processing", href: "/services/accounting-finance/payroll-processing" },
            { name: "Virtual CFO Services", href: "/services/accounting-finance/virtual-cfo" },
        ]
    },
    {
        category: "GST Compliance",
        icon: "/assets/images/icons/icon2.svg",
        href: "/services/gst-compliance",
        services: [
            { name: "GST Registration & Returns", href: "/services/gst-compliance" },
            { name: "GST Litigation & Appeals", href: "/services/gst-compliance" },
            { name: "ITC Reconciliation & Refunds", href: "/services/gst-compliance" },
        ]
    },
    {
        category: "Business Infrastructure",
        icon: "/assets/images/icons/icon1.svg",
        href: "/services/business-infrastructure",
        services: [
            { name: "Virtual Office Services", href: "/services/business-infrastructure/virtual-office" },
            { name: "Resident Director Services", href: "/services/business-infrastructure/resident-director" },
        ]
    },
]

export const metadata = {
    title: "Services | SSGA CAs - Audit, Tax, Compliance & Advisory",
    description: "Explore SSGA CAs' comprehensive professional services: Audit & Assurance, Taxation & Litigation, International Taxation, Corporate Compliance, NRI Services, Accounting & Finance, GST Compliance, and Business Infrastructure.",
    keywords: ["Audit Services", "Tax Advisory", "Transfer Pricing", "Corporate Compliance", "NRI Tax Services", "GST Compliance", "Virtual CFO", "Company Formation", "SSGA CAs"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgacas.com/services",
        siteName: "SSGA CAs",
        title: "Services | SSGA CAs - Audit, Tax, Compliance & Advisory",
        description: "Explore SSGA CAs' comprehensive professional services across audit, tax, compliance, and advisory domains.",
        images: [
            {
                url: "/assets/images/logo/ssgaca-logo.svg",
                width: 1200,
                height: 630,
                alt: "SSGA CAs Services",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Services | SSGA CAs - Audit, Tax, Compliance & Advisory",
        description: "Explore SSGA CAs' comprehensive professional services across audit, tax, compliance, and advisory domains.",
        images: ["/assets/images/logo/logo3.png"],
    },
}

export default function ServicesPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Our Services">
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
                                {services.map((category, index) => (
                                    <div className="col-lg-4 col-md-6" key={index} data-aos="fade-up" data-aos-duration={800 + index * 100}>
                                        <div className="service3-boxarea margin-b30 bgservice2">
                                            <div className="row">
                                                <div className="col-lg-6 ">
                                                    <div className="service3-text2">
                                                        <Link href={category.href}>
                                                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">{category.category}</h1>
                                                        </Link>
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Explore our specialized services under {category.category.toLowerCase()}.</p>
                                                        <Link href={category.href} className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2">View Services <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="service3-imag1">
                                                        <img src={category.icon} alt={category.category} />
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="margin-t20 border-top pt-20">
                                                <ul className="service-sub-list">
                                                    {category.services.map((service, sIndex) => (
                                                        <li key={sIndex}>
                                                            <Link href={service.href} className="font-outfit font-14 lineh-24 weight-400 color-30 d-block">
                                                                <i className="fa-solid fa-chevron-right margin-r10" /> {service.name}
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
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
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors73" />
                    </div>
                </div>
            </Layout>
        </>
    )
}