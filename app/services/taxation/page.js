'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from 'react'

const subServices = [
    {
        name: "Income Tax Litigation",
        href: "/services/taxation/income-tax-litigation",
        description: "Expert representation in income tax disputes, appeals, and litigation before appellate authorities and tribunals.",
        icon: "/assets/images/icons/approach1.svg"
    },
    {
        name: "Corporate Law Disputes",
        href: "/services/taxation/corporate-law-disputes",
        description: "Resolution of corporate law disputes including oppression & mismanagement, class actions, and regulatory proceedings.",
        icon: "/assets/images/icons/stragig1.svg"
    },
    {
        name: "Personal Tax Filing",
        href: "/services/taxation/personal-tax-filing",
        description: "Accurate and timely personal income tax return filing with optimization of deductions, exemptions, and tax planning.",
        icon: "/assets/images/icons/approach1.svg"
    },
    {
        name: "Corporate Tax Filing",
        href: "/services/taxation/corporate-tax-filing",
        description: "Corporate tax compliance including return filing, advance tax, TDS compliance, and tax audit coordination.",
        icon: "/assets/images/icons/stragig1.svg"
    },
]

const relatedServices = [
    { name: "Audit & Assurance", href: "/services/audit-assurance" },
    { name: "International Taxation", href: "/services/international-taxation" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance" },
    { name: "GST Compliance", href: "/services/gst-compliance" },
    { name: "NRI Services", href: "/services/nri-services" },
    { name: "Accounting & Finance", href: "/services/accounting-finance" },
]

const features = [
    "Income tax return filing for individuals, HUFs, and corporates",
    "Tax audit under Section 44AB and tax audit report preparation",
    "Representation before Income Tax Appellate Tribunal (ITAT) and High Courts",
    "Advance tax computation, payment, and interest calculation",
    "TDS/TCS compliance, return filing, and certificate issuance",
    "Tax planning and optimization for individuals and businesses",
    "Assessment and appellate proceedings management",
    "International taxation and transfer pricing compliance",
    "Corporate restructuring tax implications and advisory",
    "Search, survey, and seizure proceedings support",
]

const whyChoose = [
    "Experienced tax professionals with litigation expertise",
    "Proven track record in complex tax disputes and appeals",
    "Technology-driven compliance with real-time updates",
    "Industry-specific tax knowledge across sectors",
]

export default function TaxationPage() {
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
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Taxation & Litigation">
                <div>
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8">
                                    <div className="serviceauthior-area p-0">
                                        <img src="/assets/images/sectionimg/servicedeailsimg1.webp" alt="Taxation & Litigation Services" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Taxation & Litigation Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">SSGA CAs provides comprehensive taxation and litigation services covering direct taxes, corporate law disputes, and regulatory compliance. Our team of experienced tax professionals delivers strategic advice and robust representation to optimize your tax position and resolve disputes effectively.</p>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">We combine deep technical expertise with practical business understanding to deliver solutions that are both compliant and commercially viable. From routine tax filings to complex litigation, we stand with you at every step.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">Our Taxation Approach</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Discover how SSGA CAs can be your strategic tax partner. Our specialized services are designed to navigate the complexities of India's tax landscape while maximizing value for your business.</p>
                                        <div className="row margin-t24">
                                            {subServices.slice(0, 2).map((service, index) => (
                                                <div key={index} className="col-lg-6">
                                                    <div className="approach-area margin-t32">
                                                        <div className="approach-img">
                                                            <img src={service.icon} alt="" className="approahimages ts" />
                                                        </div>
                                                        <div className="approach-text">
                                                            <Link href={service.href} className="font-lora font-20 weight-600 color-29 margin-b ts d-inline-block">{service.name}</Link>
                                                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ts">{service.description}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="row margin-t24">
                                            {subServices.slice(2).map((service, index) => (
                                                <div key={index} className="col-lg-6">
                                                    <div className="approach-area margin-t32">
                                                        <div className="approach-img">
                                                            <img src={service.icon} alt="" className="approahimages ts" />
                                                        </div>
                                                        <div className="approach-text">
                                                            <Link href={service.href} className="font-lora font-20 weight-600 color-29 margin-b ts d-inline-block">{service.name}</Link>
                                                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ts">{service.description}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="border30" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Key Service Areas</h1>
                                        <div className="row margin-b20">
                                            {features.map((feature, index) => (
                                                <div key={index} className="col-lg-6 margin-b16">
                                                    <div className="checkservice-area">
                                                        <p className="font-ks font-15 lineh-22 weight-500 color-29"><i className="fa-solid fa-check text-primary me-2" /> {feature}</p>
                                                    </div>
                                                </div>
                                            ))}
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
                                        <h1 className="font-lora font-24 lineh-24 weight-600 color-29 margin-b24">Our Services</h1>
                                        {subServices.map((service, index) => (
                                            <div key={index} className="singlepalnning-area margin-b20">
                                                <Link href={service.href} className="font-18 font-ks lineh-18 weight-600 color-29 ts">{service.name}</Link>
                                                <span className="ms-2"><i className="fa-solid fa-angle-right ts" /></span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="downloadbrowser margin-t32">
                                        <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b20">Download Brochure</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b24">Our consultants will analyze your current tax position and provide tailored recommendations for optimization and compliance.</p>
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
                                        <Link href="mailto:info@ssgaca.com" className="font-16 weight-500 color-30 fon-ks lineh-16 d-block"><img src="/assets/images/icons/email4.svg" alt="" className="me-2" />info@ssgaca.com</Link>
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
                                {relatedServices.map((service, index) => (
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
                                                        <img src="/assets/images/sectionimg/servicev1img1.webp" alt={service.name} />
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
                        <img src="/assets/images/elementor/elementor23.webp" alt="" className="elementor24" />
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
                                                                What tax services do you offer?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseOne" className={isActive.key == 1 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-22">We offer comprehensive taxation services including Income Tax Litigation, Corporate Law Disputes, Personal Tax Filing, Corporate Tax Filing, Tax Audit, TDS Compliance, Advance Tax, and Tax Planning for individuals and businesses.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(2)}>
                                                            <button className={isActive.key == 2 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                                                Can you handle income tax appeals?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseTwo" className={isActive.key == 2 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">Yes, our Income Tax Litigation practice includes representation before CIT(A), ITAT, High Courts, and Supreme Court. We handle appeals, revisions, rectifications, and stay applications with a strong track record of favorable outcomes.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(3)}>
                                                            <button className={isActive.key == 3 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                                Do you provide tax planning services?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseThree" className={isActive.key == 3 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">Absolutely. We provide strategic tax planning for individuals, HUFs, and corporates including salary restructuring, investment planning, business restructuring, and cross-border tax optimization within the legal framework.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item m-0 borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(4)}>
                                                            <button className={isActive.key == 4 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                                                What is your approach to tax litigation?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseFour" className={isActive.key == 4 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">Our litigation approach: 1) Thorough case analysis and legal research, 2) Strategic positioning and precedent identification, 3) Robust documentation and evidence compilation, 4) Effective representation at hearings, 5) Continuous client communication and settlement exploration where appropriate.</p>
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
                                                                        Can you help with corporate law disputes?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseFive" className={isActive.key == 5 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-22">Yes, we handle corporate law disputes including oppression & mismanagement (Sections 241-242), class actions, NCLT/NCLAT proceedings, shareholder disputes, and regulatory actions by ROC, SEBI, and other authorities.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(6)}>
                                                                    <button className={isActive.key == 6 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                                                                        Do you handle TDS/TCS compliance?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSix" className={isActive.key == 6 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Yes, we provide end-to-end TDS/TCS compliance including deduction/collection verification, return filing (24Q, 26Q, 27Q), certificate issuance (Form 16/16A), interest computation, and representation in TDS proceedings.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(7)}>
                                                                    <button className={isActive.key == 7 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
                                                                        What industries do you serve for tax services?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSeven" className={isActive.key == 7 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">We serve Manufacturing, Technology, Financial Services, Real Estate, Healthcare, Startups, E-commerce, Non-profits, and HNIs. Our team has sector-specific tax expertise to address industry-specific challenges and opportunities.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item m-0 borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(8)}>
                                                                    <button className={isActive.key == 8 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">
                                                                        How do I engage SSGA CAs for tax services?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseEight" className={isActive.key == 8 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Contact us through our website, call +91 99538 56288, or email info@ssgaca.com. We'll schedule a discovery meeting to understand your tax requirements, propose a tailored engagement plan with scope and fees, and commence services upon agreement.</p>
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
                        <img src="/assets/images/elementor/elementor23.webp" alt="" className="elementor25" />
                    </div>
                    {/*===== FAQ END=======*/}
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b text-capitalize">Optimize Your Tax Position with Expert Guidance</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Partner with SSGA CAs for taxation and litigation services that protect your interests and maximize value. Contact us to discuss your requirements.</p>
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
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors73" />
                    </div>
                </div>
            </Layout>
        </>
    )
}