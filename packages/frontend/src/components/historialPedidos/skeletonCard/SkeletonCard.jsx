import React from "react";
import './SkeletonCard.css';

const SkeletonCard = () => {
    return (
        <div className="order-card skeleton-card">
            <div className="order-content">
                <div className="order-left">
                    <div className="skeleton skeleton-title"></div>
                    <div className="skeleton skeleton-text"></div>
                    <div className="skeleton skeleton-price"></div>
                </div>
                <div className="order-right">
                    <div className="skeleton skeleton-badge"></div>
                    <div className="skeleton skeleton-button"></div>
                </div>
            </div>
        </div>
    );
};

export default SkeletonCard;