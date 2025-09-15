import React from 'react';

interface ProductImageProps {
    imageUrl: string;
    altText: string;
}

const ProductImage: React.FC<ProductImageProps> = ({ imageUrl, altText }) => (
    <div className="product-images">
        <img
            id="mainImage"
            className="main-image"
            src={imageUrl}
            alt={altText}
        />
    </div>
);

export default ProductImage;