# Arquitectura Hexagonal - Ejemplo Práctico

Este proyecto implementa una arquitectura hexagonal (también conocida como puertos y adaptadores) con Node.js y Express.

## Estructura del Proyecto

```
src/
├── domain/           # Lógica de negocio pura
│   └── User.js
├── ports/            # Interfaces/contratos
│   ├── UserRepositoryPort.js
│   └── UserServicePort.js
├── adapters/
│   ├── in/           # Adaptadores de entrada (controllers)
│   │   └── controllers/
│   │       ├── UserController.js
│   │       └── routes.js
│   └── out/          # Adaptadores de salida (repositories)
│       └── repositories/
│           └── InMemoryUserRepository.js
└── application/      # Servicios de aplicación
    └── services/
        └── UserApplicationService.js
```

## Principios de la Arquitectura Hexagonal

- **Independencia**: El dominio es completamente independiente de los detalles de implementación
- **Testabilidad**: Fácil crear mocks de los adaptadores
- **Flexibilidad**: Los adaptadores pueden cambiarse sin afectar el dominio
- **Claridad**: Separación clara de responsabilidades

## Componentes

### Domain (Núcleo)
- **User.js**: Entidad del dominio con lógica de negocio

### Ports (Puertos)
- **UserRepositoryPort.js**: Contrato para persistencia
- **UserServicePort.js**: Contrato para casos de uso

### Adapters (Adaptadores)
- **UserController.js**: Maneja solicitudes HTTP
- **InMemoryUserRepository.js**: Implementación de almacenamiento en memoria
- **routes.js**: Configuración de rutas

### Application Services (Servicios de Aplicación)
- **UserApplicationService.js**: Orquesta el flujo de casos de uso

## Instalación

```bash
npm install
```

## Ejecución

### Modo producción:
```bash
npm start
```

### Modo desarrollo con nodemon:
```bash
npm run dev
```

El servidor estará disponible en: `http://localhost:3000`

## Endpoints para Postman

### 1. Obtener todos los usuarios
```
GET http://localhost:3000/api/usuarios
```

### 2. Crear usuario
```
POST http://localhost:3000/api/usuarios
Content-Type: application/json

{
  "nombre": "Juan Pérez",
  "email": "juan@example.com",
  "edad": 25
}
```

### 3. Obtener usuario por ID
```
GET http://localhost:3000/api/usuarios/1
```

### 4. Actualizar usuario
```
PUT http://localhost:3000/api/usuarios/1
Content-Type: application/json

{
  "nombre": "Juan Carlos",
  "email": "juan.carlos@example.com",
  "edad": 26
}
```

### 5. Eliminar usuario
```
DELETE http://localhost:3000/api/usuarios/1
```

## Ventajas de esta Arquitectura

✅ **Desacoplamiento**: El dominio no depende de tecnologías externas
✅ **Mantenibilidad**: Código organizado y fácil de entender
✅ **Testabilidad**: Componentes aislados y fáciles de testear
✅ **Escalabilidad**: Fácil añadir nuevos adaptadores
✅ **Flexibilidad**: Cambiar BD, framework, etc. sin afectar el dominio

## Mejoras Futuras

- [ ] Agregar validaciones más robustas
- [ ] Implementar persistencia en MongoDB o PostgreSQL
- [ ] Agregar autenticación y autorización
- [ ] Agregar logs estructurados
- [ ] Tests unitarios e integración
- [ ] Docker para contenerización
