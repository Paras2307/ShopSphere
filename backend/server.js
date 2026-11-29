const dotenv = require('dotenv');
dotenv.config();

const app = require('./app');
const connectDB = require('./config/db');
const seedInitialData = require('./utils/seedData');

const PORT = process.env.PORT || 5000;

// Connect to MongoDB & Start Server
connectDB().then(async () => {
  await seedInitialData();
  app.listen(PORT, () => {
    console.log(
      `🚀 Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`
    );
  });
});
