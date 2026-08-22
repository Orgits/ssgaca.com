import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Statutory Audit Services | SSGA CAs",
    description: "Independent and reliable Statutory Audit services in compliance with the Companies Act and applicable regulatory requirements. Examination of financial statements, internal controls evaluation, and statutory certification.",
    keywords: ["Statutory Audit", "Companies Act 2013", "Financial Statement Audit", "Statutory Compliance", "CA Firm"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgacas.com/services/audit-assurance/statutory-audit",
        siteName: "SSGA CAs",
        title: "Statutory Audit Services | SSGA CAs",
        description: "Independent and reliable Statutory Audit services in compliance with the Companies Act.",
        images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Statutory Audit Services | SSGA CAs",
        description: "Independent and reliable Statutory Audit services in compliance with the Companies Act.",
        images: ["/assets/images/logo/ssgaca-logo.svg"],
    },
}

export default function StatutoryAuditPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Statutory Audit">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Statutory Audit Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Independent and reliable statutory audit services in compliance with the Companies Act and applicable regulatory requirements.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="serviceauthior-area p-0">
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Statutory Audit</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">At SSGA CAs, we provide independent and reliable Statutory Audit services in compliance with the Companies Act and applicable regulatory requirements. Our audit approach goes beyond ensuring statutory compliance — we focus on enhancing transparency, building stakeholder confidence, and identifying opportunities for better governance.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                        <div className="row">
                                            <div className="col-lg-6 margin-b16">
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Examination of financial statements to ensure true and fair presentation</p>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 margin-b16">
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Compliance check with the provisions of the Companies Act, 2013 and applicable accounting standards</p>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 margin-b16">
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Evaluation of internal controls and reporting on deficiencies</p>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 margin-b16">
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Guidance on strengthening accounting and financial reporting systems</p>
                                                </div>
                                            </div>
                                            <div className="col-lg-6 margin-b16">
                                                <div className="checkservice-area">
                                                    <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Certification and reporting as per statutory requirements</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Experienced team of CAs, CS, and CPAs with strong technical expertise</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Transparent and systematic audit methodology</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Industry-specific insights to add value beyond compliance</li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Ensure Statutory Compliance with Confidence</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our statutory audit services help businesses meet legal obligations while gaining actionable insights to improve efficiency and governance.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Schedule Consultation <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Get a Quote <span><i className="fa-solid fa-arrow-right" /></span></Link>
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