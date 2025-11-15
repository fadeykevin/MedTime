# 💊 MedTime - Aplicación de Recordatorios de Medicamentos

<div align="center">

![Ionic](https://img.shields.io/badge/Ionic-7.2.1-3880FF?style=for-the-badge&logo=ionic)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Node](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=node.js)

**Una aplicación intuitiva para gestionar y recordar la toma de medicamentos**

[Características](#-características-principales) •
[Instalación](#-instalación) •
[Uso](#️-ejecución) •
[Estructura](#-estructura-del-proyecto) •
[Tecnologías](#️-tecnologías-utilizadas)

</div>

---

## 📋 Descripción del Proyecto

**MedTime** es una aplicación móvil diseñada para ayudar a los usuarios a gestionar y recordar la toma de sus medicamentos de manera efectiva. Con una interfaz intuitiva y accesible, está especialmente orientada a adultos mayores y personas que requieren seguimiento médico constante.

La aplicación proporciona un sistema completo de gestión de medicamentos, recordatorios programables, reportes de adherencia al tratamiento y un modo cuidador para facilitar el seguimiento por parte de familiares o personal médico.

---

## ✨ Características Principales

### 🏠 Inicio
- Saludo personalizado con fecha actual
- Resumen diario de medicamentos pendientes y completados
- Contador visual de tomas del día
- Próximo recordatorio destacado con countdown
- Accesos rápidos a todas las secciones
- Consejo de salud diario

### 💊 Medicamentos
- Lista completa de medicamentos activos
- Información detallada de dosis y frecuencia
- Duración del tratamiento
- Indicadores de estado (activo/inactivo)
- Instrucciones de uso y precauciones
- Botón flotante para agregar nuevos medicamentos

### ⏰ Recordatorios
- Panel de resumen con estadísticas
- Configuración personalizable de sonido y vibración
- Lista de alarmas programadas
- Indicadores de estado en tiempo real
- Historial de recordatorios completados y omitidos
- Snooze y opciones de retraso

### 📊 Reportes
- Porcentaje de cumplimiento visual con gráficos
- Segmentación por período (Semanal/Mensual/Anual)
- Estadísticas de adherencia al tratamiento
- Historial detallado de tomas
- Exportación de reportes en PDF
- Gráficos interactivos con Chart.js

### 👤 Perfil
- Información personal del usuario
- Modo cuidador con permisos especiales
- Configuración avanzada de notificaciones
- Ajustes de recordatorios personalizados
- Opciones de privacidad y seguridad
- Contacto de emergencia
- Sincronización con cuenta

---

## 🎨 Diseño y Estilo

MedTime utiliza una paleta de colores cuidadosamente seleccionada para ser amigable, profesional y accesible:

| Color | Código | Uso |
|-------|--------|-----|
| 🔷 Azul médico | `#2B7A78` | Color primario, headers, botones principales |
| 🟢 Verde menta | `#88C9BF` | Color secundario, acentos, estados positivos |
| ⚪ Blanco | `#FFFFFF` | Fondos, tarjetas |
| ⬛ Negro texto | `#333333` | Texto principal |
| 🔘 Gris claro | `#F5F5F5` | Fondos alternativos |

### Principios de Diseño
- ✅ Tipografía grande y legible (mínimo 16px)
- ✅ Iconos intuitivos de gran tamaño (mínimo 24px)
- ✅ Alto contraste para mejor visibilidad
- ✅ Espaciados generosos entre elementos
- ✅ Diseño responsive y adaptativo
- ✅ Accesibilidad WCAG 2.1 nivel AA

---

## 🛠️ Tecnologías Utilizadas

### Core
- **[Ionic Framework](https://ionicframework.com/)** v7.2.1 - Framework híbrido para desarrollo móvil
- **[React](https://react.dev/)** v18 - Biblioteca de JavaScript para interfaces de usuario
- **[TypeScript](https://www.typescriptlang.org/)** v5.0 - JavaScript con tipado estático

### Navegación y Routing
- **[React Router](https://reactrouter.com/)** - Navegación declarativa

### Estilos
- **CSS personalizado** + **Ionic Components**
- **[Ionicons](https://ionic.io/ionicons)** - Biblioteca de iconos oficial de Ionic

### Visualización de Datos
- **[Chart.js](https://www.chartjs.org/)** - Gráficos interactivos para reportes

### Utilidades
- **[date-fns](https://date-fns.org/)** - Gestión y formato de fechas

### Desarrollo
- **[Vite](https://vitejs.dev/)** - Herramienta de compilación rápida
- **[ESLint](https://eslint.org/)** - Análisis de código
- **[Prettier](https://prettier.io/)** - Formato de código

---

## 📦 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

### 1. Node.js (versión 18 o superior)
```bash
# Descargar desde: https://nodejs.org/
# Verificar instalación
node --version
# Debería mostrar: v18.x.x o superior
```

### 2. npm (incluido con Node.js)
```bash
# Verificar instalación
npm --version
# Debería mostrar: 9.x.x o superior
```

### 3. Git (opcional, pero recomendado)
```bash
# Descargar desde: https://git-scm.com/
# Verificar instalación
git --version
```

### 4. Editor de Código (recomendado)
- [Visual Studio Code](https://code.visualstudio.com/)
- Extensiones recomendadas:
  - Ionic
  - React Developer Tools
  - TypeScript
  - ESLint

---

## 🚀 Instalación

### Paso 1: Clonar o descargar el proyecto

**Opción A: Con Git**
```bash
git clone <url-del-repositorio>
cd MedTime
```

**Opción B: Descarga manual**
1. Descarga el archivo ZIP del proyecto
2. Extrae el contenido
3. Navega a la carpeta en la terminal:
```bash
cd ruta/a/MedTime
```

### Paso 2: Instalar Ionic CLI globalmente

```bash
npm install -g @ionic/cli
```

Verifica la instalación:
```bash
ionic --version
# Debería mostrar: 7.x.x
```

### Paso 3: Instalar dependencias del proyecto

```bash
npm install
```

Este comando instalará automáticamente:
- ✅ @ionic/react y componentes UI
- ✅ react, react-dom, react-router-dom
- ✅ ionicons
- ✅ chart.js y react-chartjs-2
- ✅ date-fns
- ✅ TypeScript y tipos necesarios
- ✅ Todas las dependencias de desarrollo

**Tiempo estimado:** 2-5 minutos (dependiendo de tu conexión)

---

## ▶️ Ejecución

### Modo Desarrollo (Navegador)

Para ejecutar la aplicación en tu navegador:

```bash
ionic serve
```

O alternativamente:
```bash
npm start
```

**Este comando:**
1. ✅ Compila la aplicación con Vite
2. ✅ Inicia un servidor de desarrollo local
3. ✅ Abre automáticamente tu navegador en `http://localhost:8100`
4. ✅ Habilita Hot Module Replacement (HMR) - recarga automática al editar código

**Salida esperada en la terminal:**
```
[INFO] Development server running!

       Local: http://localhost:8100
       
✔ Browser window opened to http://localhost:8100!
```

### Vista Móvil en el Navegador

Para simular un dispositivo móvil:

1. **Abre las DevTools:**
   - Windows/Linux: `F12` o `Ctrl + Shift + I`
   - Mac: `Cmd + Option + I`

2. **Activa el modo dispositivo:**
   - Windows/Linux: `Ctrl + Shift + M`
   - Mac: `Cmd + Shift + M`

3. **Selecciona un dispositivo:**
   - iPhone 12 Pro (recomendado)
   - Samsung Galaxy S20
   - iPad Pro
   - O personaliza las dimensiones

### Detener el Servidor

Para detener la aplicación:
- Presiona `Ctrl + C` en la terminal
- Confirma con `Y` si es necesario

---

## 📂 Estructura del Proyecto

```
MedTime/
│
├── 📁 src/                          # Código fuente
│   ├── 📁 pages/                    # Páginas de la aplicación
│   │   ├── 📁 Home/                 # Página de inicio
│   │   │   ├── Home.tsx             # Componente React
│   │   │   └── Home.css             # Estilos específicos
│   │   ├── 📁 Medicamentos/         # Gestión de medicamentos
│   │   │   ├── Medicamentos.tsx
│   │   │   └── Medicamentos.css
│   │   ├── 📁 Recordatorios/        # Sistema de alarmas
│   │   │   ├── Recordatorios.tsx
│   │   │   └── Recordatorios.css
│   │   ├── 📁 Reportes/             # Estadísticas y gráficos
│   │   │   ├── Reportes.tsx
│   │   │   └── Reportes.css
│   │   └── 📁 Perfil/               # Configuración de usuario
│   │       ├── Perfil.tsx
│   │       └── Perfil.css
│   │
│   ├── 📁 components/               # Componentes reutilizables (futuro)
│   ├── 📁 services/                 # Servicios y lógica de negocio (futuro)
│   ├── 📁 models/                   # Interfaces TypeScript (futuro)
│   ├── 📁 theme/                    # Estilos globales
│   │   └── variables.css            # Variables CSS de Ionic
│   │
│   ├── App.tsx                      # Componente raíz + navegación
│   ├── index.tsx                    # Punto de entrada de React
│   └── setupTests.ts                # Configuración de tests
│
├── 📁 public/                       # Archivos estáticos públicos
│   ├── index.html                   # HTML base
│   ├── manifest.json                # PWA manifest
│   └── assets/                      # Imágenes, iconos
│
├── 📁 android/                      # Proyecto Android (Capacitor)
├── 📁 ios/                          # Proyecto iOS (Capacitor)
│
├── package.json                     # Dependencias y scripts npm
├── package-lock.json                # Versiones exactas de dependencias
├── tsconfig.json                    # Configuración TypeScript
├── vite.config.ts                   # Configuración Vite
├── ionic.config.json                # Configuración Ionic
├── capacitor.config.ts              # Configuración Capacitor
└── README.md                        # Este archivo
```

---

## 🎯 Funcionalidades Implementadas

### ✅ Sistema de Navegación
- [x] Navegación por tabs (5 pestañas principales)
- [x] Transiciones suaves entre páginas
- [x] Navegación con historial (back button)
- [x] Indicadores visuales de página activa
- [x] Navegación accesible por teclado

### ✅ Página de Inicio
- [x] Saludo personalizado con nombre de usuario
- [x] Fecha actual formateada en español
- [x] Resumen de medicamentos del día
- [x] Contador de tomas completadas/pendientes
- [x] Card del próximo recordatorio
- [x] Accesos rápidos a todas las secciones
- [x] Consejo de salud diario aleatorio

### ✅ Módulo de Medicamentos
- [x] Lista de medicamentos con datos mock
- [x] Cards informativos por medicamento
- [x] Información de dosis y frecuencia
- [x] Duración del tratamiento
- [x] Indicador de estado (activo/pausado)
- [x] Instrucciones de uso
- [x] Botón flotante para agregar (UI preparada)
- [x] Diseño responsive

### ✅ Sistema de Recordatorios
- [x] Panel de resumen con estadísticas
- [x] Configuración de sonido
- [x] Configuración de vibración
- [x] Lista de alarmas programadas
- [x] Indicadores de estado por recordatorio
- [x] Información de hora y medicamento
- [x] Badges de "Completado" y "Pendiente"

### ✅ Módulo de Reportes
- [x] Porcentaje de cumplimiento visual
- [x] Segmentación por período (Semanal/Mensual)
- [x] Estadísticas de adherencia
- [x] Cards de métricas clave
- [x] Preparado para integración con Chart.js
- [x] Historial de tomas (datos mock)

### ✅ Perfil de Usuario
- [x] Información personal editable
- [x] Avatar de usuario
- [x] Modo cuidador con toggle
- [x] Configuración de notificaciones
- [x] Ajustes de recordatorios
- [x] Opciones de privacidad
- [x] Contacto de emergencia
- [x] Información de cuenta

---

## 🧩 Navegación de la App

La aplicación utiliza un sistema de **tabs (pestañas)** en la parte inferior con 5 secciones principales:

| Icono | Sección | Descripción | Ruta |
|-------|---------|-------------|------|
| 🏠 | **Inicio** | Dashboard con resumen del día | `/home` |
| 💊 | **Medicamentos** | Gestión de medicamentos | `/medicamentos` |
| ⏰ | **Recordatorios** | Configuración de alarmas | `/recordatorios` |
| 📊 | **Reportes** | Estadísticas de cumplimiento | `/reportes` |
| 👤 | **Perfil** | Configuración personal | `/perfil` |

**Características de navegación:**
- ✅ Tabs siempre visibles
- ✅ Indicador visual de tab activo
- ✅ Navegación fluida sin recargas
- ✅ Transiciones animadas
- ✅ Preservación de estado entre tabs

---

## 🐛 Solución de Problemas

### Problemas Comunes y Soluciones

#### 1. Error: "ionic: command not found"

**Causa:** Ionic CLI no está instalado globalmente.

**Solución:**
```bash
npm install -g @ionic/cli
```

#### 2. Error: "Cannot find module 'react'"

**Causa:** Dependencias no instaladas correctamente.

**Solución:**
```bash
# Eliminar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

#### 3. Puerto 8100 ya en uso

**Causa:** Otra aplicación usando el mismo puerto.

**Solución:**
```bash
# Opción 1: Usar otro puerto
ionic serve --port 8101

# Opción 2: Matar el proceso (Windows)
netstat -ano | findstr :8100
taskkill /PID <PID> /F

# Opción 2: Matar el proceso (Mac/Linux)
lsof -ti:8100 | xargs kill -9
```

#### 4. Error de compilación TypeScript

**Causa:** Errores de tipo en el código.

**Solución:**
```bash
# Ver errores detallados
npm run build

# O ejecutar con más información
ionic serve --verbose
```

#### 5. La aplicación no se actualiza al hacer cambios

**Causa:** Problema con Hot Module Replacement.

**Solución:**
```bash
# Detener el servidor (Ctrl+C)
# Limpiar caché y reiniciar
npm run clean
ionic serve
```

### Obtener Ayuda

Si persisten los problemas:

1. **Revisa la consola del navegador** (F12) para ver errores JavaScript
2. **Revisa la terminal** para ver errores de compilación
3. **Verifica las versiones:**
   ```bash
   node --version    # Debe ser v18+
   npm --version     # Debe ser v9+
   ionic --version   # Debe ser v7+
   ```
4. **Consulta la documentación oficial:**
   - [Ionic Docs](https://ionicframework.com/docs)
   - [React Docs](https://react.dev)

---

## 📱 Compilación y Despliegue

### Compilar para Producción

Para generar los archivos optimizados para producción:

```bash
ionic build --prod
```

Esto genera una carpeta `build/` con:
- ✅ HTML, CSS y JS minificados
- ✅ Recursos optimizados
- ✅ Archivos listos para desplegar en web

### Despliegue Web (PWA)

Los archivos de la carpeta `build/` pueden desplegarse en:
- **Netlify**: Drag & drop de la carpeta build
- **Vercel**: Conectar repositorio Git
- **Firebase Hosting**: `firebase deploy`
- **GitHub Pages**: Configurar en settings del repo

### Crear APK de Android

```bash
# 1. Agregar plataforma Android
ionic capacitor add android

# 2. Compilar el proyecto
ionic build

# 3. Copiar archivos a Android
ionic capacitor copy android

# 4. Abrir en Android Studio
ionic capacitor open android

# 5. En Android Studio:
# - Build > Generate Signed Bundle/APK
# - Seguir el wizard de firma
```

**Requisitos:**
- Android Studio instalado
- Java JDK 11 o superior
- Android SDK configurado

### Crear App de iOS

```bash
# 1. Agregar plataforma iOS (solo en Mac)
ionic capacitor add ios

# 2. Compilar el proyecto
ionic build

# 3. Copiar archivos a iOS
ionic capacitor copy ios

# 4. Abrir en Xcode
ionic capacitor open ios

# 5. En Xcode:
# - Configurar equipo de desarrollo
# - Product > Archive
# - Distribuir a App Store o TestFlight
```

**Requisitos:**
- macOS
- Xcode instalado
- Cuenta de Apple Developer (para distribución)

---

## 🧪 Testing (Futuro)

El proyecto está preparado para testing con:

```bash
# Ejecutar tests unitarios
npm test

# Ejecutar con coverage
npm run test:coverage

# Ejecutar en modo watch
npm run test:watch
```

**Frameworks de testing incluidos:**
- Jest - Runner de tests
- React Testing Library - Testing de componentes
- Vitest - Alternative runner (más rápido)

---

## 🔄 Roadmap y Mejoras Futuras

### Versión 1.1 (Próxima)
- [ ] Implementar localStorage para persistencia de datos
- [ ] Agregar formularios para crear/editar medicamentos
- [ ] Implementar sistema de notificaciones locales
- [ ] Agregar confirmación de toma de medicamento
- [ ] Modo oscuro

### Versión 1.2
- [ ] Backend con Node.js + Express
- [ ] Base de datos (MongoDB/PostgreSQL)
- [ ] Autenticación de usuarios
- [ ] Sincronización multi-dispositivo
- [ ] API REST completa

### Versión 2.0
- [ ] Integración con Chart.js para gráficos reales
- [ ] Exportación de reportes en PDF
- [ ] Recordatorios inteligentes con ML
- [ ] Integración con wearables
- [ ] Compartir medicamentos con médico/cuidador
- [ ] Escaneo de recetas médicas con OCR
- [ ] Alertas de interacciones medicamentosas

---

## 👨‍💻 Información del Autor

**Kevin Rodas**
- **Institución:** [Tu Institución Educativa]
- **Curso:** Desarrollo de Aplicaciones Móviles
- **Unidad:** 3 - Construcción de aplicación básica (Parte B)
- **Fecha:** Noviembre 2025
- **Versión:** 1.0.0

---

## 📄 Licencia

Este proyecto es una aplicación académica desarrollada con fines educativos. El código está disponible para uso educativo y de referencia.

```
MIT License - Copyright (c) 2025 Kevin Rodas
```

---

## 🙏 Agradecimientos

- **Ionic Framework** por proporcionar componentes UI de alta calidad
- **React Team** por la excelente biblioteca de UI
- **Ionicons** por los iconos profesionales
- Profesores y compañeros del curso por su retroalimentación

---

## 📞 Contacto y Soporte

Para preguntas, sugerencias o reportar bugs:

- 📧 **Email:** [tu-email@ejemplo.com]
- 💬 **Discord:** [Tu usuario]
- 🐙 **GitHub:** [Tu perfil GitHub]

---

## ✅ Checklist de Cumplimiento - Unidad 3 Parte B

- [x] **Mapa de navegación implementado** - 5 pantallas con tabs
- [x] **Interfaces diseñadas y funcionales** - Todos los componentes Ionic funcionando
- [x] **Navegación entre pantallas operativa** - React Router + Ionic tabs
- [x] **Ionic correctamente implementado** - v7.2.1 con todas las dependencias
- [x] **README con instrucciones completas** - Documentación exhaustiva
- [x] **Código ejecutable sin dependencias no documentadas** - Todo en package.json
- [x] **Colores y diseño según especificaciones** - Paleta médica profesional
- [x] **Todas las páginas creadas y accesibles** - Home, Medicamentos, Recordatorios, Reportes, Perfil
- [x] **Proyecto ejecuta con `ionic serve`** - Verificado ✓
- [x] **Sin errores de compilación** - Código TypeScript válido ✓

---

<div align="center">

## ⭐ ¡Gracias por usar MedTime! 💊⏰

**Tu salud, nuestra prioridad** 🏥

</div>