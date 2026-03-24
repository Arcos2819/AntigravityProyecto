# 📋 Task Dashboard — Documentación Completa

Aplicación móvil de gestión de tareas construida con **React Native CLI**, **TypeScript** y **WatermelonDB**. Arquitectura limpia, offline-first.

---

## 📖 Tabla de Contenido

1. [Tecnologías](#-tecnologías)
2. [Archivos de la Raíz (uno por uno)](#-archivos-de-la-raíz-uno-por-uno)
3. [Código Fuente - src/app/](#-srcapp--configuración-global)
4. [Código Fuente - src/core/](#-srccore--el-cerebro)
5. [Código Fuente - src/features/](#-srcfeatures--funcionalidades)
6. [Código Fuente - src/shared/](#-srcshared--herramientas-compartidas)
7. [Proyecto Nativo Android](#-proyecto-nativo-android)
8. [Módulos Nativos Kotlin](#-módulos-nativos-kotlin)
9. [Recursos Android (res/)](#-recursos-android-res)
10. [Pruebas (Tests)](#-pruebas-tests)
11. [Permisos](#-permisos)
12. [Iconos](#-iconos)
13. [Flujos de Datos](#-flujos-de-datos)
14. [Extensiones](#-extensiones-de-archivo)
15. [Comandos](#-comandos-útiles)

---

## 🛠 Tecnologías

| Tecnología | Versión | ¿Para qué? |
| :--- | :--- | :--- |
| React Native | 0.84.1 | Framework móvil |
| TypeScript | 5.8.3 | Tipado estático |
| WatermelonDB | 0.27.1 | Base de datos local SQLite |
| Redux Toolkit | 2.11.2 | Estado global (sincronización) |
| Zustand | 5.0.12 | Estado ligero (filtros, UI) |
| React Navigation | 7.x | Navegación (Stack + Tabs) |
| Hermes | Incluido | Motor JS optimizado |
| Gradle | 9.0.0 | Compilador Android |
| Kotlin | Incluido | Código nativo Android |

---

## 📄 Archivos de la Raíz (uno por uno)

### `index.js` — El punto de entrada absoluto
```javascript
import { AppRegistry } from 'react-native';  // ← Sistema de registro de React Native
import App from './App';                      // ← Importa el componente principal
import { name as appName } from './app.json'; // ← Lee el nombre "TaskDashboard" de app.json

AppRegistry.registerComponent(appName, () => App); // ← Le dice al sistema: "Carga App cuando abran la app"
```
→ Es el **primer archivo que se ejecuta**. Sin él, la app no arrancaría.

---

### `app.json` — El nombre interno
```json
{
  "name": "TaskDashboard",      // ← Nombre interno (usado por index.js)
  "displayName": "TaskDashboard" // ← Nombre que aparece en el cajón de apps
}
```
→ Este nombre debe coincidir con el `getMainComponentName()` de `MainActivity.kt`.

---

### `App.tsx` — El componente raíz (la cebolla)
Envuelve toda la app en 6 capas, cada una agrega una funcionalidad:
```
SafeAreaProvider            ← CAPA 1: Protege el contenido del notch/muesca del celular
  └── StoreProvider         ← CAPA 2: Activa Redux para que todos los componentes accedan al estado global
      └── DatabaseProvider  ← CAPA 3: Wrapper para WatermelonDB (preparado para lógica futura)
          └── ThemeProvider ← CAPA 4: Provee el tema claro/oscuro a toda la app
              └── UserProvider   ← CAPA 5: Provee la info del usuario logueado
                  └── NavigationContainer ← CAPA 6: Activa el sistema de navegación
                      └── Navigation      ← Las pantallas reales de la app
```
**¿Por qué tantas capas?** Cada "Provider" inyecta datos que cualquier componente hijo puede leer sin pasar props manualmente.

---

### `package.json` — La lista de compras
```json
"dependencies": {                              // ← VAN EN LA APP FINAL
  "@nozbe/watermelondb": "^0.27.1",           // Base de datos local
  "@react-navigation/bottom-tabs": "^7.15.5", // Pestañas inferiores
  "@react-navigation/native": "^7.1.33",      // Navegación base
  "@react-navigation/stack": "^7.8.5",        // Navegación en pila
  "@reduxjs/toolkit": "^2.11.2",              // Estado global Redux
  "react-native-gesture-handler": "^2.30.0",  // Gestos (swipe, drag)
  "react-native-safe-area-context": "^5.7.0", // Protección del notch
  "react-native-screens": "^4.24.0",          // Optimización de pantallas
  "zustand": "^5.0.12",                       // Estado ligero alternativo
},
"devDependencies": {                           // ← SOLO PARA DESARROLLO
  "@babel/core": "^7.25.2",                   // Transpilador de código
  "jest": "^29.6.3",                          // Framework de testing
  "typescript": "^5.8.3",                     // Compilador TypeScript
  "eslint": "^8.19.0",                        // Linter (detecta errores de estilo)
  "prettier": "2.8.8",                        // Formateador automático
}
```

---

### `babel.config.js` — El traductor
```javascript
module.exports = {
  presets: ['module:@react-native/babel-preset'],           // ← Reglas base de React Native
  plugins: [
    ['@babel/plugin-proposal-decorators', {legacy: true}],  // ← Habilita @field, @text de WatermelonDB
    ['@babel/plugin-proposal-class-properties', {loose: true}], // ← Soporte para propiedades de clase
  ],
};
```
→ Babel toma tu código moderno (TypeScript, decoradores) y lo traduce a JavaScript viejo que el celular pueda ejecutar.

---

### `metro.config.js` — El empaquetador
```javascript
const { getDefaultConfig, mergeConfig } = require('@react-native/metro-config');
const config = {};  // ← Configuración personalizada (vacía = usa valores por defecto)
module.exports = mergeConfig(getDefaultConfig(__dirname), config);
```
→ Metro toma TODOS tus archivos `.ts`/`.tsx` y los empaqueta en UN SOLO archivo JavaScript que el celular lee.

---

### `tsconfig.json` — Las reglas de TypeScript
```json
{
  "extends": "@react-native/typescript-config", // ← Hereda la config base de RN
  "compilerOptions": {
    "types": ["jest"],                 // ← Reconoce funciones de testing (describe, it, expect)
    "strict": true,                    // ← Modo estricto: más errores en compilación = menos bugs
    "experimentalDecorators": true,    // ← Permite @field, @text de WatermelonDB
    "baseUrl": ".",                    // ← Punto de referencia para importaciones
    "paths": { "@/*": ["src/*"] }     // ← Alias: @/core/... = src/core/...
  }
}
```

---

### `jest.config.js` — Configuración de pruebas
```javascript
module.exports = {
  preset: 'react-native', // ← Usa el preset de React Native para Jest
};
```
→ Configura Jest para que entienda JSX, TypeScript y módulos nativos al correr `npm test`.

---

### `.eslintrc.js` — El policía del código
```javascript
module.exports = {
  root: true,                  // ← Este es el archivo de configuración raíz (no busques más arriba)
  extends: '@react-native',    // ← Usa las reglas de estilo oficiales de React Native
};
```
→ ESLint revisa tu código y te avisa si hay errores de estilo o posibles bugs.

---

### `.prettierrc.js` — El formateador automático
```javascript
module.exports = {
  arrowParens: 'avoid',     // ← x => x  en vez de  (x) => x
  singleQuote: true,        // ← 'texto' en vez de "texto"
  trailingComma: 'all',     // ← [1, 2, 3,] ← coma al final
};
```
→ Prettier formatea tu código automáticamente al guardar (si tu editor lo soporta).

---

### `.gitignore` — Lo que NO sube a Git
Le dice a Git qué archivos ignorar al hacer commits:
- `node_modules/` → Las librerías (se reinstalan con `npm install`)
- `build/` → Los APKs y archivos compilados
- `.gradle/` → Caché de Gradle
- `*.keystore` → Llaves de firma (excepto `debug.keystore`)
- `coverage/` → Reportes de pruebas

---

### `Gemfile` — Dependencias de Ruby (solo iOS)
```ruby
gem 'cocoapods', '>= 1.13'  # ← Gestor de dependencias nativas de iOS
```
→ Solo se usa para proyectos de iOS. En Android no tiene efecto.

---

### `generate_icons.js` — Script generador de iconos
Script que toma una imagen (`logoapp.jpg`) y genera los iconos en todas las resoluciones:
1. **Elimina el fondo blanco** → Convierte píxeles blancos (RGB > 220) a transparentes.
2. **Redimensiona** la imagen a 5 tamaños: 48px, 72px, 96px, 144px, 192px.
3. **Guarda** cada versión en su carpeta `mipmap-*` correspondiente.
- Requiere la librería `sharp` (`npm install sharp`).

---

### `logo_transparent.png` — Logo procesado
La imagen del logo con fondo transparente, generada por `generate_icons.js`.

---

## 💻 `src/app/` — Configuración Global

### `Navigation.tsx` — El mapa de pantallas
```tsx
const Stack = createStackNavigator();  // ← Crea un navegador tipo "pila" (push/pop)
const Tab = createBottomTabNavigator(); // ← Crea pestañas en la parte inferior

// Pila de pantallas dentro de la pestaña "Tareas"
const TasksStack = () => (
  <Stack.Navigator>
    <Stack.Screen name="Dashboard" component={DashboardScreen} />  // ← Pantalla principal
    <Stack.Screen name="TaskDetail" component={TaskDetailScreen} /> // ← Detalle de tarea
  </Stack.Navigator>
);

// Las pestañas principales (solo una por ahora)
const Navigation = () => (
  <Tab.Navigator>
    <Tab.Screen name="Tareas" component={TasksStack} /> // ← Pestaña "Tareas"
    {/* Aquí puedes agregar más pestañas */}
  </Tab.Navigator>
);
```

---

### `providers/StoreProvider.tsx`
```tsx
import { store } from '../../shared/store/store'; // ← Importa el store central de Redux
export const StoreProvider = ({ children }) => (
  <Provider store={store}>{children}</Provider>     // ← Envuelve la app con Redux
);
```
→ **Conexión:** `shared/store/store.ts` → aquí → `App.tsx`.

---

### `providers/DatabaseProvider.tsx`
```tsx
export const DatabaseProvider = ({ children }) => <>{children}</>; // ← Wrapper vacío por ahora
```
→ Existe como punto de extensión futuro (para cleanup de DB, por ejemplo).

---

### `providers/ThemeContext.tsx`
```tsx
const deviceTheme = useColorScheme();  // ← Detecta si el cel está en modo oscuro
const [theme, setTheme] = useState(deviceTheme === 'dark' ? 'dark' : 'light');
const toggleTheme = () => setTheme(prev => prev === 'light' ? 'dark' : 'light');
```
→ **Expone:** `useTheme()` → devuelve `{ theme, toggleTheme }`.
→ **Se usa desde:** Cualquier componente que necesite saber si está en modo claro u oscuro.

---

### `providers/UserContext.tsx`
```tsx
const [user, setUser] = useState({ name: 'Santiago Lopez' }); // ← Usuario inicial hardcodeado
```
→ **Expone:** `useUser()` → devuelve `{ user, setUser }`.
→ **Se usa desde:** `DashboardScreen.tsx` para mostrar el nombre en el header y en el `AvatarView`.

---

## 🧠 `src/core/` — El Cerebro

### `database/schema.ts` — Las tablas de la base de datos
```typescript
// TABLA 1: tasks (Tareas)
{ name: 'remote_id', type: 'string', isIndexed: true },  // ← ID que viene de la API (indexado para búsqueda rápida)
{ name: 'title', type: 'string' },                        // ← Título de la tarea
{ name: 'completed', type: 'boolean' },                    // ← ¿Está completada?
{ name: 'user_id', type: 'number' },                      // ← ID del usuario asignado
{ name: 'attachment_uri', type: 'string', isOptional: true }, // ← Ruta de la foto adjunta (opcional)
{ name: 'created_at', type: 'number' },                   // ← Timestamp de creación
{ name: 'updated_at', type: 'number' },                   // ← Timestamp de última modificación

// TABLA 2: task_attachments (Fotos adjuntas)
{ name: 'task_id', type: 'string', isIndexed: true },     // ← ID de la tarea padre
{ name: 'uri', type: 'string' },                          // ← Ruta del archivo de imagen
{ name: 'file_name', type: 'string', isOptional: true },  // ← Nombre del archivo (opcional)
{ name: 'created_at', type: 'number' },                   // ← Timestamp de creación
```

---

### `database/migrations.ts` — Migraciones
```typescript
export const migrations = schemaMigrations({ migrations: [] }); // ← Vacío: no hay cambios de esquema todavía
```
→ Cuando modifiques el `schema.ts`, debes agregar una migración aquí para que los usuarios existentes no pierdan datos.

---

### `database/index.ts` — La conexión principal
```typescript
const adapter = new SQLiteAdapter({ schema, migrations }); // ← Crea el puente JS ↔ SQLite
export const database = new Database({
  adapter,
  modelClasses: [Task, TaskAttachment], // ← Registra los 2 modelos
});
```
→ Este `database` es importado por TODOS los repositorios. Es la conexión única y central.

---

### `models/Task.ts` — ¿Qué es una Tarea?
```typescript
export default class Task extends Model {
  static table = 'tasks';                  // ← Nombre de la tabla en SQLite
  static associations = {
    task_attachments: { type: 'has_many', foreignKey: 'task_id' }, // ← Una tarea tiene muchos adjuntos
  };

  @text('remote_id') remoteId!: string;    // ← Decorador: vincula la propiedad con la columna de la DB
  @text('title') title!: string;
  @field('completed') completed!: boolean;
  @field('user_id') userId!: number;
  @text('attachment_uri') attachmentUri?: string;  // ← ? = puede ser null
  @children('task_attachments') attachments!: any; // ← Relación: obtiene los adjuntos automáticamente

  @action async toggleCompleted() {         // ← Método para marcar/desmarcar
    await this.update(task => {
      task.completed = !task.completed;      // ← Invierte el valor
      task.updatedAt = Date.now();           // ← Actualiza el timestamp
    });
  }

  @action async attachPhoto(uri: string) {  // ← Método para adjuntar foto
    await this.update(task => {
      task.attachmentUri = uri;
      task.updatedAt = Date.now();
    });
  }
}
```

---

### `models/TaskAttachment.ts` — ¿Qué es un Adjunto?
```typescript
export default class TaskAttachment extends Model {
  static table = 'task_attachments';
  static associations = {
    tasks: { type: 'belongs_to', key: 'task_id' }, // ← Un adjunto pertenece a una tarea
  };

  @text('task_id') taskId!: string;
  @text('uri') uri!: string;               // ← Ruta de la imagen en el celular
  @text('file_name') fileName?: string;
  @relation('tasks', 'task_id') task!: any; // ← Acceso directo a la tarea padre
}
```

---

### `repositories/TaskRepository.ts` — Las operaciones de la DB
```typescript
export class TaskRepository {
  private collection = database.get<Task>('tasks'); // ← Referencia a la colección "tasks"

  // 1. Obtener TODAS las tareas
  async getAllTasks() { return this.collection.query().fetch(); }

  // 2. OBSERVAR tareas en tiempo real (con filtro)
  async observeTasks(filter) {
    let query = this.collection.query();
    if (filter === 'completed') query = query.extend(Q.where('completed', true));
    if (filter === 'pending') query = query.extend(Q.where('completed', false));
    return query.observe(); // ← Devuelve un Observable: se actualiza automáticamente
  }

  // 3. Buscar por ID remoto (de la API)
  async findByRemoteId(remoteId) { ... }

  // 4. GUARDAR datos de la API en la DB local (el corazón de la sincronización)
  async createOrUpdateFromApi(apiTasks) {
    await database.write(async () => {
      for (const apiTask of apiTasks) {
        const existing = await this.findByRemoteId(apiTask.id.toString());
        if (existing) { /* ACTUALIZAR */ }
        else { /* CREAR NUEVO */ }
      }
      await database.batch(...creates, ...updates); // ← Ejecuta todo de golpe (eficiente)
    });
  }

  // 5. Cambiar estado completado/pendiente
  async toggleTask(id) { ... }

  // 6. Adjuntar foto
  async updateAttachment(id, uri) { ... }
}
export const taskRepository = new TaskRepository(); // ← Instancia única (Singleton)
```

---

### `repositories/AttachmentRepository.ts`
```typescript
export class AttachmentRepository {
  async createAttachment(taskId, uri, fileName?) { ... } // ← Crea un adjunto nuevo
  async getAttachmentsForTask(taskId) { ... }            // ← Obtiene adjuntos de una tarea
}
export const attachmentRepository = new AttachmentRepository();
```

---

### `sync/SyncService.ts` — El orquestador
```typescript
export class SyncService {
  static async syncTasks() {
    const response = await todosApi.getTodos();              // ← PASO 1: Llama a internet
    await taskRepository.createOrUpdateFromApi(response.todos); // ← PASO 2: Guarda en DB local
    return { success: true, timestamp: Date.now() };
  }
}
```
→ **Flujo:** `todosApi` (internet) → `TaskRepository` (base de datos local).

---

## 🎯 `src/features/` — Funcionalidades

### `tasks/screens/DashboardScreen.tsx` — La pantalla principal
```tsx
const DashboardScreen = () => {
  const tasks = useTasks();                     // ← Hook: obtiene tareas de la DB en tiempo real
  const { syncStatus, startSync } = useSync();  // ← Hook: controla la sincronización
  const { user } = useUser();                   // ← Context: info del usuario

  useEffect(() => { startSync(); }, []);        // ← Al abrir la app, sincroniza automáticamente

  return (
    <SafeAreaView>
      {/* HEADER */}
      <Text>Hola,</Text>
      <Text>Mis Tareas</Text>
      <AvatarView name={user.name} />           {/* ← Componente nativo: muestra iniciales */}

      {/* FILTROS */}
      <FilterTabs />                            {/* ← Todas / Completadas / Pendientes */}

      {/* LISTA DE TAREAS */}
      <FlatList
        data={tasks}
        renderItem={({ item }) => <TaskItem task={item} />}
        refreshControl={<RefreshControl onRefresh={startSync} />}  {/* ← Pull-to-refresh */}
      />

      {/* BARRA DE ESTADO */}
      <SyncStatusBar />                         {/* ← "Última sincronización: 11:48" */}
    </SafeAreaView>
  );
};
```

---

### `tasks/screens/TaskDetailScreen.tsx` — Detalle (placeholder)
```tsx
const TaskDetailScreen = () => (
  <View><Text>Detalle de la Tarea</Text></View> // ← Pantalla vacía, lista para implementar
);
```

---

### `tasks/components/TaskItem.tsx` — La tarjeta de cada tarea
```tsx
const TaskItem = ({ task }) => {
  const handleToggle = () => task.toggleCompleted();     // ← Marca/desmarca directo en la DB

  const handleAttachPhoto = async () => {
    const result = await takePicture();                  // ← Abre la cámara nativa
    if (result?.uri) await task.attachPhoto(result.uri);  // ← Guarda la foto en la DB
  };

  return (
    <View>
      <Switch value={task.completed} onValueChange={handleToggle} />  {/* Toggle */}
      <Text style={task.completed && {textDecorationLine: 'line-through'}}> {/* Tachado si completada */}
        {task.title}
      </Text>
      <TouchableOpacity onPress={handleAttachPhoto}>
        {task.attachmentUri ? <Image source={{uri: task.attachmentUri}} /> : <Text>📷</Text>}
      </TouchableOpacity>
    </View>
  );
};

// MAGIA: withObservables hace que el componente se actualice AUTOMÁTICAMENTE
// cuando los datos de la tarea cambian en la DB (sin necesidad de setState)
export default withObservables(['task'], ({ task }) => ({
  task: task.observe(),
}))(TaskItem);
```

---

### `tasks/components/FilterTabs.tsx` — Las pestañas de filtro
```tsx
const FilterTabs = () => {
  const { filter, setFilter } = useFilterStore(); // ← Lee/escribe en Zustand

  const tabs = [
    { label: 'Todas', value: 'all' },
    { label: 'Completadas', value: 'completed' },
    { label: 'Pendientes', value: 'pending' },
  ];
  // Renderiza 3 botones. El activo tiene fondo azul (#2196F3).
};
```

---

### `tasks/components/SyncStatusBar.tsx` — Barra de estado
```tsx
const SyncStatusBar = () => {
  const syncStatus = useSelector(selectSyncStatus);   // ← Lee de Redux
  const lastSyncAt = useSelector(selectLastSyncAt);   // ← Lee de Redux

  // Muestra según el estado:
  // 'loading'   → "Sincronizando..."
  // 'failed'    → "Error de sincronización" (fondo rojo)
  // 'succeeded' → "Última sincronización: 11:48:03"
};
```

---

### `tasks/hooks/useTasks.ts` — Hook reactivo
```tsx
export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const filter = useFilterStore(state => state.filter); // ← Lee el filtro de Zustand

  useEffect(() => {
    const observable = await taskRepository.observeTasks(filter); // ← Observa la DB
    subscription = observable.subscribe(newTasks => setTasks(newTasks)); // ← Actualiza al cambiar
    return () => subscription.unsubscribe(); // ← Limpia al desmontar
  }, [filter]); // ← Se re-ejecuta cuando cambia el filtro

  return tasks;
};
```
→ **Conexión:** Zustand (`filter`) → Repository → DB → este hook → DashboardScreen.

---

### `tasks/hooks/useSync.ts` — Hook de sincronización
```tsx
export const useSync = () => {
  const dispatch = useDispatch<AppDispatch>();
  const setRefreshing = useFilterStore(s => s.setRefreshing);

  const startSync = async () => {
    setRefreshing(true);                    // ← Activa indicador visual
    await dispatch(fetchAndSyncTasks());     // ← Ejecuta la acción de Redux
    setRefreshing(false);                   // ← Desactiva indicador
  };
  return { syncStatus, startSync };
};
```

---

### `tasks/store/tasksSlice.ts` — Estado Redux
```tsx
export const fetchAndSyncTasks = createAsyncThunk('tasks/fetchAndSync', async () => {
  const response = await todosApi.getTodos();              // ← 1. Llama a la API
  await taskRepository.createOrUpdateFromApi(response.todos); // ← 2. Guarda en DB
  return Date.now();                                       // ← 3. Devuelve timestamp
});

// Estados posibles: 'idle' → 'loading' → 'succeeded' o 'failed'
```

---

### `tasks/store/tasksSelectors.ts` — Extractores de datos
```tsx
export const selectSyncStatus = (state) => state.tasks.syncStatus;  // ← 'idle'|'loading'|'succeeded'|'failed'
export const selectLastSyncAt = (state) => state.tasks.lastSyncAt;  // ← timestamp o null
export const selectSyncError = (state) => state.tasks.error;        // ← string o null
```

---

### `profile/components/AvatarView/AvatarView.tsx` — Componente nativo
```tsx
const AvatarView = requireNativeComponent<AvatarViewProps>('AvatarView');
// ← requireNativeComponent busca una vista nativa registrada con el nombre "AvatarView"
// ← Esa vista está escrita en Kotlin en android/.../native/AvatarView.kt
```
→ Props que acepta: `name` (string) y `style` (ViewStyle).

---

## 🔧 `src/shared/` — Herramientas Compartidas

### `api/todosApi.ts` — El cliente de API
```tsx
const BASE_URL = 'https://dummyjson.com';  // ← API de pruebas gratuita

export const todosApi = {
  getTodos: async (limit = 30, skip = 0) => {
    const response = await fetch(`${BASE_URL}/todos?limit=${limit}&skip=${skip}`);
    if (!response.ok) throw new Error('Failed to fetch todos');
    return response.json(); // ← Devuelve { todos: [...], total, skip, limit }
  },
};
```
→ **Quién lo llama:** `tasksSlice.ts` y `SyncService.ts`.

---

### `native/CameraModule.ts` — Puente a la cámara
```tsx
const { CameraModule } = NativeModules; // ← Accede al módulo de Kotlin

export const takePicture = (): Promise<PhotoResult | null> => {
  if (!CameraModule) return Promise.reject('CameraModule not found');
  return CameraModule.takePicture(); // ← Llama al método nativo de Kotlin
};
```
→ **Conexión nativa:** Este archivo → `NativeModules` → `CameraModule.kt` (Kotlin).

---

### `store/store.ts` — El almacén central de Redux
```tsx
export const store = configureStore({
  reducer: { tasks: tasksReducer },              // ← Solo un reducer por ahora
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({ serializableCheck: false }), // ← Desactivado para WatermelonDB
});
export type RootState = ReturnType<typeof store.getState>;  // ← Tipo del estado completo
export type AppDispatch = typeof store.dispatch;            // ← Tipo del dispatch
```

---

### `zustand/useFilterStore.ts` — Estado ligero
```tsx
export const useFilterStore = create<FilterState>((set) => ({
  filter: 'all',            // ← Filtro inicial: mostrar todas las tareas
  isRefreshing: false,      // ← ¿Está refrescando?
  setFilter: (filter) => set({ filter }),            // ← Cambia el filtro
  setRefreshing: (isRefreshing) => set({ isRefreshing }), // ← Cambia el estado de refresh
}));
```
→ **Quién lo usa:** `FilterTabs.tsx` (escribe), `useTasks.ts` (lee), `useSync.ts` (escribe).

---

### `types/Api.types.ts` — Tipos de la API
```tsx
export interface ApiTodo {
  id: number;        // ← ID del todo en el servidor
  todo: string;      // ← Texto de la tarea
  completed: boolean; // ← ¿Completada?
  userId: number;    // ← ID del usuario asignado
}
export interface ApiResponse {
  todos: ApiTodo[];  // ← Array de tareas
  total: number;     // ← Total de tareas existentes
  skip: number;      // ← Cuántas se saltó (paginación)
  limit: number;     // ← Cuántas devolvió
}
```

---

### `types/Task.types.ts` — Tipos internos
```tsx
export type FilterType = 'all' | 'completed' | 'pending'; // ← Los 3 filtros posibles
export interface PhotoResult {
  uri: string;         // ← Ruta del archivo de imagen
  fileName?: string;   // ← Nombre del archivo (opcional)
  width?: number;      // ← Ancho en píxeles
  height?: number;     // ← Alto en píxeles
  size?: number;       // ← Tamaño en bytes
}
```

---

## 📱 Proyecto Nativo Android

### `android/settings.gradle`
```gradle
rootProject.name = 'TaskDashboard'  // ← Nombre del proyecto Android
include ':app'                      // ← Incluye el módulo principal
```
→ También habilita el autoenlace de librerías nativas de React Native.

---

### `android/gradle.properties`
```properties
reactNativeArchitectures=armeabi-v7a,arm64-v8a,x86,x86_64  // ← 4 arquitecturas soportadas
newArchEnabled=true   // ← Nueva arquitectura de RN (Fabric + TurboModules)
hermesEnabled=true    // ← Motor Hermes activado (más rápido que JSC)
edgeToEdgeEnabled=false  // ← No dibuja detrás de la barra de estado
```

---

### `android/app/build.gradle`
```gradle
def enableProguardInReleaseBuilds = true   // ← Minifica el código Java en release
def enableSeparateBuildPerCPUArchitecture = true  // ← Un APK por arquitectura

android {
  namespace "com.taskdashboard"   // ← Identificador único de la app
  defaultConfig {
    applicationId "com.taskdashboard"
    versionCode 1                 // ← Número de versión interno (incrementar para actualizaciones)
    versionName "1.0"             // ← Versión visible al usuario
  }
  splits { abi { ... } }         // ← Divide el APK por tipo de procesador
  signingConfigs {
    debug { storeFile file('debug.keystore') }  // ← Firma con llave de debug
  }
}
```

---

### `android/app/src/main/AndroidManifest.xml` — La identidad
```xml
<!-- PERMISOS -->
<uses-permission android:name="android.permission.INTERNET" />           <!-- Red -->
<uses-permission android:name="android.permission.CAMERA" />             <!-- Cámara -->
<uses-permission android:name="android.permission.WRITE_EXTERNAL_STORAGE" /> <!-- Archivos -->

<application
  android:name=".MainApplication"          <!-- Clase que arranca React Native -->
  android:label="@string/app_name"         <!-- Nombre: "TaskDashboard" (de strings.xml) -->
  android:icon="@mipmap/ic_launcher"       <!-- ÍCONO: busca en res/mipmap-*/ic_launcher.png -->
  android:roundIcon="@mipmap/ic_launcher_round"  <!-- ÍCONO REDONDO -->
  android:theme="@style/AppTheme">         <!-- Tema visual (de styles.xml) -->

  <provider android:name="FileProvider">   <!-- Permite compartir fotos con la cámara -->
  <activity android:name=".MainActivity">  <!-- La pantalla única donde vive React Native -->
    <intent-filter>                         <!-- Registra la app en el launcher -->
```

---

## ⚙ Módulos Nativos Kotlin

### `native/MainActivity.kt` — La actividad principal
```kotlin
class MainActivity : ReactActivity() {
  override fun getMainComponentName(): String = "TaskDashboard"
  // ← Este nombre DEBE coincidir con el de app.json y con AppRegistry.registerComponent en index.js
}
```

---

### `native/MainApplication.kt` — El arranque de React Native
```kotlin
class MainApplication : Application(), ReactApplication {
  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList = PackageList(this).packages.apply {
        add(com.taskdashboard.native.AvatarViewPackage())  // ← Registra AvatarView nativo
        add(com.taskdashboard.native.CameraModulePackage()) // ← Registra CameraModule nativo
      },
    )
  }
}
```
→ **AQUÍ se registran los módulos nativos.** Si creas uno nuevo, debes agregarlo aquí.

---

### `native/AvatarView.kt` — La vista nativa del avatar
```kotlin
class AvatarView(context: Context) : View(context) {
  var name: String = ""  // ← Cuando cambia, recalcula iniciales y color

  override fun onDraw(canvas: Canvas) {
    // 1. Dibuja un CÍRCULO de color (generado del nombre)
    canvas.drawCircle(centerX, centerY, radius, paint)
    // 2. Dibuja las INICIALES centradas (ej: "SL" para "Santiago Lopez")
    canvas.drawText(initials, centerX, baseline, textPaint)
  }

  private fun extractInitials(name: String): String {
    // "Santiago Lopez" → ["Santiago", "Lopez"] → ['S', 'L'] → "SL"
  }

  private fun generateColorFromName(name: String): Int {
    // Genera un color RGB único basado en el hash del nombre
  }
}
```

---

### `native/AvatarViewManager.kt` — El puente React → AvatarView
```kotlin
class AvatarViewManager : SimpleViewManager<AvatarView>() {
  override fun getName() = "AvatarView"  // ← Nombre que usa requireNativeComponent en JS

  @ReactProp(name = "name")              // ← Recibe la prop "name" desde JavaScript
  fun setName(view: AvatarView, name: String?) {
    view.name = name ?: ""               // ← La pasa al AvatarView nativo
  }
}
```

---

### `native/AvatarViewPackage.kt` — El empaquetador
```kotlin
class AvatarViewPackage : ReactPackage {
  override fun createViewManagers(...) = listOf(AvatarViewManager()) // ← Registra el ViewManager
  override fun createNativeModules(...) = emptyList()                // ← No tiene módulos nativos
}
```

---

### `native/CameraModule.kt` — Módulo de cámara nativo
```kotlin
class CameraModule(private val reactContext: ReactApplicationContext) :
  ReactContextBaseJavaModule(reactContext), ActivityEventListener {

  override fun getName() = "CameraModule"  // ← Nombre accesible desde JS

  @ReactMethod
  fun takePicture(promise: Promise) {
    // 1. Verifica que hay una actividad activa
    // 2. Verifica permiso de CAMERA (si no lo tiene, lo pide)
    // 3. Crea un archivo temporal para la foto (task_photo_YYYYMMDD_HHMMSS.jpg)
    // 4. Abre la cámara del sistema con Intent
    // 5. Cuando el usuario toma la foto, onActivityResult recibe el resultado
    // 6. Devuelve { uri: "file:///path/to/photo.jpg" } a JavaScript
  }

  private fun createImageFile(): File {
    // Crea archivo en: /Android/data/com.taskdashboard/files/Pictures/task_photo_*.jpg
  }

  override fun onActivityResult(activity, requestCode, resultCode, data) {
    if (resultCode == RESULT_OK) promise.resolve(map with uri)      // ← Foto tomada
    if (resultCode == RESULT_CANCELED) promise.resolve(null)         // ← Usuario canceló
  }
}
```

---

### `native/CameraModulePackage.kt` — El empaquetador
```kotlin
class CameraModulePackage : ReactPackage {
  override fun createNativeModules(...) = listOf(CameraModule(reactContext)) // ← Registra el módulo
  override fun createViewManagers(...) = emptyList()                         // ← No tiene vistas
}
```

---

## 🎨 Recursos Android (`res/`)

### `res/values/strings.xml` — Textos
```xml
<string name="app_name">TaskDashboard</string>  <!-- Nombre que aparece debajo del ícono -->
```

---

### `res/values/styles.xml` — Tema visual
```xml
<style name="AppTheme" parent="Theme.AppCompat.DayNight.NoActionBar">
  <!-- DayNight = soporta modo claro y oscuro -->
  <!-- NoActionBar = sin barra de título nativa (React Native maneja la suya) -->
  <item name="android:editTextBackground">@drawable/rn_edit_text_material</item>
</style>
```

---

### `res/xml/file_paths.xml` — Rutas del FileProvider
```xml
<external-files-path name="pictures" path="Pictures/" />
<!-- Le dice al FileProvider: "Puedes compartir archivos de la carpeta Pictures/" -->
<!-- Esto es necesario para que la cámara pueda guardar fotos -->
```

---

### `res/drawable/rn_edit_text_material.xml`
→ Fix de un bug de React Native con los campos de texto en Android. Define el estilo del borde inferior de los `<TextInput>`.

---

### `res/mipmap-*/` — Los iconos (5 tamaños)
| Carpeta | Tamaño | Densidad | Dispositivos |
| :--- | :--- | :--- | :--- |
| `mipmap-mdpi` | 48×48 px | 1x | Pantallas básicas |
| `mipmap-hdpi` | 72×72 px | 1.5x | Pantallas medianas |
| `mipmap-xhdpi` | 96×96 px | 2x | Pantallas HD |
| `mipmap-xxhdpi` | 144×144 px | 3x | Pantallas Full HD |
| `mipmap-xxxhdpi` | 192×192 px | 4x | Pantallas 4K / flagship |

Cada carpeta contiene:
- `ic_launcher.png` → Ícono cuadrado
- `ic_launcher_round.png` → Ícono redondo (Samsung, Pixel)

---

## 🧪 Pruebas (Tests)

### `__tests__/App.test.tsx` — Test del componente raíz
```tsx
test('renders correctly', async () => {
  await ReactTestRenderer.act(() => {
    ReactTestRenderer.create(<App />);  // ← Verifica que la app renderiza sin errores
  });
});
```

---

### `tests/TaskRepository.test.ts` — Test del repositorio
```tsx
describe('TaskRepository', () => {
  it('should save tasks from API response to WatermelonDB', async () => { /* ... */ });
  it('should update task completed field', async () => { /* ... */ });
  it('should not duplicate tasks on re-sync', async () => { /* ... */ }); // ← Idempotencia
});
```

---

### `tests/tasksSlice.test.ts` — Test del estado Redux
```tsx
it('should set syncStatus to loading on pending', () => {
  const state = tasksReducer(initialState, { type: fetchAndSyncTasks.pending.type });
  expect(state.syncStatus).toBe('loading'); // ← Verifica que el estado cambia a 'loading'
});

it('should populate sync info on fulfilled', () => {
  const state = tasksReducer(initialState, { type: fetchAndSyncTasks.fulfilled.type, payload: timestamp });
  expect(state.syncStatus).toBe('succeeded');  // ← Verifica éxito
  expect(state.lastSyncAt).toBe(timestamp);    // ← Verifica timestamp guardado
});
```

---

### `tests/SyncService.test.ts` — Test del servicio de sincronización
```tsx
describe('SyncService', () => {
  it('should fetch from dummyjson and delegate to repository', async () => { /* ... */ });
  it('should handle network error gracefully', async () => { /* ... */ });
});
```

---

## 🔐 Permisos (Mapa completo)

| Permiso | Archivo que lo declara | ¿Quién lo usa en JS? | ¿Quién lo usa en Kotlin? | ¿Para qué? |
| :--- | :--- | :--- | :--- | :--- |
| `INTERNET` | `AndroidManifest.xml:3` | `todosApi.ts` | — | Llamar a la API |
| `CAMERA` | `AndroidManifest.xml:4` | `CameraModule.ts` | `CameraModule.kt:44` | Abrir la cámara |
| `WRITE_EXTERNAL_STORAGE` | `AndroidManifest.xml:5` | — | `CameraModule.kt:74` | Guardar fotos |

---

## 🖼 Iconos (Mapa completo)

| Paso | Archivo | Descripción |
| :--- | :--- | :--- |
| 1. Imagen original | `logoapp.jpg` (raíz) | La imagen fuente del logo |
| 2. Script | `generate_icons.js` | Elimina fondo y genera 5 tamaños |
| 3. Resultado | `logo_transparent.png` | Logo sin fondo |
| 4. Iconos generados | `res/mipmap-*/ic_launcher.png` | Los 5 tamaños de ícono |
| 5. Llamada | `AndroidManifest.xml:10` | `android:icon="@mipmap/ic_launcher"` |
| 6. Resolución | Android OS | Android elige el tamaño correcto según la pantalla |

---

## 🔄 Flujos de Datos

### Flujo 1: Sincronización (API → Pantalla)
```
[1] DashboardScreen.useEffect()     → startSync()
[2] useSync.ts                      → dispatch(fetchAndSyncTasks())
[3] tasksSlice.ts                   → todosApi.getTodos()
[4] todosApi.ts                     → fetch('https://dummyjson.com/todos')
[5] Internet                        → { todos: [...30 tareas...] }
[6] tasksSlice.ts                   → taskRepository.createOrUpdateFromApi(todos)
[7] TaskRepository.ts               → database.write() → INSERT/UPDATE en SQLite
[8] useTasks.ts (observable)        → Detecta cambios en la DB automáticamente
[9] DashboardScreen                 → Re-renderiza la FlatList con los nuevos datos
```

### Flujo 2: Cámara (Botón → Foto → DB)
```
[1] TaskItem.tsx                    → handleAttachPhoto()
[2] CameraModule.ts (JS)           → NativeModules.CameraModule.takePicture()
[3] CameraModule.kt (Kotlin)       → Verifica permiso CAMERA
[4] CameraModule.kt                → Crea archivo temporal .jpg
[5] CameraModule.kt                → Abre Intent de la cámara del sistema
[6] Usuario                        → Toma la foto
[7] CameraModule.kt                → onActivityResult() → promise.resolve({ uri })
[8] TaskItem.tsx                    → task.attachPhoto(uri)
[9] Task.ts (modelo)               → this.update() → Guarda el URI en la DB
[10] withObservables                → TaskItem se re-renderiza mostrando la miniatura
```

### Flujo 3: Filtrado (Tab → DB → Lista)
```
[1] FilterTabs.tsx                  → setFilter('pending')
[2] useFilterStore.ts (Zustand)     → filter = 'pending'
[3] useTasks.ts                     → useEffect detecta cambio de filter
[4] TaskRepository.ts               → query.extend(Q.where('completed', false))
[5] WatermelonDB                    → SELECT * FROM tasks WHERE completed = 0
[6] useTasks.ts                     → observable.subscribe() → setTasks(nuevasTareas)
[7] DashboardScreen                 → FlatList muestra solo tareas pendientes
```

### Flujo 4: Toggle (Marcar tarea como completada)
```
[1] TaskItem.tsx                    → Switch.onValueChange → handleToggle()
[2] Task.ts (modelo)               → task.toggleCompleted()
[3] Task.ts                        → this.update(t => t.completed = !t.completed)
[4] WatermelonDB                   → UPDATE tasks SET completed = 1 WHERE id = '...'
[5] withObservables                → TaskItem se re-renderiza (texto tachado)
[6] useTasks.ts (si hay filtro)    → La tarea desaparece de "Pendientes" automáticamente
```

---

## 📎 Extensiones de Archivo

| Extensión | Nombre | ¿Dónde? | ¿Qué hace? |
| :--- | :--- | :--- | :--- |
| `.tsx` | React + TypeScript | `src/` | Componentes visuales con tipado |
| `.ts` | TypeScript | `src/` | Lógica pura, modelos, servicios |
| `.js` | JavaScript | Raíz | Configuración (babel, metro, jest) |
| `.json` | JSON | Raíz | Datos de configuración |
| `.xml` | XML | `android/res/` | Permisos, nombres, estilos, iconos |
| `.gradle` | Gradle Script | `android/` | Compilación del proyecto Android |
| `.properties` | Properties | `android/` | Variables de entorno de Gradle |
| `.kt` | Kotlin | `android/java/` | Código nativo de Android |
| `.png` | Imagen | `android/res/mipmap-*` | Iconos de la app |
| `.jpg` | Imagen | Raíz | Logo original |

---

## 🚀 Comandos Útiles

```bash
# Instalar todas las dependencias
npm install

# Iniciar Metro (el servidor de desarrollo)
npm start

# Compilar y ejecutar en el emulador Android
npx react-native run-android

# Generar APK de debug (para probar)
cd android && .\gradlew assembleDebug

# Generar APK de release (optimizado, para distribuir)
cd android && .\gradlew assembleRelease

# Ejecutar pruebas unitarias
npm test

# Conectar emulador al servidor de desarrollo
adb reverse tcp:8081 tcp:8081

# Generar iconos desde el logo
node generate_icons.js

# Limpiar caché de compilación
cd android && .\gradlew clean
```

### Ubicación de los APKs:
- **Debug:** `android/app/build/outputs/apk/debug/`
- **Release:** `android/app/build/outputs/apk/release/`
  - `app-arm64-v8a-release.apk` → Celulares modernos (~19 MB)
  - `app-armeabi-v7a-release.apk` → Celulares antiguos (~15 MB)
  - `app-x86_64-release.apk` → Emuladores (~19 MB)
