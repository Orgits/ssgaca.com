import Link from "next/link"
import { navigationItems, headerContactInfo } from "@/components/layout/NavigationData"
import ServicesMegaMenu from "@/components/layout/ServicesMegaMenu"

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
                                            {navigationItems.map((item, index) => (
                                                <li key={index}>
                                                    {item.label === "Services" ? (
                                                        <ServicesMegaMenu />
                                                    ) : item.hasDropdown ? (
                                                        <>
                                                            <Link href="#" className="font-outfit font-18 weight-500 color-1">
                                                                {item.label} <span><i className="fa-solid fa-angle-down" /></span>
                                                            </Link>
                                                            <ul className="dropdown-padding">
                                                                {item.dropdownItems.map((subItem, subIndex) => (
                                                                    <li key={subIndex}>
                                                                        {subItem.subItems ? (
                                                                            <>
                                                                                <Link href={subItem.href} className="font-outfit font-16 weight-500 color">
                                                                                    {subItem.label} <span><i className="fa-solid fa-angle-right" /></span>
                                                                                </Link>
                                                                                <ul>
                                                                                    {subItem.subItems.map((subSubItem, subSubIndex) => (
                                                                                        <li key={subSubIndex}>
                                                                                            <Link href={subSubItem.href} className="font-outfit font-16 weight-500 color-1">
                                                                                                {subSubItem.label}
                                                                                            </Link>
                                                                                        </li>
                                                                                    ))}
                                                                                </ul>
                                                                            </>
                                                                        ) : (
                                                                            <Link href={subItem.href} className="font-outfit font-16 weight-500 color">
                                                                                {subItem.label}
                                                                            </Link>
                                                                        )}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </>
                                                    ) : (
                                                        <Link href={item.href} className="font-outfit font-18 weight-500 color-1">
                                                            {item.label}
                                                        </Link>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="contact-3 d-lg-block d-none">
                                        <div className="all-3-btn theme-btn1">
                                            <div className="theme-btn-2">
                                                <img src="/assets/images/icons/phone2.svg" alt="" className="imgicon" />
                                                <Link href={headerContactInfo.phoneHref} className="font-outfit font-18 lineh-18 weight-600 color-17">{headerContactInfo.phone}</Link>
                                            </div>
                                            <div className="theme-btn4">
                                                <Link href="/contact" className="theme-btn5 font-outfit font-16  weight-700 ">Contact Us <span><i className="fa-solid fa-arrow-right-long" /></span></Link>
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