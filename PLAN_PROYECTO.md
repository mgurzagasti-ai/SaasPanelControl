# Proyecto: Plataforma SaaS para gestión de clientes, páginas web, redes sociales e IA

## 1. Objetivo general

Crear una plataforma SaaS en **Next.js** para que el administrador pueda gestionar varios clientes, sus páginas web, publicaciones, redes sociales, mensajes y automatizaciones con inteligencia artificial.

La plataforma debe servir inicialmente como herramienta interna para Martín, que administra clientes y sus redes sociales, pero debe estar preparada para que más adelante cada cliente pueda ingresar con su propia cuenta y administrar o aprobar contenido.

---

## 2. Concepto del producto

La aplicación será una central de administración digital para negocios y clientes.

Desde un solo panel se podrá manejar:

- Clientes.
- Páginas web.
- Redes sociales.
- Publicaciones.
- Calendario de contenido.
- Mensajes.
- Respuestas sugeridas por IA.
- Estadísticas.
- Tareas pendientes.
- Datos comerciales de cada cliente.

La plataforma debe ser visualmente moderna, profesional, responsive y preparada para venderse como servicio mensual.

---

## 3. Usuarios y roles

### 3.1 Super Administrador

Este será el rol principal de Martín.

Permisos:

- Ver todos los clientes.
- Crear, editar y eliminar clientes.
- Administrar páginas web de clientes.
- Administrar redes sociales conectadas.
- Crear publicaciones.
- Programar publicaciones.
- Generar textos con IA.
- Ver mensajes.
- Configurar agentes de IA.
- Ver estadísticas.
- Administrar usuarios y permisos.

### 3.2 Cliente

Cada cliente podrá ingresar a su propia cuenta.

Permisos:

- Ver solo su negocio.
- Ver sus publicaciones.
- Crear publicaciones si tiene permiso.
- Aprobar publicaciones preparadas por el administrador.
- Ver mensajes y estadísticas.
- Editar datos básicos de su negocio.
- No puede ver información de otros clientes.

### 3.3 Colaborador / Community Manager

Rol opcional para una etapa posterior.

Permisos:

- Crear contenido.
- Responder mensajes.
- Gestionar calendario.
- Ver clientes asignados.
- No puede modificar configuraciones sensibles.

---

## 4. Modelo multi-tenant

La aplicación debe estar pensada como sistema multi-tenant.

Eso significa que una misma plataforma administra varias empresas/clientes, pero cada una mantiene sus datos separados.

Ejemplo:

```txt
SaaS
 ├── Cliente A
 │    ├── Página web
 │    ├── Facebook
 │    ├── Instagram
 │    ├── Publicaciones
 │    └── Mensajes
 │
 ├── Cliente B
 │    ├── Página web
 │    ├── Facebook
 │    ├── Instagram
 │    ├── Publicaciones
 │    └── Mensajes
```

---

## 5. Stack técnico recomendado

- Next.js con App Router.
- TypeScript.
- Tailwind CSS.
- shadcn/ui para componentes visuales.
- Prisma ORM.
- PostgreSQL.
- Auth.js para autenticación.
- OpenAI API en una etapa posterior.
- Meta Graph API en una etapa posterior.
- YouTube Data API en una etapa posterior.
- Vercel para despliegue inicial.

---

## 6. Primera versión MVP

La primera versión debe funcionar visualmente con datos demo o mock.

No conectar todavía con Meta, OpenAI ni YouTube de manera real.

Debe incluir:

- Landing interna o pantalla inicial.
- Login visual.
- Dashboard principal.
- Sidebar de navegación.
- Gestión de clientes.
- Detalle de cliente.
- Gestión de páginas web.
- Publicaciones.
- Calendario.
- Generador de publicaciones simulado.
- Bandeja de mensajes simulada.
- Configuración de redes sociales.
- Botones preparados para conectar Facebook, Instagram y YouTube.
- Diseño moderno, lindo y profesional.

---

## 7. Módulos principales

### 7.1 Dashboard

Debe mostrar resumen general:

- Cantidad de clientes.
- Publicaciones programadas.
- Mensajes pendientes.
- Redes conectadas.
- Estado de sitios web.
- Actividad reciente.
- Próximas publicaciones.

### 7.2 Clientes

Funciones:

- Listado de clientes.
- Crear cliente.
- Editar cliente.
- Ver detalle.
- Estado activo/inactivo.
- Datos del negocio.
- Rubro.
- Logo o imagen.
- Contacto.
- Redes asociadas.
- Página web asociada.

Campos sugeridos:

- Nombre del negocio.
- Responsable.
- Email.
- Teléfono.
- Rubro.
- Dirección.
- Sitio web.
- Facebook.
- Instagram.
- YouTube.
- Estado.

### 7.3 Páginas web

Funciones:

- Ver páginas web de clientes.
- Estado del sitio.
- Dominio.
- Hosting.
- Fecha de vencimiento.
- Tecnología usada.
- URL de producción.
- URL de repositorio.
- Notas técnicas.

Más adelante se podrá permitir editar contenido desde la plataforma.

### 7.4 Redes sociales

Debe existir una sección para cada cliente donde se vea:

- Facebook conectado o pendiente.
- Instagram conectado o pendiente.
- YouTube conectado o pendiente.
- TikTok futuro.

Botones preparados:

- Conectar Facebook.
- Conectar Instagram.
- Conectar YouTube.

En la primera versión estos botones pueden ser simulados o mostrar una pantalla de “Próximamente integración oficial”.

### 7.5 Publicaciones

Funciones:

- Crear publicación.
- Elegir cliente.
- Elegir red social.
- Escribir texto.
- Subir imagen o video en etapa posterior.
- Guardar como borrador.
- Marcar como programada.
- Marcar como publicada.
- Ver estado.

Estados:

- Borrador.
- Pendiente de aprobación.
- Programada.
- Publicada.
- Cancelada.

### 7.6 Generador de publicaciones con IA

En la primera versión será simulado.

Debe permitir cargar:

- Producto o servicio.
- Precio.
- Promoción.
- Tono de comunicación.
- Red social destino.
- Objetivo de la publicación.

Debe devolver un texto sugerido.

Ejemplo:

```txt
Producto: Gaseosa 3 litros
Promoción: 2 x $4500
Tono: Alegre y vendedor
Red: Facebook e Instagram
```

Resultado esperado:

```txt
🥤 ¡Promo imperdible! Llevate 2 gaseosas de 3 litros por solo $4500. Ideal para compartir en familia. Consultanos por mensaje y reservá la tuya.
```

Más adelante este módulo debe conectarse con OpenAI API.

### 7.7 Calendario

Debe mostrar publicaciones por fecha.

Funciones:

- Ver publicaciones programadas.
- Cambiar estado.
- Filtrar por cliente.
- Filtrar por red social.

### 7.8 Mensajes

Primera versión simulada.

Debe mostrar:

- Mensajes recibidos.
- Cliente relacionado.
- Red social.
- Estado: pendiente, respondido, derivado.
- Respuesta sugerida por IA.

Más adelante se conectará a Messenger, Instagram y WhatsApp Business.

### 7.9 Agente de IA

Cada cliente debe poder tener una configuración de agente.

Campos sugeridos:

- Nombre del agente.
- Tono de respuesta.
- Horario de atención.
- Respuestas frecuentes.
- Productos o servicios.
- Información del negocio.
- Cuándo derivar a humano.

En la primera versión solo debe estar la interfaz.

---

## 8. Integraciones futuras

### 8.1 Meta / Facebook / Instagram

La conexión correcta debe hacerse con OAuth y tokens.

La plataforma no debe pedir ni guardar contraseñas de clientes.

Flujo esperado:

```txt
Cliente hace clic en “Conectar Facebook”
↓
Se abre la pantalla oficial de Meta
↓
El cliente inicia sesión en Meta
↓
Acepta permisos
↓
Meta devuelve un token
↓
La plataforma usa el token para publicar o responder mensajes
```

Permisos futuros:

- Publicar en páginas.
- Publicar en Instagram.
- Leer mensajes.
- Responder mensajes.
- Ver estadísticas.
- Administrar comentarios.

### 8.2 OpenAI

La plataforma debe poder usar OpenAI API para:

- Generar publicaciones.
- Generar respuestas sugeridas.
- Resumir conversaciones.
- Crear ideas de contenido.
- Adaptar textos para distintas redes sociales.

### 8.3 YouTube

Más adelante se podrá subir videos a YouTube usando YouTube Data API.

La idea futura es que el usuario suba un video una vez y elija publicarlo en:

- YouTube.
- Facebook.
- Instagram.

La IA deberá adaptar título, descripción y texto para cada red.

---

## 9. Arquitectura sugerida de carpetas

```txt
social-ai/
│
├── app/
│   ├── dashboard/
│   ├── clientes/
│   ├── publicaciones/
│   ├── calendario/
│   ├── mensajes/
│   ├── ia/
│   ├── configuracion/
│   ├── login/
│   └── layout.tsx
│
├── components/
│   ├── ui/
│   ├── layout/
│   ├── dashboard/
│   ├── clientes/
│   ├── publicaciones/
│   └── shared/
│
├── lib/
│   ├── auth.ts
│   ├── db.ts
│   ├── mock-data.ts
│   └── utils.ts
│
├── prisma/
│   └── schema.prisma
│
├── public/
├── styles/
├── types/
├── hooks/
├── services/
│   ├── openai.ts
│   ├── meta.ts
│   └── youtube.ts
│
├── middleware.ts
├── .env.example
├── package.json
└── README.md
```

---

## 10. Modelo de base de datos inicial

Entidades sugeridas:

- User
- Organization
- Client
- Website
- SocialAccount
- Post
- Message
- AiAgent
- Task

Relaciones generales:

- Un usuario puede pertenecer a una organización.
- Una organización puede tener muchos clientes.
- Un cliente puede tener una página web.
- Un cliente puede tener varias redes sociales.
- Un cliente puede tener muchas publicaciones.
- Un cliente puede tener muchos mensajes.
- Un cliente puede tener un agente IA configurado.

---

## 11. Diseño visual esperado

El diseño debe ser:

- Moderno.
- Vistoso.
- Profesional.
- Tipo SaaS/CRM.
- Responsive.
- Con cards, métricas, tablas y badges.
- Con sidebar elegante.
- Con buenos espacios, sombras suaves y bordes redondeados.
- Preparado para modo oscuro en el futuro.

Debe evitar verse como una plantilla básica.

---

## 12. Prioridad de desarrollo

### Etapa 1

- Crear estructura base Next.js.
- Configurar Tailwind.
- Crear layout principal.
- Crear sidebar.
- Crear dashboard.
- Crear datos mock.
- Crear pantalla clientes.
- Crear pantalla detalle cliente.

### Etapa 2

- Crear publicaciones.
- Crear calendario.
- Crear generador IA simulado.
- Crear mensajes simulados.
- Crear configuración de redes sociales.

### Etapa 3

- Agregar base de datos real con Prisma/PostgreSQL.
- Agregar autenticación.
- Agregar roles.

### Etapa 4

- Integrar OpenAI API.
- Integrar Meta OAuth.
- Publicación real en Facebook/Instagram.

### Etapa 5

- Mensajería automática.
- YouTube.
- Estadísticas reales.
- Reportes.

---

## 13. Instrucción para Codex

Construir primero el MVP visual y funcional con datos mock.

No implementar todavía integraciones reales con Meta, OpenAI o YouTube.

Priorizar:

- Código limpio.
- Componentes reutilizables.
- Buen diseño visual.
- Estructura escalable.
- TypeScript.
- Buenas prácticas de Next.js.

El resultado debe ser una base profesional que luego pueda conectarse a servicios reales.
