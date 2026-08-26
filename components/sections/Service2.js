import Link from "next/link"

export default function Service2() {
    return (
        <>
            <div className="service2-section-areas section-padding8">
                <img src="/assets/images/elementor/elementor9.webp" alt="" className="elementoe5" />
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12" data-aos="fade-down" data-aos-duration={800}>
                            <div className="service-haeder-text text-center margin-b60">
                                <span className="maximum font-outfit font-16 lineh-16 color-12 weight-500 margin-b20 d-inline-block">Our Services</span>
                                <h1 className="font-outfit font-44 weight-600 lineh-52 color-17 margin-b20">Comprehensive Professional Services for Your Business</h1>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4 col-md-6" data-aos="fade-down" data-aos-duration={1000}>
                            <div className="service-after-before">
                                <div className="service2-icon">
                                    <img src="/assets/images/icons/icon2.svg" alt="Audit & Assurance" />
                                </div>
                                <Link href="/services/audit-assurance">
                                    <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">Audit & Assurance</h1>
                                </Link>
                                <p className="font-outfit font-16 lineh-26 weight-400 color-15">Statutory audit, internal audit, forensic audit, due diligence, and risk assessment services to ensure compliance and enhance governance.</p>
                                <Link href="/services/audit-assurance" className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more">LEARN MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-down" data-aos-duration={1200}>
                            <div className="service-after-before">
                                <div className="service2-icon">
                                    <img src="/assets/images/icons/icon1.svg" alt="Taxation & Litigation" />
                                </div>
                                <Link href="/services/taxation">
                                    <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">Taxation & Litigation</h1>
                                </Link>
                                <p className="font-outfit font-16 lineh-26 weight-400 color-15">Income tax litigation, corporate law disputes, GST compliance & litigation, and representation before tax authorities and tribunals.</p>
                                <Link href="/services/taxation" className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more">LEARN MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-down" data-aos-duration={1400}>
                            <div className="service-after-before">
                                <div className="service2-icon">
                                    <img src="/assets/images/icons/icon3.svg" alt="International Taxation" />
                                </div>
                                <Link href="/services/international-taxation">
                                    <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">International Tax, FEMA & NRI Advisory</h1>
                                </Link>
                                <p className="font-outfit font-16 lineh-26 weight-400 color-15">Transfer pricing, DTAA advisory, cross-border taxation, expat taxation, foreign investment compliance, NRI tax filing, foreign remittance compliance, and property taxation for NRIs.</p>
                                <Link href="/services/international-taxation" className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more">LEARN MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-duration={1200} data-aos-easing="linear">
                            <div className="service-after-before">
                                <div className="service2-icon">
                                    <img src="/assets/images/icons/icon4.webp" alt="Corporate & Secretarial Services" />
                                </div>
                                <Link href="/services/corporate-compliance">
                                    <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">Corporate & Secretarial Services</h1>
                                </Link>
                                <p className="font-outfit font-16 lineh-26 weight-400 color-15">Company formation, LLP registration, ROC compliances, business restructuring, corporate governance, resident director services, and virtual office services.</p>
                                <Link href="/services/corporate-compliance" className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more">LEARN MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                            </div>
                        </div>
                        <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-duration={1400} data-aos-easing="linear">
                            <div className="service-after-before">
                                <div className="service2-icon">
                                    <img src="/assets/images/icons/icon6.webp" alt="Accounting, Payroll & Tax Filing" />
                                </div>
                                <Link href="/services/accounting-finance">
                                    <h1 className="font-outfit font-22 weight-600 lineh-22 color-17 margin-b">Accounting, Payroll & Tax Filing</h1>
                                </Link>
                                <p className="font-outfit font-16 lineh-26 weight-400 color-15">Bookkeeping, payroll processing, virtual CFO services, personal tax filing, and corporate tax filing to streamline your financial operations.</p>
                                <Link href="/services/accounting-finance" className="font-16 font-outfit weight-700 color-17 lineh-26 text-uppercase margin-t32 d-inline-block learn-more">LEARN MORE <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                            </div>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-12 text-center" data-aos="fade-up" data-aos-duration={1200}>
                            <div className="theme-btn4  d-inline-block margin-left service-center">
                                <Link href="/services" className="theme-btn5 font-outfit font-16  weight-700 margin-t32">View All Services <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                            </div>
                        </div>
                    </div>
                </div>
                <img src="/assets/images/elementor/elementor8.webp" alt="" className="elementor-7 aniamtion-key-2" />
            </div>
        </>
    )
}