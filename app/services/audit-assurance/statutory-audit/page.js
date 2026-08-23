'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from 'react'

const siblingServices = [
    { name: "Internal Audit", href: "/services/audit-assurance/internal-audit" },
    { name: "Forensic Audit", href: "/services/audit-assurance/forensic-audit" },
    { name: "Due Diligence", href: "/services/audit-assurance/due-diligence" },
    { name: "Risk Assessment", href: "/services/audit-assurance/risk-assessment" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance" },
    { name: "International Taxation", href: "/services/international-taxation" },
    { name: "GST Compliance", href: "/services/gst-compliance" },
    { name: "Accounting & Finance", href: "/services/accounting-finance" },
]

const features = [
    "Examination of financial statements to ensure true and fair presentation",
    "Compliance check with the provisions of the Companies Act, 2013 and applicable accounting standards",
    "Evaluation of internal controls and reporting on deficiencies",
    "Guidance on strengthening accounting and financial reporting systems",
    "Certification and reporting as per statutory requirements",
]

const whyChoose = [
    "Experienced team of CAs, CS, and CPAs with strong technical expertise",
    "Transparent and systematic audit methodology",
    "Industry-specific insights to add value beyond compliance",
]

export default function StatutoryAuditPage() {
    const [isActive, setIsActive] = useState({
        status: false,
        key: "",
    })

    const handleClick = (key) => {
        if (isActive.key === key) {
            setIsActive({ status: false })
        } else {
            setIsActive({ status: true, key })
        }
    }

    return (
        <>
            <Layout headerStyle={1} footerStyle={1} breadcrumbTitle="Statutory Audit">
                <div>
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8">
                                    <div className="serviceauthior-area p-0">
                                        <img src="/assets/images/sectionimg/servicedeailsimg1.png" alt="Statutory Audit Services" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Statutory Audit</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">At SSGA CAs, we provide independent and reliable Statutory Audit services in compliance with the Companies Act and applicable regulatory requirements. Our audit approach goes beyond ensuring statutory compliance — we focus on enhancing transparency, building stakeholder confidence, and identifying opportunities for better governance.</p>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Our experienced team of CAs, CS, and CPAs brings strong technical expertise and industry-specific insights to every engagement. We don't just certify financial statements — we partner with you to strengthen your financial reporting framework and governance practices.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                        <div className="row">
                                            {features.map((feature, index) => (
                                                <div key={index} className="col-lg-6 margin-b16">
                                                    <div className="checkservice-area">
                                                        <p className="font-ks font-15 lineh-22 weight-500 color-29"><i className="fa-solid fa-check text-primary me-2" /> {feature}</p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="row margin-t24">
                                            <div className="col-lg-6">
                                                <div className="approach-area margin-t32">
                                                    <div className="approach-img">
                                                        <img src="/assets/images/icons/stragig1.svg" alt="" className="approahimages ts" />
                                                    </div>
                                                    <div className="approach-text">
                                                        <Link href="/services/audit-assurance/internal-audit" className="font-lora font-20 weight-600 color-29 margin-b ts d-inline-block">Internal Audit</Link>
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ts">Strengthen internal controls and improve risk management through systematic process audits.</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
                                                <div className="approach-area margin-t32">
                                                    <div className="approach-img">
                                                        <img src="/assets/images/icons/approach1.svg" alt="" className="approahimages ts" />
                                                    </div>
                                                    <div className="approach-text">
                                                        <Link href="/services/audit-assurance/forensic-audit" className="font-lora font-20 weight-600 color-29 margin-b ts d-inline-block">Forensic Audit</Link>
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ts">Specialized fraud investigation and financial irregularity detection with litigation support.</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            {whyChoose.map((reason, index) => (
                                                <li key={index} className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12">
                                                    <i className="fa-solid fa-check text-primary me-2" /> {reason}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                                <div className="col-lg-4">
                                    <div className="serviceour-area">
                                        <h1 className="font-lora font-24 lineh-24 weight-600 color-29 margin-b24">Audit & Assurance Services</h1>
                                        {siblingServices.map((service, index) => (
                                            <div key={index} className="singlepalnning-area margin-b20">
                                                <Link href={service.href} className="font-18 font-ks lineh-18 weight-600 color-29 ts">{service.name}</Link>
                                                <span className="ms-2"><i className="fa-solid fa-angle-right ts" /></span>
                                            </div>
                                        ))}
                                        <div className="singlepalnning-area margin-b20 border-top pt-20">
                                            <Link href="/services/audit-assurance" className="font-18 font-ks lineh-18 weight-600 color-29 ts">Back to All Audit Services</Link>
                                            <span className="ms-2"><i className="fa-solid fa-angle-right ts" /></span>
                                        </div>
                                    </div>
                                    <div className="downloadbrowser margin-t32">
                                        <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b20">Download Brochure</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b24">Our consultants will analyze your current processes and provide tailored recommendations for statutory audit compliance.</p>
                                        <div className="doc-btn ts margin-b">
                                            <Link href="#" className="docbtn1 font-ks font-16 weight-700 color ts"><img src="/assets/images/icons/doc2.svg" alt="" /> PDF Download</Link>
                                        </div>
                                        <div className="doc-btn2">
                                            <Link href="#" className="docbtn2 font-ks font-16 weight-700 color-29 ts"><img src="/assets/images/icons/doc1.svg" alt="" className="ts" /> Doc Download</Link>
                                        </div>
                                    </div>
                                    <div className="needed-section margin-t32">
                                        <h1 className="font-lora font-24 lineh-30 weight-600 color-29 margin-b24">If You Need Any Help Contact With Us</h1>
                                        <Link href="tel:+919953856288" className="font-16 weight-700 color fon-ks lineh-16 d-block margin-b16"><img src="/assets/images/icons/phone9.svg" alt="" className="me-2" />+91 99538 56288</Link>
                                        <Link href="mailto:info@ssgacas.com" className="font-16 weight-500 color-30 fon-ks lineh-16 d-block"><img src="/assets/images/icons/email4.svg" alt="" className="me-2" />info@ssgacas.com</Link>
                                    </div>
                                    <div className="quito-contact margin-t32">
                                        <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b20">Get A Free Quote</h1>
                                        <div className="row">
                                            <div className="col-lg-12">
                                                <div className="quitoinput">
                                                    <input type="text" placeholder="Your Name" />
                                                </div>
                                                <div className="quitoinput">
                                                    <input type="email" placeholder="Email Address" />
                                                </div>
                                                <div className="quitoinput">
                                                    <input type="tel" placeholder="Phone Number" />
                                                </div>
                                                <div className="quitoinput">
                                                    <textarea cols={30} rows={4} placeholder="Your Message" />
                                                </div>
                                                <button type="submit" className="quitobtn font-ks font-16 lineh-16 weight-700 color w-100">Submit Now <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span></button>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*===== RELATED SERVICES =====*/}
                    <div className="serviceleftblog-section-area section-padding8">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="sericeleft text-center margin-b60">
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29">Explore Related Services</h1>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                {relatedCategories.map((service, index) => (
                                    <div key={index} className="col-lg-4 col-md-6">
                                        <div className="service3-boxarea margin-b30 bgservice2">
                                            <div className="row">
                                                <div className="col-lg-6">
                                                    <div className="service3-text2">
                                                        <Link href={service.href}>
                                                            <h1 className="font-lora font-22 lineh-24 color-29 weight-600 margin-b">{service.name}</h1>
                                                        </Link>
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Explore our specialized services under {service.name.toLowerCase()}.</p>
                                                        <Link href={service.href} className="font-ks font-16 lineh-16 color-29 weight-700 margin-t d-inline-block laearnmore2">View Services <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="service3-imag1">
                                                        <img src="/assets/images/sectionimg/servicev1img1.png" alt={service.name} />
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                    {/*===== FAQ STARTS=======*/}
                    <div className="faq-section-area section-padding5 otherbg">
                        <img src="/assets/images/elementor/elementor23.png" alt="" className="elementor24" />
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="faq-textarea margin-b60">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b">Frequently Asked Questions</h1>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="accordian-area accourbutton">
                                        <div className="accordion accordian4" id="accordionExample">
                                            <div className="row">
                                                <div className="col-lg-6">
                                                    <div className="accordion-item borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(1)}>
                                                            <button className={isActive.key == 1 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                                                What is a statutory audit?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseOne" className={isActive.key == 1 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-22">A statutory audit is a legally required examination of a company's financial statements to ensure they present a true and fair view, in compliance with the Companies Act, 2013 and applicable accounting standards.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(2)}>
                                                            <button className={isActive.key == 2 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                                                Who needs a statutory audit?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseTwo" className={isActive.key == 2 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">All companies registered under the Companies Act, 2013 are required to undergo statutory audit annually, regardless of size or turnover. This includes private limited, public limited, and one-person companies.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(3)}>
                                                            <button className={isActive.key == 3 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                                What does the statutory audit process involve?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseThree" className={isActive.key == 3 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">The process involves: 1) Planning & risk assessment, 2) Understanding internal controls, 3) Substantive testing of transactions and balances, 4) Review of financial statement disclosures, 5) Issuing the audit report with opinion.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item m-0 borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(4)}>
                                                            <button className={isActive.key == 4 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                                                How long does a statutory audit take?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseFour" className={isActive.key == 4 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">Timeline varies based on company size and complexity. Typically 4-8 weeks for planning and fieldwork, plus 1-2 weeks for reporting. We provide a detailed timeline during the planning phase based on your specific requirements.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="accordian-area accourbutton">
                                                        <div className="accordion accordian4">
                                                            <div className="accordion-item borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(5)}>
                                                                    <button className={isActive.key == 5 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="true" aria-controls="collapseFive">
                                                                        What is the difference between statutory and internal audit?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseFive" className={isActive.key == 5 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-22">Statutory audit is legally mandated and focuses on financial statement opinion. Internal audit is voluntary, focuses on risk management and internal controls, and reports to management/audit committee. Both complement each other for robust governance.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(6)}>
                                                                    <button className={isActive.key == 6 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                                                                        Do you provide audit services for non-profits?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSix" className={isActive.key == 6 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Yes, we provide statutory audit services for Section 8 companies, trusts, societies, and other non-profit organizations, including FCRA audit, Form 10B/10BB, and compliance with Income Tax Act requirements for charitable institutions.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(7)}>
                                                                    <button className={isActive.key == 7 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
                                                                        What happens if audit findings are adverse?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSeven" className={isActive.key == 7 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Adverse findings are communicated to management and the audit committee with specific recommendations. We work collaboratively to address deficiencies, improve controls, and ensure corrective actions are implemented before the next audit cycle.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item m-0 borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(8)}>
                                                                    <button className={isActive.key == 8 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">
                                                                        How do I engage SSGA CAs for statutory audit?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseEight" className={isActive.key == 8 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Contact us through our website, call +91 99538 56288, or email info@ssgacas.com. We'll schedule a discovery meeting to understand your requirements, propose a tailored audit plan with timeline and fees, and upon agreement, commence the engagement.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor23.png" alt="" className="elementor25" />
                    </div>
                    {/*===== FAQ END=======*/}
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b text-capitalize">Ensure Statutory Compliance with Confidence</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Our statutory audit services help businesses meet legal obligations while gaining actionable insights to improve efficiency and governance.</p>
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
                                            Get a Quote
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