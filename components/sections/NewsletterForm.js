"use client";
import { useRef } from "react";
import { useWeb3Form } from "@/hooks/useWeb3Form";

export default function NewsletterForm({ 
    formType = 'newsletter',
    inputPlaceholder = "Enter your email",
    buttonText = "Subscribe Now",
    buttonClassName = "",
    inputClassName = "",
    formClassName = "",
    showStatus = true
}) {
    const formRef = useRef(null);
    const { submitForm, isSubmitting, submitStatus, submitMessage } = useWeb3Form(formType);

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
        <form ref={formRef} onSubmit={handleSubmit} className={formClassName} noValidate>
            <input 
                type="email" 
                name="email" 
                placeholder={inputPlaceholder} 
                required 
                className={inputClassName}
            />
            {showStatus && submitStatus && (
                <div className={`form-message ${submitStatus}`} style={{ marginTop: '10px', padding: '10px', borderRadius: '4px', backgroundColor: submitStatus === 'success' ? '#d4edda' : '#f8d7da', color: submitStatus === 'success' ? '#155724' : '#721c24', fontSize: '14px' }}>
                    {submitMessage}
                </div>
            )}
            <button type="submit" className={buttonClassName} disabled={isSubmitting}>
                {isSubmitting ? 'Subscribing...' : buttonText}
            </button>
        </form>
    )
}