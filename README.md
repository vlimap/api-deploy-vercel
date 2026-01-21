# API REST Express + PostgreSQL (MVC)

CRUD completo usando Express, PostgreSQL com SQL puro e padrão MVC.

## Requisitos

- Node.js 18+
- PostgreSQL 14+

## Configuração

1. Crie o banco e a tabela:

```sql
CREATE DATABASE api_mvc;
\c api_mvc
\i database.sql
```

2. Configure as variáveis de ambiente:

- Copie `.env.example` para `.env` e ajuste os valores.

## Instalação

```pwsh
npm install
```

## Executar

```pwsh
npm run dev
```

A API estará em `http://localhost:3000/api`.

## Endpoints

- `GET /api/health`
- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `PUT /api/users/:id`
- `DELETE /api/users/:id`

## Exemplos

```bash
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Ana","email":"ana@email.com"}'
```

```bash
curl http://localhost:3000/api/users
```

## Testes

```pwsh
npm test
```
