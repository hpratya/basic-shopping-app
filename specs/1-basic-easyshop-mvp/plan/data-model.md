# EasyShop Data Model

## Entities

### User
- id: UUID (PK)
- email: string (unique)
- password_hash: string
- name: string
- created_at: timestamp
- updated_at: timestamp
- last_login: timestamp
- status: enum ['active', 'inactive']

### Product
- id: UUID (PK)
- name: string
- description: text
- price: decimal
- category_id: UUID (FK)
- stock_level: integer
- created_at: timestamp
- updated_at: timestamp
- status: enum ['active', 'draft', 'discontinued']

### ProductVariant
- id: UUID (PK)
- product_id: UUID (FK)
- size: string (nullable)
- color: string (nullable)
- stock_level: integer
- price_adjustment: decimal
- sku: string (unique)

### Category
- id: UUID (PK)
- name: string
- description: text
- parent_id: UUID (FK, self-ref, nullable)
- created_at: timestamp
- updated_at: timestamp

### Cart
- id: UUID (PK)
- user_id: UUID (FK)
- created_at: timestamp
- updated_at: timestamp
- status: enum ['active', 'converted', 'abandoned']

### CartItem
- id: UUID (PK)
- cart_id: UUID (FK)
- product_id: UUID (FK)
- variant_id: UUID (FK, nullable)
- quantity: integer
- added_at: timestamp

### Order
- id: UUID (PK)
- user_id: UUID (FK)
- status: enum ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']
- total_amount: decimal
- shipping_address: jsonb
- created_at: timestamp
- updated_at: timestamp

### OrderItem
- id: UUID (PK)
- order_id: UUID (FK)
- product_id: UUID (FK)
- variant_id: UUID (FK, nullable)
- quantity: integer
- unit_price: decimal
- total_price: decimal

## Relationships

- User 1:N Cart (One user can have many carts)
- User 1:N Order (One user can have many orders)
- Product 1:N ProductVariant (One product can have many variants)
- Product N:1 Category (Many products belong to one category)
- Category 1:N Category (Self-referential for subcategories)
- Cart 1:N CartItem (One cart has many items)
- Order 1:N OrderItem (One order has many items)

## Indices

### Primary Indices
- All PKs are indexed by default

### Secondary Indices
- User.email (unique)
- Product.category_id
- ProductVariant.product_id
- ProductVariant.sku (unique)
- CartItem.cart_id
- OrderItem.order_id
- Category.parent_id

## Constraints

### Foreign Key Constraints
- ON DELETE RESTRICT for all FKs except:
  - Category.parent_id (ON DELETE SET NULL)
  - CartItem cascades
  - OrderItem restricts

### Check Constraints
- Product.price >= 0
- ProductVariant.stock_level >= 0
- CartItem.quantity > 0
- OrderItem.quantity > 0
- OrderItem.unit_price >= 0