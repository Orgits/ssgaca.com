
import BlogPost from "@/components/blog/BlogPost"
import Layout from "@/components/layout/Layout"
import Link from "next/link"
export default function Home() {

    return (
        <>

            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Blogs">
                <div>
                    <div className="cloginner-3-sevtion-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <BlogPost showItem={6} style={2} showPagination />
                            </div>
                        </div>
                    </div>
                    {/*===== BLOG 3 END=======*/}
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Make Smarter Financial Decisions</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">From tax planning and compliance to accounting and business advisory, we help you understand your finances and make confident decisions. Our practical insights and expert guidance are designed to support your financial goals and long-term business growth.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact1" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">Book a Consultation
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
                                        <Link href="/contact2" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">Contact Us
                                            <span><i className="fa-solid fa-arrow-right" /></span></Link>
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