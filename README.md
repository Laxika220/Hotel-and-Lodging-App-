# StaySync 🏨

A hotel management platform with restaurant ordering, AI-powered inventory analysis, and third-party partner API integration (Zomato/Swiggy compatible).

## Tech Stack

- **Backend:** Spring Boot 3.4.4, Java 17, Spring Data JPA, Hibernate 6
- **Database:** H2 In-Memory
- **Frontend:** React (Vite), TypeScript, Tailwind CSS, shadcn/ui
- **AI:** Groq API (LLaMA 3 70B) for inventory analysis
- **Build:** Gradle

## Features

- **Inventory Management** — CRUD for hotel inventory items with H2 persistence
- **AI Analysis** — Analyze inventory via Groq API (or simulated fallback), chat with AI assistant about stock levels, reorder suggestions, waste management
- **Restaurant Ordering** — 27 REST endpoints for restaurants, menu items (with dietary tags), dining tables, and order management
- **Partner API Integration** — Authenticated endpoints for third-party partners (Zomato/Swiggy) to list, create, update, and cancel restaurant listings
- **API Dashboard** — Usage tracking with metrics: request counts, success rates, average response times, endpoint breakdowns
- **SPA Routing** — Servlet filter forwards all non-API routes to React frontend

## Quick Start

```bash
./gradlew bootRun
```

The app starts at `http://localhost:8080`.

H2 Console: `http://localhost:8080/h2-console` (JDBC URL: `jdbc:h2:mem:staysyncdb`, user: `sa`)

## Seed Data

On startup, the app seeds:
- **3 restaurants** (Grand Kitchen, Pizza Italia, Dragon Wok) with 10 menu items
- **3 dining tables**
- **1 demo partner** with API key for testing

## API Overview

### Public Endpoints (`/api/restaurants`, `/api/menu-items`, `/api/tables`, `/api/orders`)

Full CRUD for restaurants, menu items, dining tables, and orders. Order placement auto-calculates totals and manages table statuses.

### Partner Endpoints (`/api/partner/*`)

Require `X-API-Key` header.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/partner/listings` | List partner's restaurant listings |
| GET | `/api/partner/listings/{id}` | Get a specific listing |
| POST | `/api/partner/listings` | Create a new listing |
| POST | `/api/partner/listings/{id}/menu-items` | Add menu item to listing |
| PUT | `/api/partner/listings/{id}` | Update a listing |
| DELETE | `/api/partner/listings/{id}` | Cancel a listing |
| GET | `/api/partner/dashboard` | Usage statistics dashboard |
| GET | `/api/partner/dashboard/logs` | Recent API call logs |

### Testing Partner APIs

```bash
API_KEY="demo-partner-key-zomato-2026"

curl http://localhost:8080/api/partner/listings -H "X-API-Key: $API_KEY"

curl -X POST http://localhost:8080/api/partner/listings \
  -H "X-API-Key: $API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"Burger Barn","cuisine":"American","rating":4.3,"location":"Roof Top","deliveryTime":15,"deliveryFee":1.99,"phone":"555-0300"}'

curl http://localhost:8080/api/partner/dashboard -H "X-API-Key: $API_KEY"
```

### Food Ordering Endpoints

```bash
# Create an order (total auto-calculated)
curl -X POST http://localhost:8080/api/orders \
  -H "Content-Type: application/json" \
  -d '{"tableNumber":5,"customerName":"John","items":[{"menuItemId":1,"itemName":"Breakfast Combo","quantity":2,"unitPrice":18}]}'

# Track order status
curl http://localhost:8080/api/orders/active
curl -X PUT http://localhost:8080/api/orders/1/status \
  -H "Content-Type: application/json" \
  -d '{"status":"PREPARING"}'
```

## Project Structure

```
src/main/java/com/example/inventory/
├── StaySyncApplication.java          # Entry point
├── InventoryItem.java / Controller / Service / Repository   # Inventory CRUD
├── aiController.java / grocServices.java                    # AI analysis
├── SPAForwardController.java         # Frontend routing
└── food/                             # Food delivery module
    ├── Restaurant / MenuItem / DiningTable / FoodOrder / OrderItem
    ├── Repositories with custom queries
    ├── Service layer with business logic
    └── Controllers (27 REST endpoints)
└── partner/                          # Partner integration module
    ├── Partner / ApiUsageLog
    ├── ApiKeyFilter (X-API-Key auth)
    ├── PartnerListingController (List/Create/Update/Cancel)
    └── PartnerDashboardController (usage stats)
```
