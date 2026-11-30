import React, { useState } from "react";

export default function filterReviews(rows = [], activeFilter = 'all', favoriteIds = []) {
    if (activeFilter === 'critical') {
        return rows.filter(item => Number(item.star_rating) < 3)
    }

    if (activeFilter === 'verified') {
        return rows.filter((item) => String(item.verified_purchase).toLowerCase() === 'true');
    }

    if (activeFilter === 'favorites') {
        return rows.filter((item) => favoriteIds.includes(item.review_id))
    }

    return rows;
}