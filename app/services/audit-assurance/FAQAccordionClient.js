'use client'

import { useState } from 'react'

export default function FAQAccordionClient({ faqs }) {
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