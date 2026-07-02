# wallet-ledger-system — Roadmap

Stack: **Node + TypeScript + Express + Prisma 7 + PostgreSQL + React + Vite + TanStack Query + Tailwind**  
Concepto: [Double-Entry Accounting for Engineers](https://anvil.works/blog/double-entry-accounting-for-engineers)

---

## ✅ Paso 1 — Estructura base y Docker
- Carpetas `backend/` y `frontend/`
- `docker-compose.yml` con servicios `db` y `backend`
- `backend/Dockerfile` con Node 20 Alpine

## ✅ Paso 2 — Setup del backend
- Express + TypeScript con `tsx`
- Health check en `GET /health`
- `tsconfig.json` con `module: commonjs`

## ✅ Paso 3 — Schema de Prisma y migración
- Prisma 7 con `prisma.config.ts`
- Adapter `@prisma/adapter-pg` para instanciar `PrismaClient`
- 3 tablas: `accounts`, `transactions`, `journal_entries`
- Primera migración aplicada: `create_ledger_tables`

---

## ⬜ Paso 4 — Rutas del backend (CRUD)

### `POST /accounts`
Crear una cuenta (ej: "Cash in Bank", "Sales", "Fixed Assets").

### `GET /accounts`
Listar todas las cuentas.

### `POST /transactions`
Registrar una transacción con sus journal entries balanceados.  
Validar que la suma de `change` sea 0 (regla de double-entry).

### `GET /transactions`
Listar todas las transacciones con sus entries.

### `GET /reports/balance`
Devolver el balance de cada cuenta (suma de `change` por `account_id`).

---

## ⬜ Paso 5 — Setup del frontend

- React + Vite + TypeScript
- Tailwind CSS
- TanStack Query para fetch y cache
- Axios o fetch nativo para llamadas a la API

Vistas planificadas:
- `/accounts` — listado y formulario para crear cuentas
- `/transactions` — formulario para registrar transacciones
- `/reports` — tabla de balances por cuenta

---

## ⬜ Paso 6 — Integración frontend ↔ backend

- Configurar CORS en Express
- Conectar cada vista con su endpoint
- Manejo de errores y estados de carga con TanStack Query

---

## ⬜ Paso 7 — Seed de datos de ejemplo

Cargar las transacciones del artículo de Anvil para verificar que el sistema funciona:
- Venta de widgets por $2000
- Compra de laptop por $1500

---

## ⬜ Paso 8 — Mejoras opcionales

- Autenticación básica con JWT
- Filtros por fecha en los reportes
- Deploy con Docker Compose completo (db + backend + frontend)
- Exportar balance a CSV

---

## Estructura del proyecto

```
wallet-ledger-system/
├── backend/
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── prisma.config.ts
│   ├── src/
│   │   ├── index.ts
│   │   └── routes/
│   │       ├── accounts.ts
│   │       ├── transactions.ts
│   │       └── reports.ts
│   ├── Dockerfile
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   └── (React + Vite — Paso 5)
├── docker-compose.yml
└── ROADMAP.md
```

---

## Comandos útiles

```bash
# Levantar infra
docker compose up -d

# Ver logs del backend
docker compose logs -f backend

# Correr migraciones
docker compose exec backend npx prisma migrate dev --name <nombre>

# Abrir Prisma Studio
docker compose exec backend npx prisma studio

# Bajar todo
docker compose down
```