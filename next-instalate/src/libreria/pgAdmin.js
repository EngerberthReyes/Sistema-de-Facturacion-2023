import { Client } from "pg";

const { NAME_DATABASE, PORT_DATABASE, USER_DATABASE, PASSWORD_DATABASE } = process.env

const client = new Client({
  database: NAME_DATABASE,
  host: HOST_DATABASE,
  port: PORT_DATABASE,
  user: USER_DATABASE,
  password: PASSWORD_DATABASE,
});

client.connect();

export { client };