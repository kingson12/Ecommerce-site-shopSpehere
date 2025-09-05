# Overview

This is a modern full-stack eCommerce web application built with React and TypeScript. The application serves as a Nigerian online store called "NaijaShop" that sells fashion items, electronics, and groceries. It features a complete shopping experience with product browsing, cart management, checkout functionality, and customer contact features.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
The frontend is built as a Single Page Application (SPA) using React 18 with TypeScript. The application uses a component-based architecture with modern React patterns including hooks and functional components. Routing is handled by Wouter, a lightweight client-side router, providing navigation between Home, Cart, Checkout, and Contact pages.

The UI framework is built on top of Radix UI primitives with shadcn/ui components, providing accessible and customizable interface elements. Styling is implemented using Tailwind CSS with a custom design system that includes Nigerian-themed colors (green primary, yellow secondary) and comprehensive dark mode support.

State management is handled through React's built-in useState and useEffect hooks, with cart state persisted to localStorage. TanStack Query is integrated for potential server-side data fetching, though the current implementation uses static product data.

## Backend Architecture
The backend uses Express.js with TypeScript in ESM format. The server architecture follows a modular pattern with separate route handling and storage abstraction. Currently implements an in-memory storage system for user management, but is structured to easily transition to database-backed storage.

The application uses a full-stack TypeScript setup with shared schemas between client and server, ensuring type safety across the entire application. Session management is configured using connect-pg-simple for PostgreSQL session storage.

## Data Storage Solutions
The application is configured to use PostgreSQL as the primary database with Drizzle ORM for type-safe database operations. The database schema includes tables for users, products, and orders with proper relationships and constraints.

Product data is currently stored as static data in the frontend for development purposes, but the schema supports dynamic product management. Cart data is persisted to browser localStorage for immediate user experience, with the ability to sync to the database for logged-in users.

## Development and Build System
The build system uses Vite for fast development and optimized production builds. The application supports hot module replacement in development and includes error overlay functionality for debugging. The build process compiles both client and server code, with the client being served as static assets.

TypeScript configuration includes strict type checking with path mapping for clean imports. The project uses ESBuild for server-side bundling and includes comprehensive tooling for database migrations and schema management.

# External Dependencies

## UI and Styling
- **Radix UI**: Provides accessible, unstyled UI primitives for complex components like dialogs, dropdowns, and form elements
- **Tailwind CSS**: Utility-first CSS framework for styling with custom design tokens
- **Lucide React**: Icon library providing consistent iconography throughout the application
- **React Hook Form**: Form management with validation integration
- **Zod**: Schema validation for forms and data structures

## Database and Backend
- **Drizzle ORM**: Type-safe PostgreSQL ORM with migration support
- **Neon Database**: Serverless PostgreSQL database service (@neondatabase/serverless)
- **Express.js**: Web framework for the backend API
- **Connect PG Simple**: PostgreSQL session store for Express sessions

## State Management and Data Fetching
- **TanStack Query**: Powerful data fetching and caching library for React
- **Wouter**: Lightweight client-side routing library
- **date-fns**: Date manipulation and formatting utilities

## Development Tools
- **Vite**: Build tool with fast HMR and optimized builds
- **TypeScript**: Static type checking across the entire application
- **Replit Integration**: Development environment integration with cartographer and error modal plugins