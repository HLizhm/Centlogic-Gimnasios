# Requisitos Funcionales - Centlogic GYM

## Resumen Ejecutivo

Sistema SaaS para gestión integral de gimnasios con soporte multi-sucursal, punto de venta, control de membresías y análisis de métricas.

## Módulos del Sistema

### 1. Autenticación y Autorización

#### 1.1 Registro
- **Usuarios permitidos**: Solo administradores de gimnasio
- **Datos requeridos**:
  - Información personal (nombre, correo, fecha de nacimiento, contraseña)
  - Información del gimnasio (nombre, dirección, teléfono)
  
#### 1.2 Inicio de Sesión
- Credenciales: correo y contraseña
- Verificación en dos pasos (2FA)
- Recuperación de contraseña mediante OTP por email

#### 1.3 Control de Acceso
- **Administrador**: Acceso total al sistema
- **Personal**: Acceso operativo (ventas, registro, consultas)
- **Miembros**: Portal de cliente

---

### 2. Gestión de Usuarios

#### 2.1 Roles
1. Administrador de gimnasio
2. Personal/Staff
3. Miembros

#### 2.2 Funcionalidades
- CRUD completo de usuarios
- **Renovación absoluta**: Fecha de renovación basada en día de pago inicial
  - Ejemplo: Pago día 15 → Renovación día 15 del mes siguiente

---

### 3. Módulo de Empleados (Personal)

**Permisos**:
- ✅ Renovar membresías
- ✅ Registrar nuevos miembros
- ✅ Registrar productos
- ✅ Vender productos y membresías
- ✅ Consultar usuarios
- ❌ Acceso a reportes administrativos

---

### 4. Módulo de Administrador

**Permisos heredados del personal** +
- ✅ Acceso a reportes:
  - Por día, semana, mes, año
  - Rango personalizado
- ✅ Gestión de sucursales
- ✅ Configuración de promociones

---

### 5. Membresías

#### 5.1 Gestión
- CRUD de planes de membresía
- **Permisos**:
  - Administrador: Crear/Editar/Eliminar
  - Personal: Solo lectura

#### 5.2 Atributos
- Costo
- Lista de beneficios
- Estado (activa/inactiva)
- Segmentación (hombres/mujeres/mixto)

---

### 6. Punto de Venta (POS)

**Acceso**: Administrador y Personal

**Funcionalidades**:
- Cobro de membresías nuevas
- Renovación de membresías
- Venta de productos (con control de cantidad)
- CRUD de transacciones

---

### 7. Dashboard

**Acceso**: Administrador y Personal

**Métricas**:
- Lista de miembros nuevos
- Membresías próximas a expirar
- Total de membresías activas

---

### 8. Reportes

**Acceso**: Solo administradores

#### 8.1 Tipos de Reporte
- Resumen consolidado (todas las sucursales)
- Resumen por sucursal específica

#### 8.2 Ingresos
- Filtros: Día, Semana, Mes, Año, Personalizado
- Distribución por categorías:
  - Productos
  - Membresías

---

### 9. Productos

**Acceso**: Administrador y Personal

#### 9.1 Gestión
- CRUD de productos

#### 9.2 Atributos
- Nombre
- Precio
- Categoría
- Stock disponible

---

### 10. Categorías

**Acceso**: Administrador y Personal

- CRUD de categorías personalizadas para productos

---

### 11. Promociones

**Acceso**: Solo administradores

- CRUD de promociones
- Vinculación con:
  - Membresías específicas
  - Productos específicos

---

### 12. Sucursales

**Acceso**: Solo administradores

#### 12.1 Gestión
- Registro de nuevas sucursales

#### 12.2 Límites por Plan
- **Básico**: 1 sucursal
- **Duo**: 2 sucursales
- **Premium**: Ilimitadas

---

### 13. Bitácora de Asistencia

#### 13.1 Check-in
- Registro mediante código de miembro
- Validación por empleado en turno

#### 13.2 Análisis
- Gráfica de flujo de miembros
- Filtros:
  - Día, Semana, Mes, Año
  - Rango personalizado

---

## Casos de Uso Principales

1. **Onboarding de gimnasio**: Administrador se registra y configura primera sucursal
2. **Venta de membresía**: Personal cobra membresía a nuevo miembro
3. **Renovación automática**: Sistema notifica membresías próximas a vencer
4. **Check-in diario**: Miembro presenta código, staff registra entrada
5. **Reporte mensual**: Administrador consulta ingresos del mes por todas las sucursales
6. **Gestión de inventario**: Personal registra venta de productos y actualiza stock
7. **Aplicación de promoción**: Sistema aplica descuento según configuración de promoción

---

## Requisitos No Funcionales

- **Seguridad**: Autenticación 2FA, encriptación de contraseñas
- **Escalabilidad**: Arquitectura multi-tenant para SaaS
- **Disponibilidad**: Uptime 99.9%
- **Performance**: Tiempo de respuesta < 2 segundos
- **Usabilidad**: Interfaz intuitiva, responsive design

---

## Stack Tecnológico

- **Frontend**: Next.js 14+, Tailwind CSS
- **Backend**: NestJS, Prisma ORM
- **Base de datos**: PostgreSQL (Supabase)
- **Infraestructura**: Docker, Render
- **CI/CD**: GitHub Actions
