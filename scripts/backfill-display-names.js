const { query } = require("../app/config/database");

async function backfillDisplayNames() {
  try {
    console.log("Starting display_name backfill...");

    // Get all users with null display_name
    const result = await query(
      `SELECT id, email FROM users WHERE display_name IS NULL`
    );

    const users = result.rows;
    console.log(`Found ${users.length} users with null display_name`);

    if (users.length === 0) {
      console.log("No users to update. Exiting.");
      return;
    }

    // Update each user with a generated display_name
    for (const user of users) {
      const emailLocalPart = user.email.split('@')[0];
      const generatedDisplayName = emailLocalPart
        .charAt(0).toUpperCase() + emailLocalPart.slice(1)
        .replace(/[._]/g, ' ');

      await query(
        `UPDATE users SET display_name = $1 WHERE id = $2`,
        [generatedDisplayName, user.id]
      );

      console.log(`Updated user ${user.id} (${user.email}) -> "${generatedDisplayName}"`);
    }

    console.log("Backfill completed successfully!");
  } catch (error) {
    console.error("Error during backfill:", error);
    process.exit(1);
  }
}

// Run the migration
backfillDisplayNames().then(() => {
  console.log("Migration finished. Exiting.");
  process.exit(0);
});
