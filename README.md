# Sistema de Facturación.

Breve explicación de que es un sistema de facturación:

Un sistema de facturación es una plataforma específica para organizar y gestionar los procesos de cobro/pago de una empresa. Se trata de una solución enfocada a optimizar el flujo de caja y agilizar el cobro, así como hacerlo más seguro y eficiente.

Deberá crear un .env o .env.local y crear las siguientes variables y coloque sus datos correpondientes, los ya colocados son de ejemplo menos la NAME_DATABASE:

HOST_DATABASE=localhost <br>
PORT_DATABASE=5432 <br>
NAME_DATABASE=sistemadefacturacionalp_2 <br>
USER_DATABASE=postgres <br>
PASSWORD_DATABASE=CONTRASEÑA <br>

Para Ejecutar el Proyecto Se Usa:

"pnpm i" luego, "pnpm dev" o "pnpm build" y "pnpm start"

Comando para crear e importar la base de datos, recuerde que debe estar en la carpeta raíz del proyecto:

psql -h localhost -p 5432 -U postgres -d postgres -v ON_ERROR_STOP=1 -f "./database/sistemadefacturacionalp_2.sql" && psql -h localhost -p 5432 -U postgres -d sistemadefacturacionalp_2 -c "\dt"
