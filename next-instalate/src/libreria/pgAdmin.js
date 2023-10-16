import { Client } from "pg";

const client = new Client({
  database: "sistemadefacturacionalp_2",
  host: "localhost",
  port: "5432",
  user: "postgres",
  password: "password",
});

client.connect();

export { client };