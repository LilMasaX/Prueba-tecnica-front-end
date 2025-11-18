# Pruebas Unitarias

Este proyecto incluye pruebas unitarias configuradas con **Jest** y **React Testing Library**.

## Instalación

Las dependencias ya están instaladas. Para instalar manualmente:

```bash
npm install --save-dev jest @testing-library/react @testing-library/jest-dom @types/jest @testing-library/user-event jest-environment-jsdom
```

## Ejecutar Pruebas

```bash
# Ejecutar todas las pruebas
npm test

# Modo watch (re-ejecuta al cambiar archivos)
npm run test:watch

# Cobertura de código
npm run test:coverage
```

## Estructura de Pruebas

Las pruebas están organizadas en `__tests__/components/`:

- **SearchBar.test.tsx**: Pruebas del componente de búsqueda
  - Variants (stacked e inline)
  - Interacción de formulario
  - Historial de búsqueda
  - Accesibilidad

- **AirportCard.test.tsx**: Pruebas de tarjeta de aeropuerto
  - Renderizado de información
  - Manejo de datos faltantes
  - Enlaces y navegación
  - Diseño responsivo
  - Accesibilidad

- **Pagination.test.tsx**: Pruebas de paginación
  - Estados de botones
  - Navegación entre páginas
  - Accesibilidad y aria-labels

## Filosofía de Testing

- **Enfoque en el usuario**: Pruebas que simulan cómo el usuario interactúa con los componentes
- **Accesibilidad**: Verificación de aria-labels y estructura semántica
- **Cobertura**: Al menos un 70% de cobertura en componentes clave
- **Mantenibilidad**: Tests claros y fáciles de actualizar

## Mocks

Se utilizan mocks para:
- `next/navigation` (useRouter)
- `next/link` (componente Link)
- `@/lib/store/useAirportStore` (Zustand store)

## Próximas Mejoras

- Pruebas de integración para flujos completos
- Pruebas de snapshot para componentes complejos
- Pruebas de performance
- Tests de servicios API
