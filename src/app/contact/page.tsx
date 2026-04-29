import React from 'react';
import ContactForm from '../../components/ContactForm';

const ContactPage = () => {
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Contact Us</h1>
            <p className="mb-4">For inquiries, please fill out the form below or reach us at our contact details.</p>
            <ContactForm />
        </div>
    );
};

export default ContactPage;