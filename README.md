[![Open in Visual Studio Code](https://classroom.github.com/assets/open-in-vscode-2e0aaae1b6195c2367325f4f02e2d04e9abb55f0b24a779b69b11b9e10269abc.svg)](https://classroom.github.com/online_ide?assignment_repo_id=21882205&assignment_repo_type=AssignmentRepo)


**News Aggregator API**

A fully functional Node.js + Express REST API that provides:

User authentication using bcrypt and JWT

User preference management

Integration with an external News API

Protected routes using middleware

Fully tested backend (all tests passing)

This project was built as part of the Airtribe Backend Development Guided Project.

**Features**
👤 User Authentication

Signup with name, email, password, and preferences

Password hashing using bcrypt

Login returns a JWT token

Duplicate email detection

🔐 Protected Routes

Requires Authorization: Bearer <token>

Custom JWT middleware validates token

📰 News Aggregation

Fetches personalized news from NewsAPI.org

Returns aggregated news based on user preferences

Defaults to general category if no preferences exist

⚙ Preferences Management

GET user preferences

UPDATE preferences

✅ All Tests Passing

"npm run test"

Project Structure

├── app.js
├── routes/
│   ├── auth.js
│   ├── users.js
│   └── news.js
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   └── newsController.js
├── middlewares/
│   └── authMiddleware.js
├── data/
│   └── users.js
├── test/
│   └── server.test.js
└── README.md

**Tech Stack**

Node.js
Express.js
bcrypt (password hashing)
jsonwebtoken (JWT authentication)
dotenv
supertest + tap for automated testing

**Installation & Setup**

git clone <your classroom repo link>
cd news-aggregator-api-abhishek70331

npm install

create .env file

JWT_SECRET=your_secret_key
NEWS_API_KEY=your_news_api_key
PORT=3000

**Running Tests**

Run all tests:
npm run test


Expected output:

15 passing
0 failing

**API Endpoints**

Auth Routes

POST /users/signup	=> Create a new user
POST /users/login	=> Authenticate user & return JWT

User Preference Routes (Protected)

GET	/users/preferences =>	Get user preferences
PUT	/users/preferences =>	Update user preferences

News Route (Protected)

GET	/news =>	Get news based on preferences

📝 How Authentication Works

On login, user receives a JWT token:

Authorization: Bearer <token>

Token is validated by authMiddleware.js

If valid → request continues
If invalid → 401 Unauthorized

📦 **External API Used**

NewsAPI.org

Used to fetch real-time news.

Endpoint example:

https://newsapi.org/v2/top-headlines?country=us&category=general&apiKey=YOUR_API_KEY
