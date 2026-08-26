import Link from "next/link"

export default function Cta3() {
    return (
        <>
            <div className="cta2-section-area section-padding7">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6" data-aos="fade-right" data-aos-duration={1000}>
                            <div className="cta2-textarea">
                                <h1 className="font-outfit font-44 lineh-52 color weight-600 margin-b">Ready to Simplify Your Compliance & Optimize Your Tax Position?</h1>
                                <p className="font-outfit font-16 lineh-26 weight-400 color">Partner with SSGA CAs for expert audit, taxation, and advisory services tailored to your business needs. Let's discuss how we can add value to your organization.</p>
                            </div>
                        </div>
                        <div className="col-lg-2" />
                        <div className="col-lg-4" data-aos="fade-left" data-aos-duration={1000}>
                            <div className="cta2-from-area">
                                <form>
                                    <div className="input1-area">
                                        <input type="email" placeholder="Enter your email" />
                                    </div>
                                    <div className="theme5-btn">
                                        <Link href="/contact" className="font-16 weight-700 lineh-16 color font-outfit">Get in Touch <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <img src="/assets/images/elementor/elementor13.webp" alt="" className="elementor-13" />
            </div>
        </>
    )
}