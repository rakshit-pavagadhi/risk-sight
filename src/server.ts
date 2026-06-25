import app from './app';
import { initDb } from './utils/db';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await initDb();
    console.log('Database initialized');
    
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

startServer();