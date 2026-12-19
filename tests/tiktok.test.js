import { afterEach, describe, expect, it, vi } from 'vitest';
import { parseTikTokVideoId, resolveTikTokVideoId } from '../src/lib/server/tiktok.js';

afterEach(() => {
	vi.restoreAllMocks();
	vi.unstubAllGlobals();
});

describe('parseTikTokVideoId', () => {
	it('extracts a video ID from a standard TikTok video URL', () => {
		expect(
			parseTikTokVideoId('https://www.tiktok.com/@cook/video/1234567890123456789?lang=en')
		).toBe('1234567890123456789');
	});

	it('returns null for short links and invalid URLs', () => {
		expect(parseTikTokVideoId('https://vm.tiktok.com/short')).toBeNull();
		expect(parseTikTokVideoId('not a URL')).toBeNull();
	});
});

describe('resolveTikTokVideoId', () => {
	it('returns a direct video ID without making an oEmbed request', async () => {
		const fetchMock = vi.fn();
		vi.stubGlobal('fetch', fetchMock);

		await expect(
			resolveTikTokVideoId('https://www.tiktok.com/@cook/video/1234567890123456789')
		).resolves.toBe('1234567890123456789');
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it('resolves a short link from TikTok oEmbed metadata', async () => {
		const fetchMock = vi.fn().mockResolvedValue({
			ok: true,
			json: async () => ({
				provider_name: 'TikTok',
				embed_type: 'video',
				embed_product_id: '1234567890123456789'
			})
		});
		vi.stubGlobal('fetch', fetchMock);

		await expect(resolveTikTokVideoId('https://vm.tiktok.com/short')).resolves.toBe(
			'1234567890123456789'
		);
		expect(fetchMock).toHaveBeenCalledOnce();
	});

	it('returns null when the oEmbed response is not a TikTok video', async () => {
		vi.spyOn(console, 'warn').mockImplementation(() => {});
		vi.stubGlobal(
			'fetch',
			vi.fn().mockResolvedValue({
				ok: true,
				json: async () => ({ provider_name: 'Other', embed_type: 'video' })
			})
		);

		await expect(resolveTikTokVideoId('https://vm.tiktok.com/short')).resolves.toBeNull();
	});
});
