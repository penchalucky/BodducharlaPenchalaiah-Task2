const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'StudentPgsl',
  process.env.DB_USER || 'postgres',
  process.env.DB_PASSWORD || 'Lucky@0533', // 👈 your postgres password
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'postgres',
    logging: false
  }
);

sequelize.authenticate()
  .then(() => console.log('DB connected'))
  .catch(err => console.error('DB connection error:', err));

module.exports = sequelize;
