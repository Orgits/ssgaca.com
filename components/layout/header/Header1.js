import Link from "next/link"
import { navigationItems, headerContactInfo } from "@/components/layout/NavigationData"

export default function Header1({ scroll, isMobileMenu, handleMobileMenu }) {
    return (
        <>
            <header className="header about-bg d-none d-lg-block">
                <div className={`header-area header header-sticky ${scroll ? "sticky" : ""}`} id="header">
                    <div className="container">
                        <div className="row">
                            <div className="col-12">
                                <div className="header-elements">
                                    <div className="site-logo">
                                        <Link href="/"><img src="/assets/images/logo/ssgaca-logo.svg" alt="SSGA CAs" style={{ width: '180px', height: 'auto' }} /></Link>
                                    </div>
                                    <div className="main-menu-ex homepage4 main-menu-ex7">
                                        <ul>
                                            {navigationItems.map((item, index) => (
                                                <li key={index}>
                                                    {item.hasDropdown ? (
                                                        <>
                                                            <Link href="#" className="font-ks font-16 weight-500 color">
                                                                {item.label} <span><i className="fa-solid fa-angle-down" /></span>
                                                            </Link>
                                                            <ul className="dropdown-padding">
                                                                {item.dropdownItems.map((subItem, subIndex) => (
                                                                    <li key={subIndex}>
                                                                        {subItem.subItems ? (
                                                                            <>
                                                                                <Link href={subItem.href} className="font-ks font-16 weight-500 color">
                                                                                    {subItem.label} <span><i className="fa-solid fa-angle-right" /></span>
                                                                                </Link>
                                                                                <ul>
                                                                                    {subItem.subItems.map((subSubItem, subSubIndex) => (
                                                                                        <li key={subSubIndex}>
                                                                                            <Link href={subSubItem.href} className="font-ks font-16 weight-500 color">
                                                                                                {subSubItem.label}
                                                                                            </Link>
                                                                                        </li>
                                                                                    ))}
                                                                                </ul>
                                                                            </>
                                                                        ) : (
                                                                            <Link href={subItem.href} className="font-ks font-16 weight-500 color">
                                                                                {subItem.label}
                                                                            </Link>
                                                                        )}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </>
                                                    ) : (
                                                        <Link href={item.href} className="font-ks font-16 weight-500 color">
                                                            {item.label}
                                                        </Link>
                                                    )}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="contact-3 d-lg-block d-none">
                                        <div className="shecdule-btn1">
                                            <Link href="/contact" className="font-ks font-16 lineh-16 color weight-700 shedule-btn2">Contact Us <span><i className="fa-solid fa-arrow-right" /></span></Link>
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