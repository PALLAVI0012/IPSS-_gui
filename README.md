# Interview Panel Suggestion System

## Overview


## Modules Completed

### 1. **Candidate Module**
- Developed using Angular standalone components and Angular Material.
- Full CRUD operations: Add, Update, Delete, View.
- Filter, Search (name, email, phone) functionality.
- Multi-selection using checkboxes.
- Backend implemented using FastAPI + SQLAlchemy + SQLite.
- Frontend integrated and tested with API.
- Custom readable candidate IDs (e.g., `C101`).

### 2. **Member Module**
- Frontend form and table implemented using Angular Material.
- Full CRUD functionality supported.
- Filters and checkbox-based multi-selection implemented.
- Backend fully functional using FastAPI + SQLAlchemy + SQLite.
- Integrated with frontend.

### 3. **Configuration Module**
- Angular form and table for managing system configurations.
- CRUD operations implemented.
- FastAPI backend built with SQLite support.
- Frontend connected and functional.

### 4. **Constitution Module**
- Frontend layout completed using Angular Material.
- Fields include rule name, description, applicableTo, and weight.
- Backend API implemented using FastAPI and SQLAlchemy.
- Placeholder added for ML logic if needed later.

### 5. **Panel Suggestion Module**
- Angular component created using standalone architecture.
- UI includes:
  - Candidate-wise suggested panel list
  - Dynamic table for panel members
  - Generate, Reload, Download options
- Dummy data displayed successfully via service.
- Comments added in code to indicate ML API integration points.

---

##  Integration & Styling

- Angular Material design applied to all modules.
- Sidebar + Header layout styled with consistent colors and padding.
- All forms made responsive with card-based structure.
- Buttons styled with flat and raised effects.
- Consistent design across all modules (no global theme file used).

---

## 🔁 Remaining Tasks / To Do

1. **Machine Learning Integration**
   - Backend ML logic needs to be integrated for generating panel suggestions.
   - Replace dummy data in `PanelSuggestionService` with real API calls to the ML model.
   - Endpoint: `/api/panel-suggestions` (to be implemented)

---

## 📁 Tech Stack

- **Frontend**: Angular (Standalone Components), Angular Material
- **Backend**: FastAPI, SQLAlchemy, SQLite
- **Language**: TypeScript, Python
- **Data Format**: JSON
- **Version Control**: Git

---

## ℹ️ Notes

- Each component includes code comments for maintainability and future enhancements.
- ML integration points are clearly marked in the `PanelSuggestionService` and `PanelSuggestionComponent`
