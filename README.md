# Servicio web de registro e inicio de sesión (caso)
Evidencia **GA7-220501096-AA5-EV01** · Iván Gerardo Rodríguez Bustamante · ADSO 3186596

## Cómo ejecutarlo
```bash
npm install
npm start        # http://localhost:3000
```
## Endpoints
| Método | Ruta | Cuerpo (JSON) | Respuesta correcta | Errores |
|---|---|---|---|---|
| POST | /api/registro | `{"usuario":"ivan.rodriguez","contrasena":"Sena2026*"}` | 201 Usuario registrado | 400 datos inválidos · 409 usuario repetido |
| POST | /api/login | `{"usuario":"ivan.rodriguez","contrasena":"Sena2026*"}` | 200 Autenticación satisfactoria | 400 faltan datos · 401 Error en la autenticación |
| GET | /api/salud | — | 200 servicio activo | — |

Tecnologías: Node.js 22, Express 5, SQLite (node:sqlite), bcryptjs.
