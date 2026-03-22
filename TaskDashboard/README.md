# Task Dashboard — Senior Technical Test (React Native CLI)

## Contexto y Objetivo
Aplicación móvil de gestión de tareas colaborativas construida con una arquitectura **Offline-First**, componentes nativos en Kotlin, sincronización idempotente y Clean Architecture modular.

## Stack Tecnológico
- **Framework**: React Native CLI (v0.74+)
- **Lenguaje**: TypeScript (Strict Mode)
- **Local DB**: WatermelonDB (Reactiva)
- **Estado Global**: Zustand (UI) + Redux Toolkit (Dominio)
- **Navegación**: React Navigation v6 (Stack + Tabs)
- **API**: [DummyJSON Todos](https://dummyjson.com/todos)

## Arquitectura Offline-First
La aplicación sigue el principio de que la UI **nunca** lee directamente de la API. Todo el flujo de datos es:
`API -> SyncService -> WatermelonDB -> Observable -> UI`.

```mermaid
graph LR
    API[DummyJSON API] --> Sync[SyncService]
    Sync --> WDB[(WatermelonDB)]
    WDB --> Rep[Repositories]
    Rep --> Hook[useTasks Hook]
    Hook --> UI[Dashboard Screen]
```

## Requisitos del Entorno
- Node.js >= 18
- JDK 17
- Android SDK (API 26+)
- Variables: `ANDROID_HOME`, `JAVA_HOME`

## Instalación
```bash
npm install
npx react-native run-android
```

## Configuración de Aliases
El proyecto utiliza el alias `@/` para referenciar la carpeta `src/`. Esto está configurado en:
- `tsconfig.json` (para tipado y navegación en el IDE)
- `babel.config.js` (para resolución en runtime vía `babel-plugin-module-resolver`)
- `jest.config.js` (para resolución en pruebas unitarias)

## Estructura de Carpetas (Clean Architecture)
```text
src/
├── app/          # Navegación, Providers, Contexts (Theme/User)
├── core/         # Lógica pura: Database, Modelos, Repositorios, Sync
├── features/     # Módulos: Tasks (Store, Hooks, Screens, Components), Profile
├── native/       # Wrappers de módulos nativos
└── shared/       # API, Store global, Zustand, Tipos, Utils
```

## Módulos Nativos (Android - Kotlin)
### AvatarView
Componente circular nativo (`SimpleViewManager`) que transforma un string de nombre en iniciales y un color de fondo determinístico mediante hash.

### CameraModule
Bridge nativo (`ReactContextBaseJavaModule`) que gestiona la captura de fotos, guardándolas en el sandbox privado de la app y retornando URIs persistentes para WatermelonDB. Maneja permisos con feedback dinámico.

## Cobertura de Pruebas
Ejecutar con `npm test`:
- `TaskRepository.test.ts`: Validación de sincronización y deduplicación.
- `tasksSlice.test.ts`: Verificación de estados de carga y persistencia.
- `SyncService.test.ts`: Mocking de API y flujo de datos.

## Uso de IA (Documentación obligatoria)
- **Herramienta usada**: Claude (Anthropic) vía Antigravity AI.
- **Tareas delegadas**: Scaffolding inicial de carpetas, boilerplate de módulos nativos Kotlin, configuración base de WatermelonDB, estructura de pruebas unitarias y generación de tipos TypeScript.
- **Supervisión humana**: Diseño detallado de la arquitectura offline-first, corrección de rutas relativas en importaciones, validación manual del registro de packages en `MainApplication.kt`, y refinamiento de la lógica de filtrado reactivo.
- **Decisiones no delegadas**: Elección de WatermelonDB por su reactividad nativa, diseño del flujo de sincronización idempotente para evitar duplicados, y la segregación de responsabilidades entre Redux y Zustand.
