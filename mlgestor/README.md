# mlgestor

Panel para gestionar tu operación de **MercadoLibre** (preguntas, órdenes,
publicaciones y precios) desde el **teléfono o la computadora**.

**Stack:** React + Vite (JavaScript) · Tailwind CSS · Supabase · React Router ·
lucide-react. Diseño **mobile-first**, limpio, estilo Linear, con acento azul
oscuro (`#1e3a8a`).

## Estructura

```
mlgestor/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── netlify.toml
├── .env.example        # plantilla de claves (copiar a .env)
└── src/
    ├── main.jsx
    ├── App.jsx          # rutas de React Router
    ├── index.css        # estilos base de Tailwind
    ├── pages/           # Dashboard, Preguntas, Ordenes, Publicaciones, Precios, Configuracion
    ├── components/       # Layout, Sidebar, BottomNav, TopBar, PageHeader, EmptyState
    ├── lib/             # supabase.js, mercadolibre.js
    └── hooks/           # useSupabaseQuery.js
```

- **Escritorio:** menú lateral colapsable.
- **Móvil:** barra de navegación inferior.

---

## Parte 1 · Correr la app en tu computadora (paso a paso)

> Estos pasos asumen que es tu primera vez usando la terminal. Escribe cada
> comando y presiona **Enter**.

### 1. Instalar Node.js

1. Entra a <https://nodejs.org> y descarga la versión **LTS**.
2. Instálala (Siguiente → Siguiente → Finalizar).
3. Para comprobar que quedó instalada, abre la terminal y escribe:
   ```bash
   node --version
   ```
   Debe mostrar un número como `v20.x.x`. Si lo muestra, ¡listo!

> **¿Cómo abro la terminal?**
> - **Windows:** menú Inicio → escribe `PowerShell` → ábrelo.
> - **Mac:** `Cmd + Espacio` → escribe `Terminal` → Enter.

### 2. Entrar a la carpeta del proyecto

En la terminal, muévete hasta la carpeta `mlgestor`. Por ejemplo, si el
proyecto está en tu escritorio:

```bash
cd Desktop/app-control-/mlgestor
```

> `cd` significa "cambiar de carpeta". Ajusta la ruta a donde tengas el proyecto.

### 3. Instalar las dependencias

Solo se hace **una vez** (descarga las librerías que usa la app):

```bash
npm install
```

Espera a que termine (puede tardar 1–2 minutos).

### 4. Configurar Supabase

1. Crea una cuenta gratis en <https://supabase.com> y crea un proyecto nuevo.
2. En el panel de Supabase ve a **Project Settings → API** y copia:
   - **Project URL**
   - **anon public** key
3. En la carpeta `mlgestor`, haz una copia del archivo `.env.example` y
   renómbrala a `.env`. Puedes hacerlo con este comando:
   ```bash
   cp .env.example .env
   ```
   (En Windows PowerShell: `copy .env.example .env`)
4. Abre el archivo `.env` con cualquier editor de texto y pega tus valores:
   ```
   VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
   VITE_SUPABASE_ANON_KEY=tu-clave-anon
   ```
5. Guarda el archivo.

> ⚠️ El archivo `.env` **no se sube a GitHub** (está en `.gitignore`). Nunca
> compartas tus claves públicamente.

### 5. Iniciar la app

```bash
npm run dev
```

Verás un mensaje con una dirección como `http://localhost:5173/`.
Ábrela en tu navegador. ¡Ya está corriendo! 🎉

Para **detener** la app, vuelve a la terminal y presiona `Ctrl + C`.

> **Verla desde el celular (misma red WiFi):** al correr `npm run dev` también
> aparece una dirección de "Network" (ej. `http://192.168.1.10:5173`). Abre esa
> dirección en el navegador del teléfono.

---

## Parte 2 · Publicar en Netlify (paso a paso)

Vamos a poner la app en internet, gratis, con un enlace que puedas compartir
con tu equipo.

### 1. Subir el proyecto a GitHub

Si el proyecto ya está en GitHub, salta al paso 2. Si no:

1. Crea una cuenta en <https://github.com>.
2. Crea un repositorio nuevo (botón **New**).
3. Sigue las instrucciones que te da GitHub para subir el código, o usa la
   app de escritorio **GitHub Desktop** (más fácil sin terminal).

### 2. Conectar Netlify con GitHub

1. Crea una cuenta gratis en <https://netlify.com> (puedes entrar con tu
   cuenta de GitHub).
2. Haz clic en **Add new site → Import an existing project**.
3. Elige **GitHub** y autoriza el acceso.
4. Selecciona el repositorio de tu proyecto.

### 3. Configurar el despliegue

Netlify normalmente detecta la configuración desde el archivo `netlify.toml`.
Verifica que los valores sean estos (si tu proyecto **mlgestor** está dentro de
una carpeta del repo):

- **Base directory:** `mlgestor`
- **Build command:** `npm run build`
- **Publish directory:** `mlgestor/dist`

> Si tu repositorio tiene la app **directamente en la raíz** (sin la carpeta
> `mlgestor`), deja **Base directory** vacío y **Publish directory** en `dist`.
> También ajusta la línea `base` en `netlify.toml`.

### 4. Agregar las variables de entorno

Antes de desplegar, ve a **Site configuration → Environment variables → Add a
variable** y agrega las mismas claves de tu `.env`:

| Key | Value |
|-----|-------|
| `VITE_SUPABASE_URL` | tu URL de Supabase |
| `VITE_SUPABASE_ANON_KEY` | tu clave anon de Supabase |

> Esto es necesario porque el archivo `.env` no se sube a GitHub; Netlify
> necesita sus propias copias de las claves.

### 5. Desplegar

1. Haz clic en **Deploy site**.
2. Espera 1–2 minutos mientras Netlify construye la app.
3. Al terminar te dará un enlace como `https://tu-sitio.netlify.app`.
   ¡Ese es el enlace que compartes con tu equipo! 📲

> Cada vez que subas cambios a GitHub, Netlify **vuelve a publicar
> automáticamente**. No tienes que hacer nada más.

### (Opcional) Cambiar el nombre del sitio

En Netlify: **Site configuration → Change site name** para tener una dirección
más bonita, por ejemplo `https://mlgestor.netlify.app`.

---

## Comandos útiles

| Comando | Qué hace |
|---------|----------|
| `npm install` | Instala las dependencias (una sola vez). |
| `npm run dev` | Corre la app en tu computadora para desarrollar. |
| `npm run build` | Genera la versión final en la carpeta `dist`. |
| `npm run preview` | Muestra localmente cómo quedará la versión publicada. |
