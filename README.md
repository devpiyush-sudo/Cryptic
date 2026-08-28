# 💬 Talk-A-Tive

### A Real-Time MERN Stack Chat Application

Talk-A-Tive is a **real-time communication platform** built using the MERN stack. It allows users to communicate through **individual and group chats**, with real-time message and notification updates using Socket.IO.

---

## 🚀 Features

- 👤 User-based communication
- 💬 Individual chat
- 👥 Group chat
- ⚡ Real-time messaging using Socket.IO
- 🔔 Real-time notifications
- 🔎 User search
- 🗂️ Chat creation and management
- 📱 Responsive user interface
- 🔄 Dynamic UI updates
- ☁️ Cloud database using MongoDB Atlas

---

## 🏗️ System Architecture

The application follows a client-server architecture:

```text
                    ┌─────────────────────┐
                    │     React Client    │
                    │                     │
                    │ React + Context API │
                    │     + Socket.IO     │
                    └──────────┬──────────┘
                               │
                    REST API + Socket.IO
                               │
                               ▼
                    ┌─────────────────────┐
                    │  Node.js + Express  │
                    │                     │
                    │     REST APIs       │
                    └──────────┬──────────┘
                               │
                               ▼
                    ┌─────────────────────┐
                    │      MongoDB        │
                    │     + Mongoose      │
                    └─────────────────────┘
```

The frontend communicates with the Express backend through REST APIs, while Socket.IO provides real-time communication. MongoDB is used for persistent storage.

---

## 🛠️ Technology Stack

### Frontend

- **React.js**
- **Chakra UI**
- **Context API**
- **Axios**
- **Socket.IO Client**

React is used to create reusable UI components and efficiently update the interface when application state changes. Chakra UI is used for responsive interface design.

### Backend

- **Node.js**
- **Express.js**
- **Socket.IO**

Node.js provides non-blocking I/O, while Express is used for REST API routing. Socket.IO handles bidirectional real-time communication.

### Database

- **MongoDB**
- **Mongoose**
- **MongoDB Atlas**

MongoDB stores users, chats and messages. Mongoose provides schema definitions and database operations, while MongoDB Atlas provides cloud-based database hosting.

### Development & Deployment

- **GitHub**
- **Git Bash**
- Production build served through **Express**

GitHub is used as the project's source of truth, with the integrated frontend and backend maintained in the repository.

---

## 📂 Frontend Component Structure

The frontend follows a component-based structure:

```text
App
│
└── ChatProvider
    │
    └── ChatPage
        │
        ├── MyChats
        │
        └── ChatBox
            │
            ├── SingleChat
            │
            └── ScrollableChat
```

The application also contains modal components for operations such as creating and updating group chats.

---

## 🗄️ Database Structure

The application mainly uses three entities:

### User

Stores user profile information.

### Chat

Contains:

- Users participating in the chat
- Group administrator
- Latest message

### Message

Contains:

- Message content
- Sender reference
- Chat reference

Mongoose references and MongoDB `ObjectId` are used to connect the entities without unnecessarily duplicating user information.

---

## ⚡ Real-Time Message Flow

When a user sends a message, the process is:

```text
User sends message
       │
       ▼
POST /api/message
       │
       ▼
Express Backend
       │
       ▼
Store message in MongoDB
       │
       ▼
.populate()
       │
       ▼
Socket.IO emit
       │
       ▼
Recipient receives update
```

This allows the recipient to receive new messages without manually refreshing the page.

---

## 🔐 Risk Management

During development, several technical risks were considered.

### Mongoose Version

`execPopulate()` was deprecated, so the implementation was changed to direct `.populate()` with `await`.

### Environment Variables

The application ensures that `dotenv.config()` runs before establishing the MongoDB connection.

### Duplicate Notifications

A guard condition was added before creating notifications to prevent duplicate entries.

### MongoDB Security

Broad MongoDB access can be acceptable during development, but production deployment should restrict database access to the required hosting environment.

### Schema Validation

`trim: true` is used where appropriate to avoid unnecessary whitespace in fields.

---

## 📅 Development Plan

The project development was divided into stages.

### Stage 1 — Frontend Foundation

- State management
- Authentication-related functionality

### Stage 2 — Core Chat

- Chat interface
- User search
- Chat creation
- Group chat creation and management

### Stage 3 — Real-Time Features

- Messaging
- Socket.IO integration
- Real-time notifications

### Final Stage

- Production build
- Deployment hardening
- Integration testing
- User acceptance testing

---

## 👨‍💻 Team Responsibilities

| Member       | Main Responsibility                  |
| ------------ | ------------------------------------ |
| **Piyush**   | Backend, Node.js, Express, Socket.IO |
| **Tanishq**  | Frontend, React.js, Chakra UI        |
| **Gajanan**  | MongoDB, Mongoose, Database          |
| **Shreyash** | Socket.IO Support + Deployment       |
| **Suraj**    | Frontend UI Integration              |

The project presentation was organized so that members primarily presented the slides related to their contributions.

---

## 🔧 Installation

Clone the repository:

```bash
git clone <YOUR_REPOSITORY_URL>
cd Talk-A-Tive
```

Install dependencies:

```bash
npm install
```

Create a `.env` file and configure the required environment variables, including the MongoDB connection string.

Example:

```env
MONGO_URI=your_mongodb_connection_string
```

Then start the application using the project's configured start/development command.

> **Note:** The provided project material does not specify the exact `package.json` scripts or complete environment-variable list, so those should be taken from the actual repository configuration.

---

## 🌐 Deployment

The application architecture allows **Express to serve the React production build directly**, creating a single deployable application.

The deployment workflow is connected to the GitHub repository, allowing the deployed application to be updated as changes are pushed.

---

## 🔮 Future Improvements

The next development stage focuses on:

- Improving real-time notifications
- Deployment hardening
- Integration testing
- User acceptance testing
- Further stabilization of the complete application

The ultimate goal is to deliver a fully integrated real-time chat application where the **frontend, backend, database and Socket.IO communication work together smoothly**.

---

## 📄 Project Documentation

The project documentation includes:

- Logical MongoDB schema definitions
- Data Flow Diagrams (DFDs)
- Use-case boundaries
- Workflow diagrams
- Application architecture
- Database relationships

These documents provide a reference for implementing and maintaining the application.

---

## 👥 Contributors

**Talk-A-Tive Development Team**

- Piyush
- Tanishq
- Gajanan
- Shreyash
- Suraj

---

## ⭐ Project

**Talk-A-Tive — Real-Time MERN Stack Chat Application**

> Connect. Chat. Communicate. In Real Time.
