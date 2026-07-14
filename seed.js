require('dotenv').config();
const connectDB = require('./db/db');
const Product = require('./models/product');
const sampleProducts = require('./seedData/products');

const seedDatabase = async () => {
  try {
    console.log('Connecting to MongoDB...');
    await connectDB(process.env.MONGODB_URI);

    console.log('Clearing existing Product data...');
    await Product.deleteMany({});

    console.log('Inserting sample products...');
    await Product.insertMany(sampleProducts);

    console.log('Database seeded successfully!');
    console.log(`Inserted ${sampleProducts.length} products.`);

  } catch (error) {
    console.error('Error seeding database:', error.message);
    process.exit(1);
  } finally {
    console.log('Closing database connection...');
    await mongoose.connection.close();
    console.log('Database connection closed.');
    process.exit(0);
  }
};

seedDatabase();
