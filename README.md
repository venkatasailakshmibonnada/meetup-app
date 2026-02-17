# Meetup App 🤝

A React.js application that allows users to register for meetup topics. Built with React Context for state management and React Router for navigation.

## 🖥️ Live Demo

![Home Page](https://assets.ccbp.in/frontend/react-js/meetup/meetup-img.png)

## ✨ Features

- **Home Route** — Welcome page with a Register button
- **Register Route** — Form to enter name and select a topic
- **Not Found Route** — Displays a 404 page for invalid URLs
- **React Context** — Shares user data across components without prop drilling
- **Form Validation** — Shows error message if name is empty
- **Styled Components** — All styling done with styled-components

## 🛠️ Tech Stack

- React.js
- React Router DOM
- React Context API
- Styled Components

## 📁 Project Structure

```
meetup-app/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   └── index.js
│   │   ├── Home/
│   │   │   └── index.js
│   │   ├── Register/
│   │   │   └── index.js
│   │   └── NotFound/
│   │       └── index.js
│   ├── App.js
│   └── index.js
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- npm installed

### Installation

1. Clone the repository
```bash
git clone https://github.com/venkatasailakshmibonnada/meetup-app.git
```

2. Navigate to the project folder
```bash
cd meetup-app
```

3. Install dependencies
```bash
npm install
```

4. Start the app
```bash
npm start
```

5. Open in browser
```
http://localhost:3000
```

## 📱 Pages

### Home Page (`/`)
- Shows **"Welcome to Meetup"** before registration
- After registration shows **"Hello {name}"** and **"Welcome to {topic}"**

### Register Page (`/register`)
- Input field for name
- Dropdown to select a topic
- Shows error if name is empty
- Navigates to Home after successful registration

### Not Found Page
- Shown when user visits an invalid URL

## 🎨 Colors Used

| Color | Hex |
|-------|-----|
| Primary Blue | `#3b82f6` |
| Dark Blue | `#2563eb` |
| Dark Text | `#334155` |
| Grey Text | `#475569` |
| Error Red | `#ff0b37` |
| White | `#ffffff` |

## 👤 Author

**Venkatasailakshmibonnada**  
GitHub: [@venkatasailakshmibonnada](https://github.com/venkatasailakshmibonnada)
