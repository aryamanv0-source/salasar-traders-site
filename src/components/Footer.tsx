import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-gray-800 text-white py-4">
            <div className="container mx-auto text-center">
                <p>&copy; {new Date().getFullYear()} Salasar Traders. All rights reserved.</p>
                <div className="mt-2">
                    <a href="/about" className="text-gray-400 hover:text-white mx-2">About Us</a>
                    <a href="/contact" className="text-gray-400 hover:text-white mx-2">Contact</a>
                    <a href="/products" className="text-gray-400 hover:text-white mx-2">Products</a>
                </div>
                <div className="mt-2">
                    <p>Follow us on:</p>
                    <a href="https://wa.me/your-whatsapp-number" className="text-gray-400 hover:text-white mx-2">WhatsApp</a>
                    <a href="https://www.facebook.com/your-facebook-page" className="text-gray-400 hover:text-white mx-2">Facebook</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;