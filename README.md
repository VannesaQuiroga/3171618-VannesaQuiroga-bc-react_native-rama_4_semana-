#  Sistema de Reportes - Seguridad Privada

Este proyecto es una aplicación móvil desarrollada con **React Native** y **Expo** para la gestión y monitoreo de incidentes de seguridad. La aplicación permite visualizar reportes detallados y gestionar incidentes prioritarios utilizando un flujo de navegación moderno y un estado global eficiente.

##  Características principales
*   **Panel de Control (Home):** Lista dinámica de incidentes con indicadores de severidad (Alta, Media, Baja) basados en el archivo de datos centralizado.
*   **Detalle del Incidente:** Pantalla completa que muestra el folio, nombre del reporte, ubicación exacta, fecha/hora (timestamp) y una descripción detallada del suceso.
*   **Estado Global:** Implementación de **Zustand** para gestionar la lógica de incidentes guardados y monitoreo prioritario.
*   **Navegación:** Uso de Stack Navigation para permitir el desplazamiento fluido entre el listado y los detalles.

##  Tecnologías utilizadas
*   **Framework:** React Native (Expo)
*   **Lenguaje:** TypeScript
*   **Estado Global:** Zustand
*   **Navegación:** React Navigation Stack
*   **Estilos:** Dark Mode UI (Personalizado)

##  Estructura de Carpetas
Basado en la organización del código:
```text
src/
 ├── data/        # mockData.ts (ITEMS con datos de seguridad)
 ├── navigation/  # Configuración de rutas (RootNavigator)
 ├── screens/     # HomeScreen.tsx y DetailScreen.tsx
 ├── stores/      # savedStore.ts (Store de Zustand)
 └── types/       # index.ts (Definiciones de interfaces)

 Clonar el repositorio.

Instalar las dependencias necesarias:

Bash
pnpm install

Iniciar el servidor de Expo:
   ```bash
   npx expo start
   
Desarrollado por: Vannesa Quiroga
Bootcamp: React Native - Semana 4: Estado Global con Zustand