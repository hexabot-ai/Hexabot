/*
 * Hexabot — MIT License
 * Copyright (c) 2026 Hexastack.
 * Full terms: see LICENSE.md.
 */

import { DataSource, QueryRunner } from 'typeorm';

import Migration1794441600001_V3_7_1 from './1794441600001-v-3-7-1.migration';

const createSchema = async (queryRunner: QueryRunner) => {
  await queryRunner.query(
    `CREATE TABLE "settings" (` +
      `"id" varchar PRIMARY KEY NOT NULL, ` +
      `"group" varchar NOT NULL, ` +
      `"label" varchar NOT NULL, ` +
      `"value" text` +
      `)`,
  );
  await queryRunner.query(
    `CREATE UNIQUE INDEX "IDX_settings_group_label" ON "settings" ("group", "label")`,
  );
};
const insertLicenseKey = async (queryRunner: QueryRunner) => {
  await queryRunner.query(
    `INSERT INTO "settings" ("id", "group", "label", "value") VALUES ('license-key-id', 'global_settings', 'license_key', 'preserve-me')`,
  );
};

describe('Migration v3.7.1 (remove license_key)', () => {
  let dataSource: DataSource;
  let queryRunner: QueryRunner;

  const countLicenseKeys = async (): Promise<number> =>
    (
      (await queryRunner.query(
        `SELECT COUNT(*) AS "count" FROM "settings" WHERE "group" = 'global_settings' AND "label" = 'license_key'`,
      )) as Array<{ count: number }>
    )[0].count;
  // Migrations run inside a transaction, where foreign keys stay enforced.
  const inTransaction = async (operation: () => Promise<void>) => {
    await queryRunner.startTransaction();
    await operation();
    await queryRunner.commitTransaction();
  };
  const migrate = async () =>
    await inTransaction(() =>
      new Migration1794441600001_V3_7_1().up(queryRunner),
    );

  beforeEach(async () => {
    dataSource = await new DataSource({
      type: 'better-sqlite3',
      database: ':memory:',
    }).initialize();
    queryRunner = dataSource.createQueryRunner();
    await queryRunner.connect();
    await createSchema(queryRunner);
    await insertLicenseKey(queryRunner);
  });

  afterEach(async () => {
    await queryRunner.release();
    await dataSource.destroy();
  });

  it('deletes the license_key setting row', async () => {
    expect(await countLicenseKeys()).toBe(1);

    await migrate();

    expect(await countLicenseKeys()).toBe(0);
  });
});
