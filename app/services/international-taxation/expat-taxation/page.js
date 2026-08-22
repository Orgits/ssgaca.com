import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Expat Taxation Services | SSGA CAs",
    description: "Specialized expat taxation services - income tax filing for expatriates, tax exemptions & deductions, foreign tax credits, FEMA/RBI compliance, relocation structuring, and dispute representation.",
    keywords: ["Expat Taxation", "Expatriate Tax", "Foreign Tax Credit", "Relocation Tax", "NRI Tax", "FEMA Compliance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/international-taxation/expat-taxation", siteName: "SSGA CAs", title: "Expat Taxation Services | SSGA CAs", description: "Specialized expat taxation services for individuals working abroad or relocating to India.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Expat Taxation Services | SSGA CAs", description: "Specialized expat taxation services for individuals working abroad or relocating to India.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function ExpatTaxationPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Expat Taxation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Expat Taxation</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Specialized tax services for expatriates in India and Indians working overseas.</p>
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
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Expat Taxation</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">We provide specialized Expat Taxation services for individuals working abroad or relocating to India. Our advisory ensures compliance with Indian and foreign tax laws while optimizing tax efficiency.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                        <div className="row">
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Income tax filing and advisory for expatriates in India and Indians working overseas</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Guidance on claiming tax exemptions, deductions, and foreign tax credits</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Structuring relocation, compensation, and benefits packages to minimize tax liability</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Compliance with FEMA and RBI regulations on foreign remittances and repatriation</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Representation before Indian tax authorities in case of notices or disputes</p></div></div>
                                        </div>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Experienced professionals with deep understanding of global taxation rules</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Practical, tailored solutions for expatriates and multinational employees</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> End-to-end support from planning and filing to dispute resolution</li>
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Stay Compliant Across Borders</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">With our Expat Taxation services, expatriates and international assignees can stay compliant, reduce tax exposure, and manage their cross-border finances efficiently.</p>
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