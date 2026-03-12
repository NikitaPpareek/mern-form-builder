# 📋 No-Code Dynamic Form Builder

A full-stack web app that lets admins visually build forms, share them with users, collect responses, and analyze the data — all without writing any code.

---

## 🛠 Tech Stack

| Layer      | Tech                          |
|------------|-------------------------------|
| Frontend   | React.js + React Router + Axios |
| Styling    | Tailwind CSS                  |
| Backend    | Node.js + Express.js          |
| Database   | MongoDB + Mongoose            |

---

## 📁 Project Structure

```
form-builder/
├── backend/
│   ├── models/
│   │   ├── Form.js          # Mongoose schema for forms
│   │   └── Response.js      # Mongoose schema for responses
│   ├── routes/
│   │   ├── forms.js         # CRUD routes for forms
│   │   └── responses.js     # Routes for responses
│   ├── server.js            # Express server entry point
│   ├── .env.example         # Environment variable template
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── FormBuilder.jsx  # Form fields + customization editor
    │   │   ├── FieldEditor.jsx  # Single field config panel
    │   │   └── DynamicForm.jsx  # Renders form for users
    │   ├── pages/
    │   │   ├── AdminDashboard.jsx  # All forms list
    │   │   ├── CreateForm.jsx      # Build/edit form
    │   │   ├── FillForm.jsx        # Public form fill page
    │   │   └── Responses.jsx       # View & export responses
    │   ├── services/
    │   │   └── api.js          # Axios API calls
    │   ├── App.js              # React Router setup
    │   └── index.js
    ├── tailwind.config.js
    └── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js ≥ 16
- MongoDB (local or Atlas)
- npm

---

### 1. Clone / Set Up the Project

```bash
# If you have the zip, extract it and cd into it
cd form-builder
```

---

### 2. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy and configure environment variables
cp .env.example .env
# Edit .env with your MongoDB URI if needed

# Start the server
node server.js
# or for auto-reload during development:
npx nodemon server.js
```

The backend runs on **http://localhost:5000**

---

### 3. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Start the React development server
npm start
```

The frontend runs on **http://localhost:3000**

---

## 📡 API Reference

### Forms

| Method | Endpoint                    | Description             |
|--------|-----------------------------|-------------------------|
| GET    | /api/forms                  | Get all forms           |
| GET    | /api/forms/:id              | Get single form         |
| POST   | /api/forms                  | Create new form         |
| PUT    | /api/forms/:id              | Update form             |
| DELETE | /api/forms/:id              | Delete form + responses |
| POST   | /api/forms/:id/duplicate    | Duplicate a form        |

### Responses

| Method | Endpoint                    | Description             |
|--------|-----------------------------|-------------------------|
| POST   | /api/responses              | Submit a response       |
| GET    | /api/responses/:formId      | Get form responses      |

---

## 🗄 Database Schemas

### Form

```js
{
  title: String,
  description: String,
  fields: [
    {
      label: String,
      type: 'text' | 'dropdown' | 'checkbox' | 'radio',
      placeholder: String,
      required: Boolean,
      options: [String]   // for dropdown, checkbox, radio
    }
  ],
  customization: {
    primaryColor: String,
    backgroundColor: String,
    fontStyle: String,
    fieldAlignment: 'left' | 'center'
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Response

```js
{
  formId: ObjectId,
  answers: Object,    // { "Field Label": value }
  submittedAt: Date
}
```

---

## ✨ Features

### Admin
- ✅ Create forms visually — no code
- ✅ Supported field types: Text, Dropdown, Checkbox, Radio
- ✅ Per-field config: label, placeholder, required toggle, options
- ✅ Reorder fields (move up/down)
- ✅ Customize: primary color, background color, font, alignment
- ✅ Live preview mode before publishing
- ✅ Edit, Duplicate, Delete forms
- ✅ Copy shareable link to clipboard

### Analytics
- ✅ Response count
- ✅ Answer distribution for choice fields (bar charts)
- ✅ First/latest response timestamps
- ✅ Export all responses as CSV

### Users
- ✅ Fill any form via unique URL `/form/:id`
- ✅ Fully responsive (mobile, tablet, desktop)
- ✅ Thank-you screen after submission

---

## 🔧 Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/formbuilder
```

For MongoDB Atlas:
```env
MONGO_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/formbuilder
```

---

## 📝 Notes

- The frontend dev server proxies API requests to `http://localhost:5000` via `package.json`'s `"proxy"` field.
- For production, set `REACT_APP_API_URL` in the frontend to your deployed backend URL.
