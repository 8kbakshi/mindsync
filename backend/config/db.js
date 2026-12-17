const mongoose = require('mongoose');

let dbState = {
  connected: false,
  lastError: null,
};

let connectingPromise = null;

const hasPlaceholderPassword = (uri) => {
  if (!uri) return true;
  return uri.includes('<db_password>') || uri.includes('YOUR_PASSWORD') || uri.includes('<password>');
};

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  if (connectingPromise) {
    return connectingPromise;
  }

  const uri = process.env.MONGODB_URI;

  if (!uri || hasPlaceholderPassword(uri)) {
    dbState = {
      connected: false,
      lastError: 'Missing or placeholder MONGODB_URI environment variable.',
    };
    console.warn('⚠️  Database URI not configured yet.');
    return false;
  }

  connectingPromise = mongoose
    .connect(uri, {
      serverSelectionTimeoutMS: 8000,
    })
    .then((conn) => {
      dbState = {
        connected: true,
        lastError: null,
      };
      console.log(`✅ Database connected: ${conn.connection.host} (${conn.connection.name})`);
      return true;
    })
    .catch((error) => {
      dbState = {
        connected: false,
        lastError: error.message,
      };
      console.error(`⚠️  Database connection failed: ${error.message}`);
      return false;
    })
    .finally(() => {
      connectingPromise = null;
    });

  return connectingPromise;
};

mongoose.connection.on('connected', () => {
  dbState = { connected: true, lastError: null };
});

mongoose.connection.on('disconnected', () => {
  dbState.connected = false;
});

mongoose.connection.on('error', (err) => {
  dbState = { connected: false, lastError: err.message };
});

const isDbConnected = () => mongoose.connection.readyState === 1;
const getDbStatus = () => ({
  connected: isDbConnected(),
  lastError: dbState.lastError,
  dbName: mongoose.connection.name || null,
});

module.exports = {
  connectDB,
  isDbConnected,
  getDbStatus,
};
