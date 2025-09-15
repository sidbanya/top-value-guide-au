import React from "react";

const FeatureList: React.FC<{ features: string[] }> = (props) => {
    return (<>
        <h2 className="section-title">
            <span className="section-icon">✨</span>
            Key Features & Benefits
        </h2>
        <div className="features-grid">
            {props.features.map((feature, idx) => {
                const description = feature.replace('-', '').replaceAll('*', '').trim(); // Remove HTML tags
                if (!description) return null; // Skip empty descriptions
                return (
                    <div className="feature-item" key={idx}>
                        <div className="feature-icon">💡</div>
                        <div className="feature-text">
                            <div className="feature-description">{description}</div>
                        </div>
                    </div>
                );
            })}
        </div>
    </>

    );
};

export default FeatureList;