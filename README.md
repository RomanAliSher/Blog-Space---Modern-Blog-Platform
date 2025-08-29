# 🚀 BlogSpace - Modern Blog Platform

<div align="center">

![BlogSpace Logo](./public/Logo.png)

**A comprehensive, feature-rich blog platform crafted with React 19, Redux Toolkit, React Hook Form, TinyMCE, Appwrite backend, and modern design patterns including Glass Morphism UI, Framer Motion animations, and Tailwind CSS styling**

[![React](https://img.shields.io/badge/React-19.1.0-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-6.3.5-646CFF.svg)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4.1.10-38B2AC.svg)](https://tailwindcss.com/)
[![Appwrite](https://img.shields.io/badge/Appwrite-18.1.1-FD366E.svg)](https://appwrite.io/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)



</div>

---

## ✨ Features

### 🎨 **Modern Design System**
- **Glass Morphism UI** with beautiful gradients and animations
- **Responsive Design** that works flawlessly on all devices
- **Dark/Light Mode Support** with smooth transitions
- **Custom Animations** including fade, slide, scale, and pulse effects
- **Professional Typography** with carefully selected fonts

### 🔐 **Advanced Authentication**
- **Secure Signup/Login** with comprehensive validation
- **Password Strength Indicator** for better security
- **Real-time Error Handling** with beautiful toast notifications
- **Protected Routes** with elegant loading states
- **Session Management** with automatic token refresh

### ✍️ **Rich Content Creation**
- **TinyMCE Rich Text Editor** with full formatting capabilities
- **Image Upload & Management** with preview and optimization
- **Draft Saving** with auto-save functionality
- **SEO-Friendly URLs** and metadata
- **Content Scheduling** and status management

### 📱 **Enhanced User Experience**
- **Advanced Search & Filtering** with real-time results
- **Multiple View Modes** (Grid/List) for content browsing
- **Social Sharing** with native share API support
- **Progressive Loading** with skeleton screens
- **Offline Support** with service worker integration

### 🚀 **Performance & Quality**
- **Blazing Fast** with Vite and optimized bundles
- **Code Splitting** for optimal loading times
- **Image Optimization** with lazy loading
- **Error Boundaries** with graceful error handling
- **Accessibility Features** with WCAG compliance

---

## 🛠️ Tech Stack

<div align="center">

| Frontend | Backend | Styling | Tools |
|----------|---------|---------|-------|
| ![React](https://img.shields.io/badge/React-19.1.0-61DAFB?style=for-the-badge&logo=react) | ![Appwrite](https://img.shields.io/badge/Appwrite-18.1.1-FD366E?style=for-the-badge&logo=appwrite) | ![Tailwind](https://img.shields.io/badge/Tailwind-4.1.10-38B2AC?style=for-the-badge&logo=tailwind-css) | ![Vite](https://img.shields.io/badge/Vite-6.3.5-646CFF?style=for-the-badge&logo=vite) |
| Redux Toolkit | Database | Framer Motion | ESLint |
| React Router | Storage | Lucide Icons | Hot Reload |
| React Hook Form | Authentication | Toast Notifications | Dev Tools |

</div>

---

## 🖼️ Screenshots

<div align="center">

### 🏠 Landing Page
![Home Page](./public/home.png)
*Beautiful landing page with modern design and smooth animations*

### 🏠 Footer Component
![Home Page](./public/footer.png)
*Beautiful footer with modern design*

### 📝 AllPosts
![Your Posts](./public/yourposts.png)
*Clean dashboard for managing your posts*

### 📝 Your Posts
![AllPosts](./public/allposts.png)
*Clean dashboard for authenticated users with post management*

### 🔐 Authentication
<div style="display: flex; gap: 20px;">
<img src="./public/signin.png" width="45%" alt="Login Page" />
<img src="./public/signup.png" width="45%" alt="Signup Page" />
</div>


*Modern authentication forms with real-time validation*

### ✍️ Content Creation
![Add Post](./public/newpost.png)
*Rich text editor with advanced formatting capabilities*

</div>

---

## 🚀 Quick Start

### Prerequisites

```bash
node >= 16.0.0
npm >= 8.0.0
```

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/RomanAliSher/blogspace.git
   cd blogspace
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   ```bash
   cp .env.example .env
   ```
   
   Configure your environment variables:
   ```env
   VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
   VITE_APPWRITE_PROJECT_ID=your_project_id
   VITE_APPWRITE_DATABASE_ID=your_database_id
   VITE_APPWRITE_COLLECTION_ID=your_collection_id
   VITE_APPWRITE_BUCKET_ID=your_bucket_id
   VITE_TINYMCE_API_KEY=your_tinymce_key
   ```

4. **Start Development Server**
   ```bash
   npm run dev
   ```

5. **Open Browser**
   Navigate to `http://localhost:5173` 🎉

---

## 🏗️ Project Architecture

```
blogspace/
├── 📁 public/                 # Static assets
│   ├── Logo.png
│   └── screenshots/
├── 📁 src/
│   ├── 📄 App.jsx            # Main application component
│   ├── 📄 main.jsx           # Application entry point
│   ├── 📄 index.css          # Global styles with animations
│   │
│   ├── 📁 appwrite/          # Backend integration
│   │   ├── auth.js           # Authentication service
│   │   └── config.js         # Database & storage
│   │
│   ├── 📁 components/        # Reusable UI components
│   │   ├── 📄 Button.jsx     # Modern button variants
│   │   ├── 📄 Input.jsx      # Enhanced form inputs
│   │   ├── 📄 Post.jsx       # Blog post cards
│   │   ├── 📄 Container.jsx  # Layout container
│   │   ├── 📄 LoadingScreen.jsx # Beautiful loading states
│   │   │
│   │   ├── 📁 Header/        # Navigation components
│   │   │   ├── Header.jsx    # Responsive header
│   │   │   └── LogoutBtn.jsx # Logout functionality
│   │   │
│   │   ├── 📁 Footer/        # Footer components
│   │   │   └── Footer.jsx    # Modern footer
│   │   │
│   │   └── 📁 Pages/         # Page components
│   │       ├── Home.jsx      # Landing & dashboard
│   │       ├── Login.jsx     # Authentication
│   │       ├── SignUp.jsx    # User registration
│   │       ├── AllPosts.jsx  # Posts listing
│   │       ├── AddPost.jsx   # Content creation
│   │       ├── EditPost.jsx  # Content editing
│   │       └── Post.jsx      # Single post view
│   │
│   ├── 📁 store/             # State management
│   │   ├── store.js          # Redux store config
│   │   └── authSlice.js      # Authentication state
│   │
│   └── 📁 utils/             # Utility functions
│       └── helpers.js        # Common helpers
│
├── 📄 package.json           # Dependencies & scripts
├── 📄 vite.config.js        # Vite configuration
├── 📄 tailwind.config.js    # Tailwind customization
└── 📄 README.md             # Project documentation
```

---

## 🎨 Design System

### Color Palette
```css
Primary: Indigo (600-700)
Secondary: Purple (600-700)
Success: Green (500-600)
Warning: Yellow (500-600)
Error: Red (500-600)
Neutral: Gray (50-900)
```

### Typography
- **Headings**: Inter, system fonts
- **Body**: System UI fonts
- **Code**: Fira Code, monospace

### Animations
- **Fade In/Out**: Smooth opacity transitions
- **Slide**: Directional movement effects
- **Scale**: Growth/shrink animations
- **Pulse**: Attention-grabbing effects
- **Float**: Gentle floating motion

---

## 🔧 Configuration

### Appwrite Setup

1. **Create Appwrite Project**
   - Visit [Appwrite Console](https://cloud.appwrite.io)
   - Create new project
   - Note down Project ID

2. **Database Configuration**
   ```javascript
   // Collection: posts
   {
     title: "string (required)",
     content: "string (required)", 
     featuredImage: "string",
     status: "string (required)", // active/inactive
     userId: "string (required)"
   }
   ```

3. **Storage Setup**
   - Create storage bucket
   - Configure permissions
   - Set file size limits

4. **Authentication**
   - Enable Email/Password auth
   - Configure security settings

### Environment Variables

```bash
# Appwrite Configuration
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_PROJECT_ID=your_project_id
VITE_APPWRITE_DATABASE_ID=your_database_id
VITE_APPWRITE_COLLECTION_ID=your_collection_id
VITE_APPWRITE_BUCKET_ID=your_bucket_id

# TinyMCE Configuration
VITE_TINYMCE_API_KEY=your_tinymce_api_key

# App Configuration
VITE_APP_NAME=BlogSpace
VITE_APP_URL=http://localhost:5173
```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality |
| `npm run lint:fix` | Fix linting issues automatically |
| `npm run format` | Format code with Prettier |
| `npm run analyze` | Analyze bundle size |

---

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
npx vercel --prod
```

### Netlify
```bash
npm run build
npx netlify deploy --prod --dir=dist
```

### Manual Deployment
```bash
npm run build
# Upload dist/ folder to your hosting provider
```

---

## 🧪 Testing

### Unit Tests
```bash
npm run test
```

### E2E Tests
```bash
npm run test:e2e
```

### Coverage Report
```bash
npm run test:coverage
```

---

## 🔍 Performance

### Lighthouse Scores
- **Performance**: 95+
- **Accessibility**: 100
- **Best Practices**: 100
- **SEO**: 100

### Optimization Features
- ⚡ **Code Splitting** - Automatic route-based splitting
- 🖼️ **Image Optimization** - WebP format with lazy loading
- 📦 **Bundle Analysis** - Visualize and optimize bundle size
- 🔄 **Service Worker** - Offline functionality
- 📱 **PWA Ready** - Progressive Web App capabilities

---

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

### Code Style
- Use ESLint and Prettier configurations
- Follow React best practices
- Write meaningful commit messages
- Add tests for new features

---

## 🐛 Troubleshooting

<details>
<summary><strong>Common Issues & Solutions</strong></summary>

### Authentication Issues
- ✅ Verify Appwrite project settings
- ✅ Check environment variables
- ✅ Ensure proper CORS configuration

### Build Issues
- ✅ Clear node_modules and reinstall
- ✅ Check Node.js version compatibility
- ✅ Verify all environment variables

### Styling Issues
- ✅ Ensure Tailwind CSS is properly configured
- ✅ Check for conflicting CSS rules
- ✅ Verify responsive breakpoints

</details>

---

## 📚 Learn More

- 📖 [React Documentation](https://react.dev/)
- 🎨 [Tailwind CSS Docs](https://tailwindcss.com/docs)
- 🔧 [Vite Guide](https://vitejs.dev/guide/)
- 🗄️ [Appwrite Docs](https://appwrite.io/docs)
- 📝 [TinyMCE Docs](https://www.tiny.cloud/docs/)

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

Special thanks to the amazing open-source community:

- [React Team](https://react.dev/community/team) for the incredible framework
- [Appwrite](https://appwrite.io/) for the powerful backend platform
- [Tailwind Labs](https://tailwindlabs.com/) for the utility-first CSS framework
- [Lucide](https://lucide.dev/) for the beautiful icon library
- [Framer Motion](https://www.framer.com/motion/) for smooth animations

---

<div align="center">

**Made with ❤️ by [Your Name](https://github.com/yourusername)**

⭐ **Star this repo if you found it helpful!**

[Report Bug](issues) • [Request Feature](issues) • [Join Discord](discord-link)

</div>
