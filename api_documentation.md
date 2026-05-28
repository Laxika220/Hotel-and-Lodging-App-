---
title: "StaySync - Food Delivery API Documentation"
subtitle: "REST API for Restaurant Ordering System"
author: "StaySync Project"
date: "May 2026"
toc: true
toc-depth: 2
numbersections: true
geometry: margin=1in
fontsize: 11pt
header-includes:
 - \usepackage{booktabs}
 - \usepackage{longtable}
 - \usepackage{array}
---

# Introduction

StaySync is a hotel management system with a food delivery module. This
document describes the REST API for the food ordering subsystem, which provides
endpoints for managing restaurants, menu items, dining tables, and orders.

# Tech Stack

| Component | Technology |
|-----------|-----------|
| Framework | Spring Boot 3.4.4 |
| Language | Java 17 |
| Database | H2 In-Memory (staysyncdb) |
| ORM | Spring Data JPA / Hibernate 6 |
| Build Tool | Gradle |
| Serialization | Jackson |

# Base URL

All API endpoints are prefixed with:

```
http://localhost:8080/api
```

# Headers

| Header | Value |
|--------|-------|
| Content-Type | application/json |
| Accept | application/json |

CORS is enabled globally via `@CrossOrigin("*")`.

# Entity Relationship Diagram

```
Restaurant (1) ---< (M) MenuItem
DiningTable (standalone)
FoodOrder (1) ---< (M) OrderItem
```

- **Restaurant** has many **MenuItems** (cascade all)
- **FoodOrder** has many **OrderItems** (cascade all)
- **MenuItem** has a collection of **Dietary** tags
- **DiningTable** is independent, with status tracking

# 1. Restaurant Endpoints

Base: `/api/restaurants`

## 1.1 List All Restaurants

Returns all restaurants with their menu items nested.

```
GET /api/restaurants
```

**Response** `200 OK`

```json
[
 {
 "id": 1,
 "name": "Grand Kitchen",
 "cuisine": "Indian",
 "rating": 4.7,
 "image": "plate",
 "location": "Ground Floor, Main Wing",
 "deliveryTime": 25,
 "deliveryFee": 0.0,
 "phone": "555-0101",
 "active": true,
 "menuItems": [
 {
 "id": 1,
 "name": "Breakfast Combo",
 "price": 18.0,
 "category": "Breakfast",
 "available": true,
 "dietary": []
 }
 ]
 }
]
```

## 1.2 Get Restaurant by ID

```
GET /api/restaurants/{id}
```

**Response** `200 OK`

```json
{
 "id": 1,
 "name": "Grand Kitchen",
 "cuisine": "Indian",
 "rating": 4.7,
 "active": true,
 "menuItems": [ ... ]
}
```

**Error** `500` if not found.

## 1.3 Search Restaurants

```
GET /api/restaurants/search?cuisine=Indian
GET /api/restaurants/search?name=Grand
```

**Query Parameters**

| Param | Type | Description |
|-------|------|-------------|
| cuisine | String | Filter by cuisine type (case-insensitive) |
| name | String | Search by name (partial match) |

**Response** `200 OK` - Array of matching restaurants.

## 1.4 Get Restaurant Menu Items

```
GET /api/restaurants/{id}/menu-items
```

**Response** `200 OK` - Array of menu items for the restaurant.

## 1.5 Create Restaurant

```
POST /api/restaurants
```

**Request Body**

```json
{
 "name": "New Cafe",
 "cuisine": "Continental",
 "rating": 4.5,
 "location": "Ground Floor",
 "deliveryTime": 20,
 "deliveryFee": 2.99,
 "phone": "555-0200",
 "active": true
}
```

**Response** `201 Created`

## 1.6 Add Menu Item to Restaurant

```
POST /api/restaurants/{id}/menu-items
```

**Request Body**

```json
{
 "name": "Cappuccino",
 "description": "Fresh brewed coffee with milk foam",
 "price": 5.99,
 "category": "Beverages",
 "image": "",
 "prepTime": 5,
 "rating": 4.5,
 "available": true,
 "popular": false,
 "dietary": ["Vegetarian"]
}
```

**Response** `201 Created`

## 1.7 Update Restaurant

```
PUT /api/restaurants/{id}
```

**Request Body** - Same as create.

**Response** `200 OK`

## 1.8 Delete Restaurant

```
DELETE /api/restaurants/{id}
```

**Response** `204 No Content`

---

# 2. Menu Item Endpoints

Base: `/api/menu-items`

## 2.1 List All Menu Items

```
GET /api/menu-items
```

**Response** `200 OK` - Array of all menu items across all restaurants.

## 2.2 Get Menu Item by ID

```
GET /api/menu-items/{id}
```

**Response** `200 OK`

```json
{
 "id": 1,
 "name": "Breakfast Combo",
 "description": "Eggs, bacon, toast, coffee",
 "price": 18.0,
 "category": "Breakfast",
 "image": "",
 "prepTime": 15,
 "rating": 4.8,
 "available": true,
 "popular": true,
 "dietary": [],
 "restaurant": { "id": 1, "name": "Grand Kitchen" }
}
```

## 2.3 Get by Category

```
GET /api/menu-items/category/{category}
```

**Example:** `GET /api/menu-items/category/Breakfast`

**Response** `200 OK` - Filtered array.

## 2.4 Get Available Items

```
GET /api/menu-items/available
```

**Response** `200 OK` - Only items where `available = true`.

## 2.5 Create Menu Item

```
POST /api/menu-items
```

**Request Body**

```json
{
 "name": "Iced Latte",
 "description": "Chilled latte with espresso",
 "price": 6.50,
 "category": "Beverages",
 "image": "",
 "prepTime": 4,
 "rating": 4.3,
 "available": true,
 "popular": false,
 "dietary": ["Vegetarian"],
 "restaurant": { "id": 1 }
}
```

**Response** `201 Created`

## 2.6 Update Menu Item

```
PUT /api/menu-items/{id}
```

**Response** `200 OK`

## 2.7 Delete Menu Item

```
DELETE /api/menu-items/{id}
```

**Response** `204 No Content`

---

# 3. Dining Table Endpoints

Base: `/api/tables`

## 3.1 List All Tables

```
GET /api/tables
```

**Response** `200 OK`

```json
[
 {
 "id": 1,
 "tableNumber": 5,
 "capacity": 4,
 "status": "AVAILABLE"
 },
 {
 "id": 2,
 "tableNumber": 8,
 "capacity": 2,
 "status": "RESERVED"
 }
]
```

## 3.2 Get Table by ID

```
GET /api/tables/{id}
```

**Response** `200 OK`

## 3.3 Get Available Tables

```
GET /api/tables/available
```

**Response** `200 OK` - Only tables where status is "AVAILABLE".

## 3.4 Create Table

```
POST /api/tables
```

**Request Body**

```json
{
 "tableNumber": 15,
 "capacity": 4,
 "status": "AVAILABLE"
}
```

**Response** `201 Created`

## 3.5 Update Table Status

```
PUT /api/tables/{id}/status
```

**Request Body**

```json
{
 "status": "OCCUPIED"
}
```

**Status Values:** `AVAILABLE`, `OCCUPIED`, `RESERVED`

**Response** `200 OK`

## 3.6 Delete Table

```
DELETE /api/tables/{id}
```

**Response** `204 No Content`

---

# 4. Food Order Endpoints

Base: `/api/orders`

## 4.1 List All Orders

```
GET /api/orders
```

**Response** `200 OK`

```json
[
 {
 "id": 1,
 "tableNumber": 5,
 "customerName": "John",
 "status": "PENDING",
 "totalAmount": 44.0,
 "createdAt": "2026-05-28T15:01:28.610",
 "items": [
 {
 "id": 1,
 "menuItemId": 1,
 "itemName": "Breakfast Combo",
 "quantity": 2,
 "unitPrice": 18.0
 }
 ]
 }
]
```

## 4.2 Get Order by ID

```
GET /api/orders/{id}
```

**Response** `200 OK`

## 4.3 Get Active Orders

```
GET /api/orders/active
```

Returns all orders that have **not** been delivered yet, sorted by creation
date descending.

## 4.4 Get Orders by Status

```
GET /api/orders/status/{status}
```

**Example:** `GET /api/orders/status/PENDING`

**Status Values:** `PENDING`, `PREPARING`, `READY`, `DELIVERED`, `CANCELLED`

## 4.5 Get Orders by Table

```
GET /api/orders/table/{tableNumber}
```

**Example:** `GET /api/orders/table/5`

## 4.6 Place an Order

```
POST /api/orders
```

Key features:

- Total amount is **automatically calculated** from items
- Initial status defaults to `PENDING`
- The table's status is **automatically updated** to `OCCUPIED`

**Request Body**

```json
{
 "tableNumber": 5,
 "customerName": "John",
 "items": [
 {
 "menuItemId": 1,
 "itemName": "Breakfast Combo",
 "quantity": 2,
 "unitPrice": 18.0
 },
 {
 "menuItemId": 4,
 "itemName": "Fresh Juice",
 "quantity": 1,
 "unitPrice": 8.0
 }
 ]
}
```

**Response** `201 Created`

```json
{
 "id": 1,
 "tableNumber": 5,
 "customerName": "John",
 "status": "PENDING",
 "totalAmount": 44.0,
 "createdAt": "2026-05-28T15:01:28.610",
 "items": [
 { "id": 1, "menuItemId": 1, "itemName": "Breakfast Combo", "quantity": 2, "unitPrice": 18.0 },
 { "id": 2, "menuItemId": 4, "itemName": "Fresh Juice", "quantity": 1, "unitPrice": 8.0 }
 ]
}
```

## 4.7 Update Order Status

```
PUT /api/orders/{id}/status
```

Key features:

- When status changes to `DELIVERED` or `CANCELLED`, the table is
 **automatically released** (set to `AVAILABLE`)

**Request Body**

```json
{
 "status": "PREPARING"
}
```

**Response** `200 OK`

## 4.8 Delete Order

```
DELETE /api/orders/{id}
```

**Response** `204 No Content`

---

# 5. Status Codes Summary

| Code | Meaning |
|------|---------|
| `200 OK` | Successful GET, PUT |
| `201 Created` | Successful POST |
| `204 No Content` | Successful DELETE |
| `400 Bad Request` | Invalid request body |
| `500 Internal Server Error` | Server error or resource not found |

# 6. Testing with cURL

List restaurants:

```bash
curl http://localhost:8080/api/restaurants
```

Search by cuisine:

```bash
curl "http://localhost:8080/api/restaurants/search?cuisine=Indian"
```

Get restaurant menu:

```bash
curl http://localhost:8080/api/restaurants/1/menu-items
```

Create order:

```bash
curl -X POST http://localhost:8080/api/orders \
 -H "Content-Type: application/json" \
 -d '{
 "tableNumber": 5,
 "customerName": "John",
 "items": [
 {"menuItemId": 1, "itemName": "Breakfast Combo", "quantity": 2, "unitPrice": 18}
 ]
 }'
```

Update order status:

```bash
curl -X PUT http://localhost:8080/api/orders/1/status \
 -H "Content-Type: application/json" \
 -d '{"status": "PREPARING"}'
```
