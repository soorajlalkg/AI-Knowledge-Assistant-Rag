import config from './config/config';
import app from './app';
import { connectMongoDB } from './config/mongodb/mongodb';
const { port: PORT } = config;
const startServer = async () => {
  try {
    await connectMongoDB();
    const server = app.listen(PORT, () => {
      console.log(`Server running on port http://localhost:${PORT}`);
      console.log(`API docs running on port http://localhost:${PORT}/api-docs/`);
    });

    process.on('unhandledRejection', (reason, promise) => {
      console.log('❌ Unhandled Rejection at:', promise, 'reason:', reason);

      if (server) {
        server.close(() => {
          console.log('🔁 Server shutting down due to unhandled rejection');
          process.exit(1);
        });
      } else {
        process.exit(1);
      }
    });

    process.on('SIGTERM', () => {
      console.log('👋 SIGTERM received. Shutting down gracefully...');
      if (server) {
        server.close(() => {
          console.log('✅ Server closed');
          process.exit(0);
        });
      }
    });

    process.on('SIGINT', () => {
      console.log('👋 SIGINT received. Exiting...');
      process.exit(0);
    });
  } catch (error) {
    console.error('Failed to start application:', error);
    process.exit(1);
  }
};

startServer();
