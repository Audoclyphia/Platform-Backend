const { query } = require("../config/database");

const PROJECT_INVITATION_COLUMNS =
    "id, project_id, email, role, token, created_at, expires_at";

const PREFIXED_PROJECT_INVITATION_COLUMNS =
    "pi.id, pi.project_id, pi.email, pi.role, pi.token, pi.created_at, pi.expires_at";

const createProjectInvitation = async ({
    projectId,
    email,
    role,
    token,
    expiresAt,
    queryFn = query,
}) => {
    const result = await queryFn(
        `INSERT INTO project_invitations (project_id, email, role, token, expires_at)
         VALUES ($1, $2, $3, $4, $5)
         RETURNING ${PROJECT_INVITATION_COLUMNS}`,
        [projectId, email, role, token, expiresAt]
    );

    return result.rows[0] || null;
};

const findInvitationByToken = async (token) => {
    const result = await query(
        `SELECT ${PREFIXED_PROJECT_INVITATION_COLUMNS}
         FROM project_invitations pi
         WHERE pi.token = $1`,
        [token]
    );

    return result.rows[0] || null;
};

const findProjectInvitationsByProject = async (projectId, queryFn = query) => {
    const result = await queryFn(
        `SELECT ${PREFIXED_PROJECT_INVITATION_COLUMNS}
         FROM project_invitations pi
         WHERE pi.project_id = $1
         ORDER BY pi.created_at DESC`,
        [projectId]
    );

    return result.rows;
};

const deleteInvitationByEmailAndProject = async (email, projectId, queryFn = query) => {
    const result = await queryFn(
        `DELETE FROM project_invitations
         WHERE email = $1 AND project_id = $2
         RETURNING id`,
        [email.toLowerCase(), projectId]
    );

    return Boolean(result.rows[0]);
};

const deleteInvitation = async (id, queryFn = query) => {
    const result = await queryFn(
        `DELETE FROM project_invitations WHERE id = $1 RETURNING id`,
        [id]
    );

    return Boolean(result.rows[0]);
};

const deleteProjectInvitationsByProject = async (projectId, queryFn = query) => {
    const result = await queryFn(
        `DELETE FROM project_invitations
         WHERE project_id = $1
         RETURNING id`,
        [projectId]
    );
    return result.rowCount;
};

module.exports = {
    createProjectInvitation,
    findInvitationByToken,
    findProjectInvitationsByProject,
    deleteInvitationByEmailAndProject,
    deleteInvitation,
    deleteProjectInvitationsByProject,
};