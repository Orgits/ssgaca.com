"use client";
import { useState, useRef } from "react";
import { useWeb3Form } from "@/hooks/useWeb3Form";

export default function Cta12() {
    const formRef = useRef(null);
    const { submitForm, isSubmitting, submitStatus, submitMessage } = useWeb3Form('newsletter');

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
            <div className="cta12-section-area section-padding4">
                <img src="/assets/images/elementor/elementor81.webp" alt="" className="elementors81" />
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-7">
                            <div className="cta11-header">
                                <h1 className="font-outfit font-40 lineh-54 weight-600 color margin-b12"> Apply For Free Initial
                                    Consultation</h1>
                                <p className="font-outfit font-16 lineh-26 weight-400 color opacity1">Consider adding a brief
                                    personalized message, expressing your eagerness to connect with potential clients and help
                                    them achieve their business goals.</p>
                            </div>
                        </div>
                        <div className="col-lg-1" />
                        <div className="col-lg-4">
                            <div className="cta11-authorarea">
                                <form ref={formRef} onSubmit={handleSubmit} noValidate>
                                    <input type="email" name="email" placeholder="Email Address" required />
                                    {submitStatus && (
                                        <div className={`form-message ${submitStatus}`} style={{ marginTop: '10px', padding: '10px', borderRadius: '4px', backgroundColor: submitStatus === 'success' ? '#d4edda' : '#f8d7da', color: submitStatus === 'success' ? '#155724' : '#721c24', fontSize: '14px' }}>
                                            {submitMessage}
                                        </div>
                                    )}
                                    <button type="submit" className="color-h12" disabled={isSubmitting}>
                                        {isSubmitting ? 'Subscribing...' : 'Subscribe Now'}
                                    </button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}