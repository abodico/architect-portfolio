import { type MigrateUpArgs, type MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db }: MigrateUpArgs): Promise<void> {
  await db.run(sql`ALTER TABLE home ADD COLUMN professional_title text DEFAULT 'Senior Building Architect'`)
  await db.run(sql`ALTER TABLE home ADD COLUMN contact_phone text DEFAULT '+971 50 947 3307'`)
  await db.run(sql`ALTER TABLE home ADD COLUMN contact_location text DEFAULT 'Abu Dhabi, United Arab Emirates (UAE)'`)
  await db.run(sql`ALTER TABLE home RENAME COLUMN architect_name TO previous_architect_name`)
  await db.run(sql`ALTER TABLE home ADD COLUMN architect_name text DEFAULT 'Loai Alashkar'`)
  await db.run(sql`UPDATE home SET architect_name = previous_architect_name`)
  await db.run(sql`ALTER TABLE home DROP COLUMN previous_architect_name`)
  await db.run(sql`UPDATE home SET architect_name = 'Loai Alashkar' WHERE architect_name = 'Architect'`)
  await db.run(sql`ALTER TABLE home RENAME COLUMN contact_email TO previous_contact_email`)
  await db.run(sql`ALTER TABLE home ADD COLUMN contact_email text DEFAULT 'loaialashkar@gmail.com'`)
  await db.run(sql`UPDATE home SET contact_email = previous_contact_email`)
  await db.run(sql`ALTER TABLE home DROP COLUMN previous_contact_email`)
  await db.run(sql`UPDATE home SET contact_email = 'loaialashkar@gmail.com' WHERE contact_email = 'hello@example.com'`)
  await db.run(sql`ALTER TABLE _home_v ADD COLUMN version_professional_title text DEFAULT 'Senior Building Architect'`)
  await db.run(sql`ALTER TABLE _home_v ADD COLUMN version_contact_phone text DEFAULT '+971 50 947 3307'`)
  await db.run(sql`ALTER TABLE _home_v ADD COLUMN version_contact_location text DEFAULT 'Abu Dhabi, United Arab Emirates (UAE)'`)
  await db.run(sql`ALTER TABLE _home_v RENAME COLUMN version_architect_name TO previous_version_architect_name`)
  await db.run(sql`ALTER TABLE _home_v ADD COLUMN version_architect_name text DEFAULT 'Loai Alashkar'`)
  await db.run(sql`UPDATE _home_v SET version_architect_name = previous_version_architect_name`)
  await db.run(sql`ALTER TABLE _home_v DROP COLUMN previous_version_architect_name`)
  await db.run(sql`UPDATE _home_v SET version_architect_name = 'Loai Alashkar' WHERE version_architect_name = 'Architect' AND latest = 1`)
  await db.run(sql`ALTER TABLE _home_v RENAME COLUMN version_contact_email TO previous_version_contact_email`)
  await db.run(sql`ALTER TABLE _home_v ADD COLUMN version_contact_email text DEFAULT 'loaialashkar@gmail.com'`)
  await db.run(sql`UPDATE _home_v SET version_contact_email = previous_version_contact_email`)
  await db.run(sql`ALTER TABLE _home_v DROP COLUMN previous_version_contact_email`)
  await db.run(sql`UPDATE _home_v SET version_contact_email = 'loaialashkar@gmail.com' WHERE version_contact_email = 'hello@example.com' AND latest = 1`)
}

// Keep user-editable names and emails intact on rollback.
export async function down({ db }: MigrateDownArgs): Promise<void> {
  await db.run(sql`ALTER TABLE home DROP COLUMN professional_title`)
  await db.run(sql`ALTER TABLE home DROP COLUMN contact_phone`)
  await db.run(sql`ALTER TABLE home DROP COLUMN contact_location`)
  await db.run(sql`ALTER TABLE _home_v DROP COLUMN version_professional_title`)
  await db.run(sql`ALTER TABLE _home_v DROP COLUMN version_contact_phone`)
  await db.run(sql`ALTER TABLE _home_v DROP COLUMN version_contact_location`)
}
