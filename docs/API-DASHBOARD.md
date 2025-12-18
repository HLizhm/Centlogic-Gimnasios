# API Documentation - Dashboard Module

## Base URL
```
http://localhost:3001/api
```

## Endpoints Disponibles

### 1. Obtener Dashboard Completo
Obtiene todas las métricas, miembros recientes y membresías pendientes en una sola petición.

**Endpoint:** `GET /dashboard`

**Response:**
```json
{
  "stats": {
    "totalUsers": 1284,
    "totalUsersChange": 12.5,
    "activeMemberships": 892,
    "activeMembershipsChange": 8.2,
    "monthlyRevenue": 45231,
    "monthlyRevenueChange": 15.3,
    "totalBranches": 5,
    "totalBranchesChange": 0
  },
  "recentMembers": [
    {
      "id": "1",
      "fullName": "Carlos Mendoza",
      "code": "CLI-1001",
      "membershipType": "Premium",
      "membershipStatus": "activa",
      "createdAt": "2024-12-15T00:00:00.000Z"
    },
    ...
  ],
  "pendingMemberships": [
    {
      "id": "3",
      "fullName": "Juan Pérez",
      "code": "CLI-1003",
      "expirationDate": "2024-01-13T00:00:00.000Z",
      "status": "Pendiente"
    },
    ...
  ]
}
```

---

### 2. Obtener Solo Estadísticas
Obtiene únicamente las métricas del dashboard.

**Endpoint:** `GET /dashboard/stats`

**Response:**
```json
{
  "totalUsers": 1284,
  "totalUsersChange": 12.5,
  "activeMemberships": 892,
  "activeMembershipsChange": 8.2,
  "monthlyRevenue": 45231,
  "monthlyRevenueChange": 15.3,
  "totalBranches": 5,
  "totalBranchesChange": 0
}
```

---

### 3. Obtener Miembros Recientes
Obtiene la lista de miembros registrados recientemente.

**Endpoint:** `GET /dashboard/recent-members`

**Query Params:**
- `limit` (opcional): Número de resultados a retornar (default: 5)

**Ejemplo:**
```
GET /dashboard/recent-members?limit=10
```

**Response:**
```json
[
  {
    "id": "1",
    "fullName": "Carlos Mendoza",
    "code": "CLI-1001",
    "membershipType": "Premium",
    "membershipStatus": "activa",
    "createdAt": "2024-12-15T00:00:00.000Z"
  },
  {
    "id": "2",
    "fullName": "María García",
    "code": "CLI-1002",
    "membershipType": "Básica",
    "membershipStatus": "activa",
    "createdAt": "2024-12-15T00:00:00.000Z"
  }
]
```

---

### 4. Obtener Membresías Pendientes
Obtiene la lista de miembros con pagos pendientes o membresías por vencer.

**Endpoint:** `GET /dashboard/pending-memberships`

**Query Params:**
- `limit` (opcional): Número de resultados a retornar (default: 10)

**Ejemplo:**
```
GET /dashboard/pending-memberships?limit=5
```

**Response:**
```json
[
  {
    "id": "3",
    "fullName": "Juan Pérez",
    "code": "CLI-1003",
    "expirationDate": "2024-01-13T00:00:00.000Z",
    "status": "Pendiente"
  },
  {
    "id": "5",
    "fullName": "Luis Torres",
    "code": "CLI-1005",
    "expirationDate": "2024-01-11T00:00:00.000Z",
    "status": "Pendiente"
  }
]
```

---

## Probar la API

### Usando cURL

```bash
# Dashboard completo
curl http://localhost:3001/api/dashboard

# Solo estadísticas
curl http://localhost:3001/api/dashboard/stats

# Miembros recientes (limit 3)
curl http://localhost:3001/api/dashboard/recent-members?limit=3

# Membresías pendientes
curl http://localhost:3001/api/dashboard/pending-memberships
```

### Usando el navegador

Simplemente accede a:
- http://localhost:3001/api/dashboard
- http://localhost:3001/api/dashboard/stats
- http://localhost:3001/api/dashboard/recent-members
- http://localhost:3001/api/dashboard/pending-memberships

---

## Datos Mock

Actualmente el módulo utiliza datos mock (hardcodeados) para desarrollo y testing. Los datos incluyen:

- **7 miembros recientes** con diferentes tipos de membresía (Básica, Premium, VIP)
- **5 membresías pendientes** con fechas de vencimiento
- **Estadísticas** con cambios porcentuales vs mes anterior

### Próximos Pasos

1. Integrar Prisma ORM para acceso real a base de datos
2. Implementar autenticación y autorización
3. Agregar filtros por sucursal
4. Implementar paginación
5. Agregar tests unitarios y de integración
