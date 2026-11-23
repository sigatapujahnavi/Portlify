//server//src//test-db.js
import sequelize from './config/database.js';

try {
  await sequelize.authenticate();
  console.log('Portlify database connected successfully!');
} catch (error) {
  console.error('Database connection failed:', error.message);
} finally {
  await sequelize.close();
}
