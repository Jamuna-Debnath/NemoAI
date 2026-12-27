# 🐠 NemoAI – AI-Powered Personal Finance Companion

NemoAI is a personal finance companion designed to help users understand and manage their money more effectively. It provides tools to track income and expenses, manage budgets, monitor savings goals, analyze bank statements, and receive personalized financial guidance.

## ✨ Features

- **Financial Onboarding:** Set up your financial profile with income, expenses, savings, and EMI details.
- **Personalized Dashboard:** View your monthly financial overview and available balance.
- **Expense Tracking:** Add and manage daily transactions.
- **Budget Management:** Create budgets and monitor spending.
- **Savings Goals:** Set savings targets and track progress.
- **Daily Safe-to-Spend:** Get a suggested daily spending limit based on your remaining monthly balance.
- **Nemo Finance Assistant:** Get rule-based financial suggestions and answers to common money-management questions.
- **Voice Input:** Use speech recognition during financial onboarding.
- **Bank Statement Extraction:** Upload PDF bank statements and extract account and transaction information.
- **Financial Insights:** View helpful insights based on your financial information.
- **Spending Reminders:** Receive daily spending reminders.
- **Data Persistence:** Save financial information locally using AsyncStorage.

## 🛠️ Tech Stack

**Frontend**
- React Native
- Expo
- TypeScript

**Backend**
- Node.js
- Express.js

**Libraries and Tools**
- AsyncStorage
- Expo Document Picker
- Expo Speech Recognition
- Expo Notifications
- PDF.js
- Tesseract.js
- Git and GitHub

## 📱 Application Screenshots

Screenshots can be added here to demonstrate the application interface.

## 🚀 Getting Started

### Prerequisites

- Node.js
- npm
- Expo CLI / Expo development tools

### 1. Clone the repository

```bash
git clone https://github.com/Jamuna-Debnath/NemoAI.git
```

### 2. Navigate to the project

```bash
cd NemoAI
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the Expo application

```bash
npx expo start
```

### 5. Start the backend

Open another terminal:

```bash
cd backend
npm install
node server.mjs
```

**Note:** Update the backend API address in the mobile application to match your development machine's network address when testing on a physical device.

## 🔐 Important Notes

- Financial information is stored locally using AsyncStorage.
- The Nemo assistant currently uses rule-based responses and is not connected to a live LLM.
- Bank statement extraction requires the backend server to be running.
- This project is a prototype and should not be used as a substitute for professional financial advice.

## 👩‍💻 Developer

**Jamuna Debnath**

GitHub: [Jamuna-Debnath](https://github.com/Jamuna-Debnath)

---
