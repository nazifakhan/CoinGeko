# 🪙 Crypto Dashboard

A React-based cryptocurrency dashboard that displays real-time coin data, historical price charts, and market information. Built with **React Query**, **Chart.js**, and contextual currency support.

---

## 🚀 Features

### 📊 [Coin Table]
- Paginated list of cryptocurrencies with:
  - Coin image, name, and symbol
  - Current price in the selected currency
  - 24-hour price change
  - Market capitalization
- Clickable rows navigate to detailed coin pages.
- Pagination controls (`Previous` / `Next`) to browse multiple pages.
- Integrated with global search: typing in the Navbar filters the table live.

---

### 📈 [Coin Info]
- Interactive line chart of historical coin prices using **Chart.js**.
- Time range selector:
  - 24 hours, 7 days, 30 days, 90 days, 365 days
- Dynamic chart labels:
  - Hourly timestamps for 1-day view
  - Formatted dates for longer ranges
- Styled chart with custom colors for axes and legends.

---

### 🔄 [Coin Info Container]
- Fetches historical coin data using **React Query**.
- Manages state for:
  - Selected time range (`days`)
  - Chart interval (`interval`)
- Passes data and state setters to the `CoinInfo` component.
- Handles loading and error states gracefully.

---

### 💱 [Currency Context]
- Provides global currency selection across the app.
- Navbar dropdown lets users switch between **USD** and **INR**.
- Ensures all coin prices and charts are displayed in the chosen currency.

---

### 🔍 [Navbar Search]
- Global search bar in the Navbar.
- Filters the CoinTable live as the user types.
- Shows matching results instantly without pressing Enter.
- Clicking a coin row or suggestion navigates to its details page.

---

## 🛠️ Tech Stack
- **React** – UI framework
- **React Query (@tanstack/react-query)** – Data fetching and caching
- **Chart.js + react-chartjs-2** – Interactive charts
- **React Router** – Navigation between pages
- **Tailwind CSS** – Styling and layout


![alt text](image-1.png)

![alt text](image-2.png)