---
title: "Decentralized Insurance Platform"
description: "Contributed smart contracts and backend integrations for insurance policies, capital pools, underwriting and claims workflows."
categories: ["Blockchain", "Backend", "System Analysis"]
featured: true
order: 1
kind: "Professional contribution"
cover: "../../assets/projects/dein-insurance-platform.svg"
technologies: ["Solidity", "Go", "Node.js", "TypeScript", "Foundry", "Hardhat", "OpenZeppelin", "ethers.js", "web3.js", "Goldsky", "LayerZero", "Stargate"]
status: "Completed"
repositories:
  - label: Source repository
    url: https://github.com/Bridge-Mutual/Bridgemutual-v2
---

## Overview

DEIN is a decentralized insurance platform covering capital pools, policies, underwriting, premium distribution and claims governance.

## My role and contribution

**Senior Smart Contract, Blockchain & Backend Engineer**

I developed upgradeable Solidity contracts and Go/Node.js integrations, translating insurance rules into contract behavior and reliable on-chain/off-chain workflows.

## Main features

- Capital pools, insurance policies, underwriting, premium distribution and claims governance.
- DeFi fund allocation, deposits, withdrawals and automated rebalancing.
- Cross-chain fund transfers using LayerZero and Stargate.
- Reward distribution, contract-event indexing and transaction monitoring.

## Architecture and technical decisions

Solidity contracts implement insurance and financial workflows. Go and Node.js services connect external application workflows to those contracts through ethers.js and web3.js. Goldsky and subgraphs support event indexing and reconciliation of backend records with on-chain state.

I used idempotent processing and retry-safe execution for transaction workflows, accounting for confirmations, failures and synchronization between services and contracts. Upgrade-safe deployments included initialization checks, storage-layout compatibility, access controls, timelocked administration and multisignature approvals.

## Testing and security

I developed unit, fork, fuzz and invariant tests using Foundry and Hardhat, applied Slither static analysis and used Tenderly simulations to investigate transaction behavior. I supported security audits by documenting contract behavior, investigating findings, implementing fixes and verifying them through regression tests.

## Outcomes

- Developed, tested and deployed **50+ upgradeable contracts**.
- Contributed to an ecosystem managing **$20 million in funds**.
- Reduced smart-contract gas costs by approximately **40%**, while preserving security and upgradeability.
