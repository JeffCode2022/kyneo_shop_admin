# 🛣️ Klyneo Dashboard — Roadmap de Desarrollo

> Tienda de repuestos vehiculares con panel administrativo  
> Stack: Angular + Express + TypeScript + Prisma + PostgreSQL

---

## Fase 1 — Backend sólido (Semanas 1-3)

### Sprint 1: CRUD de Catálogo
- [ ] CRUD de Categories (con subcategorías y slug automático)
- [ ] CRUD de Brands
- [ ] CRUD de Products (filtros, paginación, upload de imágenes)
- [ ] CRUD de Vehicles + compatibilidad vehicular

### Sprint 2: Carrito + Pedidos
- [ ] Carrito — agregar, actualizar cantidad, eliminar, vaciar
- [ ] Checkout — convertir carrito en Order (transacción atómica)
- [ ] Mis pedidos — historial del usuario
- [ ] Gestión de pedidos (admin) — cambiar estados

### Sprint 3: Pagos + Envíos
- [ ] Integrar pasarela de pago (MercadoPago / Stripe)
- [ ] Cupones — aplicar y validar en checkout
- [ ] Envíos — crear tracking, actualizar estados

---

## Fase 2 — Seguridad y calidad (Semana 4)

- [ ] Middleware de roles (admin vs user)
- [ ] Rate limiting (protección contra fuerza bruta)
- [ ] Refresh tokens (no solo access token)
- [ ] Tests unitarios con Jest (auth + checkout mínimo)
- [ ] Documentar API con Swagger/OpenAPI

---

## Fase 3 — Frontend Angular (Semanas 5-8)

- [ ] Auth — login, register, guards, interceptor JWT
- [ ] Tienda — listado con filtros, detalle de producto, búsqueda
- [ ] Carrito — estado con Signals o NgRx
- [ ] Checkout — dirección, cupón, pasarela, confirmación
- [ ] Mi cuenta — pedidos, direcciones, wishlist
- [ ] Admin panel — dashboard con charts, CRUD productos, gestión pedidos

---

## Fase 4 — DevOps y producción (Semana 9+)

- [ ] CI/CD — GitHub Actions para tests en cada PR
- [ ] Docker — containerizar backend completo
- [ ] Deploy — VPS o servicio cloud
- [ ] Monitoreo — logging estructurado, health checks
- [ ] Performance — caché con Redis para productos más vistos

---

## Stack técnico

| Capa | Tecnología |
|---|---|
| Frontend | Angular 19+ |
| Backend | Express 5 + TypeScript |
| ORM | Prisma 7 |
| Base de datos | PostgreSQL 16 |
| Validación | Zod v4 |
| Auth | JWT (jsonwebtoken) |
| Containerización | Docker + Docker Compose |
| Pagos | MercadoPago / Stripe |
| Imágenes | Cloudinary / S3 |

---

## Modelos de base de datos

```
User ─── Address (múltiples direcciones)
     ─── Cart ─── CartItem
     ─── Wishlist
     ─── Review
     ─── Order ─── OrderItem
              ─── Payment
              ─── Shipping
              ─── Coupon

Category (auto-relación para subcategorías)
Brand
Product ─── ProductVehicle ─── Vehicle
Banner
```

---

## Patrones aplicados (nivel senior)

- ✅ Configuración centralizada con validación (`config/env.ts`)
- ✅ Custom errors con statusCode (`utils/errors.ts`)
- ✅ Validación de input con Zod (`schemas/`)
- ✅ Middleware global de errores (`middlewares/error.middleware.ts`)
- ✅ Middleware reutilizable de validación (`middlewares/validate.middleware.ts`)
- ✅ Tipos inferidos desde schemas (sin `any`)
- ✅ `import type` para imports que solo son tipos
- ✅ Separación en capas: routes → controllers → services
- ✅ Soft delete con `isActive`
- ✅ UUID para IDs

---

> **Regla:** No saltar fases. Backend sólido primero, frontend después.
