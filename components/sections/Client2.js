import Link from "next/link"

export default function Client2() {
    return (
        <>
            <div className="client-section-area section-padding5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="animationdiv" data-aos="fade-left" data-aos-duration={1000}>
                                <div className="client-author-area margin-b30">
                                    <div className="client-icon">
                                        <img src="/assets/images/icons/client1.svg" alt="Discovery" />
                                    </div>
                                    <div className="client-main-pera">
                                        <h1 className="font-24 lineh-26 weight-600 font-outfit color-17 margin-b14"><Link href="/contact" className="color-17">Discovery & Understanding</Link></h1>
                                        <p className="font-outfit font-16 lineh-26 weight-400 color-22 ">We begin by thoroughly understanding your business, challenges, and objectives through detailed discussions and preliminary analysis.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="animationdiv" data-aos="fade-left" data-aos-duration={1200}>
                                <div className="client-author-area margin-b30">
                                    <div className="client-icon">
                                        <img src="/assets/images/icons/client2.svg" alt="Strategy" />
                                    </div>
                                    <div className="client-main-pera">
                                        <h1 className="font-24 lineh-26 weight-600 font-outfit color-17 margin-b14"><Link href="/contact" className="color-17">Strategic Planning</Link></h1>
                                        <p className="font-outfit font-16 lineh-26 weight-400 color-22 ">Based on our discovery, we develop a customized strategy with clear milestones, timelines, and deliverables tailored to your needs.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="animationdiv" data-aos="fade-left" data-aos-duration={1400}>
                                <div className="client-author-area">
                                    <div className="client-icon">
                                        <img src="/assets/images/icons/client3.svg" alt="Execution" />
                                    </div>
                                    <div className="client-main-pera">
                                        <h1 className="font-24 lineh-26 weight-600 font-outfit color-17 margin-b14"><Link href="/contact" className="color-17 ts">Execution & Delivery</Link></h1>
                                        <p className="font-outfit font-16 lineh-26 weight-400 color-22 ">Our experienced team executes the plan with precision, keeping you informed at every step and ensuring quality delivery.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6" data-aos="fade-right" data-aos-duration={1000}>
                            <div className="works-text-area">
                                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">Our Approach</span>
                                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b24">A Structured Process for Reliable Results</h1>
                                <p className="font-outfit font-16 lineh-26 weight-400 color-17 margin-b">Our proven methodology ensures that every engagement delivers measurable value. We combine technical rigor with commercial pragmatism to solve complex challenges.</p>
                                <p className="font-outfit font-16 lineh-26 weight-400 color-17 margin-b">From initial consultation to ongoing support, we maintain transparent communication, proactive risk management, and a commitment to excellence that has earned the trust of clients across industries.</p>
                                <div className="theme-btn4 margin-t32 margn-left" data-aos="fade-right" data-aos-duration={1200}>
                                    <Link href="/contact" className="theme-btn5 font-outfit font-16  weight-700 ">Start Your Engagement <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}