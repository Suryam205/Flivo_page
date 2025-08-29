# Security Council - Cybersecurity Landing Page

A modern, responsive landing page for a cybersecurity company built with React and Vite.

## 🚀 Features

### Hero Section
- **Contact Form**: Complete contact form with validation
  - First name, Last name, Email, Phone number fields
  - Service type selection (radio buttons)
  - Message textarea
  - Terms acceptance checkbox
  - "Book your call" submit button
- **Visual Elements**: 
  - Blue gradient background
  - Large blue sphere with shield and checkmark
  - Professional layout with left content and right form
- **Modal Popup**: Success modal appears after form submission
  - Dark blue border (3px)
  - Form clearing functionality
  - Continue button to close modal

### Navigation Bar
- **Centered Layout**: Logo, navigation links, and contact button
- **Services Dropdown**: Interactive dropdown with hover effects
  - Security Audits
  - Compliance
- **Cursive Logo**: Styled with Brush Script MT font
- **Responsive Design**: Mobile-friendly navigation

### Testimonial Section
- **Webflow Branding**: W icon symbol with "Webflow" text
- **Customer Testimonial**: Professional quote with author details
- **Profile Picture**: User avatar placeholder with 👤 icon
- **Navigation Controls**: 
  - Three dots indicator
  - Arrow button for carousel
- **Social Media Icons**: Facebook, Instagram, X (Twitter), LinkedIn, YouTube
- **Footer Links**: Contact Us, About Us, Our Services, Blog Insights
- **Legal Information**: Copyright and policy links

## 🛠️ Technologies Used

- **React 19.1.1** - Frontend framework
- **Vite 7.1.2** - Build tool and development server
- **FontAwesome** - Icons library
  - @fortawesome/free-solid-svg-icons
  - @fortawesome/free-brands-svg-icons
  - @fortawesome/react-fontawesome
- **CSS3** - Styling with modern features
  - Flexbox and Grid layouts
  - CSS gradients and shadows
  - Pseudo-elements (::before, ::after)
  - Responsive design

## 📁 Project Structure

```
src/
├── components/
│   ├── Hero.jsx          # Main hero section with form
│   ├── Navbar.jsx        # Navigation bar with dropdown
│   ├── Testimonial.jsx   # Testimonial and footer section
│   └── Contact.jsx       # Contact page component
├── styles/
│   ├── Hero.css          # Hero section styling
│   ├── Navbar.css        # Navigation styling
│   ├── Testimonial.css   # Testimonial styling
│   └── Contact.css       # Contact page styling
├── App.jsx               # Main app component
└── main.jsx              # Entry point
```

## 🎨 Design Features

### Color Scheme
- **Primary Blue**: #0a7fcb
- **Secondary Blue**: #2563eb
- **Background Gradients**: Light blue to white
- **Text Colors**: Dark grays for readability

### Typography
- **Logo Font**: Brush Script MT (cursive)
- **Body Font**: System fonts
- **Font Weights**: 400-800 range

### Interactive Elements
- **Hover Effects**: Smooth transitions on buttons and links
- **Form Validation**: HTML5 validation with custom styling
- **Modal Animations**: Smooth open/close transitions
- **Dropdown Menus**: Hover and click interactions

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
1. Clone the repository
```bash
git clone <repository-url>
cd "Flivo copy"
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open browser at `http://localhost:5175`

### Build for Production
```bash
npm run build
```

## 📱 Responsive Design

- **Desktop**: Full layout with side-by-side content
- **Tablet**: Stacked layout with adjusted spacing
- **Mobile**: Single column layout with optimized touch targets

## 🔧 Key Components

### Form Validation
- Required field validation
- Email format validation
- Form reset functionality
- Success modal integration

### Modal System
- Form submission handling
- Automatic form clearing
- Responsive modal design
- Accessibility features

### Navigation System
- Dropdown menu functionality
- Hover effects
- Mobile-responsive design
- Smooth transitions

## 🎯 Future Enhancements

- [ ] Add form submission to backend API
- [ ] Implement real image uploads
- [ ] Add more testimonial slides
- [ ] Integrate with CMS for content management
- [ ] Add analytics tracking
- [ ] Implement dark mode toggle

## 📄 License

This project is licensed under the MIT License.

## 👥 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

---

Built with ❤️ using React and Vite
