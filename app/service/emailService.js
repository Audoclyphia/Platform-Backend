const nodemailer = require("nodemailer");
const logger = require("../utils/logger");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.GOOGLE_GMAIL,
        pass: process.env.GOOGLE_APP_PASSWORD,
    },
});

const sendProjectInvitationEmail = async (email, inviterName, projectName, role, inviteLink) => {
    const mailOptions = {
        from: `"${inviterName} via Audoclyphia" <${process.env.GOOGLE_GMAIL}>`,
        to: email,
        subject: `You have been invited to join ${projectName}`,
        html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>You're invited!</h2>
                <p><strong>${inviterName}</strong> has invited you to join the project <strong>${projectName}</strong> as a <strong>${role}</strong>.</p>
                <p>To accept the invitation, please click the link below:</p>
                <div style="margin: 30px 0;">
                    <a href="${inviteLink}" style="background-color: #0f766e; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                        Accept Invitation
                    </a>
                </div>
                <p>If you don't have an account yet, you'll be prompted to create one.</p>
                <p style="color: #666; font-size: 12px; margin-top: 40px;">
                    This invitation link will expire in 7 days.<br>
                    If you didn't expect this invitation, you can safely ignore this email.
                </p>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        logger.info({ email, projectName }, "Project invitation email sent successfully");
        return true;
    } catch (error) {
        logger.error({ err: error, email, projectName }, "Failed to send project invitation email");
        return false;
    }
};

const sendExistingUserInvitationEmail = async (email, inviterName, projectName, role, projectLink) => {
    const mailOptions = {
        from: `"${inviterName} via Audoclyphia" <${process.env.GOOGLE_GMAIL}>`,
        to: email,
        subject: `You have been added to ${projectName}`,
        html: `
            <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto;">
                <h2>You're now a part of the team!</h2>
                <p><strong>${inviterName}</strong> has added you to the project <strong>${projectName}</strong> as a <strong>${role}</strong>.</p>
                <p>You can access the project directly by clicking the link below:</p>
                <div style="margin: 30px 0;">
                    <a href="${projectLink}" style="background-color: #0f766e; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: bold;">
                        Go to Project
                    </a>
                </div>
            </div>
        `,
    };

    try {
        await transporter.sendMail(mailOptions);
        logger.info({ email, projectName }, "Existing user project email sent successfully");
        return true;
    } catch (error) {
        logger.error({ err: error, email, projectName }, "Failed to send existing user project email");
        return false;
    }
};

module.exports = {
    sendProjectInvitationEmail,
    sendExistingUserInvitationEmail,
};
