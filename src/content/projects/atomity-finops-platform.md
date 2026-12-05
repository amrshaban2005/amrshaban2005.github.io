---
title: "Atomity FinOps Platform"
description: "Contributed Go services and integration analysis for cloud cost, usage and resource optimization workflows."
categories: ["Backend", "System Analysis"]
featured: false
order: 0
kind: "Professional contribution"
cover: "../../assets/projects/atomity-finops-platform.svg"
technologies: ["Go", "REST / gRPC", "PostgreSQL", "Redis", "NATS JetStream", "Docker", "Kubernetes", "Terraform", "GitLab CI/CD", "Prometheus", "Grafana", "OpenTelemetry"]
status: "In Progress"
---

## Overview

A cloud-native, multi-tenant FinOps platform that processes cloud cost and resource-usage data to support reporting and optimization recommendations. The platform spans **23+ services**; my contribution covers services and workflows within that wider system.

## My role and contribution

**Senior Golang Backend Engineer**

I develop Go services, REST/gRPC APIs and asynchronous processing workflows, contribute to requirements and integration analysis, and design scalable, reliable, and maintainable backend solutions.

## Main features

- Cloud-account integration and cost/usage data processing.
- Resource-management workflows and optimization recommendations.
- Background jobs and service-to-service communication.
- Production monitoring and troubleshooting across distributed workflows.

## Architecture and reliability

The platform uses Go microservices, PostgreSQL, Redis and NATS JetStream, with containerized services deployed through Docker and Kubernetes. GitLab CI/CD supports automated testing and delivery.

I apply idempotent processing, retries, context propagation, timeouts and cancellation to keep asynchronous workflows reliable and manage worker lifecycles. API design includes interface compatibility and integration requirements across services.

## Testing and observability

I use unit and integration tests, benchmarks, pprof and race detection to investigate correctness and performance. Prometheus, Grafana and OpenTelemetry provide metrics and distributed tracing for service latency, throughput, error rates and cross-service troubleshooting.
