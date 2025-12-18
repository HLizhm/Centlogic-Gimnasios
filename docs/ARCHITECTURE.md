# Arquitectura del Sistema - Centlogic GYM

## Visión General

Sistema SaaS multi-tenant para gestión de gimnasios con arquitectura de microservicios desacoplados mediante API REST.

## Diagrama de Arquitectura

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENTE (Browser)                        │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    FRONTEND (Next.js 14+)                        │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐          │
│  │   App Router │  │  Components  │  │  State Mgmt  │          │
│  │   (RSC)      │  │  (React)     │  │  (Zustand)   │          │
│  └──────────────┘  └──────────────┘  └──────────────┘          │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                     BACKEND (NestJS)                             │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │                    API Gateway                            │  │
│  │           (Guards, Interceptors, Filters)                 │  │
│  └──────────────────────────────────────────────────────────┘  │
│                              │                                   │
│  ┌───────────┬───────────┬──────────┬──────────┬───────────┐   │
│  │   Auth    │   Users   │  Sales   │ Reports  │  Branches │   │
│  │  Module   │  Module   │  Module  │  Module  │  Module   │   │
│  └───────────┴───────────┴──────────┴──────────┴───────────┘   │
│  ┌───────────┬───────────┬──────────┬──────────┬───────────┐   │
│  │ Memberships│ Products │Categories│Promotions│Attendance │   │
│  │   Module  │  Module   │  Module  │  Module  │  Module   │   │
│  └───────────┴───────────┴──────────┴──────────┴───────────┘   │
└─────────────────────────────────────────────────────────────────┘
                              │
                              │ Prisma ORM
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                    PostgreSQL Database                           │
│  ┌──────────────────────────────────────────────────────────┐  │
│  │  Multi-tenant Schema (Organization-based isolation)       │  │
│  └──────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

## Patrones de Diseño Aplicados

### 1. **Repository Pattern**
- Abstracción de acceso a datos mediante Prisma
- Separación entre lógica de negocio y persistencia
- Facilita testing con repositorios mock

### 2. **Dependency Injection**
- Provisto nativamente por NestJS
- Gestión automática del ciclo de vida de dependencias
- Facilita testing unitario

### 3. **Module Pattern**
- Cada funcionalidad encapsulada en módulos independientes
- Importación selectiva de dependencias
- Lazy loading de módulos cuando sea necesario

### 4. **Strategy Pattern**
- Autenticación: Múltiples estrategias (JWT, 2FA)
- Reportes: Diferentes estrategias de generación según tipo
- Pagos: Diferentes métodos de pago

### 5. **Guard Pattern**
- Control de acceso basado en roles (RBAC)
- Validación de permisos por recurso
- Guards personalizados para cada módulo

### 6. **Decorator Pattern**
- Decoradores personalizados para roles
- Logging automático
- Transformación de datos

### 7. **Factory Pattern**
- Creación de entidades complejas
- Builders para reportes
- Generación de códigos únicos de miembros

## Patrón Arquitectónico

### **Clean Architecture / Hexagonal Architecture**

```
┌─────────────────────────────────────────────────────────────┐
│                    Presentation Layer                        │
│              (Controllers, DTOs, Validators)                 │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                    Application Layer                         │
│              (Use Cases, Business Logic)                     │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                      Domain Layer                            │
│              (Entities, Value Objects, Rules)                │
└─────────────────────────────────────────────────────────────┘
                            │
┌─────────────────────────────────────────────────────────────┐
│                  Infrastructure Layer                        │
│         (Repositories, External Services, ORM)               │
└─────────────────────────────────────────────────────────────┘
```

#### Capas:

1. **Presentation (Controllers)**
   - Manejo de HTTP requests/responses
   - Validación de entrada
   - Transformación de DTOs

2. **Application (Services)**
   - Casos de uso del negocio
   - Orquestación de operaciones
   - Transacciones

3. **Domain (Entities)**
   - Reglas de negocio puras
   - Entidades del dominio
   - Lógica independiente de infraestructura

4. **Infrastructure (Repositories)**
   - Acceso a base de datos
   - Servicios externos (Email, SMS)
   - Implementaciones concretas

## Seguridad

### Autenticación
- **JWT**: Access tokens (7 días) + Refresh tokens (30 días)
- **2FA**: TOTP (Time-based One-Time Password)
- **OTP**: Para recuperación de contraseña (válido 10 minutos)

### Autorización
- **RBAC**: Role-Based Access Control
- **Guard levels**:
  - Autenticación (JwtAuthGuard)
  - Roles (RolesGuard)
  - Recursos (ResourceGuard)
  - Sucursales (BranchGuard)

### Encriptación
- Contraseñas: bcrypt (10 rounds)
- Datos sensibles: AES-256
- HTTPS en todas las comunicaciones

## Multi-tenancy

### Estrategia: Database-per-tenant (Schema-based)

```sql
-- Cada organización tiene su schema
organization_1/
  ├── users
  ├── members
  ├── memberships
  └── sales

organization_2/
  ├── users
  ├── members
  ├── memberships
  └── sales
```

### Aislamiento
- Middleware identifica tenant por subdomain o header
- Prisma utiliza schema específico del tenant
- Row-Level Security (RLS) como capa adicional

## Escalabilidad

### Horizontal
- Frontend: Múltiples instancias tras load balancer
- Backend: Stateless, permite escalado horizontal
- Database: Read replicas para reportes

### Vertical
- Caching con Redis (sesiones, queries frecuentes)
- CDN para assets estáticos
- Database indexing estratégico

## Flujo de Datos

### Ejemplo: Venta de Membresía

```
1. Usuario (Staff) inicia venta desde Frontend
   └─> POST /api/sales/memberships

2. Frontend valida datos y envía a Backend
   └─> SalesController recibe request

3. JwtAuthGuard valida token
   └─> RolesGuard verifica permisos (STAFF o ADMIN)

4. SalesService ejecuta caso de uso:
   ├─> Valida stock/disponibilidad
   ├─> Calcula fecha de vencimiento (renovación absoluta)
   ├─> Aplica promociones si existen
   └─> Crea transacción

5. Repository (Prisma) persiste:
   ├─> Sale record
   ├─> Member-Membership relation
   └─> Payment record

6. Post-hooks:
   ├─> Envía email de confirmación
   ├─> Genera código QR de miembro
   └─> Actualiza dashboard metrics

7. Response enviada a Frontend
   └─> UI actualiza estado y muestra confirmación
```

## Testing

### Estrategia

1. **Unit Tests** (70% coverage)
   - Services
   - Utilities
   - Validators

2. **Integration Tests** (20% coverage)
   - Controllers + Services
   - Database interactions

3. **E2E Tests** (10% coverage)
   - Flujos críticos del negocio
   - Autenticación completa
   - Proceso de venta

### Herramientas
- Jest para unit/integration
- Supertest para E2E
- Testing Library para componentes React

## DevOps

### CI/CD Pipeline

```
Push to branch
    │
    ├─> Run linters (ESLint, Prettier)
    ├─> Run tests (Jest)
    ├─> Build Docker images
    │
Merge to main
    │
    ├─> Deploy to Staging (Render)
    ├─> Run smoke tests
    └─> Deploy to Production (manual approval)
```

### Monitoreo
- Logs: Winston + CloudWatch
- Errores: Sentry
- Métricas: Prometheus + Grafana
- Uptime: UptimeRobot

## Consideraciones Futuras

### Posibles Mejoras
- [ ] GraphQL para consultas complejas
- [ ] WebSockets para notificaciones en tiempo real
- [ ] Event Sourcing para auditoría completa
- [ ] Microservicios independientes (si escala lo requiere)
- [ ] ML para predicción de rotación de miembros
- [ ] Mobile app (React Native)
