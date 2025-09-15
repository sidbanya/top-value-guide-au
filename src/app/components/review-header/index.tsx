import React from 'react';

interface ReviewHeaderProps {
    header: string
    description: string;
    reasontext?: string;
}

const ReviewHeader: React.FC<ReviewHeaderProps> = ({ header, description, reasontext }) => {
    return (
        <header className="text-center my-4">
            <h1>{header}</h1>
            <h2 className="h5 text-muted">{description}</h2>
            <p className="mt-2">
                {reasontext}
            </p>
        </header>

    );
};

export default ReviewHeader;