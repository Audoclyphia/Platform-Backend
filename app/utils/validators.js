const isNonEmptyString = (value) => typeof value === "string" && value.trim().length > 0;
const isEmail = (value) => isNonEmptyString(value) && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const isBoolean = (value) => typeof value === "boolean";
const isIntegerLike = (value) =>
	Number.isInteger(value) || (typeof value === "string" && /^\d+$/.test(value));
const isUuid = (value) =>
	typeof value === "string" &&
	/^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
const isValidUrl = (value) => {
	if (!isNonEmptyString(value)) {
		return false;
	}

	try {
		new URL(value);
		return true;
	} catch (error) {
		return false;
	}
};

const isValidRole = (value) => ["owner", "admin", "member"].includes(value);
const isValidPublicSlug = (value) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);

const validateRepositoryPayload = (repository, index = null) => {
	const errors = [];
	const prefix = index === null ? "repository" : `repositories[${index}]`;

	if (!repository || typeof repository !== "object" || Array.isArray(repository)) {
		errors.push(`${prefix} must be an object`);
		return errors;
	}

	const installationId = repository.installationId ?? repository.installation_id;
	if (!isIntegerLike(installationId)) {
		errors.push(`${prefix}.installation_id is required and must be an integer`);
	}

	const githubRepoId = repository.githubRepoId ?? repository.github_repo_id ?? repository.id;
	if (!isIntegerLike(githubRepoId)) {
		errors.push(`${prefix}.github_repo_id is required and must be an integer`);
	}

	const fullName =
		repository.fullName ||
		repository.full_name ||
		((repository.owner?.login || repository.owner) && repository.name
			? `${repository.owner?.login || repository.owner}/${repository.name}`
			: undefined);
	if (!isNonEmptyString(fullName) || fullName.length > 255 || !fullName.includes("/")) {
		errors.push(`${prefix}.full_name is required and must be in owner/repo format`);
	}

	const defaultBranch = repository.defaultBranch || repository.default_branch;
	if (defaultBranch !== undefined && (!isNonEmptyString(defaultBranch) || defaultBranch.length > 100)) {
		errors.push(`${prefix}.default_branch must be a non-empty string up to 100 characters`);
	}

	if (repository.isPrivate !== undefined && repository.is_private !== undefined) {
		errors.push(`${prefix} must use either isPrivate or is_private, not both`);
	}

	const isPrivate = repository.isPrivate ?? repository.is_private ?? repository.private;
	if (isPrivate !== undefined && !isBoolean(isPrivate)) {
		errors.push(`${prefix}.is_private must be boolean when provided`);
	}

	return errors;
};

const collectRepositoryAssignmentErrors = (repository, index = null) => {
	const errors = [];
	const prefix = index === null ? "repository" : `repositories[${index}]`;
	const repositoryId = repository?.repositoryId ?? repository?.repository_id;

	if (repositoryId !== undefined) {
		if (!isUuid(repositoryId)) {
			errors.push(`${prefix}.repository_id must be a valid UUID when provided`);
		}
	} else {
		errors.push(...validateRepositoryPayload(repository, index));
	}

	const status = repository?.status;
	if (status !== undefined && !isNonEmptyString(status)) {
		errors.push(`${prefix}.status must be a non-empty string when provided`);
	}

	if (status !== undefined && isNonEmptyString(status)) {
		const allowedStatuses = ["pending", "indexing", "indexed", "error", "suspended"];
		if (!allowedStatuses.includes(status)) {
			errors.push(
				`${prefix}.status must be one of pending, indexing, indexed, error, suspended`
			);
		}
	}

	return errors;
};

const validateSignupPayload = (body = {}) => {
	const errors = [];

	if (!isEmail(body.email)) {
		errors.push("email is required and must be a valid email address");
	} else if (body.email.length > 320) {
		errors.push("email must be 320 characters or fewer");
	}

	if (!isNonEmptyString(body.password) || body.password.length < 8 || body.password.length > 128) {
		errors.push("password is required and must be between 8 and 128 characters");
	}

	if (body.displayName !== undefined && !isNonEmptyString(body.displayName)) {
		errors.push("displayName must be a non-empty string when provided");
	} else if (isNonEmptyString(body.displayName) && body.displayName.length > 100) {
		errors.push("displayName must be 100 characters or fewer");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateSigninPayload = (body = {}) => {
	const errors = [];

	if (!isEmail(body.email)) {
		errors.push("email is required and must be a valid email address");
	} else if (body.email.length > 320) {
		errors.push("email must be 320 characters or fewer");
	}

	if (!isNonEmptyString(body.password)) {
		errors.push("password is required and must be a non-empty string");
	} else if (body.password.length > 128) {
		errors.push("password must be 128 characters or fewer");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateOAuthCodePayload = (body = {}) => {
	const errors = [];

	if (!isNonEmptyString(body.code)) {
		errors.push("code is required and must be a non-empty string");
	} else if (body.code.length > 2048) {
		errors.push("code must be 2048 characters or fewer");
	}

	if (body.redirectUri !== undefined && !isValidUrl(body.redirectUri)) {
		errors.push("redirectUri must be a valid URL when provided");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateRefreshPayload = (body = {}) => {
	const errors = [];

	if (!isNonEmptyString(body.refreshToken) && !isNonEmptyString(body.refresh_token)) {
		errors.push("refreshToken is required and must be a non-empty string");
	}

	const token = body.refreshToken || body.refresh_token;
	if (isNonEmptyString(token) && token.length > 4096) {
		errors.push("refreshToken must be 4096 characters or fewer");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateProfileUpdatePayload = (body = {}) => {
	const errors = [];
	const hasDisplayName = body.displayName !== undefined || body.display_name !== undefined;
	const hasAvatarUrl = body.avatarUrl !== undefined || body.avatar_url !== undefined;

	if (!hasDisplayName && !hasAvatarUrl) {
		errors.push("At least one of displayName or avatarUrl is required");
	}

	const displayName = body.displayName ?? body.display_name;
	if (displayName !== undefined && !isNonEmptyString(displayName)) {
		errors.push("displayName must be a non-empty string when provided");
	} else if (isNonEmptyString(displayName) && displayName.length > 100) {
		errors.push("displayName must be 100 characters or fewer");
	}

	const avatarUrl = body.avatarUrl ?? body.avatar_url;
	if (avatarUrl !== undefined && !isValidUrl(avatarUrl)) {
		errors.push("avatarUrl must be a valid URL when provided");
	} else if (isNonEmptyString(avatarUrl) && avatarUrl.length > 512) {
		errors.push("avatarUrl must be 512 characters or fewer");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateCreateProjectPayload = (body = {}) => {
	const errors = [];

	if (!isNonEmptyString(body.name)) {
		errors.push("name is required and must be a non-empty string");
	} else if (body.name.length > 255) {
		errors.push("name must be 255 characters or fewer");
	}

	if (body.description !== undefined && typeof body.description !== "string") {
		errors.push("description must be a string when provided");
	}

	if (body.isPublic !== undefined && body.is_public !== undefined) {
		errors.push("Use either isPublic or is_public, not both");
	}

	const isPublic = body.isPublic ?? body.is_public;
	if (isPublic !== undefined && !isBoolean(isPublic)) {
		errors.push("is_public must be boolean when provided");
	}

	const publicSlug = body.publicUrlSlug ?? body.public_url_slug;
	if (publicSlug !== undefined) {
		if (!isNonEmptyString(publicSlug)) {
			errors.push("public_url_slug must be a non-empty string when provided");
		} else if (publicSlug.length > 100) {
			errors.push("public_url_slug must be 100 characters or fewer");
		} else if (!isValidPublicSlug(publicSlug)) {
			errors.push("public_url_slug must be lowercase kebab-case");
		}
	}

	const repositories = body.repositories;
	if (repositories !== undefined) {
		if (!Array.isArray(repositories)) {
			errors.push("repositories must be an array when provided");
		} else {
			repositories.forEach((repository, index) => {
				errors.push(...collectRepositoryAssignmentErrors(repository, index));
			});
		}
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateUpdateProjectPayload = (body = {}) => {
	const errors = [];
	const hasAnyField =
		body.name !== undefined ||
		body.description !== undefined ||
		body.isPublic !== undefined ||
		body.is_public !== undefined ||
		body.publicUrlSlug !== undefined ||
		body.public_url_slug !== undefined;

	if (!hasAnyField) {
		errors.push("At least one updatable field is required");
	}

	if (body.name !== undefined && (!isNonEmptyString(body.name) || body.name.length > 255)) {
		errors.push("name must be a non-empty string up to 255 characters");
	}

	if (body.description !== undefined && typeof body.description !== "string") {
		errors.push("description must be a string when provided");
	}

	if (body.isPublic !== undefined && body.is_public !== undefined) {
		errors.push("Use either isPublic or is_public, not both");
	}

	const isPublic = body.isPublic ?? body.is_public;
	if (isPublic !== undefined && !isBoolean(isPublic)) {
		errors.push("is_public must be boolean when provided");
	}

	const publicSlug = body.publicUrlSlug ?? body.public_url_slug;
	if (publicSlug !== undefined) {
		if (!isNonEmptyString(publicSlug)) {
			errors.push("public_url_slug must be a non-empty string when provided");
		} else if (publicSlug.length > 100) {
			errors.push("public_url_slug must be 100 characters or fewer");
		} else if (!isValidPublicSlug(publicSlug)) {
			errors.push("public_url_slug must be lowercase kebab-case");
		}
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateAddRepositoryPayload = (body = {}) => {
	const errors = collectRepositoryAssignmentErrors(body, null);

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateRepositorySyncPayload = (body = {}) => {
	const errors = [];
	const rootInstallationId = body.installationId ?? body.installation_id;

	if (rootInstallationId !== undefined && !isIntegerLike(rootInstallationId)) {
		errors.push("installation_id must be an integer when provided");
	}

	if (!Array.isArray(body.repositories) || body.repositories.length === 0) {
		errors.push("repositories is required and must be a non-empty array");
		return {
			isValid: errors.length === 0,
			errors,
		};
	}

	body.repositories.forEach((repository, index) => {
		const mergedRepository = {
			...repository,
			installation_id:
				repository.installation_id ?? repository.installationId ?? rootInstallationId,
		};

		errors.push(...validateRepositoryPayload(mergedRepository, index));
	});

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateProjectMemberPayload = (body = {}) => {
	const errors = [];

	if (!isEmail(body.email)) {
		errors.push("email is required and must be a valid email address");
	}

	const role = body.role || "member";
	if (!isValidRole(role)) {
		errors.push("role must be one of owner, admin, member");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateProjectMemberRolePayload = (body = {}) => {
	const errors = [];

	if (!isNonEmptyString(body.role) || !isValidRole(body.role)) {
		errors.push("role is required and must be one of owner, admin, member");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateOAuthTokenPayload = (body = {}) => {
	const errors = [];

	if (!isNonEmptyString(body.accessToken)) {
		errors.push("accessToken is required and must be a non-empty string");
	} else if (body.accessToken.length > 2048) {
		errors.push("accessToken must be 2048 characters or fewer");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

const validateDocumentationConfigPayload = (body = {}) => {
	const errors = [];

	if (body.config !== undefined) {
		if (typeof body.config !== "object" || body.config === null || Array.isArray(body.config)) {
			errors.push("config must be an object when provided");
		}
	} else if (typeof body !== "object" || body === null || Array.isArray(body)) {
		errors.push("Request body must be an object");
	}

	return {
		isValid: errors.length === 0,
		errors,
	};
};

module.exports = {
	validateSignupPayload,
	validateSigninPayload,
	validateOAuthCodePayload,
	validateOAuthTokenPayload,
	validateRefreshPayload,
	validateProfileUpdatePayload,
	validateCreateProjectPayload,
	validateUpdateProjectPayload,
	validateAddRepositoryPayload,
	validateRepositorySyncPayload,
	validateProjectMemberPayload,
	validateProjectMemberRolePayload,
	validateDocumentationConfigPayload,
};