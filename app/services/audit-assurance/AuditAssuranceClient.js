'use client'

import Link from "next/link"
import { useState } from 'react'

export default function AuditAssuranceClient({ subServices, relatedServices, faqs, category }) {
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
        <div>
            <div className="serviceleft-section-area section-padding5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="serviceauthior-area p-0">
                                <img src="/assets/images/sectionimg/servicedeailsimg1.webp" alt="Audit & Assurance Services" />
                                <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Audit & Assurance Services</h1>
                                <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">At SSGA CAs, we provide independent, reliable, and value-adding audit services that go beyond ensuring statutory compliance. Our approach focuses on enhancing transparency, building stakeholder confidence, and identifying opportunities for better governance across all audit engagements.</p>
                                <p className="font-ks font-16 lineh-26 weight-500 color-30">Our mission is to be more than just auditors — we aim to be your strategic partners, working collaboratively to transform your vision into reality. By combining industry insights with tailored solutions, we help you navigate the complexities of today's regulatory landscape and achieve sustainable growth.</p>
                                <div className="border30" />
                                <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20">Our Audit Approach</h1>
                                <p className="font-ks font-16 lineh-26 weight-500 color-30">Discover how SSGA CAs can be your guiding force in navigating the challenges of today's competitive landscape. Explore our range of specialized audit and assurance services designed to revolutionize the way you manage compliance and governance.</p>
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
                                <div className="border30" />
                                <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Benefits of Our Audit & Assurance Services</h1>
                                <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">Our comprehensive audit solutions focus on financial analysis, risk mitigation, compliance assurance, and governance enhancement. We help businesses make informed decisions, optimize processes, and allocate capital effectively. Our consultants focus on optimizing business processes and operations to improve efficiency and stakeholder confidence.</p>
                                <div className="row margin-b20">
                                    <div className="col-lg-4">
                                        <div className="checkservice-area">
                                            <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Statutory Compliance Assurance</p>
                                        </div>
                                        <div className="checkservice-area">
                                            <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Risk Identification & Mitigation</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <div className="checkservice-area">
                                            <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Internal Control Strengthening</p>
                                        </div>
                                        <div className="checkservice-area">
                                            <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Fraud Detection & Prevention</p>
                                        </div>
                                    </div>
                                    <div className="col-lg-4">
                                        <div className="checkservice-area">
                                            <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Operational Efficiency Gains</p>
                                        </div>
                                        <div className="checkservice-area">
                                            <p className="font-ks font-16 lineh-16 weight-600 color-29"><i className="fa-solid fa-check text-primary me-2" /> Governance Enhancement</p>
                                        </div>
                                    </div>
                                </div>
                                <p className="font-ks font-16 lineh-26 weight-500 color-30">Your success is our priority. We work collaboratively, providing ongoing support to ensure your long-term growth. With years of experience across diverse industries, we bring practical insights to every engagement.</p>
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
                                <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b24">Our consultants will analyze your current processes and provide tailored recommendations for audit and assurance improvements.</p>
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
            <FAQAccordion faqs={faqs} />
            {/*===== CTA STARST=======*/}
            <div className="cta5-section-area section-padding4">
                <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="cta5-auhtor6-area">
                                <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b text-capitalize">Ensure Compliance & Strengthen Governance</h1>
                                <p className="font-ks font-16 lineh-26 weight-500 color-21">Partner with SSGA CAs for audit and assurance services that add real value to your business. Contact us to discuss your requirements.</p>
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
    )
}

function FAQAccordion({ faqs }) {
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
                                        {faqs.slice(0, Math.ceil(faqs.length / 2)).map((faq, index) => (
                                            <div key={index} className={`accordion-item borderlefts ${index === Math.ceil(faqs.length / 2) - 1 ? 'm-0' : ''}`}>
                                                <h2 className="accordion-header" onClick={() => handleClick(faq.id)}>
                                                    <button className={isActive.key == faq.id ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${faq.id}`} aria-expanded={isActive.key == faq.id} aria-controls={`collapse${faq.id}`}>
                                                        {faq.question}
                                                    </button>
                                                </h2>
                                                <div id={`collapse${faq.id}`} className={isActive.key == faq.id ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                    <div className="accordion-body">
                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">{faq.answer}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="col-lg-6">
                                        <div className="accordian-area accourbutton">
                                            <div className="accordion accordian4">
                                                {faqs.slice(Math.ceil(faqs.length / 2)).map((faq, index) => (
                                                    <div key={index} className={`accordion-item borderlefts ${index === faqs.length - Math.ceil(faqs.length / 2) - 1 ? 'm-0' : ''}`}>
                                                        <h2 className="accordion-header" onClick={() => handleClick(faq.id)}>
                                                            <button className={isActive.key == faq.id ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${faq.id}`} aria-expanded={isActive.key == faq.id} aria-controls={`collapse${faq.id}`}>
                                                                {faq.question}
                                                            </button>
                                                        </h2>
                                                        <div id={`collapse${faq.id}`} className={isActive.key == faq.id ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30">{faq.answer}</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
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
    )
}