import Link from "next/link"
import FAQAccordion from "./FAQAccordion"
import { getRelatedServices } from "@/lib/services"

export default function ServiceDetailsRightSidebar({
    breadcrumbTitle,
    heroTitle,
    heroSubtitle,
    heroImage,
    mainTitle,
    mainDescription,
    mainImage,
    services = [],
    approaches = [],
    benefits = [],
    whyChoose = [],
    siblingServices = [],
    relatedCategories = [],
    faqs = [],
    ctaTitle,
    ctaSubtitle,
    ctaButtons = [],
    contactPhone = "+91 99538 56288",
    contactEmail = "info@ssgaca.com",
    categoryTitle = "Our Services",
    showRelatedServices = true,
    showFAQ = true,
    showCTA = true,
    currentSlug = "",
    currentCategoryHref = ""
}) {
    // Get related services from the same category, excluding current service
    const relatedServices = (currentSlug && currentCategoryHref) 
        ? getRelatedServices(currentSlug, currentCategoryHref, 6)
        : [];

    return (
        <>
            <div className="serviceleft-section-area section-padding5">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-8">
                            <div className="serviceauthior-area p-0">
                                {mainImage && <img src={mainImage} alt={mainTitle} />}
                                <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">{mainTitle}</h1>
                                <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">{mainDescription}</p>
                                {services.length > 0 && (
                                    <>
                                        <div className="border30" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Our Services Include</h1>
                                        <div className="row">
                                            {services.map((service, index) => (
                                                <div key={index} className="col-lg-6 margin-b16">
                                                    <div className="checkservice-area">
                                                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                                                            <span><img src="/assets/images/icons/check1.webp" alt="" /></span> {service}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                                {approaches.length > 0 && (
                                    <>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Our Approach</h1>
                                        <div className="row">
                                            {approaches.map((approach, index) => (
                                                <div key={index} className="col-lg-6">
                                                    <div className="approach-area margin-t32">
                                                        <div className="approach-img">
                                                            <img src={approach.icon} alt="" className="approahimages ts" />
                                                        </div>
                                                        <div className="approach-text">
                                                            <Link href={approach.href} className="font-lora font-20 weight-600 color-29 margin-b ts d-inline-block">{approach.title}</Link>
                                                            <p className="font-ks font-16 lineh-26 weight-500 color-30 ts">{approach.description}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </>
                                )}
                                {benefits.length > 0 && (
                                    <>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">Benefits</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">{benefits.intro}</p>
                                        <div className="row">
                                            {benefits.items.map((item, index) => (
                                                <div key={index} className={`col-lg-${12 / benefits.items.length} margin-b16`}>
                                                    <div className="checkservice-area">
                                                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                                                            <span><img src="/assets/images/icons/check1.webp" alt="" /></span> {item}
                                                        </p>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                        {benefits.conclusion && (
                                            <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">{benefits.conclusion}</p>
                                        )}
                                    </>
                                )}
                                {whyChoose.length > 0 && (
                                    <>
                                        <div className="border30 margin-t32" />
                                        <h1 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h1>
                                        <ul>
                                            {whyChoose.map((reason, index) => (
                                                <li key={index} className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12">
                                                    <span><img src="/assets/images/icons/check1.webp" alt="" className="margin-r10" /></span> {reason}
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                )}
                            </div>
                        </div>
                        <div className="col-lg-4">
                            <div className="serviceour-area">
                                <h1 className="font-lora font-24 lineh-24 weight-600 color-29 margin-b24">{categoryTitle}</h1>
                                {siblingServices.map((service, index) => (
                                    <div key={index} className="singlepalnning-area margin-b20">
                                        <Link href={service.href} className="font-18 font-ks lineh-18 weight-600 color-29 ts">{service.name}</Link>
                                        <span className="ms-2"><i className="fa-solid fa-angle-right ts" /></span>
                                    </div>
                                ))}
                                {siblingServices.length > 0 && (
                                    <div className="singlepalnning-area margin-b20 border-top pt-20">
                                        <Link href={siblingServices[0].href.replace(/[^/]*$/, '')} className="font-18 font-ks lineh-18 weight-600 color-29 ts">Back to All {categoryTitle}</Link>
                                        <span className="ms-2"><i className="fa-solid fa-angle-right ts" /></span>
                                    </div>
                                )}
                            </div>
                            <div className="downloadbrowser margin-t32">
                                <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b20">Download Brochure</h1>
                                <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b24">Our consultants will analyze your current processes and provide tailored recommendations.</p>
                                <div className="doc-btn ts margin-b">
                                    <Link href="#" className="docbtn1 font-ks font-16 weight-700 color ts"><img src="/assets/images/icons/doc2.svg" alt="" /> PDF Download</Link>
                                </div>
                                <div className="doc-btn2">
                                    <Link href="#" className="docbtn2 font-ks font-16 weight-700 color-29 ts"><img src="/assets/images/icons/doc1.svg" alt="" className="ts" /> Doc Download</Link>
                                </div>
                            </div>
                            <div className="needed-section margin-t32">
                                <h1 className="font-lora font-24 lineh-30 weight-600 color-29 margin-b24">If You Need Any Help Contact With Us</h1>
                                <Link href={`tel:${contactPhone.replace(/\s/g, '')}`} className="font-16 weight-700 color fon-ks lineh-16 d-block margin-b16">
                                    <img src="/assets/images/icons/phone9.svg" alt="" className="me-2" />{contactPhone}
                                </Link>
                                <Link href={`mailto:${contactEmail}`} className="font-16 weight-500 color-30 fon-ks lineh-16 d-block">
                                    <img src="/assets/images/icons/email4.svg" alt="" className="me-2" />{contactEmail}
                                </Link>
                            </div>
                            <div className="quito-contact margin-t32">
                                <h1 className="font-24 lineh-24 weight-600 color-29 font-lora margin-b20">Get A Free Quote</h1>
                                <div className="row">
                                    <div className="col-lg-12">
                                        <div className="quitoinput">
                                            <input type="text" placeholder="Your Name" />
                                        </div>
                                        <div className="quitoinput">
                                            <input type="email" placeholder="Email Address" />
                                        </div>
                                        <div className="quitoinput">
                                            <input type="tel" placeholder="Phone Number" />
                                        </div>
                                        <div className="quitoinput">
                                            <textarea cols={30} rows={4} placeholder="Your Message" />
                                        </div>
                                        <button type="submit" className="quitobtn font-ks font-16 lineh-16 weight-700 color w-100">Submit Now <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span></button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            {showRelatedServices && relatedServices.length > 0 && (
                <div className="serviceleftblog-section-area section-padding8">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-7 m-auto">
                                <div className="sericeleft text-center margin-b60">
                                    <h1 className="font-lora font-40 lineh-50 weight-600 color-29">Explore Related Services</h1>
                                </div>
                            </div>
                        </div>
                        <div className="row g-4">
                            {relatedServices.map((service, index) => (
                                <div key={index} className="col-lg-4 col-md-6">
                                    <div className="related-service-card h-100">
                                        <Link href={service.href} className="d-block h-100 text-decoration-none">
                                            <div className="related-service-image">
                                                <img src={service.image} alt={service.name} className="img-fluid w-100" />
                                            </div>
                                            <div className="related-service-content p-4">
                                                <h3 className="font-lora font-20 lineh-28 weight-600 color-29 mb-3">{service.name}</h3>
                                                <p className="font-ks font-15 lineh-24 weight-500 color-30 mb-3" style={{display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>{service.description}</p>
                                                <span className="font-ks font-14 lineh-16 weight-600 color-29 d-inline-flex align-items-center">
                                                    View Details <i className="fa-solid fa-arrow-right ms-2"></i>
                                                </span>
                                            </div>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
            {showFAQ && faqs.length > 0 && (
                <FAQAccordion faqs={faqs} />
            )}
            {showCTA && ctaTitle && (
                <div className="cta5-section-area section-padding4">
                    <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col-lg-6">
                                <div className="cta5-auhtor6-area">
                                    <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b text-capitalize">{ctaTitle}</h1>
                                    <p className="font-ks font-16 lineh-26 weight-500 color-21">{ctaSubtitle}</p>
                                </div>
                            </div>
                            <div className="col-lg-2" />
                            <div className="col-lg-4">
                                <div className="cta5-btn5-sexction d-flex flex-column flex-lg-row gap-3 justify-content-lg-end">
                                    {ctaButtons.map((btn, index) => (
                                        <Link key={index} href={btn.href} className={`theme6-btn6 ${btn.variant === 'primary' ? 'bakgrnd5' : 'backgrnd6'} font-ks lineh-16 weight-700 ${btn.variant === 'primary' ? 'color' : 'color-29'} font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center`}>
                                            {btn.text}
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                    <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors73" />
                </div>
            )}
        </>
    )
}