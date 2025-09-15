import React, { AwaitedReactNode, JSXElementConstructor, Key, ReactElement, ReactNode, ReactPortal } from "react";

const SpecCard = ({ product_details }: { product_details: any[] }) => {
    return (
        <div className="specs-card">
            <h2 className="section-title">
                <span className="section-icon">⚙️</span>
                Technical Specifications
            </h2>

            {/* Brand and Model */}
            <div className="specs-grid">
                {product_details.map((detail: { value: string | number | bigint | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | ReactPortal | Promise<AwaitedReactNode> | null | undefined; type: string | number | bigint | boolean | ReactElement<any, string | JSXElementConstructor<any>> | Iterable<ReactNode> | Promise<AwaitedReactNode> | null | undefined; }, idx: Key | null | undefined) => (
                    detail.value && detail.type && detail.type !== 'Customer Reviews' && (
                        <div className="spec-row" key={idx}>
                            <div className="spec-label">{detail.type}:</div>
                            <div className="spec-value">{detail.value}</div>
                        </div>
                    )
                ))}
            </div>


        </div>
    );
};

export default SpecCard;
