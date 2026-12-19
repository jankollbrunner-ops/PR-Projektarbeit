import { describe, expect, it } from 'vitest';
import { readRecipeForm } from '../src/lib/server/recipe-form.js';

function createFormData(overrides = {}) {
	const values = {
		name: '  Zitronenpasta  ',
		category: 'Italian',
		ingredients: '  Pasta  \nZitrone',
		instructions: 'Wasser kochen\nPasta garen',
		tiktokUrl: 'https://www.tiktok.com/@cook/video/1234567890123456789',
		minutes: '20',
		servings: '2',
		rating: '5',
		...overrides
	};
	const formData = new FormData();

	for (const [key, value] of Object.entries(values)) {
		formData.set(key, value);
	}

	return formData;
}

describe('readRecipeForm', () => {
	it('trims and parses valid recipe data', () => {
		const result = readRecipeForm(createFormData());

		expect(result.errors).toEqual({});
		expect(result.data).toEqual({
			name: 'Zitronenpasta',
			category: 'Italian',
			ingredients: ['Pasta', 'Zitrone'],
			instructions: ['Wasser kochen', 'Pasta garen'],
			tiktokUrl: 'https://www.tiktok.com/@cook/video/1234567890123456789',
			minutes: 20,
			servings: 2,
			rating: 5
		});
	});

	it('rejects invalid required fields, TikTok links, and numeric limits', () => {
		const result = readRecipeForm(
			createFormData({
				name: 'x'.repeat(121),
				category: 'Other',
				ingredients: ' \n ',
				tiktokUrl: 'http://example.com/video',
				minutes: '0',
				servings: '101',
				rating: '5.5'
			})
		);

		expect(result.errors).toMatchObject({
			name: 'Der Rezeptname darf höchstens 120 Zeichen lang sein.',
			category: 'Bitte wähle eine Kategorie.',
			ingredients: 'Füge mindestens eine Zutat hinzu.',
			tiktokUrl: 'Bitte gib einen gültigen HTTPS-Link zu einem TikTok-Video ein.',
			minutes: 'Die Zubereitungszeit muss zwischen 1 und 600 Minuten liegen.',
			servings: 'Die Portionenzahl muss zwischen 1 und 100 liegen.',
			rating: 'Die Bewertung muss zwischen 0 und 5 Sternen liegen.'
		});
	});

	it('omits rating when parsing a form that does not include it', () => {
		const result = readRecipeForm(createFormData(), { includeRating: false });

		expect(result.errors).toEqual({});
		expect(result.data).not.toHaveProperty('rating');
	});
});
