<div align="center">
  <img src="assets/crunchburguerlogo.png" alt="Crunch Burger Logo" width="420" />

  <h1>Crunch Burger</h1>
  <p>
    <strong>An artisanal burger ordering system built with a hand-crafted Python OOP back-end and an AI-assisted web front-end.</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python" />
    <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
    <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  </p>

  <p>
    <img src="https://img.shields.io/badge/Status-Active-success?style=flat-square" alt="Status" />
    <img src="https://img.shields.io/badge/Back--End-100%25%20Hand--Coded-blue?style=flat-square" alt="Back-End Hand-Coded" />
    <img src="https://img.shields.io/badge/Front--End-OpenCode%20(Muse%20Ember%201.1%20Free)-orange?style=flat-square" alt="Front-End OpenCode" />
  </p>
</div>

---

## 📖 Table of Contents

- [About the Project](#-about-the-project)
- [Development Transparency](#-development-transparency)
- [Tech Stack & Logos](#-tech-stack--logos)
- [Features](#-features)
- [Back-End Architecture (Python)](#-back-end-architecture-python)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Brand Assets](#-brand-assets)
- [Roadmap](#-roadmap)
- [Author](#-author)

---

## 🍔 About the Project

**Crunch Burger** is an artisanal burger ordering system designed to manage menus, customer orders, item removals, and real-time total calculations cleanly and reliably.

The project started as a Python terminal application applying core **Object-Oriented Programming (OOP)** principles learned during **CS50P** (Harvard's Introduction to Programming with Python), and later evolved with a web-based front-end interface featuring an artisanal burger house color palette (warm cream/dark charcoal, deep terracotta/burgundy, and golden mustard accents).

---

## 🤝 Development Transparency

I believe in being honest and clear about how software is built in a portfolio:

| Layer | Built By | Details |
| :--- | :--- | :--- |
| **Back-End** | **Me (100% Hand-Coded)** | Designed and implemented the entire Python architecture, including `Item` and `Pedido` classes, `@property` / `@setter` validation, menu creation (`criar_cardapio()`), indexing, error handling, and list comprehensions. |
| **Front-End** | **OpenCode (Muse Ember 1.1 Free)** | Generated with AI assistance to bring the visual interface, styling, responsive layout, and menu presentation to life. |

---

## 🛠️ Tech Stack & Logos

<p align="left">
  <a href="https://www.python.org/" target="_blank" rel="noreferrer">
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg" alt="Python" width="48" height="48" />
  </a>
  &nbsp;&nbsp;
  <a href="https://developer.mozilla.org/en-US/docs/Web/HTML" target="_blank" rel="noreferrer">
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/html5/html5-original.svg" alt="HTML5" width="48" height="48" />
  </a>
  &nbsp;&nbsp;
  <a href="https://developer.mozilla.org/en-US/docs/Web/JavaScript" target="_blank" rel="noreferrer">
    <img src="https://raw.githubusercontent.com/devicons/devicon/master/icons/javascript/javascript-original.svg" alt="JavaScript" width="48" height="48" />
  </a>
</p>

- **Python** — Core back-end logic, OOP models, validation, and CLI execution.
- **HTML5** — Semantic structure for the web menu and order interface.
- **JavaScript** — Dynamic client-side interactivity and cart/order handling.

---

## ✨ Features

- **Dynamic Menu Creation** — Structured menu generation via `criar_cardapio()` for clean readability and scope safety.
- **Object-Oriented Modeling** — Dedicated `Item` and `Pedido` classes keeping product data and order logic neatly separated.
- **Data Validation** — Protected attributes and input checks using Python `@property` and `@setter` decorators.
- **Order Management** — Add items, remove items (handling 0-based vs. 1-based user indexing smoothly), and view the current order.
- **Automatic Total Calculation** — Accurate running subtotal/total across all items in the order.
- **Resilient Error Handling** — Graceful handling of invalid inputs via `try/except` blocks without crashing the app.
- **Artisanal Web Interface** — Clean visual presentation with Crunch Burger branding, responsive layout, and high-resolution product visuals.

---

## 🧠 Back-End Architecture (Python)

The Python back-end was crafted around simplicity, readability, and maintainability:

- **`Item` Class**
  - Represents a single menu item (name and price).
  - Kept intentionally lean (removed unnecessary `categoria` attribute for simplicity).
  - Uses `@property` and `@setter` decorators to validate values before assignment.
- **`Pedido` Class**
  - Manages the customer's active order list.
  - Supports adding items, removing items safely by index, displaying the formatted order summary (`mostrar()`), and computing the total.
- **`criar_cardapio()` Function**
  - Encapsulates menu initialization to keep global scope clean and readable.
- **Pythonic Idioms**
  - Uses list comprehensions, defensive `try/except` blocks, and clear naming conventions throughout.

---

## 📁 Project Structure

```text
crunch-burger/
├── assets/
│   └── crunchburguerlogo.png   # Official Crunch Burger logo
├── backend/                    # Hand-coded Python OOP logic
│   └── ...                     # Item, Pedido, and criar_cardapio()
├── frontend/                   # UI generated with OpenCode (Muse Ember 1.1 Free)
│   ├── index.html
│   └── ...                     # Styles, scripts, and product images
└── README.md
