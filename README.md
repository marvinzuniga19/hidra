# Hidra

Hidra es una página de presentación (landing page) para una aplicación Android de recordatorios de hidratación. Explica la propuesta de la app y guía al visitante hasta la descarga del archivo APK.

## Qué muestra la página

- **Inicio:** presenta Hidra y ofrece accesos para descargar la app o conocer cómo funciona.
- **Beneficios:** describe los recordatorios, la creación de un hábito y el cuidado personal.
- **Cómo funciona:** ilustra la experiencia de la aplicación y resume los pasos para empezar.
- **Descarga:** enlaza al APK de Android ubicado en `app/hidra.apk`.
- **Pie de página:** incluye la marca y el año actual, que se completa automáticamente.

La página se adapta a pantallas de escritorio y móviles. En móviles, el menú de navegación se puede abrir y cerrar. Está construida con HTML, CSS y JavaScript, sin frameworks. Las tipografías DM Sans y Manrope se cargan desde Google Fonts cuando hay conexión a internet.

## Archivos

```text
.
├── index.html       # Contenido y estructura de la página
├── styles/
│   └── styles.css   # Diseño, estilos y adaptación a distintos tamaños
├── javascript/
│   └── script.js    # Menú móvil, año y ruta del APK
├── images/
│   └── water.png    # Icono de gota usado en la identidad visual
└── app/
    └── hidra.apk    # Aplicación Android descargable
```

## Ejecutar localmente

Abre `index.html` en un navegador o sirve la carpeta con cualquier servidor web estático. No se requiere instalar dependencias ni compilar el proyecto.

## Configurar la descarga

La ruta del APK se define en la constante `APK_PATH` al inicio de `javascript/script.js`. Para usar otro nombre o ubicación, actualiza esa ruta y asegúrate de que el archivo exista en la carpeta publicada. El enlace de descarga toma su destino de esa constante.

Publica juntos `index.html`, `styles/`, `javascript/`, `images/` y `app/` en el hosting. La ruta del APK debe estar disponible desde la raíz del sitio.
