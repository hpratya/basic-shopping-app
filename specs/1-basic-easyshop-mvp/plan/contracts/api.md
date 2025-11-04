# EasyShop API Contracts

## Products API

### GET /api/products
List all products with optional filtering
- Query params:
  - category: string
  - search: string
  - page: number
  - limit: number
- Response: ProductList

### GET /api/products/{id}
Get product details
- Path params:
  - id: string
- Response: Product

## Cart API

### GET /api/cart
Get current cart
- Requires: Authentication
- Response: Cart

### POST /api/cart/items
Add item to cart
- Requires: Authentication
- Request body: CartItem
- Response: Cart

### PUT /api/cart/items/{id}
Update cart item quantity
- Requires: Authentication
- Path params:
  - id: string
- Request body: { quantity: number }
- Response: Cart

## Orders API

### POST /api/orders
Create new order
- Requires: Authentication
- Request body: OrderCreate
- Response: Order

### GET /api/orders/{id}
Get order details
- Requires: Authentication
- Path params:
  - id: string
- Response: Order

## User API

### POST /api/users/register
Register new user
- Request body: UserRegister
- Response: User

### POST /api/users/login
Login user
- Request body: UserLogin
- Response: { token: string }

## Data Types

```typescript
interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  images: string[];
  variants?: {
    size?: string;
    color?: string;
  }[];
  stockLevel: number;
}

interface CartItem {
  productId: string;
  quantity: number;
  variantId?: string;
}

interface Cart {
  id: string;
  items: CartItem[];
  total: number;
}

interface Order {
  id: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped';
  shippingAddress: Address;
  createdAt: string;
}

interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

interface UserRegister {
  email: string;
  password: string;
  name: string;
}

interface UserLogin {
  email: string;
  password: string;
}
```