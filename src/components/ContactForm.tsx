import React, { useState } from 'react';
import { Send } from 'lucide-react';
import { initializeApp } from 'firebase/app';
import { getDatabase, push, ref } from 'firebase/database';
import axios from 'axios';

// Firebase configuration with full URL
const firebaseConfig = {
  apiKey: "AIzaSyBhk5OHoZAVLw1tzSGgcmfIz0O2AHF0k6U",
  authDomain: "sasiportfolio-6b974.firebaseapp.com",
  projectId: "sasiportfolio-6b974",
  storageBucket: "sasiportfolio-6b974.appspot.com",
  messagingSenderId: "424985318142",
  appId: "1:424985318142:web:53b73c211a2ce40dbacbaf",
  measurementId: "G-YJD4Q7QKZ2"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const sendBrevoEmail = async (formData: { name: string; email: string; message: string }) => {
    try {
      const response = await axios.post(
        'https://api.brevo.com/v3/smtp/email', 
        {
          sender: {
            name: formData.name,
            email: formData.email
          },
          to: [
            {
              email: 'sasi936020@gmail.com',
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
            'api-key': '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', // Hardcoded API key
            'Content-Type': 'application/json',
            'accept': 'application/json'
          }
        }
      );

      console.log('Email sending response:', response.data);
      return true;
    } catch (error) {
      console.error('Detailed error sending email:', error);
      
      // Log more detailed error information
      if (axios.isAxiosError(error)) {
        console.error('Error response:', error.response?.data);
        console.error('Error status:', error.response?.status);
      }
      
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      // Save to Firebase Realtime Database
      const contactsRef = ref(database, 'contacts');
      await push(contactsRef, {
        name: formData.name,
        email: formData.email,
        message: formData.message,
        timestamp: Date.now()
      });

      // Send email via Brevo
      const emailSent = await sendBrevoEmail(formData);

      if (emailSent) {
        setSubmitStatus('success');
        // Reset form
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
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto">
      <div className="mb-6">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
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
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
        />
      </div>
      <div className="mb-6">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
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
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
        />
      </div>
      <div className="mb-6">
        <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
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
          className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-800 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50"
        />
      </div>

      {submitStatus === 'success' && (
        <div className="mb-4 text-green-600 text-center">
          Message sent successfully!
        </div>
      )}

      {submitStatus === 'error' && (
        <div className="mb-4 text-red-600 text-center">
          Failed to send message. Please try again.
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {isSubmitting ? (
          <>Sending...</>
        ) : (
          <>
            <Send className="w-4 h-4" /> Send Message
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;