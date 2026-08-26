"use client";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import { useState } from "react";

const faqs = [
    {
        question: "What types of services does SSGA CAs offer?",
        answer: "SSGA CAs offers comprehensive services across Audit & Assurance, Taxation & Litigation, International Taxation, Corporate Compliance, NRI Services, Accounting & Finance, GST Compliance, and Business Infrastructure. Visit our Services page for detailed information."
    },
    {
        question: "How can I schedule a consultation?",
        answer: "You can schedule a consultation by filling out the contact form on our Contact page, calling us at +91 99538 56288, or emailing info@ssgaca.com. Our team will respond within 30 minutes during business hours."
    },
    {
        question: "What industries do you specialize in?",
        answer: "We serve clients across diverse industries including Manufacturing, Technology & IT, Financial Services, Real Estate, Healthcare, Startups, E-commerce, and more. Our team has sector-specific expertise to address industry-specific challenges."
    },
    {
        question: "Do you handle international tax matters?",
        answer: "Yes, we have a dedicated International Taxation practice covering Transfer Pricing, DTAA Advisory, Cross-Border Taxation, Expat Taxation, and Foreign Investment Compliance. Our team has deep expertise in both domestic and international tax frameworks."
    },
    {
        question: "Can you help with NRI tax compliance?",
        answer: "Absolutely. Our NRI Services include NRI Tax Filing, Foreign Remittance Compliance (Form 15CA/15CB), and Property Taxation for NRIs. We provide end-to-end support for NRIs to stay compliant with Indian tax laws and FEMA regulations."
    },
    {
        question: "What is your approach to client engagements?",
        answer: "We follow a structured four-step process: Discovery & Understanding, Strategic Planning, Execution & Delivery, and Ongoing Support. This ensures we thoroughly understand your needs, develop tailored solutions, deliver quality results, and provide continuous value."
    },
    {
        question: "Do you provide GST litigation support?",
        answer: "Yes, our GST Compliance practice includes comprehensive litigation support - representation before GST authorities, appellate authorities, and tribunals; handling show cause notices, audits, investigations, and refund disputes."
    },
    {
        question: "What makes SSGA CAs different from other firms?",
        answer: "Our differentiators include cross-domain expertise (audit, tax, advisory under one roof), proactive advisory approach, technology-driven delivery, deep industry specialization, and an unwavering commitment to integrity and client success. We build long-term partnerships, not just transactional relationships."
    },
    {
        question: "Do you offer virtual CFO services?",
        answer: "Yes, our Accounting & Finance practice includes Virtual CFO Services providing strategic financial leadership, financial planning & analysis, cash flow management, budgeting & forecasting, and board reporting for growing businesses."
    },
    {
        question: "What is the typical timeline for a statutory audit?",
        answer: "[SSGA TO PROVIDE] The timeline depends on the size and complexity of the entity. Typically, planning takes 2-3 weeks, fieldwork 3-6 weeks, and reporting 1-2 weeks. We provide a detailed timeline during the planning phase."
    },
    {
        question: "How do you ensure data confidentiality and security?",
        answer: "[SSGA TO PROVIDE] We implement industry-standard security measures including encrypted communications, secure data rooms, access controls, and confidentiality agreements. Our team undergoes regular data protection training."
    },
    {
        question: "What are your fee structures?",
        answer: "[SSGA TO PROVIDE] Our fees are typically based on the scope and complexity of the engagement. We offer fixed-fee arrangements for defined-scope work and time-based billing for advisory services. We provide transparent fee estimates upfront."
    },
];

export default function FAQContent() {
    const [activeIndex, setActiveIndex] = useState(0);

    const handleClick = (index) => {
        setActiveIndex(activeIndex === index ? -1 : index);
    };

    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Frequently Asked Questions">
                <div>
                    {/*===== FAQ SECTION STARTS=======*/}
                    <div className="faq-section-area section-padding5">
                        <img src="/assets/images/elementor/elementor23.webp" alt="" className="elementor24" />
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="faq-textarea margin-b60">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b">Frequently Asked Questions</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30">Find answers to common questions about our services, expertise, and engagement process. Can't find what you're looking for? <Link href="/contact" className="color-29 weight-600">Contact us</Link> directly.</p>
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
                                                        <div key={index} className="accordion-item bordernone">
                                                            <h2 className="accordion-header" onClick={() => handleClick(index)}>
                                                                <button className={activeIndex === index ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${index}`} aria-expanded={activeIndex === index} aria-controls={`collapse${index}`}>
                                                                    {faq.question}
                                                                </button>
                                                            </h2>
                                                            <div id={`collapse${index}`} className={activeIndex === index ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                <div className="accordion-body">
                                                                    <p className="font-ks font-16 lineh-26 weight-500 color-30 ">{faq.answer}</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="accordian-area accourbutton">
                                                        <div className="accordion accordian4">
                                                            {faqs.slice(Math.ceil(faqs.length / 2)).map((faq, index) => {
                                                                const actualIndex = index + Math.ceil(faqs.length / 2);
                                                                return (
                                                                    <div key={actualIndex} className="accordion-item bordernone">
                                                                        <h2 className="accordion-header" onClick={() => handleClick(actualIndex)}>
                                                                            <button className={activeIndex === actualIndex ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target={`#collapse${actualIndex}`} aria-expanded={activeIndex === actualIndex} aria-controls={`collapse${actualIndex}`}>
                                                                                {faq.question}
                                                                            </button>
                                                                        </h2>
                                                                        <div id={`collapse${actualIndex}`} className={activeIndex === actualIndex ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                            <div className="accordion-body">
                                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30 ">{faq.answer}</p>
                                                                            </div>
                                                                        </div>
                                                                    </div>
                                                                );
                                                            })}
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
                    {/*===== CTA STARTS=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Still Have Questions? We're Here to Help</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Whether you need audit, tax, compliance, or advisory services, our team is ready to assist. Reach out for a no-obligation discussion.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">
                                            Schedule Consultation
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                        <Link href="tel:+919953856288" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">
                                            Call Us Now
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors73" />
                    </div>
                    {/*===== CTA END=======*/}
                </div>
            </Layout>
        </>
    );
}