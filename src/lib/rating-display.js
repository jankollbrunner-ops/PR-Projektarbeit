export function roundRatingUpToHalfStar(rating) {
	return Math.min(5, Math.ceil(rating * 2) / 2);
}
