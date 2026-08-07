#  Festival Desafío Latam 2026 — Parrilla de Artistas

Aplicación web moderna, interactiva y de alto rendimiento desarrollada en **TypeScript**, **Vite 8**, **Tailwind CSS v4** y probada con **Vitest (TDD)** para la gestión y reserva de entradas del **Festival de Música Desafío Latam 2026**.

---

##  Tecnologías Utilizadas

- **Lenguaje**: TypeScript (`ES2023`, tipado estricto, 0 uso de `any`).
- **Bundler & Dev Server**: Vite 8 / Rolldown (Build minificado y comprimido en ~15.7 kB gzip).
- **Estilos**: Tailwind CSS v4 (con tipografía Outfit, resaltados neón en verde esmeralda y efectos de iluminación).
- **Iconos**: Lucide Icons (con caché en memoria `Map<string, string>`).
- **Pruebas Unitarias**: Vitest + JSDOM (19/19 tests unitarios TDD pasando al 100%).

---

##  Características Principales

1. ** Cuenta Regresiva Asíncrona en Vivo (Countdown)**:
   - Consumo asíncrono vía `fetch` mediante `FestivalService.getFestivalInfo()`.
   - Muestra el distintivo resplandeciente `FALTAN 7 DÍAS | XXh XXm XXs` con actualización segundo a segundo en tiempo real.
2. **Parrilla Interactiva Día por Día**: Organizada dinámicamente por días del festival (Jueves, Viernes, Sábado) mediante agrupamiento optimizado $O(N)$.
3. **Banner de Artista Destacado**: Muestra de forma relevante la presentación estelar del evento.
4. **Reserva de Entradas en Tiempo Real**:
   - Selección directa de artista al hacer clic en las tarjetas.
   - Validación estricta de **RUT chileno** mediante expresión regular estática.
   - Control de entradas (mínimo 1, máximo 9 entradas por persona).
   - Simulación asíncrona de servidor con estados de carga (*loading spinner*) y generación de código de confirmación único (`RSV-*`).
5. **Manejo Estricto de Errores e HTTP**:
   - Clases de error personalizadas `HttpError` y `ValidationError`.
   - Detección y prevención de caídas de red (*network disconnects*) con mensajes descriptivos para el usuario.
6. **Galería de Imágenes Locales Oficiales**: Almacenamiento local optimizado de los 9 artistas oficiales en `public/images/artistas/`.
7. **Experiencia de Usuario Inmersiva (UX/UI)**:
   - Pantallas de carga (*Skeleton Loaders*).
   - Vistas para estados vacíos y manejo global de errores con opción de reintento.

---

##  Estructura del Proyecto

```text
festival-desafio-latam-2026/
├── public/
│   ├── data/
│   │   └── artistas.json             # Fuente de datos oficial de los artistas
│   └── images/
│       └── artistas/                 # Galería local de imágenes oficiales de los 9 artistas
├── src/
│   ├── __tests__/                    # Suite de Pruebas Unitarias TDD (Vitest + JSDOM)
│   │   ├── components.test.ts
│   │   ├── countdown.test.ts
│   │   ├── date.utils.test.ts
│   │   ├── festival.service.test.ts
│   │   └── icon.utils.test.ts
│   ├── components/                   # Componentes UI declarativos
│   │   ├── ArtistCard/               # Tarjetas de artistas con estados (Programado, En Vivo, Finalizado, Cancelado)
│   │   ├── CountdownTimer/           # Temporizador dinámico de cuenta regresiva en vivo
│   │   ├── DaySection/               # Secciones de parrilla agrupadas por día
│   │   ├── FeaturedBanner/           # Banner del artista principal
│   │   ├── LoadingSkeleton/          # Loaders visuales (skeletons)
│   │   ├── ReservationForm/          # Formulario interactivo con validaciones de negocio
│   │   └── StateViews/               # Vistas de estado vacío y error
│   ├── config/
│   │   └── app.config.ts             # Parámetros y configuración global (URL, fecha de inicio)
│   ├── models/                       # Interfaces, Enums y Clases de Error (HttpError, ValidationError)
│   │   └── festival.model.ts
│   ├── services/                     # Servicios asíncronos y lógica de negocio con Fetch
│   │   └── festival.service.ts
│   ├── styles/                       # Estilos globales y tokens de tema Tailwind CSS v4
│   │   └── global.css
│   ├── utils/                        # Funciones utilitarias (Caché de iconos y formateadores de fecha)
│   │   ├── date.utils.ts
│   │   └── icon.utils.ts
│   ├── views/                        # Orquestador principal del DOM (FestivalBoardView)
│   │   └── festivalBoard.view.ts
│   └── main.ts                       # Punto de entrada de la aplicación
├── index.html                        # HTML5 semántico con Preconnect para Google Fonts
├── package.json
├── tsconfig.json
└── vite.config.ts                    # Configuración avanzada de Vite, Rolldown y Vitest
```

---

##  Requisitos Previos e Instalación

Asegúrate de contar con **Node.js** (versión 18+ recomendada) instalado en tu sistema.

1. **Clonar el repositorio o ingresar a la carpeta**:
   ```bash
   cd festival-desafio-latam-2026
   ```

2. **Instalar dependencias**:
   ```bash
   npm install
   ```

---

##  Comandos de Ejecución

### 1. Iniciar Servidor de Desarrollo
```bash
npm run dev
```
La aplicación estará disponible en [http://localhost:5173/](http://localhost:5173/).

### 2. Ejecutar Pruebas Unitarias TDD (Vitest)
```bash
# Ejecutar todas las pruebas unitarias una vez (19/19 tests)
npm test

# Modo observación en tiempo real (Watch Mode)
npm run test:watch
```

### 3. Compilar para Producción
```bash
npm run build
```
Genera la carpeta `dist/` con el código minificado, CSS purgado y chunks optimizados.

### 4. Previsualizar el Build de Producción
```bash
npm run preview
```

---

##  Optimizaciones de Rendimiento Implementadas

- **$O(N)$ Grouping**: Agrupamiento eficiente de artistas por día en un solo paso de iteración.
- **SVG Caching**: Caché en memoria para evitar serializaciones `outerHTML` repetitivas al renderizar iconos.
- **Prevención de Memory Leaks**: Delegación de eventos en el DOM registrada una sola vez en el constructor de la vista.
- **Code Splitting**: Separación de dependencias de terceros (como `lucide`) en chunks independientes.

---

##  Licencia

Desarrollado para el **Módulo 2 de Java / Frontend — Desafío Latam 2026**.
