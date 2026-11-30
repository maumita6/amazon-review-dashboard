import React, { useEffect, useState, useMemo, useContext } from "react";
import { Star } from "lucide-react";
import "./ReviewFeed.css";


const GridReviewCard = React.memo(function GridReviewCard({ item, isFavorite, onToggleFavorite }) {
    console.log("Rendered grid card:", item.review_id);

    const isVerified = String(item.verified_purchase).toLowerCase() === "true";

    return (
        <article key={item.review_id} className="single-review-card">
            <div className="card-top-meta">
                <span className="star-badge">{"★".repeat(Math.round(Number(item.star_rating)))}</span>
                <button type="button"
                    className={`fav-icon-btn ${isFavorite ? "is-fav" : ""}`}
                    onClick={() => onToggleFavorite(item.review_id)}
                >
                    <Star
                        size={18}
                        fill={isFavorite ? "#facc15" : "none"}
                        color={isFavorite ? "#eab308" : "#18181b"}
                        strokeWidth={2}
                    />
                </button>

            </div>

            <h3 className="review-headline">{item.title}</h3>
            <p className="review-body">{item.review_text}</p>

            <div className="card-footer-meta">
                {isVerified ? (
                    <span className="verified-tag">✓ Verified</span>
                ) : (
                    <span className="unverified-tag">✕ Not Verified</span>
                )}
                <span className="variant-chip">{item.variant_format}</span>
            </div>
        </article>
    );
})

export default GridReviewCard;
