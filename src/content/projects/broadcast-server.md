---
title: "Broadcast Server"
description: "A Go CLI application for real-time WebSocket broadcasting, concurrent clients and graceful server shutdown."
categories: ["Backend"]
featured: false
order: 2
kind: "Personal project"
cover: "../../assets/projects/broadcast-server.svg"
technologies: ["Go", "WebSockets", "Gorilla WebSocket"]
status: "Completed"
repositories:
  - label: Source repository
    url: https://github.com/amrshaban2005/broadcast-server
---

## Overview

A completed Go CLI application that enables real-time communication between multiple clients over WebSockets.

## Main features

- Anonymous client connections from local or remote terminals.
- Messages broadcast to every connected client except the sender.
- Connection and disconnection notifications.
- Concurrent message sending and receiving.
- Slow-client handling, write timeouts and graceful shutdown.

## Architecture

A central hub manages client registration, disconnection and message distribution. Each client session has a send queue, while goroutines and channels coordinate concurrent reads, writes and hub events.

## Technical decisions

The hub owns the active-client collection, serializing changes through its event loop. A client whose send queue cannot keep up is removed so it does not block broadcasting to other clients. Context cancellation coordinates server shutdown and connection cleanup.

The application uses Go, Gorilla WebSocket and the Go standard library.
