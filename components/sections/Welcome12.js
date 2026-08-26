"use client";
import { useState, useRef } from "react";
import { useWeb3Form } from "@/hooks/useWeb3Form";

export default function Welcome12() {
    const formRef = useRef(null);
    const { submitForm, isSubmitting, submitStatus, submitMessage } = useWeb3Form('welcome_consultation');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const form = formRef.current;
        if (!form) return;

        const formData = new FormData(form);
        const data = {
            country: formData.get('country1') || '',
            page_url: typeof window !== 'undefined' ? window.location.href : '',
        };

        const result = await submitForm(data);

        if (result.success) {
            form.reset();
        }
    };

    return (
        <>
            <div className="welcome12-section-area">
                <img src="/assets/images/elementor/ball6.webp" alt="" className="ball6 aniamtion-key-4" />
                <img src="/assets/images/elementor/ball7.webp" alt="" className="ball7 aniamtion-key-3" />
                <img src="/assets/images/elementor/ball8.webp" alt="" className="ball8 aniamtion-key-2" />
                <img src="/assets/images/elementor/ball9.webp" alt="" className="ball9 aniamtion-key-4" />
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-5">
                            <div className="haeder11-text">
                                <span className="font-outfit font-16 lineh-16 weight-500 color-h12 d-inline-block aroplan3"><img src="/assets/images/icons/aroplanicons3.svg" alt="" />Your Pathway to a Seamless
                                    Immigration Experience</span>
                                <h1 className="font-outfit font-56 lineh-64 weight-600 colorhp11 margin-b18">Trusted Partner for
                                    Visa Success Stories</h1>
                                <p className="font-16 lineh-26 weight-500 font-outfit ">With our guidance, you can focus on your
                                    aspirations while we handle the complexities of applications, documentation, and compliance.
                                </p>
                                <div className="header12-form">
                                    <form ref={formRef} onSubmit={handleSubmit} noValidate>
                                        <div className="first-name-input11">
                                            <select name="country1" className="country-area11" required>
                                                <option value="" data-display="Are you a new client?" className="fon-outfit font-16 lineh-16 colorhp12 weight-400 input3">Are you a
                                                    new client?</option>
                                                <option value="Belgium">Belgium</option>
                                                <option value="Brazil">Brazil</option>
                                                <option value="Argentina">Argentina</option>
                                                <option value="Bangladesh">Bangladesh</option>
                                                <option value="Germany">Germany</option>
                                            </select>
                                        </div>
                                        {submitStatus && (
                                            <div className={`form-message ${submitStatus}`} style={{ marginTop: '10px', padding: '10px', borderRadius: '4px', backgroundColor: submitStatus === 'success' ? '#d4edda' : '#f8d7da', color: submitStatus === 'success' ? '#155724' : '#721c24', fontSize: '14px' }}>
                                                {submitMessage}
                                            </div>
                                        )}
                                        <button type="submit" className="font-outfit font-16 lineh-16 weight-600 color themebtn14" disabled={isSubmitting}>
                                            {isSubmitting ? 'Applying...' : 'Apply Now'}
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-1" />
                        <div className="col-lg-6">
                            <div className="haeder12-images">
                                <img src="/assets/images/sectionimg/welcome12img.webp" alt="" className="welcome12img" />
                                <img src="/assets/images/elementor/elementor80.webp" alt="" className="elementors80 keyframe5" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}