# Memoria Persistente

## Proyecto

- Nombre de trabajo: `SaaS Panel Control`
- Repositorio remoto: `https://github.com/mgurzagasti-ai/SaasPanelControl`
- Stack actual: `Next.js 16`, `React 19`, `TypeScript`, `Tailwind CSS 4`, `Prisma 7`
- Estado general: MVP visual funcional con estructura multi-tenant preparada para crecer

## Estado actual del producto

- Se creo una plataforma base tipo SaaS/CRM para gestionar clientes, publicaciones, calendario, mensajes, configuracion e IA.
- La app ya puede trabajar con base real usando `Prisma`, `PostgreSQL`, `prisma.config.ts` y `seed`.
- `USE_MOCK_DATA` quedo configurado en `false` en el entorno local de trabajo.
- La app compila correctamente y el flujo real de alta de clientes ya inserta registros en Supabase.

## Cliente activo actual

- Cliente unico cargado por ahora: `Moto Club Jujuy`
- URL del sitio: `https://motoclubjujuy.vercel.app`
- Estado del sitio: `Online`
- Hosting: `Vercel`
- Slug interno: `motoclubjujuy`
- Se confirmo que el cliente puede crearse desde la app y guardarse en la tabla `Client`.

## Decision importante

- Se eliminaron del demo los clientes ficticios.
- El sistema sigue siendo multi-cliente, pero por ahora solo muestra y siembra `Moto Club Jujuy`.
- Se dejo la opcion abierta para agregar mas clientes despues sin rehacer estructura.
- El alta de clientes se flexibilizo: ahora alcanza con `Nombre comercial` y el resto puede quedar como `Pendiente de completar`.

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
- `src/app/clientes/nuevo/page.tsx`
- `src/app/clientes/nuevo/actions.ts`
- `src/app/dashboard/page.tsx`
- `src/app/clientes/page.tsx`
- `src/app/clientes/[id]/page.tsx`
- `src/app/ia/page.tsx`
- `src/app/ia/actions.ts`
- `src/app/ia/ai-generator.tsx`
- `src/app/ia/state.ts`
- `src/services/openai.ts`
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
- Conexion real a Supabase verificada
- `npm run db:push` OK

## Proximos pasos sugeridos

1. Reemplazar los datos pendientes de `Moto Club Jujuy` por datos reales.
2. Agregar edicion de cliente para completar los campos faltantes desde el detalle.
3. Integrar `Auth.js` y roles.
4. Revisar el flujo de IA con claves reales y limites de uso.
5. Convertir mas formularios demo en acciones reales.

## Nota para retomar trabajo

- Si en una sesion futura hay que continuar este proyecto, usar este archivo como fuente principal de contexto antes de modificar codigo.
