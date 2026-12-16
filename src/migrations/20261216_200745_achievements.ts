import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`home_achievements\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`category\` text,
  	\`organization\` text,
  	\`year\` numeric,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_achievements_order_idx\` ON \`home_achievements\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_achievements_parent_id_idx\` ON \`home_achievements\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_home_v_version_achievements\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`category\` text,
  	\`organization\` text,
  	\`year\` numeric,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_home_v_version_achievements_order_idx\` ON \`_home_v_version_achievements\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_home_v_version_achievements_parent_id_idx\` ON \`_home_v_version_achievements\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`home\` ADD \`achievements_title\` text DEFAULT 'Achievements';`)
  await db.run(sql`ALTER TABLE \`_home_v\` ADD \`version_achievements_title\` text DEFAULT 'Achievements';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`home_achievements\`;`)
  await db.run(sql`DROP TABLE \`_home_v_version_achievements\`;`)
  await db.run(sql`ALTER TABLE \`home\` DROP COLUMN \`achievements_title\`;`)
  await db.run(sql`ALTER TABLE \`_home_v\` DROP COLUMN \`version_achievements_title\`;`)
}
