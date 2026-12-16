# Servicio de Autenticación — Evidencia SENA

Servicio formativo de registro e inicio de sesión desarrollado para la evidencia GA7-220501096-AA5-EV01.

## Tecnologías

Node.js, Express, SQLite y bcryptjs.

## Ejecución

```bash
npm install
npm start
npm test
```

El servicio inicia en `http://localhost:3000`.

## Estado

Proyecto formativo terminado. Incluye colección de Postman y resultado de pruebas.

## Seguridad

Las contraseñas se almacenan mediante bcrypt. Los datos SQLite son locales al entorno de ejecución y no deben contener información real de usuarios.

## Autoría

Iván Gerardo Rodríguez Bustamante · SENA ADSO ficha 3186596
