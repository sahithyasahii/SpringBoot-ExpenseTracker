# Expense Tracker Application 💰

A full-stack Expense Tracker application developed using **React JS, Spring Boot, Java, and MySQL**. This application allows users to manage their daily expenses through a simple and user-friendly interface.

## 🚀 Project Overview

The Expense Tracker helps users record, view, update, and delete their expenses. It also provides a dashboard displaying total expenses, transaction count, monthly spending, and category-wise spending.

## ✨ Features

### Expense Management (CRUD)

- **Create Expense:** Add new expenses with details.
- **View Expenses:** Display all recorded expenses.
- **Update Expense:** Edit existing expense information.
- **Delete Expense:** Remove unwanted expenses.

### Dashboard

- Display total expenses.
- Display total number of transactions.
- Calculate current month's spending.
- Show category-wise spending using visual progress bars.

### User Interface

- Separate pages for adding and viewing expenses.
- Navigation using React Router.
- Colourful and responsive interface.
- Edit and Delete buttons for expense management.
- Form validation for required fields.

## 🛠️ Technologies Used

**Frontend**
- React JS
- JavaScript
- HTML5
- CSS3
- Bootstrap
- Axios
- React Router DOM
- Vite

**Backend**
- Java
- Spring Boot
- Spring Data JPA
- REST APIs
- Hibernate

**Database**
- MySQL

**Development Tools**
- Eclipse IDE
- Visual Studio Code
- MySQL Workbench
- Postman
- Git
- GitHub

## 📋 Expense Details

Each expense contains the following fields:

| Field | Description |
|---|---|
| expenseId | Unique expense ID |
| title | Expense title |
| amount | Expense amount |
| description | Expense description |
| category | Expense category |
| paymentMode | Cash, UPI, Card, etc. |
| expenseDate | Date of expense |
| merchantName | Merchant name |
| location | Expense location |

## 🔗 REST API Endpoints

Base URL: `http://localhost:9999/expense`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/create` | Create a new expense |
| GET | `/getExpenses` | Retrieve all expenses |
| GET | `/getExpense/{expenseId}` | Retrieve expense by ID |
| GET | `/getExpense/cat/{category}` | Retrieve expenses by category |
| PUT | `/update/{expenseId}` | Update an expense |
| DELETE | `/delete/{expenseId}` | Delete an expense |

## 📁 Project Structure

### React Frontend

```text
src/
│
├── App.jsx
├── Home.jsx
├── ExpenseList.jsx
├── Service.jsx
├── ExpenseTracker.css
└── main.jsx
```

### Spring Boot Backend

```text
src/main/java/
│
└── com.springpoc.expensetracker/
    │
    ├── controller/
    ├── service/
    ├── repository/
    └── model/
```

## ⚙️ Installation and Setup

### Prerequisites

- Java JDK
- Node.js and npm
- MySQL Server
- Eclipse IDE
- Visual Studio Code

### 1. Clone the Repository

```bash
git clone [YOUR_GITHUB_REPOSITORY_URL](https://github.com/sahithyasahii/SpringBoot-ExpenseTracker)
```

### 2. Start the Backend

1. Open the Spring Boot project in Eclipse.
2. Configure your MySQL database connection.
3. Run the Spring Boot application.
4. Backend runs on port `9999`.

### 3. Start the Frontend

Open the React project in Visual Studio Code and execute:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔄 Application Workflow

1. Open the Expense Tracker application.
2. Navigate to the Add Expense page.
3. Enter expense information and submit.
4. React sends the expense details to the Spring Boot REST API.
5. Spring Boot processes the request and stores the data in MySQL.
6. Navigate to All Expenses to view saved records.
7. Edit or delete expenses as required.
8. View dashboard spending summaries.

## 👩‍💻 Author

Developed as a full-stack development project using React JS, Spring Boot, Java, and MySQL.

---

**Expense Tracker – Manage Your Money, Track Your Spending!** 💜
