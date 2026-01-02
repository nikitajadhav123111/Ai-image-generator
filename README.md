# Ai-image-generator
# AI Image Generator 🎨⚡

A simple AI Image Generation web application that uses **NVIDIA AI APIs** to generate images from text prompts. The project is built with **HTML, CSS, JavaScript, React, Node.js, and Express.js**, focusing on clean structure and easy understanding.

This project is beginner-friendly and suitable for learning how to connect a frontend with an AI-powered backend.

---

## 🚀 Features

* Generate images from text prompts
* Uses NVIDIA AI Image Generation API
* Simple and clean user interface
* React-based frontend
* Node.js + Express.js backend
* Easy to customize and extend

---

## 🧰 Tech Stack

### Frontend

* HTML
* CSS
* JavaScript
* React

### Backend

* Node.js
* Express.js

### AI Service

* NVIDIA Image Generation API

---

## 📂 Project Structure

```
ai-image-generator/
│── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── App.js
│   │   ├── index.js
│   ├── public/
│── server/                 # Backend (Node + Express)
│   ├── routes/
│   ├── server.js
│── .env                     # Environment variables (API keys)
│── package.json
│── README.md
```

---

## ⚙️ Installation

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/ai-image-generator.git
cd ai-image-generator
```

---

### 2️⃣ Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the `server` folder:

```
NVIDIA_API_KEY=your_nvidia_api_key_here
```

Start the backend server:

```bash
npm start
```

---

### 3️⃣ Frontend Setup

```bash
cd client
npm install
npm start
```

The app will run at:

```
http://localhost:3000
```

---

## ▶️ How It Works

1. User enters a text prompt in the UI
2. React frontend sends the prompt to the backend
3. Express server calls the NVIDIA Image Generation API
4. Generated image is returned and displayed on the screen

---

## 🖼️ Example Prompts

* "A futuristic robot standing in a city"
* "A cat wearing sunglasses, digital art"
* "Mountain landscape during sunset"

---

## 🔧 Configuration

You can change:

* API request parameters
* Image size
* Prompt settings

These settings are handled in the backend API route.









