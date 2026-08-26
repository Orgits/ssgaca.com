import Link from "next/link"

export default function Blog2() {
    return (
        <>
            <div className="blog2-scetion-area section-padding5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12" data-aos="fade-down" data-aos-duration={800}>
                            <div className="blog2-textarea text-center margin-b60">
                                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">Our Insights</span>
                                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17">Latest Insights & Updates</h1>
                            </div>
                        </div>
                    </div>
                    <div className="row align-items-center">
                        <div className="col-lg-6" data-aos="zoom-out" data-aos-duration={1000}>
                            <div className="blog2-author-area">
                                <div className="blog2-images">
                                    <img src="/assets/images/sectionimg/blog2-img.webp" alt="Tax Updates" />
                                </div>
                                <div className="blog-auhtor2-text blog2-author-poition " data-aos="zoom-out" data-aos-duration={1400}>
                                    <div className="blog2-ahtuor2 blog-2ahthor">
                                        <div className="blog-date-list margin-b">
                                            <img src="/assets/images/icons/daterange1.webp" alt="" />
                                            <Link href="#" className="font-16 lineh-16 font-outfit weight-500 color ts">[SSGA TO PROVIDE DATE]</Link>
                                        </div>
                                        <Link href="/insights/budget-2024-key-highlights" className="ts">
                                            <h1 className="font-20 font-outfit color lineh-20 weight-600 margin-b ts">Union Budget 2024: Key Tax Highlights for Businesses</h1>
                                        </Link>
                                        <p className="font-16 font-outfit lineh-26 weight-400 color ts">A comprehensive analysis of the key tax proposals in the Union Budget 2024 and their impact on corporate taxation, personal tax, and GST compliance.</p>
                                        <Link href="/insights/budget-2024-key-highlights" className="font-16 font-outfit weight-700 color lineh-26 text-uppercase margin-t32 d-inline-block learn-more learn-more1 ts">READ MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="blog-auhtor2-text margin-b30" data-aos="zoom-in" data-aos-duration={1200}>
                                <div className="blog2-ahtuor2">
                                    <div className="blog-date-list margin-b">
                                        <img src="/assets/images/icons/daterane.webp" alt="" className="ts" />
                                        <Link href="#" className="font-16 lineh-16 font-outfit weight-500 color-17 ts">[SSGA TO PROVIDE DATE]</Link>
                                    </div>
                                    <Link href="/insights/transfer-pricing-documentation">
                                        <h1 className="font-20 font-outfit color-17 lineh-20 weight-600 margin-b14 ts">Transfer Pricing Documentation: Compliance Requirements & Best Practices</h1>
                                    </Link>
                                    <p className="font-16 font-outfit lineh-26 weight-400 color-17 margin-b24 ts">Understanding the mandatory documentation requirements for transfer pricing compliance in India and practical tips for maintaining contemporaneous records.</p>
                                    <Link href="/insights/transfer-pricing-documentation" className="font-16 font-outfit weight-700 color-17 ts lineh-26 text-uppercase d-inline-block learn-more">READ MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                </div>
                            </div>
                            <div className="blog-auhtor2-text " data-aos="zoom-in" data-aos-duration={1400}>
                                <div className="blog2-ahtuor2">
                                    <div className="blog-date-list margin-b">
                                        <img src="/assets/images/icons/daterane.webp" alt="" className="ts" />
                                        <Link href="#" className="font-16 lineh-16 font-outfit weight-500 color-17 ts">[SSGA TO PROVIDE DATE]</Link>
                                    </div>
                                    <Link href="/insights/gst-amnesty-scheme">
                                        <h1 className="font-20 font-outfit color-17 lineh-20 weight-600 margin-b14 ts">GST Amnesty Scheme: Opportunity for Taxpayers to Regularize Past Non-Compliance</h1>
                                    </Link>
                                    <p className="font-16 font-outfit lineh-26 weight-400 color-17 margin-b24 ts">Overview of the GST amnesty scheme, eligibility criteria, procedural requirements, and strategic considerations for businesses with historical GST issues.</p>
                                    <Link href="/insights/gst-amnesty-scheme" className="font-16 font-outfit weight-700 color-17 ts lineh-26 text-uppercase d-inline-block learn-more">READ MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}