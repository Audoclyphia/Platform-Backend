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
		if (!repo.language_validated) {
			return {
				ok: false,
				reason: `repository ${label} language_validated must be true`,
			};
		}
		if (!Array.isArray(repo.validated_languages) || repo.validated_languages.length === 0) {
			return {
				ok: false,
				reason: `repository ${label} missing validated_languages`,
			};
		}
	}

	return { ok: true };
}

module.exports = {
	validatePlatformSyncRepositories,
};
