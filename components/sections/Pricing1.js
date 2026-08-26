'use client'
import Link from "next/link"
import { useState } from 'react'
export default function Pricing1() {
    const [checked, setChecked] = useState(false)

    const handleToggleChange = () => {
        setChecked(!checked)
    }
    return (
        <>
            <div className="pricing2-plan-section-area section-padding8">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12"  data-aos-duration={800}>
                            <div className="pricing-pan2-header text-center">
                                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">Why SSGA CAs</span>
                                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">The Difference That Drives Results</h1>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4" data-aos="fade-up" data-aos-duration={1000}>
                            <div className="pricing2-textarea">
                                <div className="service2-icon margin-b20">
                                    <img src="/assets/images/icons/icon2.svg" alt="Technical Excellence" />
                                </div>
                                <h2 className="font-outfit font-24 weight-500 lineh-26 color-17 margin-b20">Technical Excellence</h2>
                                <p className="font-outfit font-16 color-15 weight-400 lineh-26">Our team comprises qualified CAs, CS, and CPAs with specialized expertise and continuous professional development to stay ahead of regulatory changes.</p>
                            </div>
                        </div>
                        <div className="col-lg-4" data-aos="fade-up" data-aos-duration={1200}>
                            <div className="pricing2-textarea">
                                <div className="service2-icon margin-b20">
                                    <img src="/assets/images/icons/icon1.svg" alt="Client-Centric Approach" />
                                </div>
                                <h2 className="font-outfit font-24 weight-500 lineh-26 color-17 margin-b20">Client-Centric Approach</h2>
                                <p className="font-outfit font-16 color-15 weight-400 lineh-26">We take time to understand your unique challenges and tailor our solutions to your specific business context, not just apply standard templates.</p>
                            </div>
                        </div>
                        <div className="col-lg-4" data-aos="fade-up" data-aos-duration={1400}>
                            <div className="pricing2-textarea">
                                <div className="service2-icon margin-b20">
                                    <img src="/assets/images/icons/icon3.svg" alt="Proactive Advisory" />
                                </div>
                                <h2 className="font-outfit font-24 weight-500 lineh-26 color-17 margin-b20">Proactive Advisory</h2>
                                <p className="font-outfit font-16 color-15 weight-400 lineh-26">We don't just report on the past—we help you plan for the future with forward-looking insights, risk identification, and strategic recommendations.</p>
                            </div>
                        </div>
                        <div className="col-lg-4" data-aos="fade-up" data-aos-duration={1000}>
                            <div className="pricing2-textarea">
                                <div className="service2-icon margin-b20">
                                    <img src="/assets/images/icons/icon4.webp" alt="Cross-Domain Expertise" />
                                </div>
                                <h2 className="font-outfit font-24 weight-500 lineh-26 color-17 margin-b20">Cross-Domain Expertise</h2>
                                <p className="font-outfit font-16 color-15 weight-400 lineh-26">Integrated solutions spanning audit, tax, corporate law, and international regulations—eliminating the need for multiple service providers.</p>
                            </div>
                        </div>
                        <div className="col-lg-4" data-aos="fade-up" data-aos-duration={1200}>
                            <div className="pricing2-textarea">
                                <div className="service2-icon margin-b20">
                                    <img src="/assets/images/icons/icon5.webp" alt="Technology-Driven" />
                                </div>
                                <h2 className="font-outfit font-24 weight-500 lineh-26 color-17 margin-b20">Technology-Driven Delivery</h2>
                                <p className="font-outfit font-16 color-15 weight-400 lineh-26">Leveraging modern tools, data analytics, and cloud platforms for efficient, accurate, and transparent service delivery.</p>
                            </div>
                        </div>
                        <div className="col-lg-4" data-aos="fade-up" data-aos-duration={1400}>
                            <div className="pricing2-textarea">
                                <div className="service2-icon margin-b20">
                                    <img src="/assets/images/icons/icon6.webp" alt="Integrity & Ethics" />
                                </div>
                                <h2 className="font-outfit font-24 weight-500 lineh-26 color-17 margin-b20">Integrity & Ethics</h2>
                                <p className="font-outfit font-16 color-15 weight-400 lineh-26">Uncompromising commitment to professional ethics, confidentiality, and independence in every engagement we undertake.</p>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12 text-center" data-aos="fade-up" data-aos-duration={1200}>
                            <div className="theme-btn4  d-inline-block margin-left service-center">
                                <Link href="/contact" className="theme-btn5 font-outfit font-16  weight-700 margin-t32">Partner with SSGA CAs <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}