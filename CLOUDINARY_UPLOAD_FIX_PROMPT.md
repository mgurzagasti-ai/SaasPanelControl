## Contexto

El panel SaaS `C:\Users\Martin\Desktop\Saas` ya esta enviando correctamente `multipart/form-data` a:

- `POST /api/uploads`

con header:

```http
Authorization: Bearer <SAAS_PANEL_API_TOKEN>
```

y archivo en el campo:

- `file`

El error actual que vuelve la API productiva de `motoclubjujuy` es:

```txt
Cloudinary no esta configurado en el servidor.
```

Eso confirma que el fallo no esta en el panel SaaS sino dentro del proyecto `motoclubjujuy`, especificamente en su endpoint `app/api/uploads/route.ts` o en la capa que use para Cloudinary.

## Lo que necesito que revises

1. Abri `app/api/uploads/route.ts`.
2. Busca la validacion de variables de entorno de Cloudinary.
3. Verifica que este leyendo exactamente estos nombres:

```txt
CLOUDINARY_CLOUD_NAME
CLOUDINARY_API_KEY
CLOUDINARY_API_SECRET
CLOUDINARY_FOLDER
```

4. Si el codigo espera otros nombres, adaptalo para usar los nombres anteriores.
5. Si hace destructuring de `process.env`, asegurate de no tener typos.
6. Si el endpoint devuelve `Cloudinary no esta configurado en el servidor.`, hace que el detalle del error indique cuales variables faltan.

## Comportamiento esperado

El endpoint debe:

1. autenticar bearer token con `SAAS_PANEL_API_TOKEN`
2. aceptar `multipart/form-data`
3. leer `file` o `sourceUrl`
4. subir a Cloudinary
5. devolver:

```json
{
  "success": true,
  "url": "https://res.cloudinary.com/.../image/upload/...",
  "filename": "archivo"
}
```

## Arreglo recomendado

Si hoy existe algo asi:

```ts
if (!cloudName || !apiKey || !apiSecret) {
  return NextResponse.json(
    { success: false, error: "Cloudinary no esta configurado en el servidor." },
    { status: 500 }
  );
}
```

reemplazar por una validacion mas util:

```ts
const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;
const folder = process.env.CLOUDINARY_FOLDER || "motoclubjujuy";

const missing = [
  !cloudName ? "CLOUDINARY_CLOUD_NAME" : null,
  !apiKey ? "CLOUDINARY_API_KEY" : null,
  !apiSecret ? "CLOUDINARY_API_SECRET" : null,
].filter(Boolean);

if (missing.length > 0) {
  return NextResponse.json(
    {
      success: false,
      error: "Cloudinary no esta configurado en el servidor.",
      detail: `Faltan variables: ${missing.join(", ")}`,
    },
    { status: 500 }
  );
}
```

## Extra importante

Confirmar que la inicializacion de Cloudinary use esas variables:

```ts
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});
```

## Verificacion final

Despues del fix:

1. desplegar nuevamente en Vercel
2. probar `POST /api/uploads`
3. confirmar que desde el panel SaaS ya se puede:
   - subir imagen para novedad
   - subir imagen para evento
   - subir foto para galeria

