/**
 * Ensures PlatformSync InitRepository messages include language validation metadata
 * before any database write (Requirements 3.2, 3.3, 3.4).
 *
 * An empty `language_percentages` map (`{}`) is VALID — it represents an empty
 * repository that has no code yet. We only reject when the field itself is
 * absent (null / undefined / not an object), which indicates a pipeline error
 * where language data was never fetched.
 *
 * @param {Array<object>} repositories - decoded protobuf objects (snake_case fields)
 * @returns {{ ok: true } | { ok: false, reason: string }}
 */
function validatePlatformSyncRepositories(repositories) {
	if (!Array.isArray(repositories) || repositories.length === 0) {
		return { ok: false, reason: "repositories must be a non-empty array" };
	}

	for (const repo of repositories) {
		const label = repo.full_name || repo.repository_id || "unknown";
		// Accept both snake_case (protobuf-decoded) and camelCase (internal JS objects)
		const p =
			repo.language_percentages !== undefined
				? repo.language_percentages
				: repo.languagePercentages;

		// Only reject when the field is genuinely missing or of the wrong type.
		// An empty object ({}) is valid — it means the repo has no code yet.
		if (p === null || p === undefined || typeof p !== "object" || Array.isArray(p)) {
			return {
				ok: false,
				reason: `repository ${label} has no language_percentages field (pipeline error)`,
			};
		}
	}

	return { ok: true };
}

module.exports = {
	validatePlatformSyncRepositories,
};
