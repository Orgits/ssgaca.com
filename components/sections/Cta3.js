"use client";
import { useState, useRef } from "react";
import { useWeb3Form } from "@/hooks/useWeb3Form";

export default function Cta3() {
    const formRef = useRef(null);
    const { submitForm, isSubmitting, submitStatus, submitMessage } = useWeb3Form('cta_consultation');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = formRef.current;
        if (!form) return;

        const formData = new FormData(form);
        const data = {
            email: formData.get('email') || '',
            page_url: typeof window !== 'undefined' ? window.location.href : '',
        };

        const result = await submitForm(data);

        if (result.success) {
            form.reset();
        }
    };

    return (
        <>
            <div className="cta2-section-area section-padding7">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6" data-aos="fade-right" data-aos-duration={1000}>
                            <div className="cta2-textarea">
                                <h1 className="font-outfit font-44 lineh-52 color weight-600 margin-b">Ready to Simplify Your Compliance & Optimize Your Tax Position?</h1>
                                <p className="font-outfit font-16 lineh-26 weight-400 color">Partner with SSGA CAs for expert audit, taxation, and advisory services tailored to your business needs. Let's discuss how we can add value to your organization.</p>
                            </div>
                        </div>
                        <div className="col-lg-2" />
                        <div className="col-lg-4" data-aos="fade-left" data-aos-duration={1000}>
                            <div className="cta2-from-area">
                                <form ref={formRef} onSubmit={handleSubmit} noValidate>
                                    <div className="input1-area">
                                        <input type="email" name="email" placeholder="Enter your email" required />
                                    </div>
                                    {submitStatus && (
                                        <div className={`form-message ${submitStatus}`} style={{ marginTop: '12px', padding: '10px', borderRadius: '4px', backgroundColor: submitStatus === 'success' ? '#d4edda' : '#f8d7da', color: submitStatus === 'success' ? '#155724' : '#721c24', fontSize: '14px' }}>
                                            {submitMessage}
                                        </div>
                                    )}
                                    <div className="theme5-btn">
                                        <button type="submit" className="font-16 weight-700 lineh-16 color font-outfit" disabled={isSubmitting}>
                                            {isSubmitting ? 'Submitting...' : 'Get in Touch'} <span><i className="fa-solid fa-arrow-right-long" /></span>
                                        </button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
                <img src="/assets/images/elementor/elementor13.webp" alt="" className="elementor-13" />
            </div>
        </>
    )
}