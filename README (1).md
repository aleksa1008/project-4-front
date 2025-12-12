# ✨ Car Marketplace -- Full‑Stack Application

### 🚀 **Django REST Framework Backend** • ⚛️ **React Frontend**

A modern full‑stack **Car Marketplace Platform** where users browse
vehicles, dealers manage listings, and favorites can be saved for quick
access.\
Powered by a robust **Django REST API** and a dynamic **React** user
interface.

---

# 📊 ERD Overview

This project uses four main entities:

### 👤 **USER**

Handles authentication & user info.

### 🏢 **DEALER**

A seller profile linked to a user account.

### 🚗 **CAR**

Dealer‑listed vehicles with images & full details.

### ⭐ **FAVORITE**

Allows users to save cars they like.

These entities form a clean, scalable marketplace system supporting
authentication, dealer profiles, listings, and user favorites.

---

# 🗃️ Database Tables

---

## 👤 USER Table

| Field       |     Type |
| :---------- | -------: |
| **id (PK)** |      int |
| username    |   string |
| email       |   string |
| password    |   string |
| date_joined | datetime |

---

## 🏢 DEALER Table

| Field        |   Type |
| :----------- | -----: |
| **id (PK)**  |    int |
| user_id (FK) |    int |
| name         | string |
| location     | string |
| phone        | string |

📌 _Each user may have one dealer profile._

---

## 🚗 CAR Table

| Field        |     Type |
| :----------- | -------: |
| **id (PK)**  |      int |
| dealer_id FK |      int |
| title        |   string |
| make         |   string |
| model        |   string |
| year         |      int |
| price        |  decimal |
| mileage      |      int |
| description  |   string |
| images       |      img |
| status       |   string |
| created_at   | datetime |

📌 _A dealer can list multiple cars._

---

## ⭐ FAVORITE Table

| Field       |     Type |
| :---------- | -------: |
| **id (PK)** |      int |
| user_id FK  |      int |
| car_id FK   |      int |
| added_at    | datetime |

📌 _Many‑to‑many relationship: Users ↔ Cars._

---

# 🔗 Relationship Summary

| Relationship      |                Description |
| :---------------- | -------------------------: |
| **User ↔ Dealer** |                 One‑to‑One |
| **Dealer ↔ Car**  |                One‑to‑Many |
| **User ↔ Car**    | Many‑to‑Many via Favorites |

---

# 🧱 Tech Stack

## Backend (Django)

- Django\
- Django REST Framework\
- JWT Authentication\
- Pillow (images)\
- PostgreSQL

## Frontend (React)

- React
- Axios
- React Router
- Tailwind

---

# 🎯 Purpose of This Project

This system is ideal for:

- Car marketplace websites
- Dealer inventory management
- Vehicle classified platforms
- Automotive ecommerce

---
