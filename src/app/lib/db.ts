import { Pool, QueryResult, PoolClient, QueryResultRow } from "pg";

// Validate and log the DATABASE_URL
const databaseUrl =
  process.env.DATABASE_URL ||
  "postgresql://shopperslens:Sidpass@123@localhost:5432/shoppers-lens";
if (!process.env.DATABASE_URL) {
  console.warn(
    "DATABASE_URL is not set in the environment. Using fallback value."
  );
}

console.log(`Connecting to database: ${databaseUrl}`);

const pool = new Pool({
  connectionString: databaseUrl,
});

/**
 * Executes a SQL query on the database.
 * @param text - The SQL query string.
 * @param params - An optional array of parameters for the query.
 * @returns A promise resolving to the query result.
 */
export const query = async <T extends QueryResultRow = any>(
  text: string,
  params?: any[]
): Promise<QueryResult<T>> => {
  try {
    return await pool.query<T>(text, params);
  } catch (error) {
    console.error("Database query error:", error);
    throw error; // Re-throw the error to be handled by the caller
  }
};

/**
 * Gets a database client for performing transactions or multiple queries.
 * @returns An object containing the `query` function and a modified `release` function.
 */
export const getClient = async (): Promise<{
  query: PoolClient["query"];
  release: (err?: Error) => void;
}> => {
  const client = await pool.connect();
  const query = client.query.bind(client);
  const release = client.release.bind(client);

  // Timeout to detect long-held clients
  const timeout = setTimeout(() => {
    console.error("A client has been checked out for more than 5 seconds!");
    console.error("Consider releasing the client promptly.");
  }, 5000);

  // Override the release method to include timeout cleanup
  const releaseCallback = (err?: Error) => {
    clearTimeout(timeout);
    release(err);
  };

  return { query, release: releaseCallback };
};
