import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { allServices } from "@/lib/services"

export const metadata = {
    title: "Services | SSGA CAs - Audit, Tax, Compliance & Advisory",
    description: "Explore SSGA CAs' comprehensive professional services: Statutory Audit, Internal Audit, Forensic Audit, Due Diligence, Risk Assessment, Income Tax Litigation, Corporate Law Disputes, Transfer Pricing, DTAA, Cross-Border Taxation, Expat Taxation, Foreign Investment Compliance, Company Formation, LLP Registration, ROC Compliances, Business Restructuring, Corporate Governance, NRI Tax Filing, Foreign Remittance Compliance, Property Taxation for NRIs, Bookkeeping Services, Payroll Processing, Virtual CFO Services, Personal Tax Filing, Corporate Tax Filing, GST Compliance, Virtual Office Services, Resident Director Services.",
    keywords: ["Statutory Audit", "Internal Audit", "Forensic Audit", "Due Diligence", "Risk Assessment", "Income Tax Litigation", "Corporate Law Disputes", "Transfer Pricing", "DTAA", "Cross-Border Taxation", "Expat Taxation", "Foreign Investment Compliance", "Company Formation", "LLP Registration", "ROC Compliances", "Business Restructuring", "Corporate Governance", "NRI Tax Filing", "Foreign Remittance Compliance", "Property Taxation for NRIs", "Bookkeeping Services", "Payroll Processing", "Virtual CFO Services", "Personal Tax Filing", "Corporate Tax Filing", "GST Compliance", "Virtual Office Services", "Resident Director Services", "SSGA CAs"],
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
                                {allServices.map((service, index) => (
                                    <div className="col-lg-4 col-md-6" key={index} data-aos="zoom-in" data-aos-duration={600 + index * 100} data-aos-easing="linear">
                                        <div className="case5-worksarea margin-b30">
                                            <div className="workservice5">
                                                <img src={service.image} alt={service.name} className="img-fluid w-100" style={{ height: '220px', objectFit: 'cover' }} />
                                            </div>
                                            <div className="servicetextimg p-0 margint20">
                                                <Link href={`/services/${service.slug}`} className="font-lora font-22 lineh-30 weight-600 color-29 d-inline-block margin-b hovertext">{service.name}</Link>
                                                <p className="font-ks font-15 lineh-24 weight-500 color-30 margin-b20" style={{display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>{service.description}</p>
                                                <div className="learnmore51">
                                                    <Link href={`/services/${service.slug}`} className="font-ks font-16 lineh-16 weight-700 color-29">View Details <span className="ms-2"><i className="fa-solid fa-arrow-right-long" /></span></Link>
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
                    {/*===== CTA STARTS=======*/}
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