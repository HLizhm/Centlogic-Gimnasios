# Centlogic GYM - Sistema de Gestión de Gimnasios

Sistema SaaS completo para la gestión integral de gimnasios con múltiples sucursales.

## 🏗️ Arquitectura del Proyecto

Este proyecto está estructurado como un monorepo con:

- **Backend**: NestJS + Prisma + PostgreSQL
- **Frontend**: Next.js 14+ (App Router) + Tailwind CSS
- **Base de datos**: PostgreSQL con Supabase
- **Containerización**: Docker + Docker Compose
- **CI/CD**: GitHub Actions
- **Deploy**: Render

## 📁 Estructura del Proyecto

```
Centlogic-Gimnasios/
├── backend/                    # API REST con NestJS
│   ├── src/
│   │   ├── modules/           # Módulos funcionales
│   │   │   ├── auth/          # Autenticación y autorización
│   │   │   ├── users/         # Gestión de usuarios
│   │   │   ├── employees/     # Módulo de empleados
│   │   │   ├── memberships/   # Gestión de membresías
│   │   │   ├── sales/         # Punto de venta
│   │   │   ├── dashboard/     # Dashboard y métricas
│   │   │   ├── reports/       # Reportes y análisis
│   │   │   ├── products/      # Catálogo de productos
│   │   │   ├── categories/    # Categorías personalizadas
│   │   │   ├── promotions/    # Sistema de promociones
│   │   │   ├── branches/      # Gestión de sucursales
│   │   │   └── attendance/    # Bitácora de asistencia
│   │   ├── common/            # Código compartido
│   │   │   ├── guards/        # Guards de autenticación
│   │   │   ├── decorators/    # Decoradores personalizados
│   │   │   ├── filters/       # Exception filters
│   │   │   ├── interceptors/  # Interceptores
│   │   │   ├── pipes/         # Validation pipes
│   │   │   └── dto/           # DTOs comunes
│   │   ├── config/            # Configuración de la app
│   │   └── database/          # Configuración de DB
│   ├── prisma/                # Prisma ORM
│   │   ├── schema.prisma      # Esquema de base de datos
│   │   └── migrations/        # Migraciones
│   └── test/                  # Tests
│       ├── unit/
│       ├── integration/
│       └── e2e/
│
├── frontend/                   # Aplicación Next.js
│   ├── src/
│   │   ├── app/               # App Router de Next.js 14+
│   │   │   ├── (auth)/        # Rutas de autenticación
│   │   │   ├── (admin)/       # Dashboard de administrador
│   │   │   ├── (staff)/       # Dashboard de personal
│   │   │   ├── (member)/      # Portal de miembros
│   │   │   └── api/           # API routes de Next.js
│   │   ├── components/        # Componentes React
│   │   │   ├── ui/            # Componentes de UI reutilizables
│   │   │   ├── auth/          # Componentes de autenticación
│   │   │   ├── dashboard/     # Componentes de dashboard
│   │   │   ├── members/       # Gestión de miembros
│   │   │   ├── memberships/   # Gestión de membresías
│   │   │   ├── products/      # Catálogo de productos
│   │   │   ├── sales/         # Punto de venta
│   │   │   ├── reports/       # Reportes
│   │   │   ├── branches/      # Sucursales
│   │   │   └── layout/        # Layout components
│   │   ├── lib/               # Utilidades y helpers
│   │   │   ├── api/           # Clientes API
│   │   │   ├── utils/         # Funciones de utilidad
│   │   │   ├── hooks/         # Custom React hooks
│   │   │   └── validations/   # Esquemas de validación
│   │   ├── stores/            # State management (Zustand/Context)
│   │   ├── types/             # TypeScript types
│   │   └── styles/            # Estilos globales
│   └── public/                # Archivos estáticos
│       ├── images/
│       └── icons/
│
├── docker/                     # Configuración Docker
│   ├── Dockerfile.backend
│   └── Dockerfile.frontend
│
├── .github/                    # GitHub Actions
│   └── workflows/
│       └── ci.yml             # Pipeline CI/CD
│
├── docs/                       # Documentación
├── scripts/                    # Scripts de utilidad
├── docker-compose.yml          # Orquestación de servicios
└── README.md
```

## 🚀 Módulos Funcionales

### 1. **Autenticación**
- Registro de administradores
- Login con verificación 2FA
- Recuperación de contraseña con OTP
- Control de acceso basado en roles (RBAC)

### 2. **Usuarios**
- CRUD de usuarios
- Roles: Administrador, Personal, Miembro
- Renovación automática de membresías

### 3. **Empleados**
- Gestión de personal
- Permisos operativos
- Registro de ventas y miembros

### 4. **Membresías**
- Planes personalizables
- Beneficios y segmentación
- Estados de membresía

### 5. **Ventas (POS)**
- Cobro de membresías
- Venta de productos
- Historial de transacciones

### 6. **Dashboard**
- Métricas en tiempo real
- Alertas de vencimiento
- Miembros activos

### 7. **Reportes**
- Ingresos por período
- Distribución por categorías
- Análisis multi-sucursal

### 8. **Productos**
- Catálogo de productos
- Control de inventario
- Categorización

### 9. **Promociones**
- Descuentos y ofertas
- Vinculación con productos/membresías

### 10. **Sucursales**
- Gestión multi-sede
- Planes de suscripción (Básico/Duo/Premium)

### 11. **Bitácora**
- Control de asistencia
- Análisis de afluencia
- Gráficas de flujo

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 14+, React, TypeScript, Tailwind CSS
- **Backend**: NestJS, TypeScript
- **ORM**: Prisma
- **Base de Datos**: PostgreSQL
- **Autenticación**: JWT, 2FA
- **Containerización**: Docker, Docker Compose
- **CI/CD**: GitHub Actions
- **Deploy**: Render
- **Testing**: Jest, React Testing Library

## 📋 Prerequisitos

- Node.js 20+
- Docker y Docker Compose
- PostgreSQL 15+
- npm o yarn

## 🏃 Inicio Rápido

### Con Docker

```bash
# Clonar el repositorio
git clone <repository-url>

# Configurar variables de entorno
cp .env.example .env

# Levantar servicios
docker-compose up -d

# Ejecutar migraciones
docker-compose exec backend npx prisma migrate dev
```

### Sin Docker

```bash
# Backend
cd backend
npm install
npx prisma generate
npx prisma migrate dev
npm run start:dev

# Frontend
cd frontend
npm install
npm run dev
```

## 🔐 Variables de Entorno

Ver archivos `.env.example` en cada carpeta para configuración detallada.

## 📖 Documentación

La documentación completa se encuentra en la carpeta `/docs`:

- Arquitectura del sistema
- Guía de desarrollo
- API Reference
- Esquema de base de datos

## 🧪 Testing

```bash
# Backend
cd backend
npm run test
npm run test:e2e

# Frontend
cd frontend
npm run test
```

## 🤝 Contribución

1. Fork el proyecto
2. Crea una rama feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es privado y confidencial.

## 👥 Equipo

Centlogic - Desarrollo de Software

---

**Versión**: 1.0.0  
**Última actualización**: Diciembre 2025
