
# My First Blog

A Vue.js blog application with user authentication and post management.

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v18 or higher)
- npm or yarn
- Git

## Project Setup

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/myfirstblog.git
cd myfirstblog
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory of your project:

```bash
touch .env
```

Add the following environment variables to your `.env` file:

```env
VITE_API_URL=http://localhost:8000/
```

Note: Make sure your backend API is running on the specified URL (default: http://localhost:8000/)

## Running the Application

### Development Mode

To start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or another port if 5173 is occupied).

### Production Build

To create a production build:

```bash
npm run build
```

The build files will be generated in the `dist` directory.

### Preview Production Build

To preview the production build:

```bash
npm run preview
```

## Project Structure

```
myfirstblog/
├── public/                 # Static assets
├── src/
│   ├── api/               # API configuration and endpoints
│   │   ├── auth.js        # Authentication API calls
│   │   ├── index.js       # Axios configuration
│   │   └── posts.js       # Posts API calls
│   ├── components/        # Vue components
│   │   ├── Header.vue
│   │   ├── NavBar.vue
│   │   └── SideBar.vue
│   ├── composables/       # Vue composables
│   │   └── useAuth.js     # Authentication composable
│   ├── router/            # Vue Router configuration
│   │   └── index.js
│   ├── store/             # Pinia store
│   │   └── auth.js        # Authentication store
│   ├── views/             # Vue views/pages
│   │   ├── BlogView.vue
│   │   ├── BookView.vue
│   │   ├── DocsView.vue
│   │   ├── HomeView.vue
│   │   ├── LoginFormView.vue
│   │   ├── ProfileView.vue
│   │   ├── RegisterView.vue
│   │   ├── SigninView.vue
│   │   ├── UploadView.vue
│   │   └── WelcomView.vue
│   ├── App.vue            # Root component
│   ├── main.js            # Application entry point
│   └── style.css          # Global styles
├── .env                   # Environment variables
├── .gitignore            # Git ignore file
├── index.html            # HTML template
├── package.json          # Project dependencies
├── README.md             # This file
└── vite.config.js        # Vite configuration
```

## Features

- User authentication (login/register)
- Post management
- Responsive design with Tailwind CSS
- Vue Router for navigation
- Pinia for state management
- Axios for API communication

## API Integration

The application is configured to communicate with a backend API running on `http://localhost:8000/`. Make sure your backend server is running before starting the frontend application.

### Authentication Endpoints

- `POST /auth/token` - User login
- `POST /auth` - User registration

## Troubleshooting

### Common Issues

1. **API Connection Error**
   - Ensure your backend server is running on the correct port
   - Check the `VITE_API_URL` in your `.env` file

2. **Login/Register Form Not Working**
   - Check browser console for errors
   - Verify API endpoints are accessible
   - Ensure form data is being sent correctly

3. **Build Errors**
   - Clear node_modules and reinstall: `rm -rf node_modules && npm install`
   - Check for any missing dependencies

### Development Tips

- Use browser developer tools to inspect network requests
- Check the console for any JavaScript errors
- Verify environment variables are correctly set

## Technologies Used

- Vue 3
- Vue Router
- Pinia
- Axios
- Tailwind CSS
- Vite

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Commit your changes
5. Push to the branch
6. Create a Pull Request

## License

This project is licensed under the MIT License.
