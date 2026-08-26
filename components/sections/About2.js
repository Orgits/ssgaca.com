import Link from "next/link"

export default function About2() {
    return (
        <>
            <div className="about2-section-area section-padding5">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="about2-author-images">
                                <div className="about2-scetion-images" data-aos="zoom-out" data-aos-duration={1200}>
                                    <img src="/assets/images/sectionimg/about3-img.webp" alt="SSGA CAs Team" />
                                </div>
                                <div className="row">
                                    <div className="col-lg-6" data-aos="fade-up" data-aos-duration={1400}>
                                        <div className="about-2-authr1">
                                            <img src="/assets/images/sectionimg/about4-img.webp" alt="SSGA CAs Office" />
                                        </div>
                                    </div>
                                    <div className="col-lg-6" data-aos="fade-up" data-aos-duration={1600}>
                                        <div className="about-2-authr1">
                                            <img src="/assets/images/sectionimg/about5-img.webp" alt="SSGA CAs Client Meeting" />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6" data-aos="fade-left" data-aos-duration={800}>
                            <div className="about-2-textarea">
                                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">About SSGA CAs</span>
                                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20" data-aos="fade-left" data-aos-duration={1000}>Your Trusted Partner in Audit, Tax & Corporate Advisory</h1>
                                <div className="pera-background" data-aos="fade-left" data-aos-duration={1200}>
                                    <p className="font-outfit font-16 lineh-26 color-17 weight-500">SSGA CAs is a premier Chartered Accountants firm committed to delivering excellence in audit, taxation, corporate compliance, and business advisory services. With a team of experienced CAs, Company Secretaries, and CPAs, we serve clients across diverse industries with integrity, professionalism, and deep domain expertise.</p>
                                </div>
                                <p className="font-outfit font-16 lineh-26 colorp weight-400">Our approach combines technical excellence with practical business insights. We don't just ensure compliance—we help you identify opportunities, mitigate risks, and achieve your strategic objectives. From startups to established enterprises, from domestic operations to cross-border transactions, SSGA CAs is your trusted advisor at every stage of your business journey.</p>
                                <div className="theme-btn4 margin-t32 d-inline-block margn-left" data-aos="fade-up" data-aos-duration={1400}>
                                    <Link href="/about" className="theme-btn5 font-outfit font-16  weight-700 ">Explore Our Services <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}