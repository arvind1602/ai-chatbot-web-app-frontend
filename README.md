frontend/
│── public/                     # Static assets (favicon, images, etc.)
│   └── index.html              # Main HTML entry
│
│── src/
│   │── assets/                 # Images, icons, logos
│   │── components/             # Reusable UI components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Sidebar.jsx
│   │   └── UI/                 # Small generic components (Button, Modal, Loader)
│   │
│   │── features/               # Each AI feature as a module
│   │   ├── Chatbot/            # AI Chatbot feature
│   │   │   ├── Chatbot.jsx
│   │   │   ├── ChatMessage.jsx
│   │   │   └── chatbotApi.js
│   │   ├── ResumeBuilder/      # Resume & Cover Letter Generator
│   │   │   ├── ResumeForm.jsx
│   │   │   ├── ResumePreview.jsx
│   │   │   └── resumeApi.js
│   │   ├── BlogWriter/         # Blog generator
│   │   │   ├── BlogForm.jsx
│   │   │   └── blogApi.js
│   │   ├── EmailAssistant/     # Email writing tool
│   │   │   ├── EmailForm.jsx
│   │   │   └── emailApi.js
│   │   └── TravelPlanner/      # AI Trip Planner
│   │       ├── TravelForm.jsx
│   │       └── travelApi.js
│   │
│   │── pages/                  # Main app pages
│   │   ├── Home.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Profile.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   └── NotFound.jsx
│   │
│   │── context/                # React Context API (Auth, Theme, AI Responses)
│   │   ├── AuthContext.jsx
│   │   └── AiContext.jsx
│   │
│   │── hooks/                  # Custom React hooks
│   │   ├── useAuth.js
│   │   ├── useApi.js
│   │   └── useDarkMode.js
│   │
│   │── services/               # API requests to backend
│   │   ├── apiClient.js        # axios setup
│   │   └── authService.js      # login, signup, profile
│   │
│   │── styles/                 # Tailwind + custom styles
│   │   └── global.css
│   │
│   │── App.jsx                 # Main app component
│   │── main.jsx                # Vite entry point
│   │── router.jsx              # React Router setup
│
│── .env                        # API keys, env variables
│── package.json
│── tailwind.config.js
│── vite.config.js
