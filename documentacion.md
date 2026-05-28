# 📦 Documentación Completa — E-commerce Backend

> **Proyecto:** E-commerce XYZ  
> **Organización:** com.unimag  
> **Stack:** Java 21 · Spring Boot 3.3.5 · AWS DynamoDB · Redis · AWS Lambda · AWS CDK · Docker  
> **Última actualización:** Mayo 2026

---

## Tabla de Contenidos

1. [Visión General del Proyecto](#1-visión-general-del-proyecto)
2. [Arquitectura General](#2-arquitectura-general)
3. [Estructura de Carpetas](#3-estructura-de-carpetas)
4. [Docker Compose — Infraestructura Local](#4-docker-compose--infraestructura-local)
5. [Módulo `back/` — Backend Spring Boot](#5-módulo-back--backend-spring-boot)
   - [Punto de entrada](#51-punto-de-entrada)
   - [Paquete `config/`](#52-paquete-config)
   - [Paquete `properties/`](#53-paquete-properties)
   - [Paquete `entity/`](#54-paquete-entity)
   - [Paquete `dto/`](#55-paquete-dto)
   - [Paquete `repository/`](#56-paquete-repository)
   - [Paquete `service/`](#57-paquete-service)
   - [Paquete `mapper/`](#58-paquete-mapper)
   - [Paquete `lambda/`](#59-paquete-lambda)
   - [Paquete `utils/`](#510-paquete-utils)
   - [Paquete `exception/`](#511-paquete-exception)
   - [Configuración `application.yml`](#512-configuración-applicationyml)
   - [Dockerfile del Backend](#513-dockerfile-del-backend)
6. [Módulo `infra/` — AWS CDK (Infraestructura como Código)](#6-módulo-infra--aws-cdk-infraestructura-como-código)
7. [Modelo de Datos en DynamoDB (Single Table Design)](#7-modelo-de-datos-en-dynamodb-single-table-design)
8. [Endpoints de la API (para el Frontend)](#8-endpoints-de-la-api-para-el-frontend)
9. [Flujo Completo de una Petición](#9-flujo-completo-de-una-petición)
10. [Caché con Redis](#10-caché-con-redis)
11. [Datos de Ejemplo Precargados](#11-datos-de-ejemplo-precargados)
12. [Cómo Levantar el Proyecto](#12-cómo-levantar-el-proyecto)
13. [Guía para el Frontend](#13-guía-para-el-frontend)

---

## 1. Visión General del Proyecto

Este proyecto es el **backend de un e-commerce** orientado a un **Dashboard de Usuario**. Permite:

- Consultar el **perfil de un usuario** junto con su **historial de pedidos recientes**.
- Consultar los **detalles de una orden específica**, incluyendo sus ítems y el precio total calculado.

La aplicación usa **DynamoDB** con un diseño de **tabla única** (Single Table Design), **Redis** como caché para optimizar consultas repetidas, y está preparada para desplegarse como **funciones AWS Lambda** a través de **Spring Cloud Function** y **AWS CDK**.

---

## 2. Arquitectura General

```
┌─────────────────────────────────────────────────────────────────┐
│                        FRONTEND (por construir)                 │
│                  Consume los endpoints REST vía HTTP            │
└────────────────────────────┬────────────────────────────────────┘
                             │  HTTP (GET)
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    API GATEWAY (AWS / Local)                     │
│                                                                 │
│   GET /users/{userId}/dashboard  →  getUserDashboard Lambda     │
│   GET /orders/{orderId}          →  getOrderDetails Lambda      │
└────────────────────────────┬────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│              SPRING BOOT APP (Funciones Lambda)                 │
│                                                                 │
│   ┌──────────────┐    ┌──────────────┐    ┌──────────────┐     │
│   │    Lambda     │───▶│   Service    │───▶│  Repository  │     │
│   │  (Function)  │    │   (Lógica)   │    │  (DynamoDB)  │     │
│   └──────────────┘    └──────┬───────┘    └──────────────┘     │
│                              │                                  │
│                       ┌──────▼───────┐                          │
│                       │    Redis     │                          │
│                       │   (Caché)    │                          │
│                       └──────────────┘                          │
└─────────────────────────────────────────────────────────────────┘
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                    DynamoDB (Tabla: E-commerce)                  │
│                     Single Table Design                         │
│              pk (Partition Key) + sk (Sort Key)                 │
└─────────────────────────────────────────────────────────────────┘
```

**Patrón de capas del backend:**

```
Lambda (punto de entrada HTTP)
  └──▶ Service (lógica de negocio + caché Redis)
        └──▶ Repository (acceso a DynamoDB)
              └──▶ Mapper (conversión Entity ↔ DTO)
```

---

## 3. Estructura de Carpetas

```
E-commerce-back/
│
├── docker-compose.yml          # Orquesta todos los contenedores locales
│
├── back/                       # 🟢 MÓDULO PRINCIPAL — Backend Spring Boot
│   ├── Dockerfile              # Imagen Docker del backend (multi-stage)
│   ├── pom.xml                 # Dependencias Maven del backend
│   └── src/main/
│       ├── resources/
│       │   └── application.yml # Configuración de Spring Boot
│       └── java/com/unimag/ecommercexyz/
│           ├── EcommercexyzApplication.java  # Punto de entrada de la app
│           ├── config/         # Configuración de DynamoDB y Redis
│           ├── properties/     # Records de configuración tipada
│           ├── entity/         # Entidades mapeadas a DynamoDB
│           ├── dto/            # Objetos de transferencia (respuestas API)
│           ├── repository/     # Acceso a datos (DynamoDB queries)
│           ├── service/        # Lógica de negocio
│           ├── mapper/         # Conversión Entity → DTO
│           ├── lambda/         # Definición de funciones Lambda
│           ├── utils/          # Utilidades (cálculos, manejo de keys)
│           └── exception/      # Excepciones personalizadas
│
└── infra/                      # 🔵 MÓDULO INFRA — AWS CDK
    ├── Dockerfile              # Imagen Docker para deploy CDK
    ├── pom.xml                 # Dependencias Maven del CDK
    ├── cdk.json                # Configuración del CDK CLI
    └── src/main/java/com/unimag/
        ├── EcommerceXyzCdkApp.java   # Punto de entrada del CDK
        └── EcommerceXyzStack.java    # Definición de recursos AWS
```

---

## 4. Docker Compose — Infraestructura Local

**Archivo:** `docker-compose.yml`

Define **4 servicios** que componen el entorno de desarrollo local:

| Servicio | Imagen | Puerto | Descripción |
|----------|--------|--------|-------------|
| `ministack` | `ministackorg/ministack` | `4566` | Emulador local de AWS (DynamoDB, Lambda, API Gateway, S3, etc.) |
| `backend` | Build desde `./back` | `8087→8080` | La aplicación Spring Boot |
| `infra` | Build desde `./infra` | — | Ejecuta CDK deploy contra MiniStack (se ejecuta una vez y termina) |
| `redis` | `redis:latest` | `6379` | Servidor Redis para caché |

**Red:** Todos los servicios están en la red `ecommerce-net` (bridge).

**Volúmenes:** `redis_data` para persistir datos de Redis.

**Orden de inicio:**
1. `ministack` arranca primero (healthcheck: `awslocal dynamodb list-tables`)
2. `backend` e `infra` esperan a que ministack esté healthy
3. `backend` se conecta a DynamoDB vía `http://ministack:4566` y a Redis vía `redis:6379`
4. `infra` ejecuta `cdklocal bootstrap` + `cdklocal deploy` y finaliza

---

## 5. Módulo `back/` — Backend Spring Boot

### 5.1 Punto de Entrada

**Archivo:** `EcommercexyzApplication.java`

```java
@ConfigurationPropertiesScan
@SpringBootApplication
public class EcommercexyzApplication {
    public static void main(String[] args) {
        SpringApplication.run(EcommercexyzApplication.class, args);
    }
}
```

| Anotación | Qué hace |
|-----------|----------|
| `@SpringBootApplication` | Habilita auto-configuración, escaneo de componentes y configuración de Spring Boot |
| `@ConfigurationPropertiesScan` | Escanea y registra automáticamente los `@ConfigurationProperties` (como `DbProperties` y `ServiceProperties`) |

**Función `main()`:** Arranca el servidor Spring Boot embebido (Tomcat) en el puerto `8080`.

---

### 5.2 Paquete `config/`

Contiene **3 archivos** de configuración de beans de Spring.

---

#### 📄 `DynamoDBConfig.java`

Configura la conexión a DynamoDB y expone los beans de acceso a tablas.

| Bean | Tipo de retorno | Descripción |
|------|----------------|-------------|
| `dynamoDbClient()` | `DynamoDbClient` | Cliente AWS SDK v2 para DynamoDB. Lee `endpoint`, `region`, `accessKey` y `secretKey` de `application.yml`. Si hay endpoint definido, lo usa como endpoint local (MiniStack). |
| `dynamoDbEnhancedClient()` | `DynamoDbEnhancedClient` | Cliente mejorado que permite mapear beans Java directamente a ítems DynamoDB. |
| `userAccessTable()` | `DynamoDbTable<UserEntity>` | Referencia tipada a la tabla `E-commerce` mapeada con el esquema de `UserEntity`. |
| `orderAccessTable()` | `DynamoDbTable<OrderEntity>` | Referencia tipada a la tabla `E-commerce` mapeada con el esquema de `OrderEntity`. |
| `orderEntityAccessTable()` | `DynamoDbTable<OrderItemEntity>` | Referencia tipada a la tabla `E-commerce` mapeada con el esquema de `OrderItemEntity`. |

> **Nota importante:** Los 3 beans de tabla apuntan a la **misma tabla** `"E-commerce"` — esto es el patrón **Single Table Design**. Cada bean usa un `TableSchema` diferente para deserializar filas distintas de la misma tabla.

---

#### 📄 `DynamoDBInitializer.java`

Se ejecuta **automáticamente** cuando la aplicación está lista (`ApplicationReadyEvent`). Crea la tabla e inserta datos de ejemplo.

| Método | Descripción |
|--------|-------------|
| `initializeTables()` | Método principal que escucha el evento `ApplicationReadyEvent`. Llama a `createEcommerceTable()` y luego a `insertSampleData()`. |
| `createEcommerceTable()` | Verifica si la tabla `E-commerce` existe. Si no existe, la crea con partition key `pk` (String) y sort key `sk` (String), billing mode `PAY_PER_REQUEST`. Espera 2 segundos después de crear para que se estabilice. |
| `insertSampleData()` | Verifica si la tabla tiene datos (hace un `scan`). Si está vacía, inserta **20 registros** de ejemplo: 2 usuarios, 5 órdenes, detalles de cada orden, e ítems de cada orden. |
| `insertItem(Map<String, AttributeValue> item)` | Método auxiliar privado que ejecuta un `PutItemRequest` para insertar un ítem en la tabla. |

---

#### 📄 `RedisConfig.java`

Configura **Redis** como sistema de caché.

| Bean / Método | Tipo de retorno | Descripción |
|---------------|----------------|-------------|
| `redisTemplate()` | `RedisTemplate<String, Object>` | Template de Redis configurado con serialización JSON (Jackson). Keys serializadas como String, valores como JSON con tipo Java incluido. |
| `cacheManager()` | `RedisCacheManager` | Gestor de caché para la anotación `@Cacheable`. Configura: no cachear valores null, TTL de **10 minutos**, serialización JSON. |
| `createGenericJacksonRedisSerializer()` | `GenericJackson2JsonRedisSerializer` | Método privado que crea un serializador Jackson con `DefaultTyping.NON_FINAL` activado (guarda el tipo Java en el JSON para poder deserializar correctamente). |

---

### 5.3 Paquete `properties/`

Contiene **records de Java** que mapean propiedades de `application.yml` a objetos tipados.

---

#### 📄 `DbProperties.java`

```java
@ConfigurationProperties(prefix = "ecommerce.db")
public record DbProperties(
    String userPkPrefix,      // "USER#"
    String profileSk,         // "PROFILE"
    String orderPrefix,       // "ORDER#"
    String itemType,          // "ITEM"
    String orderDetailsSk     // "DETAILS"
) {}
```

Define los **prefijos y claves** usados en el diseño Single Table de DynamoDB. Estos valores se usan en el repositorio para construir las partition keys y sort keys.

| Propiedad | Valor (application.yml) | Uso |
|-----------|------------------------|-----|
| `userPkPrefix` | `"USER#"` | Prefijo de la PK para usuarios. Ej: `USER#001` |
| `profileSk` | `"PROFILE"` | SK fija para el perfil de un usuario |
| `orderPrefix` | `"ORDER#"` | Prefijo para órdenes en SK y PK |
| `itemType` | `"ITEM"` | Valor del campo `type` para ítems |
| `orderDetailsSk` | `"DETAILS"` | SK fija para los detalles de una orden |

---

#### 📄 `ServiceProperties.java`

```java
@ConfigurationProperties(prefix = "ecommerce.service")
public record ServiceProperties(
    int historyOrderLimit     // 10
) {}
```

| Propiedad | Valor | Uso |
|-----------|-------|-----|
| `historyOrderLimit` | `10` | Límite máximo de órdenes recientes que se retornan en el dashboard del usuario |

---

### 5.4 Paquete `entity/`

Contiene las **entidades mapeadas a DynamoDB** usando el Enhanced Client de AWS SDK v2. Todas usan el patrón `@DynamoDbBean` y comparten los campos `pk` (partition key) y `sk` (sort key).

---

#### 📄 `UserEntity.java`

Representa un **perfil de usuario** en DynamoDB.

| Campo | Tipo | Anotación DynamoDB | Descripción |
|-------|------|-------------------|-------------|
| `pk` | `String` | `@DynamoDbPartitionKey` | Partition key. Formato: `USER#<id>` |
| `sk` | `String` | `@DynamoDbSortKey` | Sort key. Siempre `"PROFILE"` para perfiles |
| `type` | `String` | — | Tipo de registro: `"USER_PROFILE"` |
| `name` | `String` | — | Nombre del usuario |
| `email` | `String` | — | Email del usuario |
| `shippingAddress` | `String` | — | Dirección de envío |
| `paymentMethod` | `String` | — | Método de pago |

**Anotaciones Lombok:** `@NoArgsConstructor`, `@AllArgsConstructor`, `@Builder`

---

#### 📄 `OrderEntity.java`

Representa una **orden/pedido** en DynamoDB.

| Campo | Tipo | Anotación DynamoDB | Descripción |
|-------|------|-------------------|-------------|
| `pk` | `String` | `@DynamoDbPartitionKey` | Partition key. Puede ser `USER#<id>` (orden dentro de un usuario) o `ORDER#<id>` (detalles de orden) |
| `sk` | `String` | `@DynamoDbSortKey` | Sort key. Puede ser `ORDER#<id>` o `DETAILS` |
| `type` | `String` | — | Tipo: `"ORDER"` u `"ORDER_DETAILS"` |
| `creationDate` | `String` | — | Fecha de creación (formato ISO 8601) |
| `status` | `String` | — | Estado: `"Pago exitoso"`, `"Enviado"`, `"Cancelado"` |
| `shippingAddress` | `String` | — | Dirección de envío de la orden |

---

#### 📄 `ItemEntity.java`

Representa un **ítem/producto** dentro de una orden.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `pk` | `String` | Partition key. Formato: `ORDER#<id>` |
| `sk` | `String` | Sort key. Formato: `ITEM#<id>` |
| `type` | `String` | Siempre `"ITEM"` |
| `name` | `String` | Nombre del producto |
| `price` | `String` | Precio unitario (como String) |
| `quantityRequested` | `String` | Cantidad solicitada (como String) |

---

#### 📄 `OrderItemEntity.java`

Entidad **unificada** que puede representar tanto un detalle de orden (`DETAILS`) como un ítem (`ITEM#xxx`). Se usa para hacer una **sola query** a DynamoDB con `pk = ORDER#<id>` y obtener todo (detalles + ítems) en una sola llamada.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `pk` | `String` | Partition key: `ORDER#<id>` |
| `sk` | `String` | Sort key: `DETAILS` o `ITEM#<id>` |
| `type` | `String` | `"ORDER_DETAILS"` o `"ITEM"` |
| `creationDate` | `String` | Solo presente si es `DETAILS` |
| `status` | `String` | Solo presente si es `DETAILS` |
| `shippingAddress` | `String` | Solo presente si es `DETAILS` |
| `name` | `String` | Solo presente si es `ITEM` |
| `price` | `String` | Solo presente si es `ITEM` |
| `quantityRequested` | `String` | Solo presente si es `ITEM` |

> **¿Por qué existe?** Porque en Single Table Design, una sola query con `pk = ORDER#552` retorna filas de distintos "tipos" (DETAILS e ITEM). Esta entidad "ancha" captura todos los campos posibles y luego el Mapper los separa en `OrderEntity` e `ItemEntity`.

---

#### 📄 `OrderItemsAggregate.java`

Clase auxiliar (POJO) que agrupa una orden con sus ítems tras la separación.

| Campo | Tipo | Descripción |
|-------|------|-------------|
| `order` | `OrderEntity` | Los detalles de la orden |
| `items` | `List<ItemEntity>` | Lista de productos de esa orden |

**Anotaciones Lombok:** `@AllArgsConstructor`, `@NoArgsConstructor`, `@Getter`, `@Setter`

---

### 5.5 Paquete `dto/`

Contiene los **objetos de transferencia de datos** — son las respuestas que el API devuelve al frontend.

---

#### 📄 `ProfileDTO.java` (record)

Respuesta del endpoint **Dashboard de Usuario**.

```java
public record ProfileDTO(
    String id,                    // ID del usuario (ej: "001")
    String username,              // Nombre del usuario
    String email,                 // Email
    String shippingAddresses,     // Dirección de envío
    String paymentMethods,        // Método de pago
    List<OrderDTO> recentOrders   // Lista de órdenes recientes
) {}
```

---

#### 📄 `OrderDTO.java` (record)

Resumen de una orden (usado dentro de `ProfileDTO` y `OrderDetailsDTO`).

```java
public record OrderDTO(
    String id,                // ID de la orden (ej: "552")
    String creationDate,      // Fecha de creación
    String status,            // Estado de la orden
    String shippingAddress    // Dirección de envío
) {}
```

---

#### 📄 `ItemDTO.java` (record)

Representa un producto dentro de una orden.

```java
public record ItemDTO(
    String name,              // Nombre del producto
    String price,             // Precio unitario
    String quantityRequested  // Cantidad solicitada
) {}
```

---

#### 📄 `OrderDetailsDTO.java` (clase)

Respuesta del endpoint **Detalles de Orden**. Contiene la orden, el precio total calculado, y la lista de ítems.

```java
public class OrderDetailsDTO {
    private OrderDTO order;         // Datos de la orden
    private Double totalPrice;      // Precio total calculado (Σ precio × cantidad)
    private List<ItemDTO> items;    // Lista de productos
}
```

**Anotaciones:** `@Data`, `@NoArgsConstructor`, `@AllArgsConstructor`, `@JsonIgnoreProperties(ignoreUnknown = true)`

---

### 5.6 Paquete `repository/`

Contiene la **interfaz** y su **implementación** para acceso a datos en DynamoDB.

---

#### 📄 `UserDashboardRepository.java` (interfaz)

Define el contrato de acceso a datos.

| Método | Parámetros | Retorno | Descripción |
|--------|------------|---------|-------------|
| `findUserProfile(String userId)` | `userId`: ID del usuario (sin prefijo, ej: `"001"`) | `Optional<UserEntity>` | Busca el perfil del usuario en DynamoDB |
| `findLastOrders(String userId, int limit)` | `userId`: ID del usuario, `limit`: máximo de órdenes | `List<OrderEntity>` | Obtiene las últimas órdenes del usuario |
| `findOrderDetails(String orderId)` | `orderId`: ID de la orden (sin prefijo, ej: `"552"`) | `OrderItemsAggregate` | Obtiene detalles de la orden + sus ítems |

---

#### 📄 `UserDashboardRepositoryImpl.java` (implementación)

Implementa las queries reales contra DynamoDB usando el Enhanced Client.

**Dependencias inyectadas:**
- `DynamoDbTable<UserEntity> userAccessTable`
- `DynamoDbTable<OrderEntity> orderAccessTable`
- `DynamoDbTable<OrderItemEntity> orderItemAccessTable`
- `DbProperties properties`
- `UserDashboardMapper mapper`

---

##### Método `findUserProfile(String userId)`

```
Lógica:
1. Construye la PK: "USER#" + userId  →  ej: "USER#001"
2. Hace un GetItem con pk = "USER#001" y sk = "PROFILE"
3. Retorna Optional con el UserEntity encontrado (o vacío si no existe)
```

**Query DynamoDB equivalente:**
```
GetItem: pk = "USER#001", sk = "PROFILE"
```

---

##### Método `findLastOrders(String userId, int limit)`

```
Lógica:
1. Hace una Query con pk = "USER#<userId>" y sk begins_with "ORDER#"
2. Ordena de forma descendente (scanIndexForward = false) → más recientes primero
3. Limita los resultados al valor de `limit`
4. Retorna la lista de OrderEntity
```

**Query DynamoDB equivalente:**
```
Query: pk = "USER#001" AND begins_with(sk, "ORDER#")
       ORDER DESC, LIMIT 10
```

---

##### Método `findOrderDetails(String orderId)`

```
Lógica:
1. Hace una Query con pk = "ORDER#<orderId>" (trae TODO lo de esa partición)
2. Esto retorna filas de tipo DETAILS e ITEM mezcladas
3. Filtra la fila con sk = "DETAILS" → la convierte a OrderEntity via mapper
4. Filtra las filas con type = "ITEM" → las convierte a List<ItemEntity> via mapper
5. Retorna un OrderItemsAggregate con ambos
6. Si no encuentra DETAILS → lanza OrderNotFoundException
```

**Query DynamoDB equivalente:**
```
Query: pk = "ORDER#552"
→ Retorna:  {sk: "DETAILS", type: "ORDER_DETAILS", ...}
            {sk: "ITEM#001", type: "ITEM", name: "Mouse Gamer", ...}
            {sk: "ITEM#002", type: "ITEM", name: "Teclado Mecánico", ...}
```

---

### 5.7 Paquete `service/`

Contiene la **lógica de negocio** y la integración con **Redis**.

---

#### 📄 `UserDashboardService.java` (interfaz)

| Método | Parámetros | Retorno | Descripción |
|--------|------------|---------|-------------|
| `findProfileAndOrderHistory(String userId)` | `userId` | `ProfileDTO` | Obtiene perfil + historial de órdenes |
| `findOrderWithItems(String orderId)` | `orderId` | `OrderDetailsDTO` | Obtiene detalles de una orden con sus ítems |

---

#### 📄 `UserDashboardServiceImpl.java` (implementación)

**Dependencias inyectadas:**
- `UserDashboardRepository repository`
- `ServiceProperties properties`
- `UserDashboardMapper userDashboardMapper`

---

##### Método `findProfileAndOrderHistory(String userId)`

```
Lógica:
1. Busca el perfil del usuario vía repository.findUserProfile(userId)
2. Si no existe → lanza UserNotFoundException
3. Busca las últimas órdenes vía repository.findLastOrders(userId, limit)
   (limit viene de ServiceProperties.historyOrderLimit = 10)
4. Usa el mapper para convertir UserEntity + List<OrderEntity> → ProfileDTO
5. Retorna el ProfileDTO
```

> **⚠️ No tiene caché Redis.** Cada llamada consulta DynamoDB directamente.

---

##### Método `findOrderWithItems(String orderId)`

```
Lógica:
1. ✅ Revisa el caché Redis primero (anotación @Cacheable)
   - Cache name: "orders"
   - Cache key: el orderId
2. Si NO está en caché (CACHE MISS):
   a. Busca en DynamoDB vía repository.findOrderDetails(orderId)
   b. Usa el mapper para convertir OrderItemsAggregate → OrderDetailsDTO
   c. Guarda el resultado en Redis automáticamente
3. Retorna el OrderDetailsDTO
```

> **Caché Redis:** El resultado se almacena por **10 minutos** (TTL configurado en `RedisConfig`). En la segunda llamada con el mismo `orderId`, se retorna desde Redis sin tocar DynamoDB.

---

### 5.8 Paquete `mapper/`

#### 📄 `UserDashboardMapper.java`

Convierte entidades de DynamoDB a DTOs para la respuesta API.

**Dependencia inyectada:** `DbProperties properties` (para los prefijos)

| Método | Entrada | Salida | Descripción |
|--------|---------|--------|-------------|
| `userAndOrdersToProfileDTO(UserEntity, List<OrderEntity>)` | Un usuario + sus órdenes | `ProfileDTO` | Extrae el ID del usuario (quita el prefijo `USER#`), mapea cada orden a `OrderDTO` (quita el prefijo `ORDER#` del ID), y construye el `ProfileDTO` con todo. |
| `orderAndItemsToOrderDetailsDTO(OrderItemsAggregate)` | Agregado orden+ítems | `OrderDetailsDTO` | Convierte la orden a `OrderDTO`, cada ítem a `ItemDTO`, calcula el precio total con `GeneralUtils.getTotalPrice()`, y retorna el `OrderDetailsDTO`. |
| `toOrderEntity(OrderItemEntity)` | Fila genérica de DynamoDB | `OrderEntity` | Convierte una fila `OrderItemEntity` (con campos de orden) a una `OrderEntity` pura. Usa el patrón Builder. |
| `toItemEntity(OrderItemEntity)` | Fila genérica de DynamoDB | `ItemEntity` | Convierte una fila `OrderItemEntity` (con campos de ítem) a un `ItemEntity` puro. Usa el patrón Builder. |

---

### 5.9 Paquete `lambda/`

#### 📄 `UserDashboardFunction.java`

Define las **funciones Spring Cloud Function** que actúan como handlers de AWS Lambda.

| Bean | Tipo | Entrada | Salida | Descripción |
|------|------|---------|--------|-------------|
| `getUserDashboard()` | `Function<String, ProfileDTO>` | `userId` (String) | `ProfileDTO` | Recibe un userId, llama a `service.findProfileAndOrderHistory(userId)` y retorna el perfil con órdenes. |
| `getOrderDetails()` | `Function<String, OrderDetailsDTO>` | `orderId` (String) | `OrderDetailsDTO` | Recibe un orderId, llama a `service.findOrderWithItems(orderId)` y retorna los detalles de la orden. |

> **¿Cómo funciona?** Spring Cloud Function expone automáticamente cada `Function<I,O>` como:
> - Un **endpoint HTTP** local: `POST /getUserDashboard` con body `"001"`
> - Un **handler Lambda** en AWS (via `FunctionInvoker`)

**Para invocar localmente desde el frontend (modo Spring Boot normal):**

```
POST http://localhost:8087/getUserDashboard
Content-Type: text/plain
Body: 001

POST http://localhost:8087/getOrderDetails
Content-Type: text/plain
Body: 552
```

---

### 5.10 Paquete `utils/`

#### 📄 `GeneralUtils.java`

| Método | Entrada | Salida | Descripción |
|--------|---------|--------|-------------|
| `getTotalPrice(List<ItemDTO>)` | Lista de ítems | `Double` | Calcula el **precio total** de una orden sumando `price × quantityRequested` de cada ítem. Parsea los valores String a Double. |

**Ejemplo de cálculo:**
```
Items: [{price: "50", qty: "1"}, {price: "120", qty: "1"}]
Total = (50 × 1) + (120 × 1) = 170.0
```

---

#### 📄 `KeyUtils.java`

| Método | Entrada | Salida | Descripción |
|--------|---------|--------|-------------|
| `extractId(String pk, String prefix)` | `pk`: valor completo (ej: `"USER#001"`), `prefix`: prefijo a quitar (ej: `"USER#"`) | `String` | Extrae el ID limpio quitando el prefijo. Retorna `"001"`. Si la pk es null o no empieza con el prefijo, lanza `IllegalArgumentException`. |

**Ejemplo:**
```
extractId("USER#001", "USER#")   → "001"
extractId("ORDER#552", "ORDER#") → "552"
```

---

### 5.11 Paquete `exception/`

#### 📄 `UserNotFoundException.java`

```java
public class UserNotFoundException extends RuntimeException {
    public UserNotFoundException(String message) {
        super(message);
    }
}
```
Se lanza cuando se busca un usuario por ID y no existe en DynamoDB.

---

#### 📄 `OrderNotFoundException.java`

```java
public class OrderNotFoundException extends RuntimeException {
    public OrderNotFoundException(String message) {
        super(message);
    }
}
```
Se lanza cuando se busca una orden por ID y no se encuentran sus detalles (`DETAILS`) en DynamoDB.

---

### 5.12 Configuración `application.yml`

```yaml
spring:
  application:
    name: ecommercexyz
  data:
    redis:
      host: ${REDIS_HOST:localhost}     # Host de Redis (default: localhost)
      port: ${REDIS_PORT:6379}          # Puerto de Redis (default: 6379)
      timeout: 6000                      # Timeout de conexión en ms

ecommerce:
  db:
    user-pk-prefix: "USER#"             # Prefijo PK de usuarios
    profile-sk: "PROFILE"               # SK del perfil
    order-prefix: "ORDER#"              # Prefijo de órdenes
    item-type: "ITEM"                   # Tipo de ítems
    order-details-sk: "DETAILS"         # SK de detalles de orden
  service:
    history-order-limit: 10             # Máximo de órdenes en historial

aws:
  dynamodb:
    endpoint: ${AWS_DYNAMODB_ENDPOINT:http://localhost:4566}
  region: ${AWS_REGION:us-east-1}
  accessKey: ${AWS_ACCESS_KEY_ID:dummy}
  secretKey: ${AWS_SECRET_ACCESS_KEY:dummy}

server:
  port: 8080                            # Puerto del servidor

logging:
  level:
    software.amazon.awssdk: WARN
    com.unimag: DEBUG
```

---

### 5.13 Dockerfile del Backend

**Archivo:** `back/Dockerfile`

Build multi-stage:

| Etapa | Base | Qué hace |
|-------|------|----------|
| **Stage 1: Build** | `maven:3.9.6-eclipse-temurin-21` | Copia `pom.xml`, descarga dependencias, copia el código fuente y ejecuta `mvn clean package -DskipTests` |
| **Stage 2: Runtime** | `eclipse-temurin:21-jre-jammy` | Crea un usuario no-root `appuser`, copia el JAR generado, y ejecuta `java -jar app.jar` |

**Puerto expuesto:** `8080`

---

## 6. Módulo `infra/` — AWS CDK (Infraestructura como Código)

Este módulo define los **recursos AWS** necesarios para desplegar en la nube (o en MiniStack localmente).

---

### 📄 `EcommerceXyzCdkApp.java`

**Punto de entrada** del CDK.

```
Lógica:
1. Crea una instancia de App del CDK
2. Instancia EcommerceXyzStack con:
   - account: variable de entorno CDK_DEFAULT_ACCOUNT
   - region: variable de entorno CDK_DEFAULT_REGION
3. Llama a app.synth() para generar el template CloudFormation
```

---

### 📄 `EcommerceXyzStack.java`

Define **todos los recursos AWS** del proyecto.

#### Recursos creados:

| Recurso | Tipo AWS | Descripción |
|---------|----------|-------------|
| `EcommerceTable` | DynamoDB Table | Tabla `E-commerce` con pk (String) y sk (String), billing PAY_PER_REQUEST |
| `LambdaExecutionRole` | IAM Role | Rol para las Lambdas con permisos básicos de ejecución + lectura/escritura en la tabla |
| `GetUserDashboard` | Lambda Function | Función que ejecuta `getUserDashboard` |
| `GetOrderDetails` | Lambda Function | Función que ejecuta `getOrderDetails` |
| `UserDashboardApi` | API Gateway (REST) | API REST con los endpoints |

#### Endpoints del API Gateway:

| Método | Ruta | Lambda invocada |
|--------|------|----------------|
| `GET` | `/users/{userId}/dashboard` | `GetUserDashboard` |
| `GET` | `/orders/{orderId}` | `GetOrderDetails` |

#### Método auxiliar `createSpringFunction()`

| Parámetro | Descripción |
|-----------|-------------|
| `constructId` | ID del recurso CDK |
| `functionName` | Nombre de la función Lambda |
| `springFunctionDefinition` | Nombre del bean `Function<>` de Spring Cloud Function |
| `role` | Rol IAM |
| `code` | Código del JAR |
| `table` | Referencia a la tabla (para pasar el nombre como variable de entorno) |

**Configuración de cada Lambda:**
- Runtime: Java 21
- Handler: `org.springframework.cloud.function.adapter.aws.FunctionInvoker`
- Memoria: 1024 MB
- Timeout: 30 segundos
- Variables de entorno: `SPRING_CLOUD_FUNCTION_DEFINITION` y `TABLE_NAME`

---

### Dockerfile de Infra

**Archivo:** `infra/Dockerfile`

Build multi-stage con 3 etapas:

| Etapa | Qué hace |
|-------|----------|
| **Stage 1** | Compila el backend (`back/`) y genera el JAR |
| **Stage 2** | Compila la infra CDK (`infra/`) y genera el JAR |
| **Stage 3** | Instala Node.js 22, `aws-cdk` y `aws-cdk-local`, configura credenciales AWS ficticias, y ejecuta `cdklocal bootstrap` + `cdklocal deploy` |

---

## 7. Modelo de Datos en DynamoDB (Single Table Design)

Toda la información se guarda en **una sola tabla** llamada `E-commerce` con **pk** (Partition Key) y **sk** (Sort Key).

### Patrones de acceso:

| pk | sk | type | Qué representa |
|----|-----|------|----------------|
| `USER#001` | `PROFILE` | `USER_PROFILE` | Perfil del usuario 001 |
| `USER#001` | `ORDER#552` | `ORDER` | La orden 552 pertenece al usuario 001 |
| `USER#001` | `ORDER#553` | `ORDER` | La orden 553 pertenece al usuario 001 |
| `ORDER#552` | `DETAILS` | `ORDER_DETAILS` | Detalles de la orden 552 |
| `ORDER#552` | `ITEM#001` | `ITEM` | Primer ítem de la orden 552 |
| `ORDER#552` | `ITEM#002` | `ITEM` | Segundo ítem de la orden 552 |

### Queries que hace el backend:

| Operación | Query DynamoDB | Datos retornados |
|-----------|---------------|------------------|
| **Obtener perfil** | `GetItem(pk=USER#001, sk=PROFILE)` | UserEntity |
| **Órdenes recientes** | `Query(pk=USER#001, sk begins_with ORDER#)` DESC, LIMIT 10 | List\<OrderEntity\> |
| **Detalles de orden** | `Query(pk=ORDER#552)` | OrderItemEntity[] → separar en OrderEntity + List\<ItemEntity\> |

---

## 8. Endpoints de la API (para el Frontend)

### 🔹 Endpoint 1: Dashboard del Usuario

```
POST http://localhost:8087/getUserDashboard
Content-Type: text/plain
Body: 001
```

**Respuesta (ProfileDTO):**

```json
{
  "id": "001",
  "username": "Luisa",
  "email": "l@x.com",
  "shippingAddresses": "Calle 10, Bogotá",
  "paymentMethods": "Visa ...1234",
  "recentOrders": [
    {
      "id": "555",
      "creationDate": "2023-10-27T08:00Z",
      "status": "Pago exitoso",
      "shippingAddress": "Calle 10, Bogotá"
    },
    {
      "id": "554",
      "creationDate": "2023-11-01T09:15Z",
      "status": "Enviado",
      "shippingAddress": "Calle 10, Bogotá"
    }
  ]
}
```

---

### 🔹 Endpoint 2: Detalles de una Orden

```
POST http://localhost:8087/getOrderDetails
Content-Type: text/plain
Body: 552
```

**Respuesta (OrderDetailsDTO):**

```json
{
  "order": {
    "id": "552",
    "creationDate": "2022-10-27T08:00Z",
    "status": "Cancelado",
    "shippingAddress": "Calle 10, Barranquilla"
  },
  "totalPrice": 170.0,
  "items": [
    {
      "name": "Mouse Gamer",
      "price": "50",
      "quantityRequested": "1"
    },
    {
      "name": "Teclado Mecánico",
      "price": "120",
      "quantityRequested": "1"
    }
  ]
}
```

---

### ⚠️ Nota sobre los endpoints vía API Gateway (CDK)

Cuando se despliega con CDK (local o AWS), los endpoints cambian a REST estándar:

```
GET http://localhost:4566/restapis/<api-id>/prod/_user_request_/users/001/dashboard
GET http://localhost:4566/restapis/<api-id>/prod/_user_request_/orders/552
```

---

## 9. Flujo Completo de una Petición

### Flujo: `getUserDashboard("001")`

```
1. Frontend hace POST /getUserDashboard con body "001"
2. Spring Cloud Function recibe "001" → llama service.findProfileAndOrderHistory("001")
3. Service:
   a. repository.findUserProfile("001")
      → GetItem(pk="USER#001", sk="PROFILE") → UserEntity
   b. repository.findLastOrders("001", 10)
      → Query(pk="USER#001", sk begins_with "ORDER#") → List<OrderEntity>
   c. mapper.userAndOrdersToProfileDTO(user, orders) → ProfileDTO
4. Retorna ProfileDTO como JSON al frontend
```

### Flujo: `getOrderDetails("552")`

```
1. Frontend hace POST /getOrderDetails con body "552"
2. Spring Cloud Function recibe "552" → llama service.findOrderWithItems("552")
3. Service:
   a. ¿Está en Redis caché "orders::552"?
      → SÍ: retorna desde Redis directamente
      → NO (CACHE MISS): continúa ↓
   b. repository.findOrderDetails("552")
      → Query(pk="ORDER#552") → List<OrderItemEntity>
      → Separa: DETAILS → OrderEntity, ITEM → List<ItemEntity>
      → Retorna OrderItemsAggregate
   c. mapper.orderAndItemsToOrderDetailsDTO(aggregate) → OrderDetailsDTO
      → Calcula totalPrice = Σ(price × qty)
   d. Guarda en Redis con key "orders::552", TTL 10 min
4. Retorna OrderDetailsDTO como JSON al frontend
```

---

## 10. Caché con Redis

| Aspecto | Detalle |
|---------|---------|
| **Qué se cachea** | Solo `findOrderWithItems()` (detalles de orden) |
| **Cache name** | `"orders"` |
| **Cache key** | El `orderId` (ej: `"552"`) |
| **TTL** | 10 minutos |
| **Serialización** | JSON con tipo Java (Jackson + `DefaultTyping.NON_FINAL`) |
| **Qué NO se cachea** | El dashboard del usuario (`findProfileAndOrderHistory`) |

**Key en Redis:** `orders::552`

---

## 11. Datos de Ejemplo Precargados

Al iniciar la aplicación, `DynamoDBInitializer` inserta estos datos si la tabla está vacía:

### Usuarios

| pk | sk | name | email | shippingAddress | paymentMethod |
|----|----|------|-------|-----------------|---------------|
| USER#001 | PROFILE | Luisa | l@x.com | Calle 10, Bogotá | Visa ...1234 |
| USER#002 | PROFILE | Andrés | A@x.com | Barranquilla Carrera 25 | Visa ...1234 |

### Órdenes del Usuario 001

| pk | sk | status | creationDate | shippingAddress |
|----|----|--------|--------------|-----------------|
| USER#001 | ORDER#552 | Pago exitoso | 2023-09-25T16:00Z | Ave. 5, Medellín |
| USER#001 | ORDER#553 | Enviado | 2023-10-10T11:45Z | Ave. 5, Medellín |
| USER#001 | ORDER#554 | Enviado | 2023-11-01T09:15Z | Calle 10, Bogotá |
| USER#001 | ORDER#555 | Pago exitoso | 2023-10-27T08:00Z | Calle 10, Bogotá |

### Órdenes del Usuario 002

| pk | sk | status | creationDate | shippingAddress |
|----|----|--------|--------------|-----------------|
| USER#002 | ORDER#100 | Pago exitoso | 2024-10-27T08:00Z | Barranquilla Carrera 25 |

### Detalles de Órdenes + Ítems

| pk | sk | type | Datos principales |
|----|----|------|-------------------|
| ORDER#552 | DETAILS | ORDER_DETAILS | status: Cancelado, date: 2022-10-27 |
| ORDER#552 | ITEM#001 | ITEM | Mouse Gamer, $50, qty: 1 |
| ORDER#552 | ITEM#002 | ITEM | Teclado Mecánico, $120, qty: 1 |
| ORDER#553 | DETAILS | ORDER_DETAILS | status: Pago_exitoso, date: 2022-11-20 |
| ORDER#553 | ITEM#001 | ITEM | Maquina de afeitar, $80, qty: 1 |
| ORDER#553 | ITEM#002 | ITEM | Cremas para afeitar, $30, qty: 5 |
| ORDER#554 | DETAILS | ORDER_DETAILS | status: Pago exitoso, date: 2023-07-27 |
| ORDER#554 | ITEM#001 | ITEM | Cartera de cuero, $30, qty: 2 |
| ORDER#554 | ITEM#002 | ITEM | Audifonos Lenovo, $40, qty: 1 |
| ORDER#554 | ITEM#003 | ITEM | 1 par de guantes, $10, qty: 1 |
| ORDER#555 | DETAILS | ORDER_DETAILS | status: Pago exitoso, date: 2023-10-27 |
| ORDER#555 | ITEM#001 | ITEM | Laptop XPS, $1200, qty: 1 |
| ORDER#555 | ITEM#002 | ITEM | Libro: El Capital, $25, qty: 2 |
| ORDER#100 | DETAILS | ORDER_DETAILS | status: Pago exitoso, date: 2024-10-27 |
| ORDER#100 | ITEM#001 | ITEM | Pantalones cortos, $10, qty: 5 |
| ORDER#100 | ITEM#002 | ITEM | Pares de calcetines, $30, qty: 2 |

---

## 12. Cómo Levantar el Proyecto

```bash
# 1. Clonar el repositorio
git clone <repo-url>
cd E-commerce-back

# 2. Levantar toda la infraestructura con Docker
docker-compose up --build

# 3. Esperar a que los servicios arranquen:
#    - ministack (LocalStack) → healthy
#    - redis → healthy
#    - backend → conectado y escuchando en 8087
#    - infra → ejecuta CDK deploy y termina

# 4. Probar los endpoints:
# Dashboard del usuario 001
curl -X POST http://localhost:8087/getUserDashboard \
  -H "Content-Type: text/plain" \
  -d "001"

# Detalles de la orden 552
curl -X POST http://localhost:8087/getOrderDetails \
  -H "Content-Type: text/plain" \
  -d "552"
```

---

## 13. Guía para el Frontend

### Resumen de lo que necesitas consumir

| Funcionalidad | Método HTTP | URL | Body | Respuesta |
|---------------|-------------|-----|------|-----------|
| Dashboard de usuario | `POST` | `http://localhost:8087/getUserDashboard` | `"001"` (text/plain) | `ProfileDTO` (JSON) |
| Detalles de orden | `POST` | `http://localhost:8087/getOrderDetails` | `"552"` (text/plain) | `OrderDetailsDTO` (JSON) |

### Ejemplo con `fetch` en JavaScript

```javascript
// Obtener dashboard del usuario
async function getUserDashboard(userId) {
  const response = await fetch('http://localhost:8087/getUserDashboard', {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: userId
  });
  return await response.json();
}

// Obtener detalles de una orden
async function getOrderDetails(orderId) {
  const response = await fetch('http://localhost:8087/getOrderDetails', {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: orderId
  });
  return await response.json();
}
```

### Estructura de las respuestas JSON

#### ProfileDTO
```typescript
interface ProfileDTO {
  id: string;                    // "001"
  username: string;              // "Luisa"
  email: string;                 // "l@x.com"
  shippingAddresses: string;     // "Calle 10, Bogotá"
  paymentMethods: string;        // "Visa ...1234"
  recentOrders: OrderDTO[];      // Array de órdenes recientes
}
```

#### OrderDTO
```typescript
interface OrderDTO {
  id: string;                    // "552"
  creationDate: string;          // "2023-09-25T16:00Z"
  status: string;                // "Pago exitoso" | "Enviado" | "Cancelado"
  shippingAddress: string;       // "Ave. 5, Medellín"
}
```

#### OrderDetailsDTO
```typescript
interface OrderDetailsDTO {
  order: OrderDTO;               // Datos de la orden
  totalPrice: number;            // 170.0 (calculado automáticamente)
  items: ItemDTO[];              // Lista de productos
}
```

#### ItemDTO
```typescript
interface ItemDTO {
  name: string;                  // "Mouse Gamer"
  price: string;                 // "50" (⚠️ es String, no Number)
  quantityRequested: string;     // "1" (⚠️ es String, no Number)
}
```

### IDs de usuario disponibles para pruebas

| userId | Nombre | Órdenes |
|--------|--------|---------|
| `001` | Luisa | ORDER#552, ORDER#553, ORDER#554, ORDER#555 |
| `002` | Andrés | ORDER#100 |

### IDs de orden disponibles para pruebas

| orderId | Ítems | Total estimado |
|---------|-------|----------------|
| `552` | Mouse Gamer + Teclado Mecánico | $170 |
| `553` | Maquina de afeitar + Cremas | $230 |
| `554` | Cartera + Audífonos + Guantes | $110 |
| `555` | Laptop XPS + Libro | $1250 |
| `100` | Pantalones cortos + Calcetines | $110 |

### ⚠️ Consideraciones importantes para el Frontend

1. **CORS:** El backend actualmente **no tiene configuración de CORS**. Si el frontend corre en un puerto diferente (ej: 3000), necesitarás agregar una clase `@Configuration` con `WebMvcConfigurer` en el backend, o usar un proxy en el frontend.

2. **Método POST, no GET:** Los endpoints usan `POST` con body en texto plano, no `GET` con parámetros en la URL. Esto es porque Spring Cloud Function expone las funciones así por defecto.

3. **Content-Type:** Siempre enviar `Content-Type: text/plain` en el body.

4. **Campos `price` y `quantityRequested` son Strings:** En el frontend, deberás convertirlos a números con `parseFloat()` o `parseInt()` si necesitas hacer cálculos.

5. **Posibles estados de una orden:** `"Pago exitoso"`, `"Pago_exitoso"`, `"Enviado"`, `"Cancelado"`.
