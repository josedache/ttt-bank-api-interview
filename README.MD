# TTT Bank API

A secure and scalable banking API built with TypeScript and Express, featuring user management and account operations.

## Project Architecture

### Core Modules

#### 1. User Module

The user module handles all user-related operations and authentication:

- `user-types.ts`: Type definitions for user entities
- `user-schema.ts`: Mongoose schema for user data
- `user-service.ts`: Business logic for user operations
- `user-router.ts`: API endpoints for user management

#### 2. Account Module

Manages banking account operations:

- `account-types.ts`: Type definitions for account entities
- `account-schema.ts`: Mongoose schema for account data
- `account-service.ts`: Business logic for account operations
- `account-router.ts`: API endpoints for account management

### Services Layer

The project implements three core services:

1. **Redis Service** (`redis.ts`)
    - Handles caching layer
    - Improves performance for frequently accessed data
    - Manages session storage

2. **Token Service** (`token.ts`)
    - JWT token generation and validation
    - Authentication management
    - Session handling

3. **Mongoose Service** (`mongoose.ts`)
    - Database connection management
    - MongoDB configuration
    - Schema initialization

## Technical Implementation

### 1. Database Design

#### User Schema

- Stores user authentication and profile information
- Implements password hashing with bcrypt
- Manages user roles and permissions

#### Account Schema

- Tracks account balances and transactions
- Maintains account status and type
- Links accounts to users

### 2. API Endpoints

#### User Management

- **POST /api/v1/users/signup** (`Create new user profile`)
- **POST /api/users/signin** (`Authenticate user`)
- **POST /api/users/refresh** (`Refresh user token`)
- **POST /api/users/logout** (`Logout user`)
- **GET /api/users/me** (`Get user profile`)
- **GET /api/users** (`Get all users by an admin`)

#### Account Management

- **POST /api/v1/accounts/transfer** (`Initiate tranfer to another account`)
- **POST /api/v1/accounts/fund** (`Fund account`)

### 3. Security Measures

1. **Authentication**
    - JWT-based authentication
    - Token expiration and refresh mechanism
    - Secure password hashing

2. **Data Protection**
    - Input validation
    - Request sanitization
    - Rate limiting

3. **Session Management**
    - Redis-based session storage
    - Token blacklisting
    - Concurrent session handling

## Setup Instructions

1. **Environment Setup**
   Create a `.env` file with the following variables:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/ttt-bank
   REDIS_URL=redis://localhost:6379
   JWT_SECRET=your-secret-key
   NODE_ENV=development
   ```

2. **Installation**
   ```bash
   # Install dependencies
   npm install

   # Start development server
   npm run dev

   # Build for production
   npm run build

   # Start production server
   npm start
   ```

## Module Details

### User Module

The user module implements:

- User registration with email verification
- Secure password handling
- Profile management
- Role-based access control

```typescript
interface IUser {
    id: string;
    email: string;
    passwordHash: string;
    role: 'user' | 'admin';
    createdAt: Date;
}
```

### Account Module

The account module handles:

- Account creation and management
- Balance tracking
- Transaction history
- Account status updates

```typescript
interface IAccount {
    owner: string;
    name: string;
    balance: number;
    currency: string;
    createdAt: Date;
}
```

## Data Flow

1. **User Authentication Flow**
   ```
   Client → Login Request → Validate Credentials → Generate JWT → Return Token
   ```

2. **Account Operation Flow**
   ```
   Client → JWT Validation → Account Operation → Update Database → Cache Update → Response
   ```

## Performance Optimizations

1. **Caching Strategy**
    - User profile caching
    - Account balance caching
    - Transaction history caching

2. **Database Optimization**
    - Indexed queries
    - Efficient schema design
    - Mongoose query optimization

## Error Handling

The API implements a centralized error handling mechanism with:

- Custom error classes
- Standardized error responses
- Detailed error logging

## Monitoring and Logging

- Request logging with Morgan

## Future Enhancements

1. **Feature Additions**
    - [ ] Multi-currency support
    - [ ] Scheduled transactions
    - [ ] Account statements generation
    - [ ] Two-factor authentication

2. **Technical Improvements**
    - [ ] WebSocket integration for real-time updates
    - [ ] Microservices architecture
    - [ ] Enhanced monitoring
    - [ ] Error tracking
    - [ ] Performance monitoring
    - [ ] Security audit logging