import React from "react";
import { RatingPercentages } from "../../utilities/rank-calc";
import { Star } from "lucide-react";


const ReviewCard = ({ review, rating, topReview }: { review: RatingPercentages, rating: number, topReview: string }) => {
    return (
        <div className="reviews-summary">
            <h2 className="section-title">
                <span className="section-icon">⭐</span>
                Customer Reviews Analysis
            </h2>
            <div className="rating">
                {Array.from(
                    { length: Math.round(rating) },
                    (_, i) => (
                        <Star key={i} size={16} className="star-icon text-warning" />
                    )
                )}
                <span><strong>{rating} out of 5</strong></span>
                <span>({review.total_reviews} reviews)</span>
            </div>

            <div className="review-stats">
                <div className="star-bar">
                    <span>5★</span>
                    <div className="bar">
                        <div className="bar-fill" style={{ width: `${(review.five_star)}%` }}></div>
                    </div>
                    <span>{review.five_star}%</span>
                </div>
                <div className="star-bar">
                    <span>4★</span>
                    <div className="bar">
                        <div className="bar-fill" style={{ width: `${(review.four_star)}%` }}></div>
                    </div>
                    <span>{review.four_star}%</span>
                </div>
                <div className="star-bar">
                    <span>3★</span>
                    <div className="bar">
                        <div className="bar-fill" style={{ width: `${(review.three_star)}%` }}></div>
                    </div>
                    <span>{review.three_star}%</span>
                </div>
                <div className="star-bar">
                    <span>2★</span>
                    <div className="bar">
                        <div className="bar-fill" style={{ width: `${(review.two_star)}%` }}></div>
                    </div>
                    <span>{review.two_star}%</span>
                </div>
                <div className="star-bar">
                    <span>1★</span>
                    <div className="bar">
                        <div className="bar-fill" style={{ width: `${(review.one_star)}%` }}></div>
                    </div>
                    <span>{review.one_star}%</span>
                </div>
            </div>

            <div className="insight-card">
                <div className="insight-title">📝 Review Insights</div>
                <div className="insight-text">{topReview}</div>
            </div>
        </div>
    );
};

export default ReviewCard;
