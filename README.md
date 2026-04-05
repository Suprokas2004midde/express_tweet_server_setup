```markdown
# Express MVC API Backend

A robust Node.js and Express backend application built with a strict Model-View-Controller (MVC) and layered architecture. This project serves as an API for managing tweets and comments, featuring data validation, profanity filtering, Cloudinary image integration, and API versioning.

## 🚀 Features

* **Layered Architecture:** Clear separation of concerns using Routes, Controllers, Services, Repositories, and Database Models.
* **API Versioning:** Supports `/api/v1` and `/api/v2` endpoints for backward compatibility and feature expansion.
* **Image Uploads:** Seamless image uploading using `multer` and `cloudinary` with strict file type and size filtering.
* **Data Validation:** Schema validation using `Zod` to ensure data integrity before it reaches the controllers.
* **Profanity Filtering:** Middleware/Service level integration of `bad-words` to automatically clean inappropriate content.
* **Database Integration:** MongoDB object modeling utilizing `mongoose`.
* **Server-Side Rendering:** Basic EJS setup for rendering views (e.g., home page).

## 🛠️ Tech Stack

* **Runtime:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB & Mongoose
* **Validation:** Zod
* **File Uploads:** Multer, Multer-Storage-Cloudinary
* **Cloud Storage:** Cloudinary
* **Templating Engine:** EJS
* **Environment Variables:** dotenv

## 📁 Project Structure

```text
src/
├── config/             # Environment and Database configuration
├── controllers/        # Request handlers (extracts req data, sends res)
├── middlewares/        # Custom middlewares (e.g., Multer/Cloudinary upload)
├── repository/         # Database access layer (Mongoose queries)
├── routes/             # API route definitions (v1, v2)
├── schema/             # Mongoose models/schemas
├── services/           # Core business logic (profanity filtering, etc.)
├── validators/         # Zod schemas and validation middlewares
├── views/              # EJS template files
└── index.mjs           # Application entry point
```

## ⚙️ Prerequisites

Before you begin, ensure you have the following installed:
* [Node.js](https://nodejs.org/) (v16 or higher)
* [MongoDB](https://www.mongodb.com/) (Local instance or MongoDB Atlas)
* A [Cloudinary](https://cloudinary.com/) account for image uploads

## 🔧 Installation & Setup

**1. Clone the repository:**
```bash
git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
cd your-repo-name
```

**2. Install dependencies:**
```bash
npm install
```
*(Note: If you face peer dependency issues with Cloudinary, use `npm install --legacy-peer-deps`)*

**3. Set up environment variables:**
Create a `.env` file in the root directory and add the following keys:
```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

**4. Start the development server:**
```bash
npm run dev
# or
node src/index.mjs
```

## 🌐 API Endpoints

### Version 2 (`/api/v2`)

#### Comments
* **GET `/api/v2/comments`**
  * Fetches comments (Version 2 welcome route).
* **GET `/api/v2/comments/:id`**
  * Fetches a specific comment by ID.
* **POST `/api/v2/comments`**
  * Creates a new comment.
  * **Content-Type:** `multipart/form-data`
  * **Payload:** * `content` (text, max 50 chars)
    * `image` (file: jpg, png, webp, max 5MB) - *Optional*

#### Tweets
* **GET `/api/v2/tweets`**
  * Fetches tweets (Version 2 welcome route).
* **GET `/api/v2/tweets/:id`**
  * Fetches a specific tweet by ID.

### Version 1 (`/api/v1`)
*(Legacy endpoints for testing basic route structures)*
* **GET `/api/v1/comments`**
* **GET `/api/v1/comments/:id`**
* **GET `/api/v1/tweets`**
* **GET `/api/v1/tweets/:id`**

## 🛡️ Error Handling

The API includes built-in error handling for:
* **Validation Errors:** Zod intercepts invalid JSON payloads and returns detailed `400 Bad Request` messages.
* **File Upload Errors:** Multer rejects invalid file types (non-images) and files exceeding the 5MB limit.
* **Route Not Found:** A catch-all route returns a `404 Not Found` for unmapped endpoints.

## 👤 Author

**Suprokas Midde**

## 📄 License

This project is licensed under the MIT License.
```
