"use client";
import Layout from "@/components/layout/Layout";
import Link from "next/link";
import { useState, useRef } from "react";
import { useWeb3Form } from "@/hooks/useWeb3Form";

export default function ContactPage() {
    const [isActive, setIsActive] = useState({
        status: false,
        key: ""
    });
    const handleClick = (key) => {
        if (isActive.key === key) {
            setIsActive({
                status: false
            });
        } else {
            setIsActive({
                status: true,
                key
            });
        }
    };

    const formRef = useRef(null);
    const { submitForm, isSubmitting, submitStatus, submitMessage, resetStatus } = useWeb3Form('contact');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = formRef.current;
        if (!form) return;

        const formData = new FormData(form);
        const data = {
            first_name: formData.get('first_name') || '',
            last_name: formData.get('last_name') || '',
            phone: formData.get('phone') || '',
            email: formData.get('email') || '',
            service: formData.get('service') || '',
            message: formData.get('message') || '',
            page_url: typeof window !== 'undefined' ? window.location.href : '',
        };

        const result = await submitForm(data);

        if (result.success) {
            form.reset();
        }
    };

    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Contact Us">
                <div>
                    <div className="contcatinner2-scetio-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="contact2-all-contact contact2inner">
                                        <div className="row align-items-center">
                                            <div className="col-lg-6">
                                                <div className="contact2-maincontact">
                                                    <h1 className="font-24 font-lora lineh-24 color-29 weight-600 margin-b">Send Us A Message</h1>
                                                    <p className="font-16 font-ks lineh-26 weight-500 color-30 margin-b24">For a faster response, give us a call directly. You can also fill out the form, and our team will get back to you promptly.</p>
                                                    <div className="contact-from-area">
                                                        <form ref={formRef} onSubmit={handleSubmit} className="row" noValidate>
                                                            <div className="col-lg-6">
                                                                <div className="first-input">
                                                                    <input type="text" name="first_name" placeholder="First Name" required />
                                                                </div>
                                                            </div>
                                                            <div className="col-lg-6">
                                                                <div className="first-input">
                                                                    <input type="text" name="last_name" placeholder="Last Name" required />
                                                                </div>
                                                            </div>
                                                            <div className="col-lg-6">
                                                                <div className="first-input">
                                                                    <input type="tel" name="phone" placeholder="Phone Number" required />
                                                                </div>
                                                            </div>
                                                            <div className="col-lg-6">
                                                                <div className="first-input">
                                                                    <input type="email" name="email" placeholder="Email Address" required />
                                                                </div>
                                                            </div>
                                                            <div className="col-lg-12">
                                                                <div className="first-input">
                                                                    <div className="first-name-input">
                                                                        <select name="service" id="service" className="country-area nice-select6" required>
                                                                            <option value="" data-display="Service of Interest">Service of Interest
                                                                            </option>
                                                                            <option value="audit">Audit & Assurance</option>
                                                                            <option value="taxation">Taxation & Litigation</option>
                                                                            <option value="international">International Taxation</option>
                                                                            <option value="corporate">Corporate Compliance</option>
                                                                            <option value="nri">NRI Services</option>
                                                                            <option value="accounting">Accounting & Finance</option>
                                                                            <option value="gst">GST Compliance</option>
                                                                            <option value="infrastructure">Business Infrastructure</option>
                                                                            <option value="other">Other</option>
                                                                        </select>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="col-lg-12">
                                                                <div className="textarea">
                                                                    <textarea name="message" cols={30} rows={10} placeholder="Message" required></textarea>
                                                                </div>
                                                            </div>
                                                            {submitStatus && (
                                                                <div className="col-lg-12">
                                                                    <div className={`form-message ${submitStatus}`} style={{ marginTop: '16px', padding: '12px', borderRadius: '4px', backgroundColor: submitStatus === 'success' ? '#d4edda' : '#f8d7da', color: submitStatus === 'success' ? '#155724' : '#721c24' }}>
                                                                        {submitMessage}
                                                                    </div>
                                                                </div>
                                                            )}
                                                            <div className="col-lg-12">
                                                                <div className="contact5-btn5 text-left">
                                                                    <button type="submit" className="font-ks font-16 lineh-16 weight-700 color margin-t32 contcat5" disabled={isSubmitting}>
                                                                        {isSubmitting ? 'Submitting...' : 'Schedule Consultation'} {" "}
                                                                        <span>
                                                                            <i className="fa-solid fa-arrow-right-long"></i>
                                                                        </span>
                                                                    </button>
                                                                </div>
                                                            </div>
                                                        </form>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="col-lg-6">
<div className="contact-padding">
                                                     <div className="contact2-auhtor-section contacrtblogbg">
                                                         <div className="clock-area">
                                                             <img src="/assets/images/icons/clock1.svg" alt="" />
                                                         </div>
                                                         <div className="contact-location">
                                                             <h1 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">Visit Our Office</h1>
                                                             <p className="font-ks font-16 lineh-26 color-30 weight-500 ">
                                                                 <a href="https://maps.app.goo.gl/pDQNTLeuY7fXWarn8" target="_blank" rel="noopener noreferrer" className="font-ks font-16 lineh-26 color-30 weight-500 ">
                                                                 Sahil Goyal & Co
                                                                 </a>
                                                                 <br />
                                                                 192, GF, Pocket D-2, Pocket 2, Sector 11, Rohini, Delhi, New Delhi, Delhi – 110085
                                                             </p>
                                                         </div>
                                                     </div>
                                                 </div>
                                                <div className="contact-padding margin-t">
                                                    <div className="contact2-auhtor-section contacblogbg contacrtblogbg">
                                                        <div className="clock-area">
                                                            <img src="/assets/images/icons/phone4.svg" alt="" />
                                                        </div>
                                                        <div className="contact-location">
                                                            <h1 className="font-20 font-lora lineh-24 color weight-600 margin-b">Call Us</h1>
                                                            <p className="font-ks font-16 lineh-26 color weight-400 ">
                                                                <a href="tel:+919953856288" className="color">
                                                                    +91 99538 56288
                                                                </a>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="contact-padding margin-t ">
                                                    <div className="contact2-auhtor-section contacrtblogbg">
                                                        <div className="clock-area">
                                                            <img src="/assets/images/icons/email3.svg" alt="" />
                                                        </div>
                                                        <div className="contact-location">
                                                            <h1 className="font-20 font-lora lineh-24 color-29 weight-600 margin-b">Email Us</h1>
                                                            <p className="font-ks font-16 lineh-26 color-30 weight-400 ">
                                                                <a href="mailto:info@ssgaca.com" className="color-17">
                                                                    info@ssgaca.com
                                                                </a>
                                                            </p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-12 margin-t60">
                                    <div className="map-section-area">
                                        <div className="mapouter">
                                            <div className="gmap_canvas">
                                                <iframe className="gmap_iframe" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3498.5943234590445!2d77.10725207538475!3d28.731667375610808!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d013694652203%3A0x4fb2ab89e8996c72!2sSahil%20Goyal%20%26%20Co!5e0!3m2!1sen!2sin!4v1787424266324!5m2!1sen!2sin" width="600" height="450" style={{ border: 0 }} allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/*===== CONTACT  END=======*/}
                    {/*===== FAQ STARTS=======*/}
                    <div className="faq-section-area section-padding5">
                        <img src="/assets/images/elementor/elementor23.webp" alt="" className="elementor24" />
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="faq-textarea margin-b60">
                                        <h1 className="font-lora font-48 lineh-52 color-29 weight-600 margin-b">Frequently Asked Questions</h1>
                                    </div>
                                </div>
                            </div>
                            <div className="row">
                                <div className="col-lg-12">
                                    <div className="accordian-area accourbutton">
                                        <div className="accordion accordian4" id="accordionExample">
                                            <div className="row">
                                                <div className="col-lg-6">
                                                    <div className="accordion-item bordernone">
                                                        <h2 className="accordion-header" onClick={() => handleClick(1)}>
                                                            <button className={isActive.key == 1 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseOne" aria-expanded="true" aria-controls="collapseOne">
                                                                What types of services does SSGA CAs offer?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseOne" className={isActive.key == 1 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-22 ">SSGA CAs offers comprehensive services across Audit & Assurance, Taxation & Litigation, International Taxation, Corporate Compliance, NRI Services, Accounting & Finance, GST Compliance, and Business Infrastructure. Visit our Services page for detailed information.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item bordernone">
                                                        <h2 className="accordion-header" onClick={() => handleClick(2)}>
                                                            <button className={isActive.key == 2 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseTwo" aria-expanded="false" aria-controls="collapseTwo">
                                                                How can I schedule a consultation?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseTwo" className={isActive.key == 2 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30 ">You can schedule a consultation by filling out the contact form on this page, calling us at +91 99538 56288, or emailing info@ssgaca.com. Our team will respond within 30 minutes during business hours.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item bordernone">
                                                        <h2 className="accordion-header" onClick={() => handleClick(3)}>
                                                            <button className={isActive.key == 3 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseThree" aria-expanded="false" aria-controls="collapseThree">
                                                                What industries do you specialize in?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseThree" className={isActive.key == 3 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30 ">We serve clients across diverse industries including Manufacturing, Technology & IT, Financial Services, Real Estate, Healthcare, Startups, E-commerce, and more. Our team has sector-specific expertise to address industry-specific challenges.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                    <div className="accordion-item m-0 bordernone">
                                                        <h2 className="accordion-header" onClick={() => handleClick(4)}>
                                                            <button className={isActive.key == 4 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseFour" aria-expanded="false" aria-controls="collapseFour">
                                                                Do you handle international tax matters?
                                                            </button>
                                                        </h2>
                                                        <div id="collapseFour" className={isActive.key == 4 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                            <div className="accordion-body">
                                                                <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Yes, we have a dedicated International Taxation practice covering Transfer Pricing, DTAA Advisory, Cross-Border Taxation, Expat Taxation, and Foreign Investment Compliance. Our team has deep expertise in both domestic and international tax frameworks.</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="col-lg-6">
                                                    <div className="accordian-area accourbutton">
                                                        <div className="accordion accordian4">
                                                            <div className="accordion-item bordernone">
                                                                <h2 className="accordion-header" onClick={() => handleClick(5)}>
                                                                    <button className={isActive.key == 5 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseFive" aria-expanded="true" aria-controls="collapseFive">
                                                                        Can you help with NRI tax compliance?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseFive" className={isActive.key == 5 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-22 ">Absolutely. Our NRI Services include NRI Tax Filing, Foreign Remittance Compliance (Form 15CA/15CB), and Property Taxation for NRIs. We provide end-to-end support for NRIs to stay compliant with Indian tax laws and FEMA regulations.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item bordernone">
                                                                <h2 className="accordion-header" onClick={() => handleClick(6)}>
                                                                    <button className={isActive.key == 6 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSix" aria-expanded="false" aria-controls="collapseSix">
                                                                        What is your approach to client engagements?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSix" className={isActive.key == 6 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ">We follow a structured four-step process: Discovery & Understanding, Strategic Planning, Execution & Delivery, and Ongoing Support. This ensures we thoroughly understand your needs, develop tailored solutions, deliver quality results, and provide continuous value.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item bordernone">
                                                                <h2 className="accordion-header" onClick={() => handleClick(7)}>
                                                                    <button className={isActive.key == 7 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseSeven" aria-expanded="false" aria-controls="collapseSeven">
                                                                        Do you provide GST litigation support?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseSeven" className={isActive.key == 7 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Yes, our GST Compliance practice includes comprehensive litigation support - representation before GST authorities, appellate authorities, and tribunals; handling show cause notices, audits, investigations, and refund disputes.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="accordion-item m-0 bordernone">
                                                                <h2 className="accordion-header" onClick={() => handleClick(8)}>
                                                                    <button className={isActive.key == 8 ? "accordion-button" : "accordion-button collapsed"} type="button" data-bs-toggle="collapse" data-bs-target="#collapseEight" aria-expanded="false" aria-controls="collapseEight">
                                                                        What makes SSGA CAs different from other firms?
                                                                    </button>
                                                                </h2>
                                                                <div id="collapseEight" className={isActive.key == 8 ? "accordion-collapse collapse show" : "accordion-collapse collapse"} data-bs-parent="#accordionExample">
                                                                    <div className="accordion-body">
                                                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 ">Our differentiators include cross-domain expertise (audit, tax, advisory under one roof), proactive advisory approach, technology-driven delivery, deep industry specialization, and an unwavering commitment to integrity and client success. We build long-term partnerships, not just transactional relationships.</p>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor23.webp" alt="" className="elementor25" />
                    </div>
                    {/*===== FAQ END=======*/}
                    {/*===== CTA STARST=======*/}
                    <div className="cta5-section-area section-padding4">
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors72" />
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-6">
                                    <div className="cta5-auhtor6-area">
                                        <h1 className="font-lora font-48 lineh-52 color weight-600 margin-b text-capitalize">Have Questions? We're Here to Help</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-21">Whether you need audit, tax, compliance, or advisory services, our team is ready to assist. Reach out for a no-obligation discussion.</p>
                                    </div>
                                </div>
                                <div className="col-lg-2" />
                                <div className="col-lg-4">
                                    <div className="cta5-btn5-sexction">
                                        <Link href="/contact" className="theme6-btn6 bakgrnd5 font-ks lineh-16 weight-700 color font-16">
                                            Schedule Consultation
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                        <Link href="tel:+919953856288" className="theme6-btn6 backgrnd6 font-ks lineh-16 weight-700 color-29 font-16">
                                            Call Us Now
                                            <span>
                                                <i className="fa-solid fa-arrow-right" />
                                            </span>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <img src="/assets/images/elementor/elementor72.webp" alt="" className="elementors73" />
                    </div>
                </div>
            </Layout>
        </>
    );
}