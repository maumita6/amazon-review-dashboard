import React, { useEffect, useState, useMemo, useContext, useCallback } from "react";
import "./ReviewFeed.css";
import { FilterContext } from './../../context/FilterContext';
import filterReviews from "../../utils/filterReviews";
import GridReviewCard from "./GridReviewCard";
import { Star } from "lucide-react";


export default function ReviewFeed({ rows = [] }) {
    const [viewMode, setViewMode] = useState("grid");
    const { activeFilter, setActiveFilter } = useContext(FilterContext);
    const [favoriteIds, setFavoriteIds] = useState([]);


    const filteredRows = useMemo(
        () => filterReviews(rows, activeFilter, favoriteIds),
        [rows, activeFilter, favoriteIds]
    );

    if (!rows.length)
        return null;

    console.log('Filtered Rows');
    console.log(filteredRows);

    const filteredCriticalRows = rows.filter(item => Number(item.star_rating) < 3);
    const filteredVerified = rows.filter(item => String(item.verified_purchase).toLowerCase() === 'true');

    const handleToggleFavorite = useCallback((reviewId) => {
        setFavoriteIds((prev) => {
            const isFavorite = prev.includes(reviewId);

            if (isFavorite) {
                return prev.filter((id) => id !== reviewId);
            }

            return [...prev, reviewId];
        })
    })


    return (
        <section className="feed-section">
            <div className="filter-toolbar">
                <div className="filter-pills-group" role="group" aria-label="Review filters">
                    <button type="button" className={`filter-pill ${activeFilter === "all" ? "active" : ""}`} onClick={() => setActiveFilter("all")}>
                        All <span className="pill-count">{rows.length}</span>
                    </button>

                    <button type="button" className={`filter-pill ${activeFilter === "critical" ? "active" : ""}`} onClick={() => setActiveFilter("critical")}>
                        Critical (1–2 ★) <span className="pill-count">{filteredCriticalRows.length}</span>
                    </button>

                    <button type="button" className={`filter-pill ${activeFilter === "verified" ? "active" : ""}`} onClick={() => setActiveFilter("verified")}>
                        Verified Purchase <span className="pill-count">{filteredVerified.length}</span>
                    </button>
                    <button type="button" className={`filter-pill ${activeFilter === "favorites" ? "active" : ""}`} onClick={() => setActiveFilter("favorites")}>
                        ★ Favorites <span className="pill-count">{favoriteIds.length}</span>
                    </button>
                </div>
                <div className="view-toggle">
                    <button type="button" className={`toggle-btn ${viewMode === "grid" ? "active" : ""}`}
                        onClick={() => setViewMode("grid")}>
                        ⊞ Grid
                    </button>
                    <button type="button" className={`toggle-btn ${viewMode === "table" ? "active" : ""}`} onClick={() => setViewMode("table")}>
                        ☰ Table
                    </button>
                </div>
            </div>


            {filteredRows.length === 0 ? (
                <div className="empty-filter-state">
                    No favorite reviews yet. Click the star icon on any review to save it here.
                </div>
            ) : viewMode === "grid" ? (
                <div className="reviews-grid">
                    {filteredRows.map((item) => (
                        <GridReviewCard
                            key={item.review_id}
                            item={item}
                            isFavorite={favoriteIds.includes(item.review_id)}
                            onToggleFavorite={handleToggleFavorite}
                        />
                    ))}
                </div>
            ) : (
                <div className="table-wrapper">
                    <table className="reviews-table">
                        <thead>
                            <tr>
                                <th>Fav</th>
                                <th>Rating</th>
                                <th>Title & Review</th>
                                <th>Variant</th>
                                <th>Date</th>
                                <th>Verified</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredRows.map((item) => {
                                const isFav = favoriteIds.includes(item.review_id);
                                console.log(isFav);
                                const isVerified = String(item.verified_purchase).toLowerCase() === "true";

                                return (
                                    <tr key={item.review_id}>
                                        <td>
                                            <button type="button"
                                                className={`fav-icon-btn ${isFav ? "is-fav" : ""}`}
                                                onClick={() => handleToggleFavorite(item.review_id)}>
                                                <Star size={16} fill={isFav ? "#facc15" : "none"} color={isFav ? "#eab308" : "#18181b"} />
                                            </button>
                                        </td>
                                        <td className="star-cell">{item.star_rating} ★</td>
                                        <td>
                                            <div className="table-title">{item.title}</div>
                                            <div className="table-text">{item.review_text}</div>
                                        </td>
                                        <td>
                                            <span className="variant-chip">{item.variant_format}</span>
                                        </td>
                                        <td className="date-cell">{item.review_date}</td>
                                        <td>
                                            {isVerified ? (
                                                <span className="verified-tag">✓ Verified</span>
                                            ) : (
                                                <span className="unverified-tag">✕ Not Verified</span>
                                            )}
                                        </td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>
            )}
        </section>
    );
}
