const connectDB = require('./db/db');
const app = require('./app');
const { port, mongodbUri } = require('./config/env');

connectDB(mongodbUri).then(() => {
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
});
