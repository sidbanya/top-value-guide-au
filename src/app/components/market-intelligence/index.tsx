// components/MarketIntelligenceCard.tsx
import React from 'react';

type MarketDataProps = {
    bestSellerRank: string;
    monthlySales: string;
    marketPosition: string;
    reviewQuality: string;
    rating: number;
    brand: string;
    price: string;
    oldPrice?: string;
    isPrime: boolean;
    fulfilledByAmazon: boolean;
    asin: string;
    tags: string[];
    dimensions: string;
    weight: string;
    inStock: boolean;
};

const MarketIntelligenceCard: React.FC<MarketDataProps> = ({
    bestSellerRank,
    monthlySales,
    reviewQuality,
    rating,
    brand,
}) => {
    return (
        <div className="market-insights">
            <h2 className="section-title">
                <span className="section-icon">📈</span>
                Market Intelligence
            </h2>

            <div className="grid grid-cols-2 gap-4 text-sm text-gray-700">
                <div className="market-stat">
                    <span className="stat-label">Best Seller Rank</span>
                    <span className="stat-value">{bestSellerRank}</span>
                </div>

            <div className="market-stat">
                <span className="stat-label">Monthly Sales:</span>
                <span className="stat-value">{monthlySales}</span>
            </div>
            <div className="market-stat">
                <span className="stat-label">Review Quality:</span>
                <span className="stat-value">{reviewQuality}</span>
            </div>
            <div className="market-stat">
                <span className="stat-label">Rating:</span>
                <span className="stat-value">{rating} / 5</span>
            </div>
            <div className="market-stat">
                <span className="stat-label">Brand:</span>
                <span className="stat-value">{brand}</span>
            </div>  
        </div>
    </div>
    );
};

export default MarketIntelligenceCard;
