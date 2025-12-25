# Data Library

This directory contains all the centralized data used across the application.

## Structure

```
lib/
└── data/
    ├── index.ts          # Central export file for all data
    ├── products.ts       # Product data (featured, upcoming, related)
    ├── features.ts       # Features section data
    ├── testimonials.ts   # Customer testimonials
    ├── blogs.ts          # Blog posts data
    ├── brands.ts         # Collaboration brands
    ├── contact.ts        # Contact details
    └── navigation.ts     # Navigation menu items
```

## Usage

Import data from the central index file:

```typescript
import { featuredProducts, upcomingProducts } from '@/lib/data';
```

Or import from specific files:

```typescript
import { featuredProducts } from '@/lib/data/products';
import { features } from '@/lib/data/features';
```

## Data Types

Each data file exports:
1. TypeScript interfaces for type safety
2. Constant arrays with the actual data

This ensures consistency and makes data management easier across the application.
