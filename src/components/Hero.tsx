import React from 'react';

const Hero: React.FC = () => {
    return (
        <div className="bg-blue-600 text-white py-20 text-center">
            <h1 className="text-4xl font-bold mb-4">PVC, GI & HDPE Pipe Supplier in Nagpur</h1>
            <p className="text-lg mb-8">Your trusted partner for quality pipes and bulk supply.</p>
            <a href="/enquiry" className="bg-white text-blue-600 py-2 px-4 rounded-lg font-semibold">
                Enquire Now
            </a>
        </div>
    );
};

export default Hero;