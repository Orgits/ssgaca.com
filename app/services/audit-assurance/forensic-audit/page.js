import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Forensic Audit Services | SSGA CAs",
    description: "Specialized forensic audit services to detect fraud, investigate financial irregularities, and prevent future risks. Investigation of suspected fraud, tracing of funds, and litigation support.",
    keywords: ["Forensic Audit", "Fraud Investigation", "Financial Forensics", "Litigation Support", "Fraud Detection"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgacas.com/services/audit-assurance/forensic-audit",
        siteName: "SSGA CAs",
        title: "Forensic Audit Services | SSGA CAs",
        description: "Specialized forensic audit services to detect fraud and investigate financial irregularities.",
        images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }],
    },
    twitter: {
        card: "summary_large_image",
        title: "Forensic Audit Services | SSGA CAs",
        description: "Specialized forensic audit services to detect fraud and investigate financial irregularities.",
        images: ["/assets/images/logo/ssgaca-logo.svg"],
    },
}

export default function ForensicAuditPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Forensic Audit">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Forensic Audit Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Detect fraud, investigate financial irregularities, and prevent future risks with our specialized forensic audit services.</p>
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
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Forensic Audit</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">We provide specialized Forensic Audit services to help organizations detect fraud, investigate financial irregularities, and prevent future risks. Our forensic experts combine accounting, auditing, and investigative skills to uncover the truth behind complex financial transactions.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                        <div className="row">
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Investigation of suspected fraud, misappropriation, or financial misconduct</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Analysis of accounting records, electronic data, and supporting documents</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Tracing of funds and identification of irregular transactions</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Assistance in litigation support and dispute resolution</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Recommendations for strengthening anti-fraud controls and compliance systems</p></div></div>
                                        </div>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Team of highly skilled CAs, CS, and forensic experts</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Use of modern tools and data analytics for accurate results</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Confidential and objective approach to sensitive investigations</li>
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Uncover Financial Truth with Forensic Expertise</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our forensic audits not only uncover issues but also provide actionable insights to minimize risks, improve governance, and restore stakeholder confidence.</p>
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