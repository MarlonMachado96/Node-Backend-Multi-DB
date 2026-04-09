const sequelize = require('../config/database');
const connectMongo = require('../config/mongo');

const initDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('MySQL connected');
    await sequelize.sync();
    console.log('Database synced');

    await connectMongo();
  } catch (error) {
    console.error('Database connection error:', error);
  }
};

module.exports = initDB;