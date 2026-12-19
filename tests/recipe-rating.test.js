import { describe, expect, it } from 'vitest';
import {
	appendRecipeRating,
	getRecipeRatingSummary
} from '../src/lib/server/recipe-rating.js';

describe('getRecipeRatingSummary', () => {
	it('averages valid ratings and ignores out-of-range values', () => {
		expect(getRecipeRatingSummary({ ratings: [5, 4, 0, 6, 2.5, '3'] })).toEqual({
			ratings: [5, 4],
			rating: 4.5,
			ratingCount: 2
		});
	});

	it('preserves a valid legacy single-rating recipe', () => {
		expect(getRecipeRatingSummary({ rating: 3 })).toEqual({
			ratings: [3],
			rating: 3,
			ratingCount: 1
		});
	});

	it('returns an empty summary when there are no valid ratings', () => {
		expect(getRecipeRatingSummary({ ratings: [] })).toEqual({
			ratings: [],
			rating: 0,
			ratingCount: 0
		});
	});
});

describe('appendRecipeRating', () => {
	it('builds an update pipeline that preserves legacy ratings and recalculates the average', () => {
		const updatedAt = new Date('2026-12-19T12:00:00.000Z');
		const pipeline = appendRecipeRating(5, updatedAt);

		expect(pipeline).toHaveLength(2);
		expect(pipeline[0].$set.ratings.$concatArrays).toEqual([
			{
				$cond: [
					{ $isArray: '$ratings' },
					'$ratings',
					{
						$cond: [{ $gt: [{ $ifNull: ['$rating', 0] }, 0] }, [{ $ifNull: ['$rating', 0] }], []]
					}
				]
			},
			[5]
		]);
		expect(pipeline[1].$set).toEqual({ rating: { $avg: '$ratings' }, updatedAt });
	});
});
