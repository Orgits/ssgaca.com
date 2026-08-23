import Layout from "@/components/layout/Layout"
import Link from "next/link"

const services = [
    {
        category: "Audit & Assurance",
        icon: "/assets/images/icons/icon2.svg",
        href: "/services/audit-assurance",
        image: "/assets/images/sectionimg/casestudy1img.png",
        description: "Independent, reliable, and value-adding audit services that go beyond compliance to enhance governance and stakeholder confidence.",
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
        image: "/assets/images/sectionimg/casestudyimg2.png",
        description: "Comprehensive tax advisory, compliance, and litigation support for businesses and individuals across direct and indirect taxes.",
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
        image: "/assets/images/sectionimg/case-img1.png",
        description: "Specialized cross-border tax advisory including transfer pricing, DTAA, expat taxation, and foreign investment compliance.",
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
        image: "/assets/images/sectionimg/casestudy1img.png",
        description: "End-to-end corporate compliance solutions from company formation to ongoing regulatory filings and governance advisory.",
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
        image: "/assets/images/sectionimg/casestudyimg2.png",
        description: "Specialized tax and compliance services for Non-Resident Indians including tax filing, remittance, and property taxation.",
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
        image: "/assets/images/sectionimg/case-img1.png",
        description: "Professional accounting, payroll, and virtual CFO services to streamline financial operations and drive business growth.",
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
        image: "/assets/images/sectionimg/casestudy1img.png",
        description: "Complete GST solutions including registration, returns, litigation, appeals, and ITC reconciliation for seamless compliance.",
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
        image: "/assets/images/sectionimg/casestudyimg2.png",
        description: "Virtual office and resident director services to support business presence and regulatory requirements in India.",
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
                    <div className="case5-section-area section-padding5">
                        <img src="/assets/images/elementor/elementor29.png" alt="" className="elemen29" />
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="case5-headertext text-center margin-b60">
                                        <span className="font-16 font-ks weight-600 lineh-16 color-29 d-inline-block consultingspan margin-b20">Our Services</span>
                                        <h1 className="font-lora font-44 lineh-52 color-29 weight-600 margin-b20">Comprehensive Professional Services for Your Business Success</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Explore our full range of audit, tax, compliance, and advisory services tailored to your industry and business needs.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                {services.map((category, index) => (
                                    <div className="col-lg-4 col-md-6" key={index} data-aos="zoom-in" data-aos-duration={600 + index * 100} data-aos-easing="linear">
                                        <div className="case5-worksarea margin-b30">
                                            <div className="workservice5">
                                                <img src={category.image} alt={category.category} className="img-fluid w-100" style={{ height: '220px', objectFit: 'cover' }} />
                                            </div>
                                            <div className="servicetextimg p-0 margint20">
                                                <Link href={category.href} className="font-lora font-22 lineh-30 weight-600 color-29 d-inline-block margin-b hovertext">{category.category}</Link>
                                                <p className="font-ks font-15 lineh-24 weight-500 color-30 margin-b20">{category.description}</p>
                                                <div className="learnmore51">
                                                    <Link href={category.href} className="font-ks font-16 lineh-16 weight-700 color-29">View Services <span className="ms-2"><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="row">
                                <div className="col-lg-12 text-center">
                                    <div className="service5button margin-t32">
                                        <Link href="/contact" className="font-ks font-16 lineh-16 weight-700 color button14 d-inline-block ts">Schedule Consultation <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor30.png" alt="" className="elemen30" />
                    </div>
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b text-capitalize">Need Help Choosing the Right Service?</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our experts can guide you to the most suitable solutions for your specific business requirements. Schedule a consultation to discuss your needs.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction d-flex flex-column flex-lg-row gap-3 justify-content-lg-end">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            Schedule Consultation
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            Contact Us
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </Link>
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