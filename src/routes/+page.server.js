import { MONGODB_URI } from '$app/env/private';
import { fail, redirect } from '@sveltejs/kit';
import { ObjectId } from 'mongodb';
import { getRecipesCollection } from '#lib/server/mongodb.js';
import { getRecipeRatingSummary } from '#lib/server/recipe-rating.js';
import { parseTikTokVideoId, resolveTikTokVideoId } from '#lib/server/tiktok.js';
import {
	createSession,
	deleteSession,
	getUsernameSuggestion,
	getUsersCollection,
	hashPassword,
	normalizeUsername,
	saveRecipeForUser,
	validatePassword,
	validateUsername,
	verifyPassword
} from '#lib/server/auth.js';

function authFailure(status, data, pendingSaveRecipeId) {
	return fail(status, { ...data, pendingSaveRecipeId: pendingSaveRecipeId ?? '' });
}

async function getPendingSaveRecipeId(formData) {
	const recipeId = String(formData.get('saveRecipeId') ?? '').trim();
	if (!recipeId) return { recipeId: null, error: null };
	if (!/^[\da-f]{24}$/i.test(recipeId)) {
		return { recipeId: null, error: 'Das Rezept wurde nicht gefunden. Bitte öffne es erneut.' };
	}

	const recipe = await (await getRecipesCollection()).findOne(
		{ _id: new ObjectId(recipeId) },
		{ projection: { _id: 1 } }
	);
	if (!recipe) {
		return { recipeId: null, error: 'Das Rezept wurde nicht gefunden. Bitte öffne es erneut.' };
	}

	return { recipeId, error: null };
}

function escapeRegex(value) {
	return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export async function load({ url }) {
	const query = url.searchParams.get('q')?.trim() ?? '';
	if (!MONGODB_URI) {
		return {
			recipes: [],
			categories: [],
			randomRecipe: null,
			query,
			databaseError: 'MongoDB ist noch nicht verbunden. Richte deine Atlas-Verbindung in der lokalen .env-Datei ein.'
		};
	}

	const filter = query
		? {
				$or: [
					{ name: { $regex: escapeRegex(query), $options: 'i' } },
					{ category: { $regex: escapeRegex(query), $options: 'i' } },
					{ ingredients: { $regex: escapeRegex(query), $options: 'i' } }
				]
			}
		: {};
	const collection = await getRecipesCollection();
	const storedRecipes = await collection.find(filter).sort({ createdAt: -1 }).toArray();
	const recipes = await Promise.all(
		storedRecipes.map(async (recipe) => {
			let videoId = recipe.videoId ?? parseTikTokVideoId(recipe.tiktokUrl);
			if (!videoId) {
				videoId = await resolveTikTokVideoId(recipe.tiktokUrl);
				if (videoId) {
					await collection.updateOne({ _id: recipe._id }, { $set: { videoId } });
				}
			}

			return {
				...recipe,
				...getRecipeRatingSummary(recipe),
				_id: recipe._id.toString(),
				videoId
			};
		})
	);
	const categories = [...new Set(recipes.map((recipe) => recipe.category))].sort();
	const randomRecipe = recipes.length
		? recipes[Math.floor(Math.random() * recipes.length)]
		: null;

	return { recipes, categories, randomRecipe, query, databaseError: null };
}

export const actions = {
	register: async ({ cookies, request }) => {
		const formData = await request.formData();
		const pendingSave = await getPendingSaveRecipeId(formData);
		if (pendingSave.error) {
			return authFailure(404, { authError: pendingSave.error, authMode: 'register' }, '');
		}
		const { recipeId: pendingSaveRecipeId } = pendingSave;
		const username = String(formData.get('username') ?? '').trim().replace(/\s+/g, ' ');
		const password = String(formData.get('password') ?? '');
		const validationError = validateUsername(username);
		if (validationError) {
			return authFailure(400, { authError: validationError, authMode: 'register', attemptedUsername: username }, pendingSaveRecipeId);
		}
		const passwordError = validatePassword(password);
		if (passwordError) {
			return authFailure(400, { authError: passwordError, authMode: 'register', attemptedUsername: username }, pendingSaveRecipeId);
		}

		const users = await getUsersCollection();
		const usernameKey = normalizeUsername(username);
		const existing = await users.findOne({ usernameKey });
		if (existing) {
			const suggestion = await getUsernameSuggestion(username);
			return authFailure(409, {
				authError: `Dieser Benutzername ist bereits vergeben. Freier Vorschlag: ${suggestion}`,
				authMode: 'register',
				attemptedUsername: username,
				usernameSuggestion: suggestion
			}, pendingSaveRecipeId);
		}

		const now = new Date();
		let userId;
		try {
			const passwordHash = await hashPassword(password);
			const result = await users.insertOne({
				username,
				usernameKey,
				passwordHash,
				createdAt: now,
				updatedAt: now
			});
			userId = result.insertedId;
		} catch (cause) {
			if (cause?.code === 11000) {
				const suggestion = await getUsernameSuggestion(username);
				return authFailure(409, {
					authError: `Dieser Benutzername ist bereits vergeben. Freier Vorschlag: ${suggestion}`,
					authMode: 'register',
					attemptedUsername: username,
					usernameSuggestion: suggestion
				}, pendingSaveRecipeId);
			}
			throw cause;
		}

		await createSession(cookies, userId);
		if (pendingSaveRecipeId) {
			await saveRecipeForUser(userId.toString(), pendingSaveRecipeId);
			redirect(303, `/recipes/${pendingSaveRecipeId}`);
		}
		return { authSuccess: `Willkommen, ${username}!` };
	},

	login: async ({ cookies, request }) => {
		const formData = await request.formData();
		const pendingSave = await getPendingSaveRecipeId(formData);
		if (pendingSave.error) {
			return authFailure(404, { authError: pendingSave.error, authMode: 'login' }, '');
		}
		const { recipeId: pendingSaveRecipeId } = pendingSave;
		const username = String(formData.get('username') ?? '').trim().replace(/\s+/g, ' ');
		const password = String(formData.get('password') ?? '');
		const validationError = validateUsername(username);
		if (validationError) {
			return authFailure(400, { authError: validationError, authMode: 'login', attemptedUsername: username }, pendingSaveRecipeId);
		}
		const passwordError = validatePassword(password);
		if (passwordError) {
			return authFailure(400, { authError: passwordError, authMode: 'login', attemptedUsername: username }, pendingSaveRecipeId);
		}

		const users = await getUsersCollection();
		const user = await users.findOne({ usernameKey: normalizeUsername(username) });
		if (!user) {
			return authFailure(404, {
				authError: 'Dieser Benutzername wurde noch nicht registriert.',
				authMode: 'login',
				attemptedUsername: username
			}, pendingSaveRecipeId);
		}

		if (!user.passwordHash) {
			return authFailure(400, {
				authError: 'Für dieses Konto wurde noch kein Passwort eingerichtet. Bitte registriere ein neues Konto.',
				authMode: 'login',
				attemptedUsername: username
			}, pendingSaveRecipeId);
		}
		if (!(await verifyPassword(password, user.passwordHash))) {
			return authFailure(400, {
				authError: 'Das Passwort ist falsch.',
				authMode: 'login',
				attemptedUsername: username
			}, pendingSaveRecipeId);
		}

		await createSession(cookies, user._id);
		if (pendingSaveRecipeId) {
			await saveRecipeForUser(user._id.toString(), pendingSaveRecipeId);
			redirect(303, `/recipes/${pendingSaveRecipeId}`);
		}
		return { authSuccess: `Angemeldet als ${user.username}.` };
	},

	logout: async ({ cookies }) => {
		await deleteSession(cookies);
		return { authSuccess: 'Du wurdest abgemeldet.' };
	}
};
