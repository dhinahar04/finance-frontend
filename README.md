# Finance Dashboard (FinanceDB)

A modern, high-performance financial tracking application built with **React**, **Vite**, **Tailwind CSS**, and **Zustand**.

## 🚀 Key Features
- **Modern Dashboard**: Clean, responsive UI with summary cards and real-time updates.
- **Data Visualization**: Interactive charts (Line & Pie) using **Recharts** to visualize balance history and expense breakdown.
- **State Management**: Scalable global state using **Zustand** with persistent storage.
- **Role-Based UI**: Switch between **Viewer** and **Admin** roles. Only admins can perform write operations (adding transactions).
- **Transaction Management**: Search, filter by type (Income/Expense), and sort transactions by date or amount.
- **Smart Insights**: Automatically calculates top spending categories and monthly spending variations.
- **Dark Mode**: Seamless dark/light theme transition with user preference persistence.
- **Fully Responsive**: Optimized for mobile and desktop screens.

## 🛠 Tech Stack
- **Frontend**: React (Functional Components + Hooks)
- **Styling**: Tailwind CSS v4 (Glassmorphism, CSS Variables)
- **Charts**: Recharts
- **State**: Zustand
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Build Tool**: Vite

## 📦 Setup & Installation
1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd frontend
   ```
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Run the development server**:
   ```bash
   npm run dev
   ```
4. **Build for production**:
   ```bash
   npm run build
   ```

## 🧠 Core Logic & Architecture

### State Management (Zustand)
We use Zustand for its simplicity and performance. The store manages `transactions` and the current `role`. Using the `persist` middleware, all data is automatically saved to `localStorage`, ensuring data persistence across page reloads.

### Role-Based Access Control (RBAC)
The UI dynamically adapts based on the `role` state.
- **Viewer**: Read-only access to all dashboard visualizations and tables.
- **Admin**: Full access, including the "Add Transaction" form and actions.

### Insights Logic
Insights are calculated on-the-fly using functional programming patterns. We compare the current month's total expenses against the previous month's using `date-fns` for accurate period handling.

---
Built by Antigravity AI.
