import React from 'react';
import FeatureList from '../feature-list';
import { AMAZON_ASSOCIATE_TAG } from '@/app/constants';

interface ProductHeaderProps {
    title: string;
    trendingBadge?: string;
    rankBadge?: string;
    url: string;
    imageUrl: string;
    altText: string;
    features?: string[];
}

const ProductHeader = ({
    title,
    trendingBadge,
    rankBadge,
    url,
    imageUrl,
    altText,
    features = [],
}: ProductHeaderProps) => {
    return (
        <div className="header">
            <div className="product-meta">
                <div >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                        <h1 className="product-title text-2xl font-bold mb-2 sm:mb-0 sm:mr-4">{title}</h1>
                        <div className="flex gap-2">
                            {trendingBadge && (
                                <span className="trending-badge px-2 m-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs font-semibold">{trendingBadge}</span>
                            )}
                            {rankBadge && (
                                <span className="rank-badge px-2 m-2 py-1 bg-blue-100 text-blue-800 rounded text-xs font-semibold">{rankBadge}</span>
                            )}
                        </div>
                    </div>
                    <div className='main-card-content'>

                        {/* Left side - Image */}
                        <div className="left-column">
                            <img
                                id="mainImage"
                                className="main-image w-full h-auto object-cover rounded-lg shadow-md"
                                src={imageUrl}
                                alt={altText}
                            />
                        </div>

                        {/* Right side - Product Information */}
                        <div className="right-column">
                            {/* View on Amazon Button - This will stick to bottom */}
                            <div className="view-product-on-amazon">
                                <a
                                    href={`${url}?tag=${AMAZON_ASSOCIATE_TAG}`}
                                    target="_blank"
                                    rel="nofollow"
                                    className="btn view-on-amazon-button w-100 mb-2"
                                >
                                    View on Amazon
                                </a>
                                <FeatureList features={features} />





                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductHeader;