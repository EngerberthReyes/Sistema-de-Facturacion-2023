import { Pool } from "pg";

const {
  NAME_DATABASE,
  HOST_DATABASE,
  PORT_DATABASE,
  USER_DATABASE,
  PASSWORD_DATABASE,
} = process.env;

const globalForPg = globalThis;

const crearPoolPg = () => {
  const nuevoPool = new Pool({
    database: NAME_DATABASE || "sistemadefacturacionalp_2",
    host: HOST_DATABASE || "localhost",
    port: Number(PORT_DATABASE) || 5432,
    user: USER_DATABASE || "postgres",
    password: PASSWORD_DATABASE || "password",
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
  });

  nuevoPool.on("error", (err) => {
    console.error("Error inesperado en el pool de PostgreSQL:", err.message);
  });

  return nuevoPool;
};

const pool = globalForPg.__pgFacturacionPool || crearPoolPg();

if (process.env.NODE_ENV !== "production") {
  globalForPg.__pgFacturacionPool = pool;
}

export { pool, pool as client };
