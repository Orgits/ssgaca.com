import Layout from "@/components/layout/Layout"
import Link from "next/link"

export const metadata = {
    title: "Corporate Tax Filing Services | SSGA CAs",
    description: "Comprehensive corporate tax filing - ITR-6/ITR-7, MAT/AMT compliance, TDS/TCS reconciliation, transfer pricing compliance, tax assessments, appeals & litigation.",
    keywords: ["Corporate Tax Filing", "ITR-6", "ITR-7", "MAT Compliance", "AMT Compliance", "Corporate Tax Advisory"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/taxation/corporate-tax-filing", siteName: "SSGA CAs", title: "Corporate Tax Filing Services | SSGA CAs", description: "Comprehensive corporate tax filing with compliance and strategic advisory.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Corporate Tax Filing Services | SSGA CAs", description: "Comprehensive corporate tax filing with compliance and strategic advisory.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

export default function CorporateTaxFilingPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Corporate Tax Filing">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Corporate Tax Filing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Comprehensive corporate tax solutions ensuring compliance while optimizing tax efficiency.</p>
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
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Corporate Tax Filing</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">Corporate taxation in India is governed by complex laws, frequent regulatory changes, and strict compliance requirements. We provide comprehensive corporate tax filing services to ensure your company remains fully compliant while optimizing tax efficiency.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                        <div className="row">
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Computation of Total Income & Tax Liability as per applicable laws</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Filing of ITR for Companies (ITR-6 / ITR-7, as applicable)</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Minimum Alternate Tax (MAT) & AMT Compliance</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> TDS/TCS Reconciliation with Form 26AS and GST returns</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Advisory on Deductions & Incentives available under Income Tax Act</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Transfer Pricing Compliance for international transactions</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Assistance with Tax Assessments, Appeals & Litigation</p></div></div>
                                            <div className="col-lg-6 margin-b16"><div className="checkservice-area"><p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> Advance Tax & Quarterly Filings for accurate compliance</p></div></div>
                                        </div>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Team of experienced Chartered Accountants and tax professionals</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Industry-specific expertise for manufacturing, services, IT, real estate, startups, and more</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> End-to-end support covering compliance, advisory, and litigation</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Efficient and accurate filings with quick turnaround</li>
                                            <li className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12"><span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> Strategic advisory to minimize tax risks and maximize savings</li>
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Ensure Corporate Tax Compliance & Efficiency</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">From startups to large corporations, we deliver tailored solutions that align with your business goals.</p>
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