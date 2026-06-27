# ImageIt

ImageIt is an AI-powered image generation web application that allows users to generate high-quality images from text prompts. The platform includes secure authentication, a credit-based usage system, and image download functionality.

## Features

* AI Image Generation from text prompts
* User Authentication and Authorization
* Credit-Based Usage System
* Purchase Additional Credits
* Download Generated Images
* Responsive User Interface
* Secure Backend APIs

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Axios
* React Toastify

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

### Third-Party Services

* ClipDrop API (Image Generation)
* Razorpay (Payments)

## Project Structure

```text
ImageIt/
│
├── client/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── models/
│   └── package.json
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd ImageIt
```

### Frontend Setup

```bash
cd client
npm install
npm run dev
```

### Backend Setup

```bash
cd server
npm install
npm start
```

## Environment Variables

Create a `.env` file inside the server directory and add the required environment variables:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLIPDROP_API=your_clipdrop_api_key
RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

## Future Improvements

* Image History
* User Dashboard
* Multiple AI Models
* Image Variations and Editing
* Dark Mode
* Prompt Templates

## Author

## Website is live.
🌐 Live Demo: https://imageit-frontend.onrender.com
💻 GitHub: https://github.com/Dakshicodes/ImageIT

Daksh Chauhan

B.Tech Artificial Intelligence and Data Science
IIT Patna
