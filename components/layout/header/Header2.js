import Link from "next/link"


export default function Header2({ scroll, isMobileMenu, handleMobileMenu }) {
    return (
        <>
            <header className="header about-bg d-none d-lg-block">
                <div className={`header-area header ${scroll ? "sticky" : ""}`} id="header">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="header-elements">
                                    <div className="site-logo">
                                        <Link href="/"><img src="/assets/images/logo/ssgaca-logo.svg" alt="SSGA CAs" style={{ width: '180px', height: 'auto' }} /></Link>
                                    </div>
                                    <div className="main-menu-ex homepage5 mainmenuex">
                                        <ul>
                                            <li><Link href="/" className="font-outfit font-18 weight-500 color-1">Home</Link></li>
                                            <li><Link href="/about" className="font-outfit font-18 weight-500 color-1">About Us</Link></li>
                                            <li><Link href="#" className="font-outfit font-18 weight-500 color-1">Services <span><i className="fa-solid fa-angle-down" /></span></Link>
                                                <ul className="dropdown-padding">
                                                    <li><Link href="/services/audit-assurance" className="font-outfit font-16 weight-500 color">Audit & Assurance <span><i className="fa-solid fa-angle-right" /></span></Link>
                                                        <ul>
                                                            <li><Link href="/services/audit-assurance/statutory-audit" className="font-outfit font-16 weight-500 color-1">Statutory Audit</Link></li>
                                                            <li><Link href="/services/audit-assurance/internal-audit" className="font-outfit font-16 weight-500 color-1">Internal Audit</Link></li>
                                                            <li><Link href="/services/audit-assurance/forensic-audit" className="font-outfit font-16 weight-500 color-1">Forensic Audit</Link></li>
                                                            <li><Link href="/services/audit-assurance/due-diligence" className="font-outfit font-16 weight-500 color-1">Due Diligence</Link></li>
                                                            <li><Link href="/services/audit-assurance/risk-assessment" className="font-outfit font-16 weight-500 color-1">Risk Assessment</Link></li>
                                                        </ul>
                                                    </li>
                                                    <li><Link href="/services/taxation" className="font-outfit font-16 weight-500 color">Taxation & Litigation <i className="fa-solid fa-angle-right" /></Link>
                                                        <ul>
                                                            <li><Link href="/services/taxation/income-tax-litigation" className="font-outfit font-16 weight-500 color-1">Income Tax Litigation</Link></li>
                                                            <li><Link href="/services/taxation/corporate-law-disputes" className="font-outfit font-16 weight-500 color-1">Corporate Law Disputes</Link></li>
                                                            <li><Link href="/services/taxation/personal-tax-filing" className="font-outfit font-16 weight-500 color-1">Personal Tax Filing</Link></li>
                                                            <li><Link href="/services/taxation/corporate-tax-filing" className="font-outfit font-16 weight-500 color-1">Corporate Tax Filing</Link></li>
                                                        </ul>
                                                    </li>
                                                    <li><Link href="/services/international-taxation" className="font-outfit font-16 weight-500 color">International Taxation <i className="fa-solid fa-angle-right" /></Link>
                                                        <ul>
                                                            <li><Link href="/services/international-taxation/transfer-pricing" className="font-outfit font-16 weight-500 color-1">Transfer Pricing</Link></li>
                                                            <li><Link href="/services/international-taxation/dtaa" className="font-outfit font-16 weight-500 color-1">DTAA Advisory</Link></li>
                                                            <li><Link href="/services/international-taxation/cross-border-taxation" className="font-outfit font-16 weight-500 color-1">Cross-Border Taxation</Link></li>
                                                            <li><Link href="/services/international-taxation/expat-taxation" className="font-outfit font-16 weight-500 color-1">Expat Taxation</Link></li>
                                                            <li><Link href="/services/international-taxation/foreign-investment-compliance" className="font-outfit font-16 weight-500 color-1">Foreign Investment Compliance</Link></li>
                                                        </ul>
                                                    </li>
                                                    <li><Link href="/services/corporate-compliance" className="font-outfit font-16 weight-500 color">Corporate Compliance <i className="fa-solid fa-angle-right" /></Link>
                                                        <ul>
                                                            <li><Link href="/services/corporate-compliance/company-formation" className="font-outfit font-16 weight-500 color-1">Company Formation</Link></li>
                                                            <li><Link href="/services/corporate-compliance/llp-registration" className="font-outfit font-16 weight-500 color-1">LLP Registration</Link></li>
                                                            <li><Link href="/services/corporate-compliance/roc-compliances" className="font-outfit font-16 weight-500 color-1">ROC Compliances</Link></li>
                                                            <li><Link href="/services/corporate-compliance/business-restructuring" className="font-outfit font-16 weight-500 color-1">Business Restructuring</Link></li>
                                                            <li><Link href="/services/corporate-compliance/corporate-governance" className="font-outfit font-16 weight-500 color-1">Corporate Governance</Link></li>
                                                        </ul>
                                                    </li>
                                                    <li><Link href="/services/nri-services" className="font-outfit font-16 weight-500 color">NRI Services <i className="fa-solid fa-angle-right" /></Link>
                                                        <ul>
                                                            <li><Link href="/services/nri-services/nri-tax-filing" className="font-outfit font-16 weight-500 color-1">NRI Tax Filing</Link></li>
                                                            <li><Link href="/services/nri-services/foreign-remittance-compliance" className="font-outfit font-16 weight-500 color-1">Foreign Remittance Compliance</Link></li>
                                                            <li><Link href="/services/nri-services/property-taxation-nri" className="font-outfit font-16 weight-500 color-1">Property Taxation for NRIs</Link></li>
                                                        </ul>
                                                    </li>
                                                    <li><Link href="/services/accounting-finance" className="font-outfit font-16 weight-500 color">Accounting & Finance <i className="fa-solid fa-angle-right" /></Link>
                                                        <ul>
                                                            <li><Link href="/services/accounting-finance/bookkeeping" className="font-outfit font-16 weight-500 color-1">Bookkeeping Services</Link></li>
                                                            <li><Link href="/services/accounting-finance/payroll-processing" className="font-outfit font-16 weight-500 color-1">Payroll Processing</Link></li>
                                                            <li><Link href="/services/accounting-finance/virtual-cfo" className="font-outfit font-16 weight-500 color-1">Virtual CFO Services</Link></li>
                                                        </ul>
                                                    </li>
                                                    <li><Link href="/services/gst-compliance" className="font-outfit font-16 weight-500 color">GST Compliance</Link></li>
                                                    <li><Link href="/services/business-infrastructure" className="font-outfit font-16 weight-500 color">Business Infrastructure <i className="fa-solid fa-angle-right" /></Link>
                                                        <ul>
                                                            <li><Link href="/services/business-infrastructure/virtual-office" className="font-outfit font-16 weight-500 color-1">Virtual Office Services</Link></li>
                                                            <li><Link href="/services/business-infrastructure/resident-director" className="font-outfit font-16 weight-500 color-1">Resident Director Services</Link></li>
                                                        </ul>
                                                    </li>
                                                </ul>
                                            </li>
                                            <li><Link href="/industries" className="font-outfit font-18 weight-500 color-1">Industries</Link></li>
                                            <li><Link href="/insights" className="font-outfit font-18 weight-500 color-1">Insights</Link></li>
                                            <li><Link href="/contact" className="font-outfit font-18 weight-500 color-1">Contact Us</Link></li>
                                        </ul>
                                    </div>
                                    <div className="contact-3 d-lg-block d-none">
                                        <div className="all-3-btn theme-btn1">
                                            <div className="theme-btn-2">
                                                <img src="/assets/images/icons/phone2.svg" alt="" className="imgicon" />
                                                <Link href="tel:+919953856288" className="font-outfit font-18 lineh-18 weight-600 color-17">+91 99538 56288</Link>
                                            </div>
                                            <div className="theme-btn4">
                                                <Link href="/contact" className="theme-btn5 font-outfit font-16  weight-700 ">GET STARTED <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </header>

        </>
    )
}