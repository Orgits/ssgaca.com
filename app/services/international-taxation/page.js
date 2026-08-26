'use client'
import Layout from "@/components/layout/Layout"
import Link from "next/link"
import { useState } from 'react'

const subServices = [
    {
        name: "Transfer Pricing",
        href: "/services/international-taxation/transfer-pricing",
        description: "Comprehensive transfer pricing documentation, benchmarking studies, APA support, and dispute resolution for related party transactions.",
        icon: "/assets/images/icons/approach1.svg"
    },
    {
        name: "DTAA Advisory",
        href: "/services/international-taxation/dtaa",
        description: "Double Taxation Avoidance Agreement analysis, treaty benefits, residence certification, and cross-border tax optimization.",
        icon: "/assets/images/icons/stragig1.svg"
    },
    {
        name: "Cross-Border Taxation",
        href: "/services/international-taxation/cross-border-taxation",
        description: "Tax structuring for cross-border investments, M&A, financing, and operations with multi-jurisdictional compliance.",
        icon: "/assets/images/icons/approach1.svg"
    },
    {
        name: "Expat Taxation",
        href: "/services/international-taxation/expat-taxation",
        description: "Personal tax compliance for expatriates including residency planning, tax equalization, and social security optimization.",
        icon: "/assets/images/icons/stragig1.svg"
    },
    {
        name: "Foreign Investment Compliance",
        href: "/services/international-taxation/foreign-investment-compliance",
        description: "FDI compliance, ODI reporting, ECB regulations, and FEMA advisory for inbound and outbound investments.",
        icon: "/assets/images/icons/approach1.svg"
    },
]

const relatedServices = [
    { name: "Audit & Assurance", href: "/services/audit-assurance" },
    { name: "Taxation & Litigation", href: "/services/taxation" },
    { name: "Corporate Compliance", href: "/services/corporate-compliance" },
    { name: "NRI Services", href: "/services/nri-services" },
    { name: "Business Infrastructure", href: "/services/business-infrastructure" },
    { name: "Accounting & Finance", href: "/services/accounting-finance" },
]

const features = [
    "Transfer pricing documentation (Master File, Local File, CbCR)",
    "Benchmarking studies and comparable search for TP compliance",
    "Advance Pricing Agreement (APA) application and negotiation",
    "DTAA benefit analysis and treaty shopping risk assessment",
    "Permanent Establishment (PE) risk evaluation and mitigation",
    "Withholding tax optimization on cross-border payments",
    "Expatriate tax planning and compliance (Indian and foreign)",
    "Social security agreements and Certificate of Coverage (CoC)",
    "FDI policy compliance, sectoral caps, and entry routes",
    "Overseas Direct Investment (ODI) and ECB compliance",
    "Foreign portfolio investment (FPI) tax advisory",
    "GAAR and BEPS Action Plan compliance assessment",
]

const whyChoose = [
    "Specialized international tax team with Big 4 experience",
    "Multi-jurisdictional expertise across 20+ countries",
    "Technology-enabled TP documentation and compliance",
    "Proactive BEPS 2.0 and Pillar One/Two readiness",
]

export default function InternationalTaxationPage() {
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
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="International Taxation">
                <div>
                    <div className="serviceleft-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-8">
                                    <div className="serviceauthior-area p-0">
                                        <img src="/assets/images/sectionimg/servicedeailsimg1.webp" alt="International Taxation Services" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">International Taxation Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">SSGA CAs provides specialized international taxation advisory for businesses operating across borders. Our team combines deep technical knowledge of Indian and international tax laws with practical experience in cross-border transactions, transfer pricing, and expatriate taxation to deliver compliant and optimized solutions.</p>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">In an increasingly interconnected global economy, managing cross-border tax risks requires proactive planning and expert execution. We help you navigate complex treaty networks, transfer pricing regulations, and anti-avoidance rules while maximizing legitimate tax efficiencies.</p>
                                        <div className="border30" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">Our International Tax Services</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Explore our comprehensive range of international taxation services designed for global businesses and mobile workforce.</p>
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
                                            {subServices.slice(2, 4).map((service, index) => (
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
                                            <div className="col-lg-6">
                                                <div className="approach-area margin-t32">
                                                    <div className="approach-img">
                                                        <img src={subServices[4].icon} alt="" className="approahimages ts" />
                                                    </div>
                                                    <div className="approach-text">
                                                        <Link href={subServices[4].href} className="font-lora font-20 weight-600 color-29 margin-b ts d-inline-block">{subServices[4].name}</Link>
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ts">{subServices[4].description}</p>
                                                    </div>
                                                </div>
                                            </div>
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
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b24">Our consultants will analyze your cross-border tax exposure and provide tailored recommendations for compliance and optimization.</p>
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
                                                                What is transfer pricing?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseOne" className={isActive.key == 1 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-22">Transfer pricing refers to the pricing of transactions between related parties (associated enterprises). It ensures that such transactions are priced at arm's length, as if they were between independent parties, to prevent profit shifting and tax base erosion.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(2)}>
                                                            <button className={isActive.key == 2 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                                                When is transfer pricing documentation required?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseTwo" className={isActive.key == 2 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">In India, TP documentation is mandatory if aggregate international transactions exceed ₹1 crore or specified domestic transactions exceed ₹20 crore. Master File is required if consolidated group revenue exceeds ₹500 crore and international transactions exceed ₹50 crore.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(3)}>
                                                            <button className={isActive.key == 3 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                                What is DTAA benefit?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseThree" className={isActive.key == 3 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">DTAA (Double Taxation Avoidance Agreement) benefits allow taxpayers to claim relief from double taxation on income earned in one country while being resident of another. Benefits include reduced withholding tax rates, exemption methods, and tax credit mechanisms.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item m-0 borderlefts">
                                                        <h2 className="accordion-header" onClick={() => handleClick(4)}>
                                                            <button className={isActive.key == 4 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                                                Do you handle expatriate tax compliance?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseFour" className={isActive.key == 4 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">Yes, our Expat Taxation services cover Indian tax compliance for foreign nationals, tax equalization policies, hypothetical tax calculations, social security agreements (SSA), Certificate of Coverage, and repatriation tax planning.</p>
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
                                                                        What is Foreign Investment Compliance?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseFive" className={isActive.key == 5 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-22">Foreign Investment Compliance covers FDI policy adherence, sectoral caps, entry routes (automatic/approval), ODI for Indian entities investing abroad, ECB guidelines, and FEMA reporting (FC-GPR, FC-TRS, APR, etc.).</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(6)}>
                                                                    <button className={isActive.key == 6 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                                                                        Can you assist with APA applications?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSix" className={isActive.key == 6 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Yes, we provide end-to-end Advance Pricing Agreement (APA) support including pre-filing consultation, economic analysis, comparable search, application preparation, negotiation with tax authorities, and post-APA compliance monitoring.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(7)}>
                                                                    <button className={isActive.key == 7 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
                                                                        What is BEPS 2.0 impact on my business?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSeven" className={isActive.key == 7 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">BEPS 2.0 (Pillar One & Two) introduces global minimum tax (15%) and profit reallocation rules for large MNEs (€750M+ revenue). We help assess applicability, prepare for compliance, and model financial impact for proactive planning.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item m-0 borderlefts">
                                                                <h2 className="accordion-header" onClick={() => handleClick(8)}>
                                                                    <button className={isActive.key == 8 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">
                                                                        How do I engage SSGA CAs for international tax?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseEight" className={isActive.key == 8 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Contact us at +91 99538 56288 or info@ssgaca.com. We'll schedule a cross-border tax diagnostic to understand your global footprint, identify risk areas, propose a tailored engagement plan, and commence services upon agreement.</p>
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
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b text-capitalize">Navigate Global Tax Complexity with Confidence</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Partner with SSGA CAs for international taxation services that ensure compliance and unlock value across borders. Contact us to discuss your requirements.</p>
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