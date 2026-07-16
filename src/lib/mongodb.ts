import { MongoClient, type Db } from "mongodb";

const DB_NAME = "DS_AI_WORKS";

declare global {
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

// Cached on `global` so hot-reloads in dev (and repeated invocations of the
// same serverless instance) reuse one connection instead of exhausting the
// Atlas connection pool.
function getClientPromise(): Promise<MongoClient> {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    throw new Error("MONGO_URI environment variable is not set");
  }

  if (!global._mongoClientPromise) {
    const client = new MongoClient(uri, {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 8_000,
    });
    global._mongoClientPromise = client.connect();
  }

  return global._mongoClientPromise;
}

export async function getDb(): Promise<Db> {
  const client = await getClientPromise();
  return client.db(DB_NAME);
}
