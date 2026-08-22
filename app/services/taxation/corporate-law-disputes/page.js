import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Corporate Law Disputes | SSGA CAs",
    description: "Expert advisory and representation in corporate law disputes - shareholder/director disputes, governance issues, NCLT/NCLAT representation, mediation and settlement.",
    keywords: ["Corporate Law Disputes", "Shareholder Disputes", "Director Disputes", "NCLT", "NCLAT", "Corporate Governance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/taxation/corporate-law-disputes", siteName: "SSGA CAs", title: "Corporate Law Disputes | SSGA CAs", description: "Expert advisory and representation in corporate law disputes.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Corporate Law Disputes | SSGA CAs", description: "Expert advisory and representation in corporate law disputes.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function CorporateLawDisputesPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Corporate Law Disputes">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Corporate Law Disputes</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Expert advisory and representation in corporate disputes - governance, shareholders, directors, compliance matters.</p>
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
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Corporate Law Disputes</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">We provide expert advisory and representation in Corporate Law Disputes, helping businesses resolve conflicts related to governance, shareholders, directors, and compliance matters. Our team ensures that disputes are managed efficiently while minimizing disruption to operations.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                        <div className="row">
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Handling shareholder and director disputes</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Resolution of conflicts arising from corporate governance issues</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Advisory on compliance and regulatory matters under the Companies Act</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Representation before NCLT, NCLAT, and other tribunals</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Support in mediation, negotiation, and settlement processes</p></div></div>
                                        </div>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Experienced professionals well-versed in corporate laws and regulations</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Practical solutions tailored to business objectives</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Strong representation and proactive dispute management</li>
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Resolve Corporate Disputes Effectively</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">By leveraging our expertise, companies can resolve disputes effectively, ensure compliance, and maintain smooth corporate operations.</p>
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