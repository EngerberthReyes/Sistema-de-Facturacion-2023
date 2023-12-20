import { Client } from "pg";

const { NAME_DATABASE, HOST_DATABASE, PORT_DATABASE, USER_DATABASE, PASSWORD_DATABASE } = process.env

const client = new Client({
  database: NAME_DATABASE, // sistemadefacturacionalp_2
  host: HOST_DATABASE, // localhost
  port: PORT_DATABASE, // 5432
  user: USER_DATABASE, // postgres
  password: PASSWORD_DATABASE, // password
});

client.connect();

export { client };

// Puse las Credenciales ahi, porque que son necesarias que usted las vea, en este caso.