import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-sqlite'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.run(sql`CREATE TABLE \`home_services\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_services_order_idx\` ON \`home_services\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_services_parent_id_idx\` ON \`home_services\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`home_testimonials\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` text PRIMARY KEY NOT NULL,
  	\`quote\` text,
  	\`name\` text,
  	\`attribution\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`home\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`home_testimonials_order_idx\` ON \`home_testimonials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`home_testimonials_parent_id_idx\` ON \`home_testimonials\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_home_v_version_services\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`title\` text,
  	\`description\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_home_v_version_services_order_idx\` ON \`_home_v_version_services\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_home_v_version_services_parent_id_idx\` ON \`_home_v_version_services\` (\`_parent_id\`);`)
  await db.run(sql`CREATE TABLE \`_home_v_version_testimonials\` (
  	\`_order\` integer NOT NULL,
  	\`_parent_id\` integer NOT NULL,
  	\`id\` integer PRIMARY KEY NOT NULL,
  	\`quote\` text,
  	\`name\` text,
  	\`attribution\` text,
  	\`_uuid\` text,
  	FOREIGN KEY (\`_parent_id\`) REFERENCES \`_home_v\`(\`id\`) ON UPDATE no action ON DELETE cascade
  );
  `)
  await db.run(sql`CREATE INDEX \`_home_v_version_testimonials_order_idx\` ON \`_home_v_version_testimonials\` (\`_order\`);`)
  await db.run(sql`CREATE INDEX \`_home_v_version_testimonials_parent_id_idx\` ON \`_home_v_version_testimonials\` (\`_parent_id\`);`)
  await db.run(sql`ALTER TABLE \`home\` ADD \`show_services\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`home\` ADD \`services_title\` text DEFAULT 'Services';`)
  await db.run(sql`ALTER TABLE \`home\` ADD \`testimonials_title\` text DEFAULT 'Client Testimonials';`)
  await db.run(sql`ALTER TABLE \`_home_v\` ADD \`version_show_services\` integer DEFAULT true;`)
  await db.run(sql`ALTER TABLE \`_home_v\` ADD \`version_services_title\` text DEFAULT 'Services';`)
  await db.run(sql`ALTER TABLE \`_home_v\` ADD \`version_testimonials_title\` text DEFAULT 'Client Testimonials';`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.run(sql`DROP TABLE \`home_services\`;`)
  await db.run(sql`DROP TABLE \`home_testimonials\`;`)
  await db.run(sql`DROP TABLE \`_home_v_version_services\`;`)
  await db.run(sql`DROP TABLE \`_home_v_version_testimonials\`;`)
  await db.run(sql`ALTER TABLE \`home\` DROP COLUMN \`show_services\`;`)
  await db.run(sql`ALTER TABLE \`home\` DROP COLUMN \`services_title\`;`)
  await db.run(sql`ALTER TABLE \`home\` DROP COLUMN \`testimonials_title\`;`)
  await db.run(sql`ALTER TABLE \`_home_v\` DROP COLUMN \`version_show_services\`;`)
  await db.run(sql`ALTER TABLE \`_home_v\` DROP COLUMN \`version_services_title\`;`)
  await db.run(sql`ALTER TABLE \`_home_v\` DROP COLUMN \`version_testimonials_title\`;`)
}
