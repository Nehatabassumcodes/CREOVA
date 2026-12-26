import app from './app.js';
import { connectDB } from './config/db.js';
import { env } from './config/env.js';

const startServer = async () => {
  await connectDB();
  app.listen(env.port, () => {
    console.log(`[CREOVA] Server running on http://localhost:${env.port}`);
  });
};

startServer();
