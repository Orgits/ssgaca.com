'use client'

import Link from "next/link"
import { BreadcrumbSchema, ServiceSchema, FAQSchema, WebPageSchema } from "@/components/seo/StructuredData"
import { getServiceBySlug, getSiblingServices, getRelatedCategories, serviceCategories } from "@/lib/services"
import FAQAccordion from "./FAQAccordion"

interface ServicePageProps {
    slug: string
}

export default function ServicePage({ slug }: ServicePageProps) {
    const service = getServiceBySlug(slug)
    const category = serviceCategories.find(c => c.slug === service?.categorySlug)
    
    if (!service) {
        return null
    }

    const siblingServices = getSiblingServices(slug)
    const serviceUrl = `https://ssgacas.com/services/${service.categorySlug}/${slug}`

    const breadcrumbs = [
        { name: 'Home', url: 'https://ssgacas.com' },
        { name: 'Services', url: 'https://ssgacas.com/services' },
        { name: service.category, url: `https://ssgacas.com/services/${service.categorySlug}` },
        { name: service.name, url: serviceUrl },
    ]

    const faqs = service.faqs || []

    return (
        <>
            <BreadcrumbSchema breadcrumbs={breadcrumbs} />
            <ServiceSchema service={service} category={service.category} />
            <WebPageSchema
                name={`${service.name} | SSGA CAs`}
                description={service.metaDescription}
                url={serviceUrl}
                image={service.image ? `https://ssgacas.com${service.image}` : undefined}
                author="SSGA CAs"
            />
            {faqs.length > 0 && <FAQSchema faqs={faqs} />}
            <div>
                <div className="servicev1-section-area section-padding5">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-7 m-auto">
                                <div className="servicev1-textarea margin-b60 text-center">
                                    <h1 className="font-48 font-lora weight-600 color-29 lineh-56">{service.h1}</h1>
                                    <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">{service.description.substring(0, 200)}...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="serviceleft-section-area section-padding5">
                    <div className="container">
                        <div className="row">
                            <div className="col-lg-8">
                                <div className="serviceauthior-area p-0">
                                    {service.image && <img src={service.image} alt={service.name} />}
                                    <h1 className="font-lora font-40 lineh-50 weight-600 color-29 margin-b20 margin-t28">{service.h1}</h1>
                                    <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-b20">{service.description}</p>
                                    {service.sections.length > 0 && (
                                        <>
                                            <div className="border30" />
                                            {service.sections.map((section, sectionIndex) => (
                                                <div key={sectionIndex}>
                                                    {section.heading && (
                                                        <h2 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">{section.heading}</h2>
                                                    )}
                                                    {section.bullets && section.bullets.length > 0 && (
                                                        <div className="row">
                                                            {section.bullets.map((bullet, bulletIndex) => (
                                                                <div key={bulletIndex} className="col-lg-6 margin-b16">
                                                                    <div className="checkservice-area">
                                                                        <p className="font-ks font-16 lineh-16 weight-600 color-29">
                                                                            <span><img src="/assets/images/icons/check1.png" alt="" /></span> {bullet}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </>
                                    )}
                                    {service.whyChoose && service.whyChoose.length > 0 && (
                                        <>
                                            <div className="border30 margin-t32" />
                                            <h2 className="font-lora font-32 lineh-40 weight-600 color-29 margin-b20 margin-t28">Why Choose Us?</h2>
                                            <ul>
                                                {service.whyChoose.map((reason, index) => (
                                                    <li key={index} className="font-ks font-16 lineh-26 weight-500 color-30 margin-b12">
                                                        <span><img src="/assets/images/icons/check1.png" alt="" className="margin-r10" /></span> {reason}
                                                    </li>
                                                ))}
                                            </ul>
                                        </>
                                    )}
                                </div>
                            </div>
                            <div className="col-lg-4">
                                <div className="serviceour-area">
                                    <h1 className="font-lora font-24 lineh-24 weight-600 color-29 margin-b24">{service.category}</h1>
                                    {siblingServices.map((sib, index) => (
                                        <div key={index} className="singlepalnning-area margin-b20">
                                            <Link href={sib.href} className="font-18 font-ks lineh-18 weight-600 color-29 ts">{sib.name}</Link>
                                            <span className="ms-2"><i className="fa-solid fa-angle-right ts" /></span>
                                        </div>
                                    ))}
                                    {siblingServices.length > 0 && (
                                        <div className="singlepalnning-area margin-b20 border-top pt-20">
                                            <Link href={`/services/${service.categorySlug}`} className="font-18 font-ks lineh-18 weight-600 color-29 ts">Back to All {service.category}</Link>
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
                                    <Link href="tel:+919953856288" className="font-16 weight-700 color fon-ks lineh-16 d-block margin-b16"><img src="/assets/images/icons/phone9.svg" alt="" className="me-2" />+91 99538 56288</Link>
                                    <Link href="mailto:info@ssgaca.com" className="font-16 weight-500 color-30 fon-ks lineh-16 d-block"><img src="/assets/images/icons/email4.svg" alt="" className="me-2" />info@ssgaca.com</Link>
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
                {service.relatedServices && service.relatedServices.length > 0 && (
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
                                {service.relatedServices.map((related, index) => (
                                    <div key={index} className="col-lg-4 col-md-6">
                                        <div className="related-service-card h-100">
                                            <Link href={related.href} className="d-block h-100 text-decoration-none">
                                                <div className="related-service-image">
                                                    <img src={related.image} alt={related.name} className="img-fluid w-100" />
                                                </div>
                                                <div className="related-service-content p-4">
                                                    <h3 className="font-lora font-20 lineh-28 weight-600 color-29 mb-3">{related.name}</h3>
                                                    <p className="font-ks font-15 lineh-24 weight-500 color-30 mb-3" style={{display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden'}}>{related.description}</p>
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
                {faqs.length > 0 && <FAQAccordion faqs={faqs} />}
                {service.ctaText && (
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b text-capitalize">{service.ctaTitle || 'Get Expert Assistance'}</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">{service.ctaSubtitle || 'Contact us to discuss your requirements.'}</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction d-flex flex-column flex-lg-row gap-3 justify-content-lg-end">
                                        <Link href={service.ctaHref || '/contact'} className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            {service.ctaText.replace(' →', '')}
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </Link>
                                        <Link href="/contact" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16 px-4 py-3 d-inline-flex align-items-center justify-content-center">
                                            Contact Us
                                            <span className="ms-2"><i className="fa-solid fa-arrow-right" /></span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.png" alt="" className="elementors73" />
                    </div>
                )}
            </div>
        </>
    )
}