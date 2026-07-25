# 🛵 Delivery Control

Aplicación web **móvil** para la gestión de servicios de delivery: registro de
carreras, control de motorizados y reportes semanales listos para enviar por
**WhatsApp**. Optimizada 100% para teléfono (320px–768px), interfaz táctil y
carga rápida.

Stack: **React + Vite + Supabase**. Funciona con o sin Supabase (modo local con
`localStorage` para probar sin configurar nada).

---

## ✨ Funciones

- **Login simple** con clave de acceso.
- **Dashboard** con el resumen del día: total de carreras, concretadas,
  ingresos por método y motorizados activos.
- **Registro de carreras** con botón flotante y formulario ordenado:
  Motorizado → Fecha → Hora → Producto → Origen → Destino → Precio →
  Método de pago → Concretado (Sí/No) → Estado.
- **Lista de carreras** en tarjetas, con búsqueda y filtros por motorizado,
  fecha, estado, método de pago y concretado/no concretado.
- **Panel de motorizados** con total de carreras (hoy/semana), concretadas vs
  no concretadas, ingresos por método (USD, Bolívares, USDT, Pago Móvil) y
  estado actual.
- **Reporte semanal** desglosado por motorizado y por método de pago, en
  formato limpio y legible, con envío directo a **WhatsApp**.
- **Indicadores visuales**: verde para concretado, rojo para no concretado.

Métodos de pago soportados: **Efectivo USD, Efectivo Bolívares, USDT, Pago
Móvil** (los totales se agrupan por moneda: dólares y bolívares).

---

## 🚀 Puesta en marcha

Requisitos: [Node.js](https://nodejs.org) 18+.

```bash
cd delivery-app
npm install
cp .env.example .env.local   # opcional: edita tus credenciales
npm run dev                  # abre http://localhost:5173
```

Sin ninguna configuración, la app arranca en **modo local** (los datos se
guardan en el navegador). Clave de acceso por defecto: `delivery2025`.

### Compilar para producción

```bash
npm run build     # genera la carpeta dist/
npm run preview   # sirve la build localmente para probar
```

---

## 🗄️ Conectar Supabase (opcional, recomendado para multiusuario)

1. Crea un proyecto gratis en [supabase.com](https://supabase.com).
2. En **SQL Editor** pega y ejecuta el contenido de
   [`supabase/schema.sql`](supabase/schema.sql) (crea las tablas
   `motorizados` y `carreras`).
3. En **Project Settings → API** copia el `Project URL` y la `anon public key`.
4. Ponlas en `.env.local`:

   ```env
   VITE_SUPABASE_URL=https://xxxxx.supabase.co
   VITE_SUPABASE_ANON_KEY=eyJhbGciOi...
   VITE_APP_PASSCODE=tu_clave_secreta
   ```

5. Reinicia `npm run dev`. Ahora los datos se guardan en la nube y se
   sincronizan entre teléfonos.

> La app detecta automáticamente si Supabase está configurado. Si faltan las
> variables, sigue funcionando en modo local.

---

## 📲 Uso de WhatsApp

En la pestaña **Reportes**, cada motorizado tiene un botón **💬 WhatsApp** que
abre el chat con el reporte semanal ya redactado. Si guardaste su teléfono
(con código de país, sin `+` ni espacios, ej. `584141234567`) el chat se abre
directamente con esa persona; si no, WhatsApp te deja elegir el contacto.

---

## 📁 Estructura

```
delivery-app/
├── index.html
├── supabase/schema.sql        # tablas de Supabase
└── src/
    ├── main.jsx               # punto de entrada
    ├── App.jsx                # shell + navegación
    ├── index.css              # estilos móviles
    ├── lib/
    │   ├── constants.js       # métodos de pago, estados
    │   ├── format.js          # fechas, horas y moneda
    │   ├── supabase.js        # cliente Supabase
    │   ├── storage.js         # capa de datos (Supabase o localStorage)
    │   └── report.js          # totales + reporte semanal + WhatsApp
    ├── context/               # AuthContext, DataContext
    ├── components/            # Modal, BottomNav, formularios, tarjetas
    └── pages/                 # Login, Dashboard, Carreras, Motorizados, Reportes
```

---

## ⚙️ Despliegue

La build (`dist/`) es estática y se puede publicar en Netlify, Vercel, Cloudflare
Pages o GitHub Pages. Recuerda definir las variables `VITE_*` en el panel del
proveedor si usas Supabase. `vite.config.js` usa `base: './'`, por lo que
funciona también en subcarpetas.
