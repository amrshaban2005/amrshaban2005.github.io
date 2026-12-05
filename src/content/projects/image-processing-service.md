---
title: "Image Processing Service"
description: "A full-stack image editor with uploads, transformations and downloads, powered by asynchronous Go workers."
categories: ["Backend", "Frontend"]
featured: true
order: 1
kind: "Personal project"
cover: "../../assets/projects/image-processing-service.svg"
technologies: ["Go", "React", "TypeScript", "PostgreSQL", "REST API", "JWT", "Tailwind CSS", "TanStack Query"]
status: "Completed"
repositories:
  - label: Source repository
    url: https://github.com/amrshaban2005/image-processing-service
---

## Overview

A completed full-stack application for uploading, managing, transforming and downloading images. A React editor provides the interface while Go background workers process transformations asynchronously.

## Main features

- User registration and JWT-based login.
- Image uploads, gallery, pagination and metadata.
- An editor for resize, crop, rotate, flip, mirror and watermark operations.
- Compression, format conversion, grayscale and sepia filters.
- Processing-status updates and downloads of original or processed images.

## Architecture

The React frontend communicates with a Go REST API. PostgreSQL stores user and image metadata, and local storage holds image files. The application separates domain logic and application services from HTTP, persistence, storage and image-processing adapters.

## Asynchronous processing

Transformation requests create jobs that are queued for a worker pool. Go goroutines and channels coordinate background processing while the frontend polls job status and displays the result when processing finishes.

## Technical decisions

I used a ports-and-adapters structure to keep business logic independent of infrastructure. React, TypeScript, Tailwind CSS, React Router and TanStack Query support the gallery, editor and asynchronous request states.
