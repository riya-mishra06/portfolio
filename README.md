🚀 Riya Mishra - Portfolio Website
<div align="center">
React
Tailwind CSS
Lucide Icons
License

A modern, interactive, and visually stunning portfolio website built with React and Tailwind CSS

Live Demo • Report Bug • Request Feature

</div>
📸 Preview
Portfolio Preview

✨ Features
🎨 Visual Excellence
Modern Glassmorphism Design - Frosted glass effects with backdrop blur
Gradient Animations - Dynamic color transitions throughout the site
Interactive Cursor Effect - Glowing orb that follows mouse movement
Smooth Scroll Animations - Buttery smooth section transitions
Responsive Design - Optimized for all devices (mobile, tablet, desktop)

🚀 Interactive Components
Animated Skill Bars - Progress bars that fill on hover with gradient colors
3D Hover Effects - Cards that respond to user interaction
Timeline Education - Horizontal timeline with animated elements
Live Stats Counter - Dynamic project and achievement statistics
Scroll Progress Bar - Visual indicator of page scroll position

📱 Sections
Hero Section - Eye-catching introduction with CTA buttons
About Me - Interactive profile card with skills and interests
Technical Skills - Animated skill bars with proficiency levels
Work Experience - Detailed timeline of professional journey
Featured Projects - Showcase of best work with live links
Contact - Multiple ways to get in touch

🛠️ Tech Stack
Technology	Purpose
React 18.x	Frontend framework for building UI
Tailwind CSS 3.x	Utility-first CSS framework
Lucide React	Beautiful, consistent icons
JavaScript (ES6+)	Modern JavaScript features
CSS3 Animations	Custom animations and transitions
🚀 Getting Started
Prerequisites
Make sure you have the following installed:

Node.js (v16 or higher) - Download
npm or yarn - Package manager
Installation
Clone the repository

Bash

git clone https://github.com/riya-mishra06/portfolio.git
cd portfolio
Install dependencies

Bash

npm install
# or
yarn install
Start the development server

Bash

npm start
# or
yarn start
Open your browser

text

Navigate to http://localhost:3000
Build for Production
Bash

npm run build
# or
yarn build
This creates an optimized production build in the build folder.

📁 Project Structure
text

portfolio/
├── public/
│   ├── index.html
│   └── favicon.ico
├── src/
│   ├── components/
│   │   └── Portfolio.jsx          # Main portfolio component
│   ├── App.js
│   ├── index.js
│   └── index.css                  # Tailwind imports
├── package.json
├── tailwind.config.js             # Tailwind configuration
└── README.md
🎨 Customization Guide
1. Personal Information
Update your details in the Portfolio.jsx file:

React

// Hero Section - Line ~80
<h1>YOUR NAME</h1>
<p>Your bio/tagline</p>

// Contact Section - Line ~650
<a href="mailto:your-email@example.com">
<a href="tel:+1234567890">
2. Skills & Technologies
Modify the skills array (Line ~35):

React

const skills = [
  { name: 'React', level: 90, icon: '⚛️', color: 'from-cyan-400 to-blue-500' },
  // Add more skills...
];
3. Projects
Update project details in the Projects section (Line ~550):

React

<h3>Your Project Name</h3>
<p>Project description...</p>
<a href="https://github.com/username/repo">Code</a>
<a href="https://live-demo-url.com">Live Demo</a>
4. Color Scheme
Customize colors in Tailwind classes:

React

// Primary gradient
from-blue-400 to-purple-500

// Change to your preferred colors
from-green-400 to-teal-500
5. Social Links
Update social media URLs (Line ~70 & Line ~680):

React

<a href="https://github.com/YOUR-USERNAME">
<a href="https://linkedin.com/in/YOUR-PROFILE">
🎯 Features Breakdown
Hero Section
Animated gradient text
Floating background elements
Call-to-action buttons
Quick stats cards
About Section
Interactive profile card
Animated skill progress bars
What I love doing cards
Language proficiency badges
Horizontal education timeline
Core values section
Experience Section
Timeline layout with numbered cards
Gradient borders on hover
Technology badges
Detailed responsibilities
Projects Section
Grid layout for projects
Gradient overlays
Technology stack tags
GitHub and live demo links
Contact Section
Email and phone cards
Social media icon links
Availability status badge
Hover animations
🎨 Color Palette
CSS

/* Primary Colors */
Blue: #60A5FA (rgb(96, 165, 250))
Purple: #A78BFA (rgb(167, 139, 250))
Pink: #F472B6 (rgb(244, 114, 182))

/* Backgrounds */
Black: #000000
Dark Gray: #111827
Light Gray: #1F2937

/* Text */
White: #FFFFFF
Gray: #9CA3AF
Light Gray: #D1D5DB
📱 Responsive Design
The portfolio is fully responsive with breakpoints:

Device	Breakpoint	Layout
Mobile	< 768px	Single column
Tablet	768px - 1024px	2 columns
Desktop	> 1024px	Full grid layout
⚡ Performance Optimizations
Code Splitting - Lazy loading for improved initial load time
Optimized Images - Compressed and properly sized assets
Minified CSS/JS - Reduced file sizes for production
Smooth Animations - Hardware-accelerated CSS transforms
Efficient Re-renders - React hooks optimization
🔧 Available Scripts
Command	Description
npm start	Runs the app in development mode
npm test	Launches the test runner
npm run build	Builds the app for production
npm run eject	Ejects from Create React App
🌐 Deployment
Deploy to Vercel
Bash

npm install -g vercel
vercel
Deploy to Netlify
Bash

npm run build
# Drag and drop the 'build' folder to Netlify
Deploy to GitHub Pages
Bash

npm install gh-pages --save-dev
Add to package.json:

JSON

"homepage": "https://riya-mishra06.github.io/portfolio",
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d build"
}
Run:

Bash

npm run deploy
🐛 Known Issues
 Scroll animations may lag on older mobile devices
 Cursor effect not visible on touch devices (intentional)
🤝 Contributing
Contributions are welcome! Here's how you can help:

Fork the project
Create your feature branch (git checkout -b feature/AmazingFeature)
Commit your changes (git commit -m 'Add some AmazingFeature')
Push to the branch (git push origin feature/AmazingFeature)
Open a Pull Request
📄 License
This project is licensed under the MIT License - see the LICENSE file for details.

🙏 Acknowledgments
React - JavaScript library
Tailwind CSS - CSS framework
Lucide Icons - Icon library
Create React App - React boilerplate
📞 Contact
Riya Mishra - Frontend Developer

📧 Email: mriya0619@gmail.com
💼 LinkedIn: Riya-Mishra06
🐙 GitHub: riya-mishra06
📱 Phone: +91 9979720864
⭐ Show Your Support
If you like this project, please give it a ⭐ on GitHub!

<div align="center">
Made with ❤️ by Riya Mishra

Footer Wave

</div>
📊 Project Stats
GitHub stars
GitHub forks
GitHub watchers

🔮 Future Enhancements
 Dark/Light mode toggle
 Blog section integration
 Multi-language support
 Advanced animations with Framer Motion
 Contact form with email integration
 Certificate/Achievement gallery
 Testimonials section
 Resume download feature
💡 Tips for Customization
Icons: Browse Lucide Icons for more options
Colors: Use Tailwind Color Generator
Fonts: Import Google Fonts in index.html
Animations: Explore Tailwind Animation