# Threadly

A modern, feature-rich social media feed application built with React. Threadly allows users to create, view, and interact with posts in a clean, intuitive interface.

## Features

### Authentication System

- **Sign In / Sign Up**: Secure authentication modal with form validation
- **User Session Management**: Persistent login sessions using localStorage
- **Form Validation**: Real-time email and password validation
- **User Profiles**: Automatic username generation and avatar creation
- **Guest Mode**: Browse posts without authentication

### Post Management

- **Rich Text Editor**: Create posts with a comprehensive toolbar including:
  - Text formatting (Bold, Italic)
  - Lists (Bullet, Numbered)
  - Code blocks and quotes
  - Emoji support
  - Voice input placeholder
- **Post Feed**: View all posts in a chronological feed
- **User-Specific Storage**: Each user's posts are stored separately
- **Post Actions**: Like, Comment, and Share buttons (UI ready for implementation)
- **Empty States**: Helpful messages when no posts exist

### User Experience

- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Modern UI**: Beautiful, clean interface built with Emotion CSS-in-JS
- **Keyboard Shortcuts**: ESC key to close modals
- **Auto-focus**: Smart focus management for better UX
- **404 Handling**: Custom not found page for invalid routes

## Tech Stack

- **React 18.3.1** - Modern UI library with hooks
- **Vite 5.4.19** - Fast build tool and dev server
- **Emotion** - CSS-in-JS styling solution
  - `@emotion/react` - Core styling library
  - `@emotion/styled` - Styled components
- **React Router DOM 6.30.1** - Client-side routing
- **Lucide React 0.462.0** - Beautiful icon library

## Prerequisites

- **Node.js** 20.19.0 or higher (or 22.12.0+)
- **Yarn** package manager

## Getting Started

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd feed-auth-flow-main
```

2. Install dependencies:

```bash
yarn install
```

3. Start the development server:

```bash
yarn dev
```

The application will be available at `http://localhost:8080`

### Build for Production

```bash
yarn build
```

The production build will be in the `dist/` directory.

### Preview Production Build

```bash
yarn preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── AuthModal.jsx   # Authentication modal (sign in/sign up)
│   ├── Button.jsx      # Reusable button component
│   ├── Header.jsx      # App header with login/logout
│   ├── PostCard.jsx    # Individual post display component
│   ├── PostEditor.jsx  # Rich text post editor
│   └── ToolbarGroup.jsx # Editor toolbar button group
├── contexts/           # React Context providers
│   └── AuthContext.jsx # Authentication state management
├── hooks/              # Custom React hooks
│   └── useFormValidation.js # Form validation logic
├── pages/              # Page components
│   ├── Index.jsx       # Main feed page
│   └── NotFound.jsx    # 404 error page
├── constants/          # Application constants
│   ├── auth.js         # Authentication constants
│   ├── editor.js       # Editor toolbar configuration
│   ├── postActions.js  # Post action buttons config
│   ├── posts.js        # Initial posts data
│   └── theme.js        # Theme constants
├── styles/             # Emotion CSS-in-JS styles
│   ├── authModal.styles.js
│   ├── button.styles.js
│   ├── global.js       # Global styles
│   ├── header.styles.js
│   ├── index.styles.js
│   ├── notFound.styles.js
│   ├── postCard.styles.js
│   └── postEditor.styles.js
├── utils/              # Utility functions
│   ├── breakpoints.js  # Responsive breakpoints
│   └── validation.js   # Form validation utilities
├── App.jsx             # Root component with routing
└── main.jsx            # Application entry point
```

## Authentication Flow

### Sign Up Process

1. User clicks "Sign up" in the auth modal
2. Enters email, password, and confirms password
3. Form validates:
   - Email format validation
   - Password minimum 6 characters
   - Password match confirmation
4. User account is created and stored in localStorage
5. User is automatically logged in
6. Username is auto-generated from email (part before @)

### Sign In Process

1. User clicks "Login" button in header
2. Enters email and password
3. System validates credentials against stored users
4. On success, user session is created and persisted
5. User can now create posts and interact with the feed

### Logout

- User clicks logout button in header
- Session is cleared from localStorage
- User returns to guest mode

## Post Creation Flow

1. **Authentication Check**:

   - If user tries to create a post without being logged in, auth modal opens
   - User must sign in/sign up to continue

2. **Post Editor**:

   - User types content in the rich text editor
   - Can use toolbar for formatting (currently UI only)
   - Placeholder: "How are you feeling today?"

3. **Publishing**:

   - Click "Publish" button (disabled if content is empty)
   - Post is created with:
     - Unique ID (timestamp-based)
     - User information (username, email, avatar)
     - Content and emoji
     - Timestamp ("Just now")
   - Post is added to the top of the feed
   - Editor is cleared

4. **Storage**:
   - Posts are stored in localStorage
   - Key format: `threadly_posts_{userEmail}`
   - Guest posts: `threadly_posts_guest`
   - Each user has their own separate post storage

## Key Components

### AuthModal

- Modal dialog for authentication
- Toggle between sign in and sign up modes
- Real-time form validation
- Error handling and display
- Keyboard accessible (ESC to close)

### PostEditor

- Rich text editor with comprehensive toolbar
- Authentication-gated (requires login to use)
- Toolbar includes formatting, lists, quotes, code blocks
- Action buttons for add, voice, emoji (UI ready)
- Publish button with validation

### PostCard

- Displays individual posts
- Shows user avatar, username, timestamp
- Post content with emoji
- Action buttons (Like, Comment, Share)
- Authentication required for actions

### Header

- App branding (Threadly logo)
- Login/Logout button
- Displays current user's username or email
- Responsive design

## Data Storage

The application uses **localStorage** for data persistence:

- **Users**: Stored under key `threadly_users`

  - Contains all registered user accounts
  - Includes email, password (plain text - demo only), and username

- **Current User**: Stored under key `threadly_current_user`

  - Contains currently logged-in user's email and username
  - Cleared on logout

- **Posts**: Stored under key `threadly_posts_{userEmail}`
  - Each user has their own post storage
  - Guest posts stored under `threadly_posts_guest`
  - Posts persist across page refreshes

## Demo Accounts

The application comes with pre-configured test accounts:

1. **Email**: `demo@example.com`  
   **Password**: `password123`  
   **Username**: Demo User

2. **Email**: `test@user.com`  
   **Password**: `testpass`  
   **Username**: Test User

You can also create new accounts using the sign up feature.

## Available Scripts

- `yarn dev` - Start development server on port 8080
- `yarn build` - Build for production
- `yarn preview` - Preview production build locally
- `yarn lint` - Run ESLint to check code quality

## Configuration

### Vite Configuration

- Development server runs on port **8080**
- Emotion JSX transform configured
- Path alias `@` points to `./src`

### Development Server

- Host: `::` (all network interfaces)
- Port: `8080`
- Hot Module Replacement (HMR) enabled

## Future Enhancements

The following features have UI components ready but need backend implementation:

- **Post Actions**: Like, Comment, Share functionality
- **Rich Text Formatting**: Actual formatting implementation in editor
- **Voice Input**: Voice-to-text post creation
- **Emoji Picker**: Full emoji selection interface
- **User Profiles**: Extended user profile pages
- **Post Editing**: Edit and delete own posts
- **Real-time Updates**: Live feed updates

## Responsive Design

The application is fully responsive and works on:

- Desktop (1920px+)
- Laptop (1024px - 1919px)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

Breakpoints are defined in `src/utils/breakpoints.js`.

## Styling

The application uses **Emotion** for CSS-in-JS styling:

- Component-scoped styles
- Theme-based design system
- Responsive breakpoints
- Consistent color palette
- Modern UI patterns

## Security Notes

**Important**: This is a demo application. The authentication system uses localStorage and plain text passwords. **Do not use this in production** without implementing:

- Secure password hashing (bcrypt, argon2)
- Backend API with proper authentication
- HTTPS encryption
- Session management with secure tokens
- CSRF protection
- Input sanitization

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues, questions, or contributions, please open an issue on the repository.

---

Built with React and Vite
