import React from "react";

type TopReviewProps = {
  reviewText: string;
};

const TopReview = ({ reviewText}: TopReviewProps) => {
  return (
    <blockquote
      itemProp="review"
      itemScope
      itemType="https://schema.org/Review"
      className="p-3 bg-light rounded"
    >
      <p itemProp="reviewBody" className="mb-1 text-muted">
        {reviewText}
      </p>
    </blockquote>
  );
};

export default TopReview;
