# Appoderats Monorepo

Monorepo base con npm workspaces para API, Web y paquetes compartidos.

## Requisitos

- Node.js 18+
- npm 9+
- Docker (opcional para PostgreSQL)

## Instalación

```bash
npm install
```

## Desarrollo

### API

```bash
npm run dev:api
```

### Web

```bash
npm run dev:web
```

## Backend

Configura `DATABASE_URL` en `.env` (puedes partir de `.env.example`).

```bash
npm --workspace apps/api run dev
```

## Infraestructura (PostgreSQL)

```bash
docker compose -f infra/docker-compose.yml up -d
```

## Variables de entorno

Copia el archivo `.env.example` a `.env` y ajusta los valores según sea necesario.
