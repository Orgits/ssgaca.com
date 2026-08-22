import Layout from "@/components/layout/Layout"
import Link from "next/link"

const service = {
    name: "GST Compliance",
    description: "The Goods and Services Tax (GST) regime has transformed the way businesses in India operate. With frequent changes in rules, multiple return filings, and strict deadlines, ensuring accurate GST compliance is crucial for avoiding penalties and maintaining smooth operations. At SSGA CAs, we provide end-to-end GST compliance services to simplify tax management for your business.",
    litigationFeatures: [
        "Reply to Show Cause Notices (SCN) under CGST / SGST / IGST Acts",
        "Representation in proceedings under Section 73 & 74 (tax demand), Section 61 & 65 (scrutiny & audit), Section 67 (inspection, search & seizure), Section 129 & 130 (detention, confiscation)",
        "Personal appearance before GST Officers, Adjudicating Authorities, and Appellate Authorities (Appeals & Tribunal)",
        "Drafting and filing of Appeals before Appellate Authority and GST Appellate Tribunal (GSTAT)",
        "Stay applications, recovery matters, rectification and revision petitions",
        "Handling remand proceedings",
        "Assistance during departmental audits, anti-evasion investigations, DGGI summons and inquiries",
        "Drafting replies to Summons under Section 70",
        "Strategy formulation during search and seizure cases",
        "Reconciliation of alleged mismatches (GSTR-1, GSTR-3B, GSTR-2A/2B)",
        "Litigation relating to Blocked ITC, Ineligible credit disputes, Reversal of ITC with interest & penalty",
        "Refund claims: Export/LUT refunds, Inverted duty structure refunds, Excess tax paid refunds",
        "Handling rejection orders and appeals thereof"
    ],
    complianceFeatures: [
        "GST Registration & Amendments – Assistance in obtaining and updating GSTIN",
        "GST Return Filing – Timely filing of GSTR-1, GSTR-3B, GSTR-9, and other returns",
        "Input Tax Credit (ITC) Reconciliation – Matching purchase data with GSTR-2A/2B to avoid ITC loss",
        "E-Invoicing & E-Way Bill Compliance – Ensuring error-free generation and reporting",
        "GST Advisory & Tax Planning – Structuring transactions to minimize GST impact",
        "GST Refunds – Assistance with refund claims on exports, inverted duty, or excess tax paid",
        "Representation before GST Authorities – Handling assessments, audits, and notices"
    ],
    whyChoose: [
        "Team of GST experts and Chartered Accountants with in-depth knowledge",
        "Proactive compliance monitoring to avoid last-minute issues",
        "Expertise across multiple industries – manufacturing, trading, IT, real estate, and services",
        "Seamless integration with your accounting systems for accurate filings",
        "End-to-end support from registration to litigation"
    ]
}

export default function GSTCompliancePage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="GST Compliance">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">GST Compliance Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Complete GST solutions covering registration, return filing, ITC reconciliation, litigation, refunds, and representation before authorities.</p>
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
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">{service.name}</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">{service.description}</p>
                                        <div className="border30" />
                                        
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">GST Litigation & Dispute Resolution</h1>
                                        <div className="row">
                                            {service.litigationFeatures.map((feature, fIndex) => (
                                                <div className="col-lg-6 margin-b16" key={fIndex}>
                                                    <div className="checkservice-area">
                                                        <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> {feature}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="border30 margin-t32" />
                                        
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">GST Compliance Services</h1>
                                        <div className="row">
                                            {service.complianceFeatures.map((feature, fIndex) => (
                                                <div className="col-lg-6 margin-b16" key={fIndex}>
                                                    <div className="checkservice-area">
                                                        <p className="font-ks font-16 lineh-16 weight-600 color-29"><span><img src="/assets/images/icons/check1.png" alt="" /></span> {feature}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="border30 margin-t32" />
                                        
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            {service.whyChoose.map((reason, rIndex) => (
                                                <li key={rIndex} className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12">
                                                    <span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> {reason}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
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
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Stay GST Compliant with Expert Support</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">From registration to litigation, our GST experts handle it all. Avoid penalties, optimize ITC, and ensure timely compliance. Contact us today.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Schedule Consultation
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Get a Quote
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