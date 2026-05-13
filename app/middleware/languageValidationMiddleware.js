/**
 * Ensures PlatformSync InitRepository messages include language validation metadata
 * before any database write (Requirements 3.2, 3.3, 3.4).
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
		const p = repo.language_percentages || repo.languagePercentages;
		if (!p || typeof p !== "object" || Object.keys(p).length === 0) {
			return {
				ok: false,
				reason: `repository ${label} missing language_percentages`,
			};
		}
	}

	return { ok: true };
}

module.exports = {
	validatePlatformSyncRepositories,
};
