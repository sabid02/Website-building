// import { Template } from "../types/template";

// export const TEMPLATE_PRESETS: Record<string, Template> = {
//   product: {
//     name: "Product Showcase",
//     business_name: "Your Product Name",
//     description: "Amazing product that solves real problems",
//     content: `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>{{ product_name }} - {{ business_name }}</title>
//     <style>
//         * {
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//         }

//         body {
//             font-family: {{ styles.fontFamily }}, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
//             background: linear-gradient(135deg, {{ styles.backgroundColor }} 0%, {{ styles.accentColor }} 100%);
//             color: {{ styles.textColor }};
//             line-height: 1.6;
//             min-height: 100vh;
//         }

//         .container {
//             max-width: 1200px;
//             margin: 0 auto;
//             padding: 20px;
//         }

//         .header {
//             text-align: center;
//             margin-bottom: 40px;
//             padding: 40px 0;
//         }

//         .logo {
//             font-size: {{ styles.headingSize + 10 }}px;
//             font-weight: bold;
//             color: {{ styles.primaryColor }};
//             margin-bottom: 10px;
//             text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
//         }

//         .tagline {
//             font-size: {{ styles.paragraphSize + 4 }}px;
//             color: {{ styles.secondaryColor }};
//             font-style: italic;
//         }

//         .product-showcase {
//             display: grid;
//             grid-template-columns: 1fr 1fr;
//             gap: 40px;
//             align-items: center;
//             margin-bottom: 50px;
//             background: rgba(255, 255, 255, 0.1);
//             padding: 40px;
//             border-radius: 20px;
//             backdrop-filter: blur(10px);
//             box-shadow: 0 8px 32px rgba(0,0,0,0.1);
//         }

//         .product-image {
//             width: 100%;
//             height: 400px;
//             background: linear-gradient(45deg, {{ styles.primaryColor }}, {{ styles.accentColor }});
//             border-radius: 15px;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             font-size: 48px;
//             color: white;
//             text-shadow: 2px 2px 4px rgba(0,0,0,0.3);
//         }

//         .product-info h1 {
//             font-size: {{ styles.headingSize + 20 }}px;
//             color: {{ styles.primaryColor }};
//             margin-bottom: 20px;
//             text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
//         }

//         .product-description {
//             font-size: {{ styles.paragraphSize + 2 }}px;
//             margin-bottom: 30px;
//             line-height: 1.8;
//         }

//         .price {
//             font-size: {{ styles.headingSize }}px;
//             font-weight: bold;
//             color: {{ styles.accentColor }};
//             margin-bottom: 20px;
//         }

//         .features {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//             gap: 30px;
//             margin: 50px 0;
//         }

//         .feature-card {
//             background: rgba(255, 255, 255, 0.1);
//             padding: 30px;
//             border-radius: 15px;
//             text-align: center;
//             backdrop-filter: blur(10px);
//             border: 1px solid rgba(255, 255, 255, 0.2);
//             transition: transform 0.3s ease;
//         }

//         .feature-card:hover {
//             transform: translateY(-5px);
//         }

//         .feature-icon {
//             font-size: 48px;
//             margin-bottom: 20px;
//             color: {{ styles.accentColor }};
//         }

//         .feature-title {
//             font-size: {{ styles.paragraphSize + 6 }}px;
//             font-weight: bold;
//             margin-bottom: 15px;
//             color: {{ styles.primaryColor }};
//         }

//         .cta-section {
//             text-align: center;
//             margin: 50px 0;
//             padding: 40px;
//             background: linear-gradient(45deg, {{ styles.primaryColor }}, {{ styles.accentColor }});
//             border-radius: 20px;
//             color: white;
//         }

//         .cta-button {
//             display: inline-block;
//             padding: 15px 40px;
//             background: white;
//             color: {{ styles.primaryColor }};
//             text-decoration: none;
//             border-radius: 50px;
//             font-weight: bold;
//             font-size: {{ styles.paragraphSize + 4 }}px;
//             margin-top: 20px;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 15px rgba(0,0,0,0.2);
//         }

//         .cta-button:hover {
//             transform: translateY(-2px);
//             box-shadow: 0 6px 20px rgba(0,0,0,0.3);
//         }

//         .footer {
//             text-align: center;
//             margin-top: 50px;
//             padding: 30px;
//             border-top: 1px solid rgba(255, 255, 255, 0.2);
//         }

//         .contact-info {
//             display: flex;
//             justify-content: center;
//             gap: 40px;
//             margin-top: 20px;
//             flex-wrap: wrap;
//         }

//         .contact-item {
//             display: flex;
//             align-items: center;
//             gap: 10px;
//         }

//         @media (max-width: 768px) {
//             .product-showcase {
//                 grid-template-columns: 1fr;
//                 text-align: center;
//             }

//             .features {
//                 grid-template-columns: 1fr;
//             }

//             .contact-info {
//                 flex-direction: column;
//                 gap: 20px;
//             }
//         }
//     </style>
// </head>
// <body>
//     <div class="container">
//         <div class="header">
//             <div class="logo">{{ business_name }}</div>
//             <div class="tagline">{{ tagline }}</div>
//         </div>

//         <div class="product-showcase">
//             <div class="product-image">
//                 {{ product_emoji }}
//             </div>
//             <div class="product-info">
//                 <h1>{{ product_name }}</h1>
//                 <div class="product-description">
//                     {{ product_description }}
//                 </div>
//                 <div class="price">{{ product_price }}</div>
//             </div>
//         </div>

//         <div class="features">
//             <div class="feature-card">
//                 <div class="feature-icon">🚀</div>
//                 <div class="feature-title">{{ feature1_title }}</div>
//                 <div class="feature-description">{{ feature1_description }}</div>
//             </div>
//             <div class="feature-card">
//                 <div class="feature-icon">💎</div>
//                 <div class="feature-title">{{ feature2_title }}</div>
//                 <div class="feature-description">{{ feature2_description }}</div>
//             </div>
//             <div class="feature-card">
//                 <div class="feature-icon">⚡</div>
//                 <div class="feature-title">{{ feature3_title }}</div>
//                 <div class="feature-description">{{ feature3_description }}</div>
//             </div>
//         </div>

//         <div class="cta-section">
//             <h2>{{ cta_title }}</h2>
//             <p>{{ cta_description }}</p>
//             <a href="{{ cta_link }}" class="cta-button">{{ cta_button_text }}</a>
//         </div>

//         <div class="footer">
//             <p>{{ footer_text }}</p>
//             <div class="contact-info">
//                 <div class="contact-item">
//                     <span>📧</span>
//                     <span>{{ contact_email }}</span>
//                 </div>
//                 <div class="contact-item">
//                     <span>📞</span>
//                     <span>{{ contact_phone }}</span>
//                 </div>
//                 <div class="contact-item">
//                     <span>🌐</span>
//                     <span>{{ website_url }}</span>
//                 </div>
//             </div>
//         </div>
//     </div>
// </body>
// </html>`,
//     styles: {
//       fontFamily:
//         "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
//       backgroundColor: "#667eea",
//       textColor: "#ffffff",
//       headingSize: 32,
//       paragraphSize: 16,
//       primaryColor: "#4f46e5",
//       accentColor: "#06b6d4",
//       secondaryColor: "#e5e7eb",
//     },
//     // Product template variables
//     product_name: "Amazing Product",
//     product_description:
//       "This revolutionary product will change your life with its innovative features and cutting-edge technology.",
//     product_price: "$99.99",
//     product_emoji: "🚀",
//     tagline: "Innovation at its finest",
//     feature1_title: "Lightning Fast",
//     feature1_description:
//       "Experience blazing fast performance that exceeds expectations.",
//     feature2_title: "Premium Quality",
//     feature2_description:
//       "Built with the finest materials and attention to detail.",
//     feature3_title: "Easy to Use",
//     feature3_description: "Intuitive design that anyone can master in minutes.",
//     cta_title: "Ready to Get Started?",
//     cta_description:
//       "Join thousands of satisfied customers who have already made the switch.",
//     cta_link: "#",
//     cta_button_text: "Buy Now",
//     contact_email: "hello@yourcompany.com",
//     contact_phone: "+1 (555) 123-4567",
//     website_url: "www.yourcompany.com",
//     footer_text: "© 2024 Your Company. All rights reserved.",
//   },

//   business: {
//     name: "Business Landing",
//     business_name: "Your Business Name",
//     description: "Professional services that deliver results",
//     content: `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>{{ business_name }} - Professional Services</title>
//     <style>
//         * {
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//         }

//         body {
//             font-family: {{ styles.fontFamily }}, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
//             background: linear-gradient(135deg, {{ styles.backgroundColor }} 0%, {{ styles.accentColor }} 100%);
//             color: {{ styles.textColor }};
//             line-height: 1.6;
//             min-height: 100vh;
//         }

//         .container {
//             max-width: 1200px;
//             margin: 0 auto;
//             padding: 0 20px;
//         }

//         .navbar {
//             background: rgba(255, 255, 255, 0.1);
//             backdrop-filter: blur(10px);
//             padding: 20px 0;
//             position: sticky;
//             top: 0;
//             z-index: 100;
//         }

//         .nav-content {
//             display: flex;
//             justify-content: space-between;
//             align-items: center;
//         }

//         .logo {
//             font-size: {{ styles.headingSize + 10 }}px;
//             font-weight: bold;
//             color: {{ styles.primaryColor }};
//         }

//         .nav-links {
//             display: flex;
//             gap: 30px;
//             list-style: none;
//         }

//         .nav-links a {
//             color: {{ styles.textColor }};
//             text-decoration: none;
//             font-weight: 500;
//             transition: color 0.3s ease;
//         }

//         .nav-links a:hover {
//             color: {{ styles.accentColor }};
//         }

//         .hero {
//             text-align: center;
//             padding: 100px 0;
//             background: linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1));
//         }

//         .hero h1 {
//             font-size: {{ styles.headingSize + 30 }}px;
//             margin-bottom: 20px;
//             color: {{ styles.primaryColor }};
//             text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
//         }

//         .hero p {
//             font-size: {{ styles.paragraphSize + 6 }}px;
//             margin-bottom: 40px;
//             max-width: 600px;
//             margin-left: auto;
//             margin-right: auto;
//         }

//         .cta-button {
//             display: inline-block;
//             padding: 15px 40px;
//             background: {{ styles.accentColor }};
//             color: white;
//             text-decoration: none;
//             border-radius: 50px;
//             font-weight: bold;
//             font-size: {{ styles.paragraphSize + 2 }}px;
//             transition: all 0.3s ease;
//             box-shadow: 0 4px 15px rgba(0,0,0,0.2);
//         }

//         .cta-button:hover {
//             transform: translateY(-2px);
//             box-shadow: 0 6px 20px rgba(0,0,0,0.3);
//         }

//         .services {
//             padding: 80px 0;
//             background: rgba(255, 255, 255, 0.05);
//         }

//         .services h2 {
//             text-align: center;
//             font-size: {{ styles.headingSize + 15 }}px;
//             margin-bottom: 50px;
//             color: {{ styles.primaryColor }};
//         }

//         .services-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//             gap: 40px;
//         }

//         .service-card {
//             background: rgba(255, 255, 255, 0.1);
//             padding: 40px;
//             border-radius: 20px;
//             text-align: center;
//             backdrop-filter: blur(10px);
//             border: 1px solid rgba(255, 255, 255, 0.2);
//             transition: transform 0.3s ease;
//         }

//         .service-card:hover {
//             transform: translateY(-10px);
//         }

//         .service-icon {
//             font-size: 60px;
//             margin-bottom: 20px;
//         }

//         .service-title {
//             font-size: {{ styles.paragraphSize + 8 }}px;
//             font-weight: bold;
//             margin-bottom: 15px;
//             color: {{ styles.primaryColor }};
//         }

//         .service-description {
//             font-size: {{ styles.paragraphSize }}px;
//             line-height: 1.6;
//         }

//         .about {
//             padding: 80px 0;
//             text-align: center;
//         }

//         .about h2 {
//             font-size: {{ styles.headingSize + 15 }}px;
//             margin-bottom: 30px;
//             color: {{ styles.primaryColor }};
//         }

//         .about p {
//             font-size: {{ styles.paragraphSize + 2 }}px;
//             max-width: 800px;
//             margin: 0 auto 40px;
//             line-height: 1.8;
//         }

//         .stats {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//             gap: 40px;
//             margin-top: 50px;
//         }

//         .stat-item {
//             text-align: center;
//         }

//         .stat-number {
//             font-size: {{ styles.headingSize + 20 }}px;
//             font-weight: bold;
//             color: {{ styles.accentColor }};
//             display: block;
//         }

//         .stat-label {
//             font-size: {{ styles.paragraphSize }}px;
//             margin-top: 10px;
//         }

//         .footer {
//             background: rgba(0, 0, 0, 0.2);
//             padding: 40px 0;
//             text-align: center;
//             margin-top: 50px;
//         }

//         .footer p {
//             font-size: {{ styles.paragraphSize }}px;
//             margin-bottom: 20px;
//         }

//         .social-links {
//             display: flex;
//             justify-content: center;
//             gap: 20px;
//         }

//         .social-links a {
//             color: {{ styles.textColor }};
//             font-size: 24px;
//             text-decoration: none;
//             transition: color 0.3s ease;
//         }

//         .social-links a:hover {
//             color: {{ styles.accentColor }};
//         }

//         @media (max-width: 768px) {
//             .nav-links {
//                 display: none;
//             }

//             .hero h1 {
//                 font-size: {{ styles.headingSize + 15 }}px;
//             }

//             .services-grid {
//                 grid-template-columns: 1fr;
//             }

//             .stats {
//                 grid-template-columns: repeat(2, 1fr);
//             }
//         }
//     </style>
// </head>
// <body>
//     <nav class="navbar">
//         <div class="container">
//             <div class="nav-content">
//                 <div class="logo">{{ business_name }}</div>
//                 <ul class="nav-links">
//                     <li><a href="#home">Home</a></li>
//                     <li><a href="#services">Services</a></li>
//                     <li><a href="#about">About</a></li>
//                     <li><a href="#contact">Contact</a></li>
//                 </ul>
//             </div>
//         </div>
//     </nav>

//     <section class="hero" id="home">
//         <div class="container">
//             <h1>{{ business_name }}</h1>
//             <p>{{ description }}</p>
//             <a href="#contact" class="cta-button">{{ cta_text }}</a>
//         </div>
//     </section>

//     <section class="services" id="services">
//         <div class="container">
//             <h2>Our Services</h2>
//             <div class="services-grid">
//                 <div class="service-card">
//                     <div class="service-icon">🎯</div>
//                     <div class="service-title">{{ service1_title }}</div>
//                     <div class="service-description">{{ service1_description }}</div>
//                 </div>
//                 <div class="service-card">
//                     <div class="service-icon">💼</div>
//                     <div class="service-title">{{ service2_title }}</div>
//                     <div class="service-description">{{ service2_description }}</div>
//                 </div>
//                 <div class="service-card">
//                     <div class="service-icon">🚀</div>
//                     <div class="service-title">{{ service3_title }}</div>
//                     <div class="service-description">{{ service3_description }}</div>
//                 </div>
//             </div>
//         </div>
//     </section>

//     <section class="about" id="about">
//         <div class="container">
//             <h2>About Us</h2>
//             <p>{{ about_text }}</p>
//             <div class="stats">
//                 <div class="stat-item">
//                     <span class="stat-number">{{ stat1_number }}</span>
//                     <span class="stat-label">{{ stat1_label }}</span>
//                 </div>
//                 <div class="stat-item">
//                     <span class="stat-number">{{ stat2_number }}</span>
//                     <span class="stat-label">{{ stat2_label }}</span>
//                 </div>
//                 <div class="stat-item">
//                     <span class="stat-number">{{ stat3_number }}</span>
//                     <span class="stat-label">{{ stat3_label }}</span>
//                 </div>
//             </div>
//         </div>
//     </section>

//     <footer class="footer" id="contact">
//         <div class="container">
//             <p>{{ footer_text }}</p>
//             <div class="social-links">
//                 <a href="{{ social_facebook }}">📘</a>
//                 <a href="{{ social_twitter }}">🐦</a>
//                 <a href="{{ social_linkedin }}">💼</a>
//                 <a href="{{ social_instagram }}">📷</a>
//             </div>
//         </div>
//     </footer>
// </body>
// </html>`,
//     styles: {
//       fontFamily:
//         "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
//       backgroundColor: "#1e40af",
//       textColor: "#ffffff",
//       headingSize: 28,
//       paragraphSize: 16,
//       primaryColor: "#3b82f6",
//       accentColor: "#06b6d4",
//       secondaryColor: "#e5e7eb",
//     },
//     // Business template variables
//     cta_text: "Get Started Today",
//     service1_title: "Consulting",
//     service1_description:
//       "Expert advice to help your business grow and succeed.",
//     service2_title: "Strategy",
//     service2_description:
//       "Comprehensive planning and strategic implementation.",
//     service3_title: "Support",
//     service3_description: "Ongoing support to ensure your continued success.",
//     about_text:
//       "We are a team of experienced professionals dedicated to delivering exceptional results for our clients.",
//     stat1_number: "500+",
//     stat1_label: "Happy Clients",
//     stat2_number: "10+",
//     stat2_label: "Years Experience",
//     stat3_number: "99%",
//     stat3_label: "Success Rate",
//     social_facebook: "#",
//     social_twitter: "#",
//     social_linkedin: "#",
//     social_instagram: "#",
//     footer_text: "© 2024 Your Business. All rights reserved.",
//   },

//   portfolio: {
//     name: "Portfolio & Blog",
//     business_name: "Your Name",
//     description: "Creative professional showcasing work and insights",
//     content: `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <title>{{ business_name }} - Portfolio & Blog</title>
//     <style>
//         * {
//             margin: 0;
//             padding: 0;
//             box-sizing: border-box;
//         }

//         body {
//             font-family: {{ styles.fontFamily }}, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
//             background: {{ styles.backgroundColor }};
//             color: {{ styles.textColor }};
//             line-height: 1.7;
//             min-height: 100vh;
//         }

//         .container {
//             max-width: 1200px;
//             margin: 0 auto;
//             padding: 0 20px;
//         }

//         .header {
//             background: linear-gradient(135deg, {{ styles.primaryColor }}, {{ styles.accentColor }});
//             color: white;
//             padding: 60px 0;
//             text-align: center;
//             position: relative;
//             overflow: hidden;
//         }

//         .header::before {
//             content: '';
//             position: absolute;
//             top: 0;
//             left: 0;
//             right: 0;
//             bottom: 0;
//             background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="white" opacity="0.1"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
//             opacity: 0.3;
//         }

//         .header-content {
//             position: relative;
//             z-index: 1;
//         }

//         .profile-image {
//             width: 150px;
//             height: 150px;
//             border-radius: 50%;
//             background: linear-gradient(45deg, {{ styles.accentColor }}, {{ styles.primaryColor }});
//             margin: 0 auto 30px;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             font-size: 60px;
//             color: white;
//             box-shadow: 0 10px 30px rgba(0,0,0,0.3);
//         }

//         .header h1 {
//             font-size: {{ styles.headingSize + 25 }}px;
//             margin-bottom: 15px;
//             font-weight: 300;
//             text-shadow: 2px 2px 4px rgba(0,0,0,0.2);
//         }

//         .header .tagline {
//             font-size: {{ styles.paragraphSize + 4 }}px;
//             margin-bottom: 30px;
//             opacity: 0.9;
//             font-weight: 300;
//         }

//         .social-links {
//             display: flex;
//             justify-content: center;
//             gap: 20px;
//             margin-top: 30px;
//         }

//         .social-links a {
//             display: inline-block;
//             width: 50px;
//             height: 50px;
//             background: rgba(255, 255, 255, 0.2);
//             border-radius: 50%;
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             color: white;
//             text-decoration: none;
//             font-size: 20px;
//             transition: all 0.3s ease;
//             backdrop-filter: blur(10px);
//         }

//         .social-links a:hover {
//             background: rgba(255, 255, 255, 0.3);
//             transform: translateY(-3px);
//         }

//         .main-content {
//             padding: 80px 0;
//         }

//         .section {
//             margin-bottom: 80px;
//         }

//         .section h2 {
//             font-size: {{ styles.headingSize + 10 }}px;
//             color: {{ styles.primaryColor }};
//             margin-bottom: 40px;
//             text-align: center;
//             position: relative;
//         }

//         .section h2::after {
//             content: '';
//             position: absolute;
//             bottom: -10px;
//             left: 50%;
//             transform: translateX(-50%);
//             width: 60px;
//             height: 3px;
//             background: linear-gradient(90deg, {{ styles.primaryColor }}, {{ styles.accentColor }});
//             border-radius: 2px;
//         }

//         .about-text {
//             font-size: {{ styles.paragraphSize + 2 }}px;
//             text-align: center;
//             max-width: 800px;
//             margin: 0 auto;
//             line-height: 1.8;
//         }

//         .skills-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//             gap: 30px;
//             margin-top: 50px;
//         }

//         .skill-card {
//             background: white;
//             padding: 30px;
//             border-radius: 15px;
//             text-align: center;
//             box-shadow: 0 5px 20px rgba(0,0,0,0.1);
//             transition: transform 0.3s ease;
//             border: 1px solid rgba(0,0,0,0.05);
//         }

//         .skill-card:hover {
//             transform: translateY(-5px);
//         }

//         .skill-icon {
//             font-size: 48px;
//             margin-bottom: 20px;
//         }

//         .skill-title {
//             font-size: {{ styles.paragraphSize + 4 }}px;
//             font-weight: bold;
//             color: {{ styles.primaryColor }};
//             margin-bottom: 15px;
//         }

//         .skill-description {
//             font-size: {{ styles.paragraphSize }}px;
//             color: #666;
//             line-height: 1.6;
//         }

//         .projects-grid {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
//             gap: 40px;
//             margin-top: 50px;
//         }

//         .project-card {
//             background: white;
//             border-radius: 20px;
//             overflow: hidden;
//             box-shadow: 0 10px 30px rgba(0,0,0,0.1);
//             transition: transform 0.3s ease;
//         }

//         .project-card:hover {
//             transform: translateY(-10px);
//         }

//         .project-image {
//             height: 200px;
//             background: linear-gradient(45deg, {{ styles.primaryColor }}, {{ styles.accentColor }});
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             font-size: 48px;
//             color: white;
//         }

//         .project-content {
//             padding: 30px;
//         }

//         .project-title {
//             font-size: {{ styles.paragraphSize + 6 }}px;
//             font-weight: bold;
//             color: {{ styles.primaryColor }};
//             margin-bottom: 15px;
//         }

//         .project-description {
//             font-size: {{ styles.paragraphSize }}px;
//             color: #666;
//             margin-bottom: 20px;
//             line-height: 1.6;
//         }

//         .project-links {
//             display: flex;
//             gap: 15px;
//         }

//         .project-link {
//             padding: 8px 20px;
//             background: {{ styles.accentColor }};
//             color: white;
//             text-decoration: none;
//             border-radius: 25px;
//             font-size: {{ styles.paragraphSize - 2 }}px;
//             font-weight: 500;
//             transition: all 0.3s ease;
//         }

//         .project-link:hover {
//             background: {{ styles.primaryColor }};
//             transform: translateY(-2px);
//         }

//         .blog-posts {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//             gap: 30px;
//             margin-top: 50px;
//         }

//         .blog-card {
//             background: white;
//             border-radius: 15px;
//             overflow: hidden;
//             box-shadow: 0 5px 20px rgba(0,0,0,0.1);
//             transition: transform 0.3s ease;
//         }

//         .blog-card:hover {
//             transform: translateY(-5px);
//         }

//         .blog-image {
//             height: 150px;
//             background: linear-gradient(135deg, {{ styles.accentColor }}, {{ styles.primaryColor }});
//             display: flex;
//             align-items: center;
//             justify-content: center;
//             font-size: 36px;
//             color: white;
//         }

//         .blog-content {
//             padding: 25px;
//         }

//         .blog-title {
//             font-size: {{ styles.paragraphSize + 4 }}px;
//             font-weight: bold;
//             color: {{ styles.primaryColor }};
//             margin-bottom: 10px;
//         }

//         .blog-excerpt {
//             font-size: {{ styles.paragraphSize - 1 }}px;
//             color: #666;
//             line-height: 1.6;
//             margin-bottom: 15px;
//         }

//         .blog-date {
//             font-size: {{ styles.paragraphSize - 2 }}px;
//             color: #999;
//         }

//         .contact-section {
//             background: linear-gradient(135deg, {{ styles.primaryColor }}, {{ styles.accentColor }});
//             color: white;
//             padding: 80px 0;
//             text-align: center;
//         }

//         .contact-section h2 {
//             color: white;
//             margin-bottom: 30px;
//         }

//         .contact-section h2::after {
//             background: white;
//         }

//         .contact-info {
//             display: grid;
//             grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
//             gap: 40px;
//             margin-top: 50px;
//         }

//         .contact-item {
//             text-align: center;
//         }

//         .contact-icon {
//             font-size: 48px;
//             margin-bottom: 20px;
//         }

//         .contact-title {
//             font-size: {{ styles.paragraphSize + 4 }}px;
//             font-weight: bold;
//             margin-bottom: 10px;
//         }

//         .contact-value {
//             font-size: {{ styles.paragraphSize }}px;
//             opacity: 0.9;
//         }

//         .footer {
//             background: #1a1a1a;
//             color: white;
//             text-align: center;
//             padding: 40px 0;
//         }

//         .footer p {
//             font-size: {{ styles.paragraphSize }}px;
//             opacity: 0.8;
//         }

//         @media (max-width: 768px) {
//             .header h1 {
//                 font-size: {{ styles.headingSize + 15 }}px;
//             }

//             .skills-grid,
//             .projects-grid,
//             .blog-posts {
//                 grid-template-columns: 1fr;
//             }

//             .contact-info {
//                 grid-template-columns: 1fr;
//             }
//         }
//     </style>
// </head>
// <body>
//     <header class="header">
//         <div class="container">
//             <div class="header-content">
//                 <div class="profile-image">{{ profile_emoji }}</div>
//                 <h1>{{ business_name }}</h1>
//                 <p class="tagline">{{ tagline }}</p>
//                 <div class="social-links">
//                     <a href="{{ social_twitter }}">🐦</a>
//                     <a href="{{ social_github }}">💻</a>
//                     <a href="{{ social_linkedin }}">💼</a>
//                     <a href="{{ social_instagram }}">📷</a>
//                 </div>
//             </div>
//         </div>
//     </header>

//     <main class="main-content">
//         <div class="container">
//             <section class="section">
//                 <h2>About Me</h2>
//                 <p class="about-text">{{ about_text }}</p>
//             </section>

//             <section class="section">
//                 <h2>Skills & Expertise</h2>
//                 <div class="skills-grid">
//                     <div class="skill-card">
//                         <div class="skill-icon">{{ skill1_icon }}</div>
//                         <div class="skill-title">{{ skill1_title }}</div>
//                         <div class="skill-description">{{ skill1_description }}</div>
//                     </div>
//                     <div class="skill-card">
//                         <div class="skill-icon">{{ skill2_icon }}</div>
//                         <div class="skill-title">{{ skill2_title }}</div>
//                         <div class="skill-description">{{ skill2_description }}</div>
//                     </div>
//                     <div class="skill-card">
//                         <div class="skill-icon">{{ skill3_icon }}</div>
//                         <div class="skill-title">{{ skill3_title }}</div>
//                         <div class="skill-description">{{ skill3_description }}</div>
//                     </div>
//                 </div>
//             </section>

//             <section class="section">
//                 <h2>Featured Projects</h2>
//                 <div class="projects-grid">
//                     <div class="project-card">
//                         <div class="project-image">{{ project1_icon }}</div>
//                         <div class="project-content">
//                             <div class="project-title">{{ project1_title }}</div>
//                             <div class="project-description">{{ project1_description }}</div>
//                             <div class="project-links">
//                                 <a href="{{ project1_demo }}" class="project-link">Live Demo</a>
//                                 <a href="{{ project1_github }}" class="project-link">GitHub</a>
//                             </div>
//                         </div>
//                     </div>
//                     <div class="project-card">
//                         <div class="project-image">{{ project2_icon }}</div>
//                         <div class="project-content">
//                             <div class="project-title">{{ project2_title }}</div>
//                             <div class="project-description">{{ project2_description }}</div>
//                             <div class="project-links">
//                                 <a href="{{ project2_demo }}" class="project-link">Live Demo</a>
//                                 <a href="{{ project2_github }}" class="project-link">GitHub</a>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//             </section>

//             <section class="section">
//                 <h2>Latest Blog Posts</h2>
//                 <div class="blog-posts">
//                     <div class="blog-card">
//                         <div class="blog-image">{{ blog1_icon }}</div>
//                         <div class="blog-content">
//                             <div class="blog-title">{{ blog1_title }}</div>
//                             <div class="blog-excerpt">{{ blog1_excerpt }}</div>
//                             <div class="blog-date">{{ blog1_date }}</div>
//                         </div>
//                     </div>
//                     <div class="blog-card">
//                         <div class="blog-image">{{ blog2_icon }}</div>
//                         <div class="blog-content">
//                             <div class="blog-title">{{ blog2_title }}</div>
//                             <div class="blog-excerpt">{{ blog2_excerpt }}</div>
//                             <div class="blog-date">{{ blog2_date }}</div>
//                         </div>
//                     </div>
//                     <div class="blog-card">
//                         <div class="blog-image">{{ blog3_icon }}</div>
//                         <div class="blog-content">
//                             <div class="blog-title">{{ blog3_title }}</div>
//                             <div class="blog-excerpt">{{ blog3_excerpt }}</div>
//                             <div class="blog-date">{{ blog3_date }}</div>
//                         </div>
//                     </div>
//                 </div>
//             </section>
//         </div>
//     </main>

//     <section class="contact-section">
//         <div class="container">
//             <h2>Get In Touch</h2>
//             <p>{{ contact_intro }}</p>
//             <div class="contact-info">
//                 <div class="contact-item">
//                     <div class="contact-icon">📧</div>
//                     <div class="contact-title">Email</div>
//                     <div class="contact-value">{{ contact_email }}</div>
//                 </div>
//                 <div class="contact-item">
//                     <div class="contact-icon">📱</div>
//                     <div class="contact-title">Phone</div>
//                     <div class="contact-value">{{ contact_phone }}</div>
//                 </div>
//                 <div class="contact-item">
//                     <div class="contact-icon">📍</div>
//                     <div class="contact-title">Location</div>
//                     <div class="contact-value">{{ contact_location }}</div>
//                 </div>
//             </div>
//         </div>
//     </section>

//     <footer class="footer">
//         <div class="container">
//             <p>{{ footer_text }}</p>
//         </div>
//     </footer>
// </body>
// </html>`,
//     styles: {
//       fontFamily:
//         "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
//       backgroundColor: "#f8fafc",
//       textColor: "#1f2937",
//       headingSize: 32,
//       paragraphSize: 16,
//       primaryColor: "#3b82f6",
//       accentColor: "#06b6d4",
//       secondaryColor: "#6b7280",
//     },
//     // Portfolio template variables
//     profile_emoji: "👨‍💻",
//     tagline: "Creative Developer & Designer",
//     about_text:
//       "I'm a passionate developer with a love for creating beautiful, functional digital experiences.",
//     skill1_icon: "⚛️",
//     skill1_title: "React Development",
//     skill1_description:
//       "Building modern web applications with React and Next.js",
//     skill2_icon: "🎨",
//     skill2_title: "UI/UX Design",
//     skill2_description: "Creating intuitive and beautiful user interfaces",
//     skill3_icon: "🚀",
//     skill3_title: "Full Stack",
//     skill3_description: "End-to-end development from database to deployment",
//     project1_icon: "💼",
//     project1_title: "E-commerce Platform",
//     project1_description:
//       "A full-stack e-commerce solution with modern features",
//     project1_demo: "#",
//     project1_github: "#",
//     project2_icon: "📱",
//     project2_title: "Mobile App",
//     project2_description: "Cross-platform mobile application with React Native",
//     project2_demo: "#",
//     project2_github: "#",
//     blog1_icon: "📝",
//     blog1_title: "Getting Started with React",
//     blog1_excerpt: "Learn the fundamentals of React development...",
//     blog1_date: "Dec 15, 2024",
//     blog2_icon: "🎯",
//     blog2_title: "Design Systems",
//     blog2_excerpt: "Building consistent design systems for better UX...",
//     blog2_date: "Dec 10, 2024",
//     blog3_icon: "⚡",
//     blog3_title: "Performance Optimization",
//     blog3_excerpt: "Tips and tricks for faster web applications...",
//     blog3_date: "Dec 5, 2024",
//     contact_intro: "Let's work together on your next project!",
//     contact_email: "hello@yourname.com",
//     contact_phone: "+1 (555) 123-4567",
//     contact_location: "San Francisco, CA",
//     social_twitter: "#",
//     social_github: "#",
//     social_linkedin: "#",
//     social_instagram: "#",
//     footer_text: "© 2024 Your Name. All rights reserved.",
//   },
// };

// export const TEMPLATE_CATEGORIES = [
//   {
//     id: "product",
//     name: "Product Showcase",
//     description: "Perfect for showcasing products and services",
//     icon: "🚀",
//     color: "#667eea",
//   },
//   {
//     id: "business",
//     name: "Business Landing",
//     description: "Professional business and corporate websites",
//     icon: "💼",
//     color: "#1e40af",
//   },
//   {
//     id: "portfolio",
//     name: "Portfolio & Blog",
//     description: "Personal portfolio and blog templates",
//     icon: "👨‍💻",
//     color: "#3b82f6",
//   },
// ];
