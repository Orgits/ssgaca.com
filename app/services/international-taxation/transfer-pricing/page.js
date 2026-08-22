import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Transfer Pricing Services | SSGA CAs",
    description: "End-to-end transfer pricing services - arm's length pricing, documentation compliance, benchmarking analysis, dispute resolution, safe harbor rules. Compliance with OECD and Indian regulations.",
    keywords: ["Transfer Pricing", "Arm's Length Pricing", "Transfer Pricing Documentation", "Benchmarking", "Country-by-Country Reporting", "Safe Harbor"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/international-taxation/transfer-pricing", siteName: "SSGA CAs", title: "Transfer Pricing Services | SSGA CAs", description: "End-to-end transfer pricing services for compliance with Indian and international tax regulations.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Transfer Pricing Services | SSGA CAs", description: "End-to-end transfer pricing services for compliance with Indian and international tax regulations.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function TransferPricingPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Transfer Pricing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Transfer Pricing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Ensure cross-border and related-party transactions meet arm's length standard with full documentation.</p>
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
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Transfer Pricing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">We provide end-to-end Transfer Pricing services to help businesses comply with Indian and international tax regulations while optimizing their global operations. Our services are designed to ensure that all cross-border and related-party transactions meet the arm's length standard and are fully documented to withstand regulatory scrutiny.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                        <div className="row">
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Arm's Length Pricing: Determination of fair pricing for international and domestic related-party transactions in line with OECD and Indian regulations</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Documentation Compliance: Preparation and maintenance of transfer pricing documentation, master file, and country-by-country reporting</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Benchmarking Analysis: Conducting industry-specific and transaction-based benchmarking studies to substantiate pricing policies</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Dispute Resolution: Representation before tax authorities and appellate bodies for transfer pricing audits, adjustments, and litigation</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Safe Harbor Rules: Advisory on applicability of safe harbor provisions to simplify compliance and reduce litigation risk</p></div></div>
                                        </div>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Deep expertise in both domestic and international transfer pricing frameworks</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Research-driven approach with sector-specific insights</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Customized solutions aligned with your global business structure</li>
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Achieve Transfer Pricing Compliance & Tax Efficiency</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">With our Transfer Pricing services, businesses can achieve compliance, minimize disputes, and maintain tax efficiency in their cross-border operations.</p>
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