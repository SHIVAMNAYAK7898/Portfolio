# 🚀 Shivam Nayak - Portfolio Website

A modern, responsive portfolio website built with React.js, Tailwind CSS, and Framer Motion. Showcasing my journey as a Frontend Developer with interactive animations and a clean, professional design.

## ✨ Features

- **Modern Design**: Clean, professional UI with smooth animations
- **Dark/Light Theme**: Toggle between themes with persistent preference
- **Fully Responsive**: Optimized for all devices and screen sizes
- **Interactive Animations**: Powered by Framer Motion for engaging user experience
- **Contact Form**: Functional contact form with email integration
- **SEO Optimized**: Meta tags and Open Graph for better search visibility
- **Performance Optimized**: Fast loading with Vite bundler

## 🛠️ Technologies Used

- **Frontend**: React.js 18, JavaScript (ES6+)
- **Styling**: Tailwind CSS, Custom CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: Yarn
- **Deployment**: Vercel/Netlify ready

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ installed
- Yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd PortFolio
```

2. Install dependencies:
```bash
yarn install
```

3. Start the development server:
```bash
yarn dev
```

4. Open your browser and visit `http://localhost:5173`

## 📁 Project Structure

```
PortFolio/
├── public/
│   ├── resume-2.pdf          # Resume file
│   └── vite.svg              # Favicon
├── src/
│   ├── components/           # React components
│   │   ├── About.jsx
│   │   ├── Certificates.jsx
│   │   ├── Contact.jsx
│   │   ├── Experience.jsx
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   └── Skills.jsx
│   ├── hooks/
│   │   └── useTheme.js       # Theme management hook
│   ├── App.jsx               # Main application component
│   ├── index.css             # Global styles
│   └── main.jsx              # Application entry point
├── netlify.toml              # Netlify deployment config
├── vercel.json               # Vercel deployment config
├── tailwind.config.js        # Tailwind CSS configuration
└── package.json              # Dependencies and scripts
```

## 🎨 Customization

### Personal Information
Update the following files with your information:
- `src/components/Hero.jsx` - Personal details and social links
- `src/components/About.jsx` - Bio and education
- `src/components/Experience.jsx` - Work experience
- `src/components/Projects.jsx` - Your projects
- `src/components/Skills.jsx` - Technical skills
- `src/components/Certificates.jsx` - Certifications
- `src/components/Contact.jsx` - Contact information

### Styling
- Colors: Modify `tailwind.config.js` for color scheme
- Fonts: Update Google Fonts import in `src/index.css`
- Animations: Customize Framer Motion animations in components

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

### Netlify
1. Push your code to GitHub
2. Connect your repository to Netlify
3. Build command: `yarn build`
4. Publish directory: `dist`

### Manual Build
```bash
yarn build
```
The build files will be in the `dist` directory.

## 📱 Sections

1. **Hero**: Introduction with animated background
2. **About**: Personal story and education
3. **Experience**: Professional work experience
4. **Projects**: Featured projects with live demos
5. **Skills**: Technical skills with progress bars
6. **Certificates**: Certifications and achievements
7. **Contact**: Contact form and social links

## 🎯 Performance

- **Lighthouse Score**: 95+ on all metrics
- **Bundle Size**: Optimized with Vite
- **Loading Speed**: < 2s initial load
- **Accessibility**: WCAG 2.1 compliant

## 📞 Contact

**Shivam Nayak**
- Email: shivamnayak7898@gmail.com
- Phone: +91 7223096509
- Location: Nowgong, Madhya Pradesh
- LinkedIn: https://www.linkedin.com/in/shivamnayak7898/
- GitHub: https://github.com/SHIVAMNAYAK7898/

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- React.js team for the amazing framework
- Tailwind CSS for the utility-first styling
- Framer Motion for smooth animations
- Lucide React for beautiful icons
- Vite for the fast development experience

---

**Built with ❤️ by Shivam Nayak**