import React from 'react';

interface ProductCardProps {
    title: string;
    description: string;
    imageUrl: string;
    price: string;
}

const ProductCard: React.FC<ProductCardProps> = ({ title, description, imageUrl, price }) => {
    return (
        <div className="border rounded-lg shadow-lg overflow-hidden">
            <img src={imageUrl} alt={title} className="w-full h-48 object-cover" />
            <div className="p-4">
                <h2 className="text-xl font-bold">{title}</h2>
                <p className="text-gray-700">{description}</p>
                <p className="text-lg font-semibold">{price}</p>
                <button className="mt-4 bg-blue-500 text-white py-2 px-4 rounded">
                    Enquire Now
                </button>
            </div>
        </div>
    );
};

export default ProductCard;