import sequelize from './database.js';
import { Sequelize, QueryTypes } from 'sequelize';
import { readdir } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const queryInterface = sequelize.getQueryInterface();

const migrationsDirectory = resolve(
  dirname(fileURLToPath(import.meta.url)),
  '../migrations'
);

const runMigrations = async () => {
  try {
    await sequelize.authenticate();

    console.log('Database connected successfully!');

    // Create migration history table if it doesn't exist.
    const tables = await queryInterface.showAllTables();

    const hasMetaTable = tables.some((table) =>
      (typeof table === 'string' ? table : table.tableName) === 'SequelizeMeta'
    );

    if (!hasMetaTable) {
      await queryInterface.createTable('SequelizeMeta', {
        name: {
          type: Sequelize.STRING,
          allowNull: false,
          primaryKey: true,
        },
      });
    }

    const executedMigrations = await sequelize.query(
      'SELECT name FROM "SequelizeMeta"',
      { type: QueryTypes.SELECT }
    );

    const executedNames = new Set(
      executedMigrations.map((migration) => migration.name)
    );

    const migrationFiles = (await readdir(migrationsDirectory))
      .filter((file) => file.endsWith('.js'))
      .sort();

    for (const file of migrationFiles) {
      if (executedNames.has(file)) {
        console.log(`Already executed: ${file}`);
        continue;
      }

      console.log(`Running migration: ${file}`);

      const migration = await import(
        pathToFileURL(resolve(migrationsDirectory, file)).href
      );

      await migration.up(queryInterface, Sequelize);

      await sequelize.query(
        'INSERT INTO "SequelizeMeta" ("name") VALUES (:name)',
        { replacements: { name: file } }
      );

      console.log(`Completed: ${file}`);
    }

    console.log('All migrations completed successfully.');
  } catch (error) {
    console.error('Migration failed:', error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
};

runMigrations();