# Memoria Persistente

## Proyecto

- Nombre de trabajo: `SaaS Panel Control`
- Repositorio remoto: `https://github.com/mgurzagasti-ai/SaasPanelControl`
- Stack actual: `Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS 4`, `Prisma 7`
- Estado general: MVP visual funcional con estructura multi-tenant preparada para crecer

## Estado actual del producto

- Se creo una plataforma base tipo SaaS/CRM para gestionar clientes, publicaciones, calendario, mensajes, configuracion e IA.
- La app funciona con `mock data` por defecto usando `USE_MOCK_DATA="true"`.
- Tambien quedo preparada una capa real de datos con `Prisma`, `PostgreSQL`, `prisma.config.ts` y `seed`.
- La app compila correctamente.

## Cliente activo actual

- Cliente unico cargado por ahora: `Moto Club Jujuy`
- URL del sitio: `https://motoclubjujuy.vercel.app`
- Estado del sitio: `Online`
- Hosting: `Vercel`
- Slug interno: `motoclubjujuy`

## Decision importante

- Se eliminaron del demo los clientes ficticios.
- El sistema sigue siendo multi-cliente, pero por ahora solo muestra y siembra `Moto Club Jujuy`.
- Se dejo la opcion abierta para agregar mas clientes despues sin rehacer estructura.

## Datos actualmente cargados de Moto Club Jujuy

- Responsable: `Pendiente de definir`
- Email: `pendiente@definir.local`
- Telefono: `Pendiente`
- Rubro: `Moto club y eventos`
- Direccion: `Jujuy, Argentina`
- Redes: `Facebook`, `Instagram`, `YouTube` en estado `Pendiente`
- Repositorio del sitio: `Pendiente de vincular`

## Archivos clave modificados o creados

- `src/lib/mock-data.ts`
- `src/lib/data.ts`
- `src/lib/prisma.ts`
- `src/app/dashboard/page.tsx`
- `src/app/clientes/page.tsx`
- `src/app/clientes/[id]/page.tsx`
- `src/app/publicaciones/page.tsx`
- `src/app/calendario/page.tsx`
- `src/app/mensajes/page.tsx`
- `src/app/configuracion/page.tsx`
- `prisma/schema.prisma`
- `prisma/seed.mjs`
- `prisma.config.ts`
- `README.md`

## Git

- Repo local inicializado y conectado a `origin`
- Rama principal: `main`
- Primer commit realizado y subido
- Commit inicial: `d78b407`
- Mensaje: `Initial commit: scaffold SaaS control panel`

## Validaciones ya hechas

- `npm run lint` OK
- `npm run build` OK
- `npm run db:generate` OK

## Proximos pasos sugeridos

1. Reemplazar los datos pendientes de `Moto Club Jujuy` por datos reales.
2. Crear formulario real para alta de clientes desde el panel.
3. Integrar `Auth.js` y roles.
4. Conectar `Prisma` a una base PostgreSQL real.
5. Convertir formularios demo en acciones reales.

## Nota para retomar trabajo

- Si en una sesion futura hay que continuar este proyecto, usar este archivo como fuente principal de contexto antes de modificar codigo.
