# FURY Click Hero - Technical Challenge

Mini API em Node.js + TypeScript para simular o fluxo de takedown de anuncios com violacao:

- Recebe webhook `POST /webhook/violation`
- Valida payload com Zod
- Enfileira job com BullMQ + Redis
- Processa o job em um worker separado
- Chama um endpoint HTTP externo para simular a Meta Ads API
- Expoe `GET /jobs/:id` para consultar status do job

## Stack

- Node.js
- TypeScript
- Fastify
- Zod
- BullMQ
- Redis
- Axios

## Requisitos

- Node.js 20+
- Docker e Docker Compose

## Como rodar localmente

Instale as dependencias:

```bash
npm install
```

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

Suba o Redis:

```bash
docker compose up -d
```

Em um terminal, rode a API:

```bash
npm run dev
```

Em outro terminal, rode o worker:

```bash
npm run dev:worker
```

A API ficara disponivel em:

```text
http://localhost:3000
```

## Endpoints

### Health check

```bash
curl http://localhost:3000/health
```

### Criar job de takedown

```bash
curl -X POST http://localhost:3000/webhook/violation \
  -H "Content-Type: application/json" \
  -d '{
    "adId": "ad_123",
    "tenantId": "tenant_456",
    "violationType": "PROHIBITED_TERM",
    "severity": "HIGH",
    "detectedAt": "2026-05-24T12:00:00.000Z"
  }'
```

Resposta esperada:

```json
{
  "jobId": "takedown-dGVuYW50XzQ1NjphZF8xMjM",
  "status": "waiting"
}
```

### Consultar status do job

Use o `jobId` retornado no endpoint anterior:

```bash
curl http://localhost:3000/jobs/takedown-dGVuYW50XzQ1NjphZF8xMjM
```

Resposta:

```json
{
  "jobId": "takedown-dGVuYW50XzQ1NjphZF8xMjM",
  "status": "completed",
  "attempts": 1,
  "result": {
    "takedownRequestedAt": "2026-05-24T12:01:00.000Z",
    "externalStatus": 200
  },
  "error": null
}
```

## Validacao

Payload invalido retorna `400` com detalhes do Zod:

```bash
curl -X POST http://localhost:3000/webhook/violation \
  -H "Content-Type: application/json" \
  -d '{
    "adId": "",
    "tenantId": "tenant_456",
    "violationType": "INVALID",
    "severity": "HIGH",
    "detectedAt": "not-a-date"
  }'
```

## Idempotencia

O job usa um id deterministico:

```text
takedown-{base64url(tenantId:adId)}
```

Assim, o mesmo `adId + tenantId` nao gera dois jobs simultaneos na fila.

## Retry e falhas

O worker usa as opcoes padrao da fila:

- Maximo de 3 tentativas
- Backoff exponencial iniciando em 1 segundo
- Timeout HTTP configuravel por `META_API_TIMEOUT_MS`

O endpoint externo usado para simular a Meta API e:

```text
https://jsonplaceholder.typicode.com/posts/1
```

## Scripts

```bash
npm run dev          # inicia API em modo desenvolvimento
npm run dev:worker   # inicia worker em modo desenvolvimento
npm run build        # compila TypeScript para dist/
npm run start        # roda API compilada
npm run start:worker # roda worker compilado
npm run typecheck    # verifica tipos sem gerar build
npm test             # executa testes
```

## Observacao sobre uso de IA

Este projeto foi desenvolvido com auxilio de IA para acelerar estruturacao, implementacao e revisao do fluxo, mantendo validacao, idempotencia e tratamento de falhas alinhados ao enunciado.
