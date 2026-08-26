'use client';

import { useState } from 'react';
import { submitToWeb3Forms, getFormTypeFromPath } from '@/lib/web3forms';

export function useWeb3Form(formType) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', null
  const [submitMessage, setSubmitMessage] = useState('');

  const submitForm = async (formData) => {
    if (isSubmitting) return { success: false, message: 'Already submitting...' };

    setIsSubmitting(true);
    setSubmitStatus(null);
    setSubmitMessage('');

    const type = formType || getFormTypeFromPath(typeof window !== 'undefined' ? window.location.pathname : '');
    const result = await submitToWeb3Forms(formData, type);

    setIsSubmitting(false);
    setSubmitStatus(result.success ? 'success' : 'error');
    setSubmitMessage(result.message);

    return result;
  };

  const resetStatus = () => {
    setSubmitStatus(null);
    setSubmitMessage('');
  };

  return {
    submitForm,
    isSubmitting,
    submitStatus,
    submitMessage,
    resetStatus,
  };
}