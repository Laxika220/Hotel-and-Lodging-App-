---
title: "StaySync - Code Snippets & Outputs"
subtitle: "Food Delivery Module - Implementation Details"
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
 - \usepackage{xcolor}
 - \definecolor{codegreen}{rgb}{0,0.6,0}
 - \definecolor{codegray}{rgb}{0.5,0.5,0.5}
 - \definecolor{codepurple}{rgb}{0.58,0,0.82}
 - \definecolor{backcolour}{rgb}{0.95,0.95,0.92}
 - \usepackage{listings}
 - \lstdefinestyle{mystyle}{backgroundcolor=\color{backcolour},commentstyle=\color{codegreen},keywordstyle=\color{magenta},numberstyle=\tiny\color{codegray},stringstyle=\color{codepurple},basicstyle=\ttfamily\footnotesize,breakatwhitespace=false,breaklines=true,captionpos=b,keepspaces=true,numbers=left,numbersep=5pt,showspaces=false,showstringspaces=false,showtabs=false,tabsize=2}
 - \lstset{style=mystyle}
---

# Project Structure

```
src/main/java/com/example/inventory/
 food/
 Restaurant.java
 MenuItem.java
 DiningTable.java
 FoodOrder.java
 OrderItem.java
 RestaurantRepository.java
 MenuItemRepository.java
 DiningTableRepository.java
 FoodOrderRepository.java
 RestaurantService.java
 MenuItemService.java
 DiningTableService.java
 FoodOrderService.java
 RestaurantController.java
 MenuItemController.java
 DiningTableController.java
 FoodOrderController.java
 DataSeeder.java
 StaySyncApplication.java
 InventoryItem.java
 InventoryRepository.java
 InventoryService.java
 InventoryController.java
 aiController.java
 grocServices.java
 SPAForwardController.java
```

The food delivery module is organized in the `food/` sub-package with a clear
layered architecture: **Entity -> Repository -> Service -> Controller**.

---

# 1. Entity Classes

## 1.1 Restaurant.java

```java
package com.example.inventory.food;

import java.util.ArrayList;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

@Entity
@Table(name = "restaurants")
public class Restaurant {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @Column(nullable = false)
 private String name;

 private String cuisine;
 private double rating;
 private String image;
 private String location;
 private int deliveryTime;
 private double deliveryFee;
 private String phone;
 private boolean active;

 @OneToMany(mappedBy = "restaurant",
 cascade = CascadeType.ALL,
 orphanRemoval = true)
 @JsonManagedReference
 private List<MenuItem> menuItems = new ArrayList<>();

 // Getters and setters omitted for brevity
}
```

**Key annotations:** `@Entity`, `@OneToMany` with cascade, `@JsonManagedReference` for bidirectional JSON serialization.

## 1.2 MenuItem.java

```java
package com.example.inventory.food;

import java.util.ArrayList;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name = "menu_items")
public class MenuItem {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @ManyToOne(fetch = FetchType.LAZY)
 @JoinColumn(name = "restaurant_id")
 @JsonBackReference
 private Restaurant restaurant;

 @Column(nullable = false)
 private String name;

 private String description;
 private double price;
 private String category;
 private String image;
 private int prepTime;
 private double rating;
 private boolean available;
 private boolean popular;

 @ElementCollection
 @CollectionTable(name = "menu_item_dietary",
 joinColumns = @JoinColumn(name = "menu_item_id"))
 @Column(name = "dietary_tag")
 private List<String> dietary = new ArrayList<>();

 // Getters and setters omitted for brevity
}
```

**Key annotations:** `@ManyToOne`, `@JsonBackReference`, `@ElementCollection` for the `dietary` list (stored in a separate table `menu_item_dietary`).

## 1.3 DiningTable.java

```java
package com.example.inventory.food;

import jakarta.persistence.*;

@Entity
@Table(name = "dining_tables")
public class DiningTable {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @Column(nullable = false, unique = true)
 private int tableNumber;

 private int capacity;

 @Column(nullable = false)
 private String status;

 // Getters and setters omitted for brevity
}
```

**Key annotations:** `@Column(unique = true)` on `tableNumber` ensures no duplicate table numbers.

## 1.4 FoodOrder.java

```java
package com.example.inventory.food;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import jakarta.persistence.*;

@Entity
@Table(name = "food_orders")
public class FoodOrder {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 private int tableNumber;
 private String customerName;

 @Column(nullable = false)
 private String status; // PENDING, PREPARING, READY, DELIVERED, CANCELLED

 private double totalAmount;
 private LocalDateTime createdAt;

 @OneToMany(mappedBy = "order", cascade = CascadeType.ALL, orphanRemoval = true)
 @JsonManagedReference
 private List<OrderItem> items = new ArrayList<>();

 @PrePersist
 protected void onCreate() {
 createdAt = LocalDateTime.now();
 }

 // Getters and setters omitted for brevity
}
```

**Key annotations:** `@PrePersist` auto-sets `createdAt` timestamp before the first save.

## 1.5 OrderItem.java

```java
package com.example.inventory.food;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;

@Entity
@Table(name = "order_items")
public class OrderItem {

 @Id
 @GeneratedValue(strategy = GenerationType.IDENTITY)
 private Long id;

 @ManyToOne(fetch = FetchType.LAZY)
 @JoinColumn(name = "order_id")
 @JsonBackReference
 private FoodOrder order;

 private Long menuItemId;
 private String itemName;
 private int quantity;
 private double unitPrice;

 // Getters and setters omitted for brevity
}
```

---

# 2. Repository Interfaces

## 2.1 RestaurantRepository.java

```java
package com.example.inventory.food;

import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface RestaurantRepository extends JpaRepository<Restaurant, Long> {
 List<Restaurant> findByCuisineIgnoreCase(String cuisine);
 List<Restaurant> findByNameContainingIgnoreCase(String name);
 List<Restaurant> findByActiveTrue();
}
```

**Custom queries demonstrate:** case-insensitive search, partial text match, and boolean field querying using Spring Data JPA derived query methods.

## 2.2 MenuItemRepository.java

```java
@Repository
public interface MenuItemRepository extends JpaRepository<MenuItem, Long> {
 List<MenuItem> findByRestaurantId(Long restaurantId);
 List<MenuItem> findByCategoryIgnoreCase(String category);
 List<MenuItem> findByAvailableTrue();
 List<MenuItem> findByRestaurantIdAndCategoryIgnoreCase(
 Long restaurantId, String category);
}
```

## 2.3 DiningTableRepository.java

```java
@Repository
public interface DiningTableRepository extends JpaRepository<DiningTable, Long> {
 List<DiningTable> findByStatusIgnoreCase(String status);
 Optional<DiningTable> findByTableNumber(int tableNumber);
}
```

## 2.4 FoodOrderRepository.java

```java
@Repository
public interface FoodOrderRepository extends JpaRepository<FoodOrder, Long> {
 List<FoodOrder> findByStatusIgnoreCase(String status);
 List<FoodOrder> findByTableNumber(int tableNumber);
 List<FoodOrder> findByStatusNotOrderByCreatedAtDesc(String status);
}
```

**Custom query:** `findByStatusNotOrderByCreatedAtDesc` — excludes delivered orders and sorts by creation date descending. This powers the "active orders" endpoint.

---

# 3. Service Layer

## 3.1 FoodOrderService.java (Business Logic)

```java
package com.example.inventory.food;

import java.util.List;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class FoodOrderService {

 @Autowired
 private FoodOrderRepository foodOrderRepository;

 @Autowired
 private DiningTableRepository diningTableRepository;

 public List<FoodOrder> getAll() {
 return foodOrderRepository.findAll();
 }

 public FoodOrder getById(Long id) {
 return foodOrderRepository.findById(id)
 .orElseThrow(() -> new RuntimeException(
 "Order not found with id: " + id));
 }

 public List<FoodOrder> getActive() {
 return foodOrderRepository
 .findByStatusNotOrderByCreatedAtDesc("DELIVERED");
 }

 public List<FoodOrder> getByTable(int tableNumber) {
 return foodOrderRepository.findByTableNumber(tableNumber);
 }

 @Transactional
 public FoodOrder create(FoodOrder order) {
 // Auto-calculate total from items
 double total = order.getItems().stream()
 .mapToDouble(item ->
 item.getUnitPrice() * item.getQuantity())
 .sum();
 order.setTotalAmount(total);

 // Default status to PENDING
 if (order.getStatus() == null || order.getStatus().isBlank()) {
 order.setStatus("PENDING");
 }

 // Set bidirectional relationship
 for (OrderItem item : order.getItems()) {
 item.setOrder(order);
 }

 FoodOrder saved = foodOrderRepository.save(order);

 // Auto-mark table as OCCUPIED
 DiningTable table = diningTableRepository
 .findByTableNumber(order.getTableNumber()).orElse(null);
 if (table != null) {
 table.setStatus("OCCUPIED");
 diningTableRepository.save(table);
 }

 return saved;
 }

 @Transactional
 public FoodOrder updateStatus(Long id, String status) {
 FoodOrder existing = getById(id);
 existing.setStatus(status.toUpperCase());

 // Auto-release table on DELIVERED or CANCELLED
 if (status.equalsIgnoreCase("DELIVERED")
 || status.equalsIgnoreCase("CANCELLED")) {
 DiningTable table = diningTableRepository
 .findByTableNumber(existing.getTableNumber()).orElse(null);
 if (table != null) {
 table.setStatus("AVAILABLE");
 diningTableRepository.save(table);
 }
 }

 return foodOrderRepository.save(existing);
 }

 public void delete(Long id) {
 getById(id);
 foodOrderRepository.deleteById(id);
 }
}
```

**Key business logic:**
- Order total is automatically calculated from item prices × quantities
- Placing an order auto-sets the table to `OCCUPIED`
- Delivering or cancelling an order auto-releases the table to `AVAILABLE`

---

# 4. Controller Layer

## 4.1 RestaurantController.java

```java
@RestController
@RequestMapping("/api/restaurants")
@CrossOrigin("*")
public class RestaurantController {

 @Autowired
 private RestaurantService restaurantService;

 @GetMapping
 public List<Restaurant> getAll() { ... }

 @GetMapping("/{id}")
 public ResponseEntity<Restaurant> getById(@PathVariable Long id) { ... }

 @GetMapping("/search")
 public List<Restaurant> search(
 @RequestParam(required = false) String cuisine,
 @RequestParam(required = false) String name) { ... }

 @GetMapping("/{id}/menu-items")
 public List<MenuItem> getMenuItems(@PathVariable Long id) { ... }

 @PostMapping
 public ResponseEntity<Restaurant> create(
 @RequestBody Restaurant restaurant) {
 return ResponseEntity.status(201)
 .body(restaurantService.create(restaurant));
 }

 @PostMapping("/{id}/menu-items")
 public ResponseEntity<MenuItem> addMenuItem(
 @PathVariable Long id,
 @RequestBody MenuItem item) {
 return ResponseEntity.status(201)
 .body(restaurantService.addMenuItem(id, item));
 }

 @PutMapping("/{id}")
 public ResponseEntity<Restaurant> update(
 @PathVariable Long id,
 @RequestBody Restaurant restaurant) { ... }

 @DeleteMapping("/{id}")
 public ResponseEntity<Void> delete(@PathVariable Long id) {
 restaurantService.delete(id);
 return ResponseEntity.noContent().build();
 }
}
```

## 4.2 FoodOrderController.java

```java
@RestController
@RequestMapping("/api/orders")
@CrossOrigin("*")
public class FoodOrderController {

 @Autowired
 private FoodOrderService foodOrderService;

 @GetMapping
 public List<FoodOrder> getAll() { ... }

 @GetMapping("/{id}")
 public ResponseEntity<FoodOrder> getById(@PathVariable Long id) { ... }

 @GetMapping("/active")
 public List<FoodOrder> getActive() { ... }

 @GetMapping("/status/{status}")
 public List<FoodOrder> getByStatus(@PathVariable String status) { ... }

 @GetMapping("/table/{tableNumber}")
 public List<FoodOrder> getByTable(@PathVariable int tableNumber) { ... }

 @PostMapping
 public ResponseEntity<FoodOrder> create(@RequestBody FoodOrder order) {
 return ResponseEntity.status(201)
 .body(foodOrderService.create(order));
 }

 @PutMapping("/{id}/status")
 public ResponseEntity<FoodOrder> updateStatus(
 @PathVariable Long id,
 @RequestBody Map<String, String> body) {
 String status = body.get("status");
 if (status == null || status.isBlank()) {
 return ResponseEntity.badRequest().build();
 }
 return ResponseEntity.ok(
 foodOrderService.updateStatus(id, status));
 }

 @DeleteMapping("/{id}")
 public ResponseEntity<Void> delete(@PathVariable Long id) {
 foodOrderService.delete(id);
 return ResponseEntity.noContent().build();
 }
}
```

---

# 5. DataSeeder.java

```java
@Component
public class DataSeeder {

 @Autowired
 private RestaurantRepository restaurantRepository;
 @Autowired
 private MenuItemRepository menuItemRepository;
 @Autowired
 private DiningTableRepository diningTableRepository;

 @EventListener(ApplicationReadyEvent.class)
 public void seed() {
 if (restaurantRepository.count() > 0) return;

 // Creates 3 restaurants, 10 menu items, and 3 dining tables
 // Grand Kitchen (Indian) with 4 items
 // Pizza Italia (Italian) with 3 items
 // Dragon Wok (Chinese) with 3 items
 // Tables 5 (cap 4), 8 (cap 2), 12 (cap 6)
 }
}
```

The `@EventListener(ApplicationReadyEvent.class)` ensures data is seeded
once the application context is fully initialized. The `count() > 0` check
prevents duplicate seeding on restarts.

---

# 6. Application Configuration

## application.properties

```properties
spring.application.name=StaySync

# H2 In-Memory Database
spring.datasource.url=jdbc:h2:mem:staysyncdb
spring.datasource.driver-class-name=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# JPA / Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.open-in-view=true

# H2 Console
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# Server
server.port=8080

# Groq AI API Key
groq.api.key=${GROQ_API_KEY:}
```

---

# 7. Sample API Outputs

## 7.1 List All Restaurants

```
GET http://localhost:8080/api/restaurants
```

Response (200 OK):

```json
[
 {
 "id": 1,
 "name": "Grand Kitchen",
 "cuisine": "Indian",
 "rating": 4.7,
 "image": "",
 "location": "Ground Floor, Main Wing",
 "deliveryTime": 25,
 "deliveryFee": 0.0,
 "phone": "555-0101",
 "active": true,
 "menuItems": [
 { "id": 1, "name": "Breakfast Combo", "price": 18.0, "category": "Breakfast", "available": true, "popular": true, "dietary": [] },
 { "id": 2, "name": "Avocado Toast", "price": 14.0, "category": "Breakfast", "available": true, "popular": false, "dietary": ["Vegetarian"] },
 { "id": 3, "name": "Grilled Salmon", "price": 32.0, "category": "Main Course", "available": true, "popular": true, "dietary": ["Gluten-Free"] },
 { "id": 4, "name": "Fresh Juice", "price": 8.0, "category": "Beverages", "available": true, "popular": false, "dietary": ["Vegan", "Gluten-Free"] }
 ]
 },
 { "id": 2, "name": "Pizza Italia", "cuisine": "Italian", "rating": 4.5, ... },
 { "id": 3, "name": "Dragon Wok", "cuisine": "Chinese", "rating": 4.6, ... }
]
```

## 7.2 Search Restaurants by Cuisine

```
GET http://localhost:8080/api/restaurants/search?cuisine=Indian
```

Response (200 OK): Array containing only "Grand Kitchen".

## 7.3 List All Menu Items

```
GET http://localhost:8080/api/menu-items
```

Response (200 OK): 10 items across all restaurants.

## 7.4 Get Menu Items by Category

```
GET http://localhost:8080/api/menu-items/category/Breakfast
```

Response (200 OK):
```json
[
 { "id": 1, "name": "Breakfast Combo", "price": 18.0, "category": "Breakfast" },
 { "id": 2, "name": "Avocado Toast", "price": 14.0, "category": "Breakfast" }
]
```

## 7.5 List All Dining Tables

```
GET http://localhost:8080/api/tables
```

Response (200 OK):
```json
[
 { "id": 1, "tableNumber": 5, "capacity": 4, "status": "AVAILABLE" },
 { "id": 2, "tableNumber": 8, "capacity": 2, "status": "RESERVED" },
 { "id": 3, "tableNumber": 12, "capacity": 6, "status": "AVAILABLE" }
]
```

## 7.6 Get Available Tables

```
GET http://localhost:8080/api/tables/available
```

Response (200 OK): Tables 5 and 12 (status AVAILABLE).

## 7.7 Place an Order (with auto-calculated total)

```
POST http://localhost:8080/api/orders
Content-Type: application/json

{
 "tableNumber": 5,
 "customerName": "John",
 "items": [
 { "menuItemId": 1, "itemName": "Breakfast Combo", "quantity": 2, "unitPrice": 18.0 },
 { "menuItemId": 4, "itemName": "Fresh Juice", "quantity": 1, "unitPrice": 8.0 }
 ]
}
```

Response (201 Created):
```json
{
 "id": 1,
 "tableNumber": 5,
 "customerName": "John",
 "status": "PENDING",
 "totalAmount": 44.0,
 "createdAt": "2026-05-28T15:01:28.610897",
 "items": [
 { "id": 1, "menuItemId": 1, "itemName": "Breakfast Combo", "quantity": 2, "unitPrice": 18.0 },
 { "id": 2, "menuItemId": 4, "itemName": "Fresh Juice", "quantity": 1, "unitPrice": 8.0 }
 ]
}
```

**Note:** Total $44.0 = (2 × $18.0) + (1 × $8.0) — auto-calculated.

## 7.8 Update Order Status

```
PUT http://localhost:8080/api/orders/1/status
Content-Type: application/json

{ "status": "PREPARING" }
```

Response (200 OK): Order status updated to "PREPARING". Table 5 marked as OCCUPIED.

## 7.9 Deliver Order (auto-releases table)

```
PUT http://localhost:8080/api/orders/1/status
Content-Type: application/json

{ "status": "DELIVERED" }
```

Response (200 OK): Order status = "DELIVERED". Table 5 automatically released to "AVAILABLE".

## 7.10 Get Active Orders

```
GET http://localhost:8080/api/orders/active
```

Response (200 OK): All non-delivered orders.

---

# 8. cURL Testing Commands

```bash
# List restaurants
curl http://localhost:8080/api/restaurants

# Search by cuisine
curl "http://localhost:8080/api/restaurants/search?cuisine=Indian"

# Get restaurant menu
curl http://localhost:8080/api/restaurants/1/menu-items

# Get menu by category
curl http://localhost:8080/api/menu-items/category/Breakfast

# List tables
curl http://localhost:8080/api/tables

# Get available tables
curl http://localhost:8080/api/tables/available

# Create order (auto-calculates total)
curl -X POST http://localhost:8080/api/orders \
 -H "Content-Type: application/json" \
 -d '{"tableNumber":5,"customerName":"John","items":[{"menuItemId":1,"itemName":"Breakfast Combo","quantity":2,"unitPrice":18},{"menuItemId":4,"itemName":"Fresh Juice","quantity":1,"unitPrice":8}]}'

# Update order status
curl -X PUT http://localhost:8080/api/orders/1/status \
 -H "Content-Type: application/json" \
 -d '{"status":"PREPARING"}'

# Get active orders
curl http://localhost:8080/api/orders/active

# Delivered orders auto-release table to AVAILABLE
curl -X PUT http://localhost:8080/api/orders/1/status \
 -H "Content-Type: application/json" \
 -d '{"status":"DELIVERED"}'
```

---

# 9. Database Schema

Generated by Hibernate `ddl-auto=update`:

```sql
CREATE TABLE restaurants (
 id BIGINT AUTO_INCREMENT,
 active BOOLEAN NOT NULL,
 cuisine VARCHAR(255),
 delivery_fee DOUBLE NOT NULL,
 delivery_time INT NOT NULL,
 image VARCHAR(255),
 location VARCHAR(255),
 name VARCHAR(255) NOT NULL,
 phone VARCHAR(255),
 rating DOUBLE NOT NULL,
 PRIMARY KEY (id)
);

CREATE TABLE menu_items (
 id BIGINT AUTO_INCREMENT,
 available BOOLEAN NOT NULL,
 category VARCHAR(255),
 description VARCHAR(255),
 image VARCHAR(255),
 name VARCHAR(255) NOT NULL,
 popular BOOLEAN NOT NULL,
 prep_time INT NOT NULL,
 price DOUBLE NOT NULL,
 rating DOUBLE NOT NULL,
 restaurant_id BIGINT,
 PRIMARY KEY (id),
 FOREIGN KEY (restaurant_id) REFERENCES restaurants(id)
);

CREATE TABLE menu_item_dietary (
 menu_item_id BIGINT NOT NULL,
 dietary_tag VARCHAR(255),
 FOREIGN KEY (menu_item_id) REFERENCES menu_items(id)
);

CREATE TABLE dining_tables (
 id BIGINT AUTO_INCREMENT,
 capacity INT NOT NULL,
 status VARCHAR(255) NOT NULL,
 table_number INT NOT NULL UNIQUE,
 PRIMARY KEY (id)
);

CREATE TABLE food_orders (
 id BIGINT AUTO_INCREMENT,
 created_at TIMESTAMP,
 customer_name VARCHAR(255),
 status VARCHAR(255) NOT NULL,
 table_number INT NOT NULL,
 total_amount DOUBLE NOT NULL,
 PRIMARY KEY (id)
);

CREATE TABLE order_items (
 id BIGINT AUTO_INCREMENT,
 item_name VARCHAR(255),
 menu_item_id BIGINT,
 quantity INT NOT NULL,
 unit_price DOUBLE NOT NULL,
 order_id BIGINT,
 PRIMARY KEY (id),
 FOREIGN KEY (order_id) REFERENCES food_orders(id)
);
```

---

# 10. Running the Application

```bash
# Build and run
./gradlew bootRun

# The application starts at http://localhost:8080
# H2 Console: http://localhost:8080/h2-console
# JDBC URL: jdbc:h2:mem:staysyncdb
# Username: sa
# Password: (blank)
```
