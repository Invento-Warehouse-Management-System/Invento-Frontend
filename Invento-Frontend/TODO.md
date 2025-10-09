# Invento Inventory System

![Invento Logo](assets/logo.png)

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![Status: MVP](https://img.shields.io/badge/Status-MVP-yellow)]()
[![Built with Next.js](https://img.shields.io/badge/Next.js-13-blue)]()
[![Built with TypeScript](https://img.shields.io/badge/TypeScript-4.9-blue)]()
[![Made by Sahan Pramuditha](https://img.shields.io/badge/Author-Sahan%20Pramuditha-orange)](https://github.com/sahanpramuditha)

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Live Demo](#live-demo)
3. [Screenshots & GIFs](#screenshots--gifs)
4. [Features](#features)
5. [Tech Stack](#tech-stack)
6. [System Architecture](#system-architecture)
7. [Setup & Installation](#setup--installation)
8. [Usage](#usage)
9. [Roadmap](#roadmap)
10. [Contributing](#contributing)
11. [License](#license)

---

## Project Overview

**Invento** is a modern, modular **Inventory Management System** designed for small-to-medium businesses.
It simplifies stock management, warehouse transfers, and customer tracking with an intuitive, web-based interface.

**Key Goals:**

* Real-time stock monitoring
* Multi-warehouse inventory management
* Role-based access for admin and staff
* Modular, scalable architecture for future expansion

---

## Live Demo

> 🚧 Backend integration pending
> [Open UI Demo](http://localhost:3000) *(Run locally)*

---

## Screenshots & GIFs

### Dashboard

![Dashboard](assets/dashboard.png)

### Product Management

![Product Management](assets/products.png)

### Stock Movement

![Stock Transfer](assets/stock_transfer.png)

### Example GIFs (animations & dynamic UI)

![Dashboard Animation](assets/dashboard_animation.gif)
![Stock Transfer GIF](assets/stock_transfer.gif)

> Tip: Use GIFs for radar charts, dynamic filtering, or stock movement animations to showcase functionality.

---

## Features

### ✅ MVP Features

* Dashboard analytics with charts
* CRUD for products, suppliers, and customers
* Stock movement between warehouses
* Search and filter for inventory items
* Role-based access (Admin / Staff)

### ⚡ Future Features

* Barcode & QR scanning support
* Low-stock automated alerts
* Accounting system integration
* Mobile app version for Android/iOS
* Multi-warehouse optimization & reporting

---

## Tech Stack

| Layer    | Technology                                      | Purpose                                 |
| -------- | ----------------------------------------------- | --------------------------------------- |
| Frontend | **Next.js** + **TypeScript** + **Tailwind CSS** | Dynamic, modular UI                     |
| Backend  | **Planned: Node.js / Laravel**                  | APIs, authentication, business logic    |
| Database | **MongoDB / MySQL (Planned)**                   | Inventory, user, transaction storage    |
| Tools    | Git, GitHub, VSCode                             | Version control, collaboration, editing |

---

## System Architecture

```text
User --> Frontend (Next.js UI) --> Backend API --> Database
         |                         |
         |-- Dashboard Analytics    |
         |-- Product/Stock CRUD     |
         |-- Warehouse Transfers    |
```

> Modular frontend architecture allows easy integration with backend APIs in the future.

---

## Setup & Installation

**Prerequisites:**

* Node.js >= 18
* npm / yarn
* Git

```bash
# Clone repository
git clone https://github.com/sahanpramuditha/Invento.git

# Navigate to project folder
cd Invento

# Install dependencies
npm install

# Run development server
npm run dev

# Open in browser
http://localhost:3000
```

---

## Usage

* Access the **Dashboard** for stock analytics.
* Add, update, or delete products, suppliers, and customers.
* Track stock transfers between warehouses.
* Use search and filter to find items quickly.

> Note: Backend integration is currently pending; UI demo only.

---

## Roadmap

| Version          | Features                                              | Status         |
| ---------------- | ----------------------------------------------------- | -------------- |
| **V0 (Current)** | UI development with Next.js, TypeScript, Tailwind CSS | ✅ Complete     |
| **V1**           | Backend API integration, CRUD with DB, Authentication | 🛠 In Progress |
| **V2**           | Advanced stock analytics, alerts, reporting           | 🔜 Planned     |
| **V3**           | Mobile app & multi-warehouse optimization             | 🔜 Planned     |

---

## Contributing

We welcome collaboration from developers and students!

1. Fork the repository
2. Create a feature branch:

```bash
git checkout -b feature/awesome-feature
```

3. Commit changes:

```bash
git commit -m "Add awesome feature"
```

4. Push to branch:

```bash
git push origin feature/awesome-feature
```

5. Open a Pull Request

**Coding Standards:** TypeScript, Tailwind CSS, modular React components.

---

## License

This project is licensed under the **MIT License**. See [LICENSE](LICENSE) for details.

---

**Project Lead:** Sahan Pramuditha – [GitHub](https://github.com/sahanpramuditha)
**Team:** BICT 2023 Batch, University of Colombo
