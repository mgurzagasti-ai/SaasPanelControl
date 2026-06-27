# Social AI Suite

MVP visual en `Next.js 16` para administrar clientes, sitios web, redes sociales, publicaciones, mensajes y un futuro agente de IA desde un panel multi-tenant.

## Incluye

- Landing y login visual.
- Dashboard con metricas, actividad y tareas.
- Gestion de clientes y detalle por cliente.
- Publicaciones, calendario y bandeja de mensajes.
- Generador IA simulado.
- Configuracion de integraciones y agente IA.
- Datos mock, estructura escalable y esquema inicial de Prisma.

## Comandos

```bash
npm run dev
npm run build
npm run lint
npm run db:generate
npm run db:push
npm run db:seed
```

## Datos mock y base real

Por defecto la app usa `USE_MOCK_DATA="true"` para que el MVP funcione sin base.

Cuando quieras pasar a PostgreSQL:

1. Configura `DATABASE_URL` en `.env.local`.
2. Cambia `USE_MOCK_DATA="false"`.
3. Ejecuta `npm run db:push`.
4. Ejecuta `npm run db:seed`.

## Siguientes pasos

1. Conectar Auth.js.
2. Proteger rutas por rol.
3. Integrar Prisma con PostgreSQL real.
4. Reemplazar los formularios mock por acciones de servidor.
