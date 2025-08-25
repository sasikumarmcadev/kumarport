"use client";
import React, { useState, useRef } from 'react';
import { Send } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getDatabase, push, ref } from 'firebase/database';
import axios from 'axios';
import { CardBody, CardContainer, CardItem } from "./3d-card";

const firebaseConfig = {
  apiKey: "AIzaSyBhk5OHoZAVLw1tzSGgcmfIz0O2AHF0k6U",
  authDomain: "sasiportfolio-6b974.firebaseapp.com",
  projectId: "sasiportfolio-6b974",
  storageBucket: "sasiportfolio-6b974.appspot.com",
  messagingSenderId: "424985318142",
  appId: "1:424985318142:web:53b73c211a2ce40dbacbaf",
  measurementId: "G-YJD4Q7QKZ2"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const ContactForm = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [fieldErrors, setFieldErrors] = useState({
    name: false,
    email: false,
    message: false
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    setFieldErrors(prev => ({
      ...prev,
      [name]: false
    }));
  };

  const validateForm = () => {
    const errors = {
      name: !formData.name.trim(),
      email: !formData.email.trim(),
      message: !formData.message.trim()
    };
    setFieldErrors(errors);
    return !Object.values(errors).some(error => error);
  };

  const sendBrevoEmail = async (formData: { name: string; email: string; message: string }) => {
    try {
      const response = await axios.post(
        'https://api.brevo.com/v3/smtp/email',
        {
          sender: {
            name: formData.name,
            email: 'sasi93602075@gmail.com'
          },
          to: [
            {
              email: 'sasikumarmca.dev@gmail.com',
              name: 'Sasi'
            }
          ],
          subject: 'New Contact Form Submission',
          htmlContent: `
            <html>
              <body>
                <h2>New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${formData.name}</p>
                <p><strong>Email:</strong> ${formData.email}</p>
                <p><strong>Message:</strong></p>
                <p>${formData.message}</p>
              </body>
            </html>
          `
        },
        {
          headers: {
            'api-key': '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',
            'Content-Type': 'application/json',
            'accept': 'application/json'
          }
        }
      );
      return true;
    } catch (error) {
      console.error('Detailed error sending email:', error);
      if (axios.isAxiosError(error)) {
        console.error('Error response:', error.response?.data);
        console.error('Error status:', error.response?.status);
      }
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const contactsRef = ref(database, 'contacts');
      await push(contactsRef, {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: Date.now()
      });

      const emailSent = await sendBrevoEmail(formData);

      if (emailSent) {
        setSubmitStatus('success');
        setFormData({
          name: '',
          email: '',
          message: ''
        });
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <CardContainer className="inter-var">
      <CardBody className="bg-gray-200 relative group/card dark:hover:shadow-2xl dark:hover:shadow-emerald-500/[0.1] dark:bg-slate-900 dark:border-white/[0.2] border-black/[0.1] w-auto sm:w-[35rem] h-auto rounded-xl p-12 border">
        <CardItem
          translateZ="150"
          className="text-xl font-bold text-neutral-600 dark:text-white mb-6"
        >
          Get in Touch
        </CardItem>
        
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6" noValidate>
          <CardItem translateZ="150" className="w-full">
            <label htmlFor="name" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-2">
              Name
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              disabled={isSubmitting}
              className="w-full px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:opacity-50"
            />
            {fieldErrors.name && (
              <div className="text-red-600 dark:text-red-400 text-sm mt-1">
                Please fill out this field
              </div>
            )}
          </CardItem>

          <CardItem translateZ="150" className="w-full">
            <label htmlFor="email" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-2">
              Email
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              disabled={isSubmitting}
              className="w-full px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:opacity-50"
            />
            {fieldErrors.email && (
              <div className="text-red-600 dark:text-red-400 text-sm mt-1">
                Please fill out this field
              </div>
            )}
          </CardItem>

          <CardItem translateZ="150" className="w-full">
            <label htmlFor="message" className="block text-sm font-medium text-neutral-600 dark:text-neutral-300 mb-2">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows={4}
              disabled={isSubmitting}
              className="w-full px-4 py-2 rounded-lg border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-neutral-800 dark:text-white focus:ring-2 focus:ring-emerald-500 focus:border-transparent disabled:opacity-50"
            />
            {fieldErrors.message && (
              <div className="text-red-600 dark:text-red-400 text-sm mt-1">
                Please fill out this field
              </div>
            )}
          </CardItem>

          {submitStatus === 'success' && (
            <CardItem translateZ="150" className="w-full">
              <div className="text-emerald-600 dark:text-emerald-400 text-center">
                Message sent successfully!
              </div>
            </CardItem>
          )}

          {submitStatus === 'error' && (
            <CardItem translateZ="150" className="w-full">
              <div className="text-red-600 dark:text-red-400 text-center">
                Failed to send message. Please try again.
              </div>
            </CardItem>
          )}

          <CardItem translateZ="150" className="w-full">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-700 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-800 dark:hover:bg-blue-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium"
            >
              {isSubmitting ? (
                <>Sending...</>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Send Message
                </>
              )}
            </button>
          </CardItem>
        </form>
      </CardBody>
    </CardContainer>
  );
};

export default ContactForm;