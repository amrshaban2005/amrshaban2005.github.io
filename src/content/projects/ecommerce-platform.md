---
title: "E-commerce Platform"
description: "A Go microservices platform with a React storefront, shopping carts, inventory reservations and Stripe checkout."
categories: ["Backend", "Frontend"]
featured: true
order: 0
kind: "Personal project"
cover: "../../assets/projects/ecommerce-platform.svg"
technologies: ["Go", "React", "TypeScript", "PostgreSQL", "Redis", "RabbitMQ", "REST / gRPC", "Stripe"]
status: "Completed"
repositories:
  - label: Backend source
    url: https://github.com/amrshaban2005/ecommerce-backend
  - label: Frontend source
    url: https://github.com/amrshaban2005/ecommerce-frontend
---

## Overview

A completed full-stack e-commerce project combining Go microservices with a React storefront. It covers the customer journey from registration and product browsing to cart management and checkout.

## Main features

- User registration and login.
- Product catalog and shopping cart.
- Checkout with inventory reservations.
- Stripe payments and payment-event processing.
- Recovery of interrupted checkout work.

## Architecture

A REST API gateway routes requests to authentication, product, cart, order, inventory and payment services. The services follow hexagonal architecture and own separate PostgreSQL databases.

Services use gRPC for internal coordination, RabbitMQ for payment events and Redis for gateway rate limiting. The frontend uses React, TypeScript, React Router and TanStack Query.

## Checkout flow

1. The order service creates an order from the customer's cart.
2. Inventory is reserved before the payment session is prepared.
3. The customer continues to Stripe's hosted checkout.
4. A payment webhook is processed and published through RabbitMQ.
5. The order service finalizes reserved stock, removes purchased cart quantities and completes the order.

## Technical decisions

Idempotency keys prevent repeated checkout requests from creating duplicate work. Saved state, retry-safe operations and recovery processing allow interrupted steps to resume across service boundaries.
