# MovieList 🎬

A movie discovery application built with **React** and **Vite**, using the **TMDB API** to fetch popular movies and search for movies by title. Users can browse movies and manage a personal favorites list.

## 📖 Overview

MovieList is a frontend web application that allows users to discover popular movies, search for specific titles, and save movies to a favorites list.

The application uses React components and the Context API to organize and manage application state. React Router handles navigation between the home page and favorites page, while the TMDB API provides movie data.

## 📸 Screenshots
<img width="1892" height="857" alt="Screenshot 2026-12-06 231246" src="https://github.com/user-attachments/assets/edce30a0-c3a0-41b8-811f-7793bafa85ff" />

## 📸 Preview
https://github.com/user-attachments/assets/25afc318-0b85-4d54-b58b-e69d3335dac6

## ✨ Features

- Browse popular movies using the TMDB API
- Search for movies by title
- Display movie listings using reusable React components
- Add movies to a favorites list
- View saved favorites on a dedicated page
- Manage shared application state using React Context API
- Navigate between pages using React Router
- Display loading indicators while fetching movie data
- Handle errors when API requests fail

## 🛠️ Technologies Used

- **React** – Building the user interface
- **Vite** – Development server and build tool
- **JavaScript (ES6+)** – Application logic
- **React Router** – Client-side navigation
- **React Context API** – Shared application state
- **TMDB API** – Movie data and search functionality
- **HTML5 & CSS3** – Structure and styling
- **Git & GitHub** – Version control

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm (included with Node.js)
- A TMDB API key

### 1. Clone the repository

```bash
git clone https://github.com/sreiryheng/MovieList.git
```

### 2. Navigate to the project folder

```bash
cd MovieList
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory of the project.

Add your TMDB API key:

```env
VITE_TMDB_API_KEY=your_api_key_here
```

You can obtain an API key by creating an account at [The Movie Database (TMDB)](https://www.themoviedb.org/).

**Note:** Never commit your actual `.env` file to GitHub. The repository includes an `.env.example` file as a configuration template.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173/
```

## 📂 Project Structure

```text
MovieList/
│
├── src/
│   ├── components/
│   │   ├── MovieCard.jsx
│   │   └── NavBar.jsx
│   │
│   ├── contexts/
│   │   └── MovieContext.jsx
│   │
│   ├── css/
│   │   ├── App.css
│   │   ├── Favorites.css
│   │   ├── Home.css
│   │   ├── index.css
│   │   ├── MovieCard.css
│   │   └── Navbar.css
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   └── Favorites.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   └── main.jsx
│
├── public/
├── .env.example
├── .gitignore
├── README.md
├── eslint.config.js
├── index.html
├── package.json
├── package-lock.json
└── vite.config.js
```

## 📚 What I Learned

Through this project, I practiced:

- Building reusable components with React
- Managing application state using `useState` and the Context API
- Using `useEffect` to fetch data when a component loads
- Working with third-party APIs using `fetch()` and `async/await`
- Implementing movie search functionality
- Handling loading states and API errors
- Implementing client-side navigation with React Router
- Managing environment variables in a Vite application
- Organizing a React project into components, pages, contexts, and services

## 🔐 API and Security

- Uses the TMDB API to retrieve movie information.
- Stores the API key in a local `.env` file during development.
- Excludes `.env` from version control.
- Provides `.env.example` as a configuration template.

**Note:** Vite exposes environment variables prefixed with `VITE_` to client-side code. The TMDB API key should not be considered secret in a deployed frontend application.

## 👤 Author

**Terry Heng**

GitHub: [sreiryheng](https://github.com/sreiryheng)

Project Repository: [MovieList](https://github.com/sreiryheng/MovieList)

## 🎬 Acknowledgments

Movie data provided by [The Movie Database (TMDB)](https://www.themoviedb.org/).
