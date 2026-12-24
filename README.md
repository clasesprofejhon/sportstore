# SportStore

Tienda deportiva en línea: registro, inicio de sesión, catálogo, carrito, pedidos y devoluciones.

## Tecnologías
- Frontend: React 18, Vite, Tailwind CSS, React Router
- Backend: Node.js 20, Express, MySQL, JWT, bcrypt

## Ejecución
1. Crear la base de datos: `CREATE DATABASE tienda_deportiva;`
2. Copiar `backend/.env.example` a `backend/.env` y completar `DB_PASSWORD` y `JWT_SECRET`.
3. En la raíz: `npm run install:all` y luego `npm run dev`.
4. Abrir http://localhost:3000. Las tablas y los productos de ejemplo se crean al arrancar.

## Alcance
- No procesa pagos ni pide datos de tarjeta.
- Los correos se imprimen en la consola del backend (no se envían).
- El estado de un pedido lo cambia un usuario con rol `admin`.
