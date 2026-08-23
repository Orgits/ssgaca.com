import Link from "next/link"

export default function Footer2() {
    return (
        <>
            <div className="footer2-section-area">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <div className="footer-all-padding section-padding5">
                                <div className="row">
                                    <div className="col-lg-4 col-md-6">
                                        <div className="footer-logo2">
                                            <img src="/assets/images/logo/ssgaca-logo.svg" alt="SSGA CAs" style={{ width: '180px', height: 'auto' }} />
                                            <p className="font-16 lineh-26 color weight-400 font-outfit margin-b24 margin-t">SSGA CAs is a leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, and advisory services. We help businesses navigate complex regulatory landscapes with confidence and clarity.</p>
                                            <div className="social2-links">
                                                <ul>
                                                    <li><Link href="#" className="font-ks font-16 weight-500 color-21"><i className="fa-brands fa-linkedin-in" /></Link></li>
                                                    <li><Link href="#" className="ml1 font-ks font-16 weight-500 color-21"><i className="fa-brands fa-twitter" /></Link></li>
                                                    <li><Link href="#" className="ml1 font-ks font-16 weight-500 color-21"><i className="fa-brands fa-facebook-f" /></Link></li>
                                                    <li><Link href="#" className="ml1 font-ks font-16 weight-500 color-21"><i className="fa-brands fa-youtube" /></Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-2 col-md-6">
                                        <div className="our-service-area">
                                            <h1 className="font-20 color-21 lineh-20 font-outfit margin-b24 weight-600">Our Services</h1>
                                            <div className="servicefooter-list">
                                                <ul>
                                                    <li><Link href="/services/audit-assurance" className="font-outfit font-16 color-21 lineh-16 weight-400">Audit & Assurance</Link></li>
                                                    <li><Link href="/services/taxation" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">Taxation & Litigation</Link></li>
                                                    <li><Link href="/services/international-taxation" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">International Taxation</Link></li>
                                                    <li><Link href="/services/corporate-compliance" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">Corporate Compliance</Link></li>
                                                    <li><Link href="/services/nri-services" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">NRI Services</Link></li>
                                                    <li><Link href="/services/accounting-finance" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">Accounting & Finance</Link></li>
                                                    <li><Link href="/services/gst-compliance" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">GST Compliance</Link></li>
                                                    <li><Link href="/services/business-infrastructure" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">Business Infrastructure</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-1" />
                                    <div className="col-lg-2 col-md-6">
                                        <div className="our-service-area">
                                            <h1 className="font-20 color-21 lineh-20 font-outfit margin-b24 weight-600">Quick Links</h1>
                                            <div className="servicefooter-list">
                                                <ul>
                                                    <li><Link href="/" className="font-outfit font-16 color-21 lineh-16 weight-400">Home</Link></li>
                                                    <li><Link href="/about" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">About Us</Link></li>
                                                    <li><Link href="/services" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">All Services</Link></li>
                                                    <li><Link href="/who-we-serve" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">Who We Serve</Link></li>
                                                    <li><Link href="/faq" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">FAQ</Link></li>
                                                    <li><Link href="/contact" className="font-outfit font-16 color-21 lineh-16 weight-400 margin-t d-inline-block">Contact Us</Link></li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-lg-3 col-md-6">
                                        <div className="contact-footer">
                                            <h1 className="font-20 color-21 lineh-20 font-outfit margin-b24 weight-600">Contact Us</h1>
                                            <div className="email4">
                                                <img src="/assets/images/icons/email4.svg" alt="" />
                                                <Link href="mailto:info@ssgacas.com" className="font-16 lineh-24 color-21 weight-400 font-outfit">info@ssgacas.com</Link>
                                            </div>
                                            <div className="email4 margin-t">
                                                <img src="/assets/images/icons/location3.svg" alt="" />
                                                <a href="https://maps.app.goo.gl/pDQNTLeuY7fXWarn8" target="_blank" rel="noopener noreferrer" className="font-16 lineh-24 color-21 weight-400 font-outfit">Sahil Goyal & Co, 192, GF, Pocket D-2, Pocket 2, Sector 11, Rohini, Delhi, New Delhi, Delhi – 110085</a>
                                            </div>
                                            <div className="email4 margin-t">
                                                <img src="/assets/images/icons/phone5.svg" alt="" />
                                                <Link href="tel:+919953856288" className="font-16 lineh-24 color-21 weight-400 font-outfit">+91 99538 56288</Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="border-10" />
                <div className="copyright">
                    <div className="row">
                        <div className="col-lg-12 text-center">
                            <div className="copyright1">
                                <p className="font-outfit font-16 lineh-26 weight-400 ">© {new Date().getFullYear()} SSGA CAs. All Rights Reserved.</p>
                            </div>
                        </div>
                    </div>
                </div>
                <img src="/assets/images/elementor/elementor14.png" alt="" className="elementor-14" />
            </div>

        </>
    )
}