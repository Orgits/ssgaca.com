import Link from "next/link"
import { useState } from 'react'
export default function MobileMenu({ isMobileMenu, handleMobileMenu }) {
    const [isActive, setIsActive] = useState({
        status: false,
        key: "",
    })

    const handleToggle = (key) => {
        if (isActive.key === key) {
            setIsActive({
                status: false,
            })
        } else {
            setIsActive({
                status: true,
                key,
            })
        }
    }
    return (
        <>
            <div className="mobile-header mobile-header-4 d-block d-lg-none homepagesmall">
                <div className="container-fluid">
                    <div className="col-12">
                        <div className="mobile-header-elements">
                            <div className="mobile-logo">
                                <Link href="/"><img src="/assets/images/logo/ssgaca-logo.svg" alt="SSGA CAs" style={{ width: '140px', height: 'auto' }} /></Link>
                            </div>
                            <div className="mobile-nav-icon dots-menu" onClick={handleMobileMenu}>
                                <i className="fa-solid fa-bars" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className={`mobile-sidebar ${isMobileMenu ? "mobile-menu-active" : ""}`}>
                <div className="logoicons-area">
                    <div className="logos">
                        <img src="/assets/images/logo/ssgaca-logo.svg" alt="SSGA CAs" style={{ width: '160px', height: 'auto' }} />
                    </div>
                    <div className="menu-close" onClick={handleMobileMenu}>
                        <i className="fa-solid fa-xmark" />
                    </div>
                </div>
                <div className="mobile-nav">
                    <ul className="mobile-nav-list">
                        <li>
                            <Link href="/" className="font-ks font-18 weight-600 color">Home</Link>
                        </li>
                        <li>
                            <Link href="/about" className="font-ks font-18 weight-600 color">About Us</Link>
                        </li>
                        <li className="has-sub hash-has-sub">
                            <span className={isActive.key == 1 ? "submenu-button submenu-opened" : "submenu-button"} onClick={() => handleToggle(1)}><em /></span>
                            <Link href="#" className="font-ks font-16 weight-500 color">Services</Link>
                            <ul className="sub-menu" style={{ display: `${isActive.key == 1 ? "block" : "none"}` }}>
                                <li className="has-sub hash-has-sub">
                                    <span className={isActive.key == 11 ? "submenu-button submenu-opened" : "submenu-button"} onClick={() => handleToggle(11)}><em /></span>
                                    <Link href="/services/audit-assurance" className="font-ks font-16 weight-500 color-1">Audit & Assurance</Link>
                                    <ul className="sub-menu" style={{ display: `${isActive.key == 11 ? "block" : "none"}` }}>
                                        <li><Link href="/services/audit-assurance/statutory-audit" className="font-ks font-16 weight-500 color-1">Statutory Audit</Link></li>
                                        <li><Link href="/services/audit-assurance/internal-audit" className="font-ks font-16 weight-500 color-1">Internal Audit</Link></li>
                                        <li><Link href="/services/audit-assurance/forensic-audit" className="font-ks font-16 weight-500 color-1">Forensic Audit</Link></li>
                                        <li><Link href="/services/audit-assurance/due-diligence" className="font-ks font-16 weight-500 color-1">Due Diligence</Link></li>
                                        <li><Link href="/services/audit-assurance/risk-assessment" className="font-ks font-16 weight-500 color-1">Risk Assessment</Link></li>
                                    </ul>
                                </li>
                                <li className="has-sub hash-has-sub">
                                    <span className={isActive.key == 12 ? "submenu-button submenu-opened" : "submenu-button"} onClick={() => handleToggle(12)}><em /></span>
                                    <Link href="/services/taxation" className="font-ks font-16 weight-500 color-1">Taxation & Litigation</Link>
                                    <ul className="sub-menu" style={{ display: `${isActive.key == 12 ? "block" : "none"}` }}>
                                        <li><Link href="/services/taxation/income-tax-litigation" className="font-ks font-16 weight-500 color-1">Income Tax Litigation</Link></li>
                                        <li><Link href="/services/taxation/corporate-law-disputes" className="font-ks font-16 weight-500 color-1">Corporate Law Disputes</Link></li>
                                        <li><Link href="/services/taxation/personal-tax-filing" className="font-ks font-16 weight-500 color-1">Personal Tax Filing</Link></li>
                                        <li><Link href="/services/taxation/corporate-tax-filing" className="font-ks font-16 weight-500 color-1">Corporate Tax Filing</Link></li>
                                    </ul>
                                </li>
                                <li className="has-sub hash-has-sub">
                                    <span className={isActive.key == 13 ? "submenu-button submenu-opened" : "submenu-button"} onClick={() => handleToggle(13)}><em /></span>
                                    <Link href="/services/international-taxation" className="font-ks font-16 weight-500 color-1">International Taxation</Link>
                                    <ul className="sub-menu" style={{ display: `${isActive.key == 13 ? "block" : "none"}` }}>
                                        <li><Link href="/services/international-taxation/transfer-pricing" className="font-ks font-16 weight-500 color-1">Transfer Pricing</Link></li>
                                        <li><Link href="/services/international-taxation/dtaa" className="font-ks font-16 weight-500 color-1">DTAA Advisory</Link></li>
                                        <li><Link href="/services/international-taxation/cross-border-taxation" className="font-ks font-16 weight-500 color-1">Cross-Border Taxation</Link></li>
                                        <li><Link href="/services/international-taxation/expat-taxation" className="font-ks font-16 weight-500 color-1">Expat Taxation</Link></li>
                                        <li><Link href="/services/international-taxation/foreign-investment-compliance" className="font-ks font-16 weight-500 color-1">Foreign Investment Compliance</Link></li>
                                    </ul>
                                </li>
                                <li className="has-sub hash-has-sub">
                                    <span className={isActive.key == 14 ? "submenu-button submenu-opened" : "submenu-button"} onClick={() => handleToggle(14)}><em /></span>
                                    <Link href="/services/corporate-compliance" className="font-ks font-16 weight-500 color-1">Corporate Compliance</Link>
                                    <ul className="sub-menu" style={{ display: `${isActive.key == 14 ? "block" : "none"}` }}>
                                        <li><Link href="/services/corporate-compliance/company-formation" className="font-ks font-16 weight-500 color-1">Company Formation</Link></li>
                                        <li><Link href="/services/corporate-compliance/llp-registration" className="font-ks font-16 weight-500 color-1">LLP Registration</Link></li>
                                        <li><Link href="/services/corporate-compliance/roc-compliances" className="font-ks font-16 weight-500 color-1">ROC Compliances</Link></li>
                                        <li><Link href="/services/corporate-compliance/business-restructuring" className="font-ks font-16 weight-500 color-1">Business Restructuring</Link></li>
                                        <li><Link href="/services/corporate-compliance/corporate-governance" className="font-ks font-16 weight-500 color-1">Corporate Governance</Link></li>
                                    </ul>
                                </li>
                                <li className="has-sub hash-has-sub">
                                    <span className={isActive.key == 15 ? "submenu-button submenu-opened" : "submenu-button"} onClick={() => handleToggle(15)}><em /></span>
                                    <Link href="/services/nri-services" className="font-ks font-16 weight-500 color-1">NRI Services</Link>
                                    <ul className="sub-menu" style={{ display: `${isActive.key == 15 ? "block" : "none"}` }}>
                                        <li><Link href="/services/nri-services/nri-tax-filing" className="font-ks font-16 weight-500 color-1">NRI Tax Filing</Link></li>
                                        <li><Link href="/services/nri-services/foreign-remittance-compliance" className="font-ks font-16 weight-500 color-1">Foreign Remittance Compliance</Link></li>
                                        <li><Link href="/services/nri-services/property-taxation-nri" className="font-ks font-16 weight-500 color-1">Property Taxation for NRIs</Link></li>
                                    </ul>
                                </li>
                                <li className="has-sub hash-has-sub">
                                    <span className={isActive.key == 16 ? "submenu-button submenu-opened" : "submenu-button"} onClick={() => handleToggle(16)}><em /></span>
                                    <Link href="/services/accounting-finance" className="font-ks font-16 weight-500 color-1">Accounting & Finance</Link>
                                    <ul className="sub-menu" style={{ display: `${isActive.key == 16 ? "block" : "none"}` }}>
                                        <li><Link href="/services/accounting-finance/bookkeeping" className="font-ks font-16 weight-500 color-1">Bookkeeping Services</Link></li>
                                        <li><Link href="/services/accounting-finance/payroll-processing" className="font-ks font-16 weight-500 color-1">Payroll Processing</Link></li>
                                        <li><Link href="/services/accounting-finance/virtual-cfo" className="font-ks font-16 weight-500 color-1">Virtual CFO Services</Link></li>
                                    </ul>
                                </li>
                                <li><Link href="/services/gst-compliance" className="font-ks font-16 weight-500 color-1">GST Compliance</Link></li>
                                <li className="has-sub hash-has-sub">
                                    <span className={isActive.key == 17 ? "submenu-button submenu-opened" : "submenu-button"} onClick={() => handleToggle(17)}><em /></span>
                                    <Link href="/services/business-infrastructure" className="font-ks font-16 weight-500 color-1">Business Infrastructure</Link>
                                    <ul className="sub-menu" style={{ display: `${isActive.key == 17 ? "block" : "none"}` }}>
                                        <li><Link href="/services/business-infrastructure/virtual-office" className="font-ks font-16 weight-500 color-1">Virtual Office Services</Link></li>
                                        <li><Link href="/services/business-infrastructure/resident-director" className="font-ks font-16 weight-500 color-1">Resident Director Services</Link></li>
                                    </ul>
                                </li>
                            </ul>
                        </li>
                        <li>
                            <Link href="/industries" className="font-ks font-18 weight-600 color">Industries</Link>
                        </li>
                        <li>
                            <Link href="/insights" className="font-ks font-18 weight-600 color">Insights</Link>
                        </li>
                        <li>
                            <Link href="/contact" className="font-ks font-18 weight-600 color">Contact Us</Link>
                        </li>
                    </ul>
                    <div className="allmobilesection">
                        <Link href="/contact" className="font-ks font-18 lineh-18 weight-700 color mobilemenubtn">Get Started</Link>
                        <div className="single-footer single-footer-menu single-footer4">
                            <h3 className="font-ks font-24 lineh-24 weight-600 color margin-b margin-t24">Contact Info</h3>
                            <div className="footer4-contact-info">
                                <div className="contact-info-single">
                                    <div className="contact-info-icon">
                                        <img src="/assets/images/icons/phone5.svg" alt="" />
                                    </div>
                                    <div className="contact-info-text">
                                        <Link href="tel:+919953856288" className="font-ks font-16 lineh-26 weight-500 color-21">+91 99538 56288</Link>
                                    </div>
                                </div>
                                <div className="contact-info-single">
                                    <div className="contact-info-icon">
                                        <img src="/assets/images/icons/email4.svg" alt="" />
                                    </div>
                                    <div className="contact-info-text">
                                        <Link href="mailto:info@ssgacas.com" className="font-ks font-16 lineh-26 weight-500 color-21">info@ssgacas.com</Link>
                                    </div>
                                </div>
                                <div className="single-footer single-footer-menu single-footer4">
                                    <h3 className="font-ks font-24 lineh-24 weight-600 color margin-b margin-t24">Our Location</h3>
                                    <div className="contact-info-single">
                                        <div className="contact-info-icon">
                                            <img src="/assets/images/icons/location2.png" alt="" />
                                        </div>
                                        <div className="contact-info-text">
                                            <Link href="mailto:info@ssgacas.com" className="font-ks font-16 lineh-26 weight-500 color-21">[SSGA TO PROVIDE ADDRESS]</Link>
                                        </div>
                                    </div>
                                </div>
                                <div className="single-footer single-footer-menu single-footer4">
                                    <h3 className="font-ks font-24 lineh-24 weight-600 color margin-b margin-t24">Social Links</h3>
                                    <div className="social social4-menu social4">
                                        <ul>
                                            <li>
                                                <Link data-bs-toggle="tooltip" title="LinkedIn" href="#" className="font-ks font-16 weight-500 color-21"><svg className="svg-inline--fa fa-linkedin-in" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="linkedin-in" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg>
                                                    <path fill="currentColor" d="M100.3 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.6 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.3 61.9 111.3 142.3V448z"></path>
                                                </svg></Link>
                                            </li>
                                            <li>
                                                <Link data-bs-toggle="tooltip" title="Twitter" href="#" className="font-ks font-16 weight-500 color-21"><svg className="svg-inline--fa fa-twitter" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="twitter" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg>
                                                    <path fill="currentColor" d="M459.4 151.7c.325 4.548 .325 9.097 .325 13.65 0 138.7-105.6 298.6-298.6 298.6-59.45 0-114.7-17.22-161.1-47.11 8.447 .974 16.57 1.299 25.34 1.299 49.06 0 94.21-16.57 130.3-44.83-46.13-.975-84.79-31.19-98.11-72.77 6.498 .974 12.99 1.624 19.82 1.624 9.421 0 18.84-1.3 27.61-3.573-48.08-9.747-84.14-51.98-84.14-102.1v-1.299c13.97 7.797 30.21 12.67 47.43 13.32-28.26-18.84-46.78-51.01-46.78-87.39 0-19.49 5.197-37.36 14.29-52.95 51.65 63.67 129.3 105.3 216.4 109.8-1.624-7.797-2.599-15.92-2.599-24.04 0-57.83 46.78-104.9 104.9-104.9 30.21 0 57.5 12.67 76.67 33.14 23.72-4.548 46.46-13.32 66.6-25.34-7.798 24.37-24.37 44.83-46.13 57.83 21.12-2.273 41.58-8.122 60.43-16.24-14.29 20.79-32.16 39.31-52.63 54.25z"></path>
                                                </svg></Link>
                                            </li>
                                            <li>
                                                <Link data-bs-toggle="tooltip" title="Facebook" href="#" className="font-ks font-16 weight-500 color-21"><svg className="svg-inline--fa fa-facebook" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="facebook" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg>
                                                    <path fill="currentColor" d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.8 90.69 226.4 209.3 245V327.7h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.3 482.4 504 379.8 504 256z"></path>
                                                </svg></Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}