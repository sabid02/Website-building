import { Template } from "../types/template";
import { Liquid } from "liquidjs";
// import { loginUser } from "../store/slices/authSlice";
// import { useSelector } from "react-redux";

// Initialize Liquid engine
const liquid = new Liquid();
// from your auth context / state

// Function to load liquid template content from files
const loadLiquidFile = async (filename: string): Promise<string> => {
  try {
    const response = await fetch(`/templates/${filename}`);
    if (!response.ok) {
      throw new Error(`Failed to load ${filename}`);
    }
    return await response.text();
  } catch (error) {
    console.error(`Error loading ${filename}:`, error);
    return "";
  }
};

// Function to load liquid templates from the files
export const loadLiquidTemplates = async (): Promise<Template[]> => {
  try {
    // Load all liquid template files
    const [
      productContent,
      eventContent,
      restaurantContent,
      template1Content,
      template2Content,
    ] = await Promise.all([
      loadLiquidFile("product.liquid"),
      loadLiquidFile("event.liquid"),
      loadLiquidFile("restaurant.liquid"),
      loadLiquidFile("template1.liquid"),
      loadLiquidFile("template2.liquid"),
      loadLiquidFile("clothes.liquid"),
    ]);

    const liquidTemplates: Template[] = [
      {
        id: -1,
        name: "Product Template",
        business_name: "Your Product Name",
        description: "Modern product showcase template",
        content: productContent,
        styles: {
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          backgroundColor: "#667eea",
          textColor: "#ffffff",
          headingSize: 32,
          paragraphSize: 16,
          primaryColor: "#4f46e5",
          accentColor: "#06b6d4",
          secondaryColor: "#e5e7eb",
        },
        // Product template variables
        variables: {

          product_name: "Amazing Product",
          product_description:
            "This revolutionary product will change your life with its innovative features and cutting-edge technology.",
          product_price: "$99.99",
          product_emoji: "🚀",
          tagline: "Innovation at its finest",
          feature1_title: "Lightning Fast",
          feature1_description:
            "Experience blazing fast performance that exceeds expectations.",
          feature2_title: "Premium Quality",
          feature2_description:
            "Built with the finest materials and attention to detail.",
          feature3_title: "Easy to Use",
          feature3_description:
            "Intuitive design that anyone can master in minutes.",
          cta_title: "Ready to Get Started?",
          cta_description:
            "Join thousands of satisfied customers who have already made the switch.",
          cta_link: "#",
          cta_button_text: "Buy Now",
          contact_email: "hello@yourcompany.com",
          contact_phone: "+1 (555) 123-4567",
          website_url: "www.yourcompany.com",
          footer_text: "© 2024 Your Company. All rights reserved.",
        },
      },
      {
        id: -2,
        name: "Event Template",
        business_name: "Your Event Name",
        description: "Professional event and conference template",
        content: eventContent,
        styles: {
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          backgroundColor: "#1e40af",
          textColor: "#ffffff",
          headingSize: 28,
          paragraphSize: 16,
          primaryColor: "#3b82f6",
          accentColor: "#06b6d4",
          secondaryColor: "#e5e7eb",
        },
        variables: {
          event_name: "Amazing Event",
          event_description:
            "Join us for an incredible event that will change your perspective.",
          event_date: "December 15, 2024",
          event_location: "San Francisco, CA",
          event_emoji: "🎉",
          tagline: "Don't miss out on this amazing opportunity",
          speaker1_name: "John Doe",
          speaker1_title: "CEO & Founder",
          speaker1_bio: "Expert in technology and innovation",
          speaker1_emoji: "👨‍💼",
          speaker2_name: "Jane Smith",
          speaker2_title: "CTO",
          speaker2_bio: "Leading expert in AI and machine learning",
          speaker2_emoji: "👩‍💻",
          schedule1_time: "9:00 AM",
          schedule1_title: "Welcome & Registration",
          schedule1_description: "Get checked in and grab some coffee",
          schedule2_time: "10:00 AM",
          schedule2_title: "Keynote Presentation",
          schedule2_description: "The future of technology",
          schedule3_time: "11:00 AM",
          schedule3_title: "Panel Discussion",
          schedule3_description: "Industry leaders discuss the future",
          ticket1_name: "Early Bird",
          ticket1_price: "$99",
          ticket1_feature1: "Access to all sessions",
          ticket1_feature2: "Lunch included",
          ticket1_feature3: "Networking opportunities",
          ticket2_name: "Standard",
          ticket2_price: "$149",
          ticket2_feature1: "Access to all sessions",
          ticket2_feature2: "Lunch and dinner included",
          ticket2_feature3: "Premium networking",
          contact_email: "hello@yourevent.com",
          contact_phone: "+1 (555) 123-4567",
          website_url: "www.yourevent.com",
          footer_text: "© 2024 Your Event. All rights reserved.",
        },
        // Event template variables
      },
      {
        id: -3,
        name: "Restaurant Template",
        business_name: "Your Restaurant",
        description: "Beautiful restaurant and food service template",
        content: restaurantContent,
        styles: {
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          backgroundColor: "#dc2626",
          textColor: "#ffffff",
          headingSize: 28,
          paragraphSize: 16,
          primaryColor: "#ef4444",
          accentColor: "#f59e0b",
          secondaryColor: "#fbbf24",
        },
        variables: {
          // Restaurant template variables
          restaurant_name: "Amazing Restaurant",
          restaurant_description:
            "Experience the finest cuisine in a warm and welcoming atmosphere.",
          restaurant_emoji: "🍽️",
          tagline: "Where every meal is a celebration",
          chef_name: "Chef Maria",
          chef_title: "Head Chef",
          chef_bio: "Award-winning chef with 15 years of experience",
          chef_photo: "👨‍🍳",
          appetizer1_name: "Caesar Salad",
          appetizer1_description:
            "Fresh romaine lettuce with homemade croutons",
          appetizer1_price: "$12",
          main1_name: "Grilled Salmon",
          main1_description: "Fresh Atlantic salmon with seasonal vegetables",
          main1_price: "$28",
          dessert1_name: "Chocolate Cake",
          dessert1_description: "Rich chocolate cake with vanilla ice cream",
          dessert1_price: "$8",
          contact_email: "hello@yourrestaurant.com",
          contact_phone: "+1 (555) 123-4567",
          website_url: "www.yourrestaurant.com",
          footer_text: "© 2024 Your Restaurant. All rights reserved.",
        },
      },
      {
        id: -4,
        name: "Business Template 1",
        business_name: "Your Business",
        description: "Professional business landing page",
        content: template1Content,
        styles: {
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          backgroundColor: "#1e40af",
          textColor: "#ffffff",
          headingSize: 28,
          paragraphSize: 16,
          primaryColor: "#3b82f6",
          accentColor: "#06b6d4",
          secondaryColor: "#e5e7eb",
        },
        variables: {
          // Business template variables
          cta_text: "Get Started Today",
          service1_title: "Consulting",
          service1_description:
            "Expert advice to help your business grow and succeed.",
          service2_title: "Strategy",
          service2_description:
            "Comprehensive planning and strategic implementation.",
          service3_title: "Support",
          service3_description:
            "Ongoing support to ensure your continued success.",
          about_text:
            "We are a team of experienced professionals dedicated to delivering exceptional results for our clients.",
          stat1_number: "500+",
          stat1_label: "Happy Clients",
          stat2_number: "10+",
          stat2_label: "Years Experience",
          stat3_number: "99%",
          stat3_label: "Success Rate",
          social_facebook: "#",
          social_twitter: "#",
          social_linkedin: "#",
          social_instagram: "#",
          footer_text: "© 2024 Your Business. All rights reserved.",
        },
      },
      {
        id: -5,
        name: "Portfolio Template",
        business_name: "Your Name",
        description: "Creative portfolio and blog template",
        content: template2Content,
        styles: {
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          backgroundColor: "#f8fafc",
          textColor: "#1f2937",
          headingSize: 32,
          paragraphSize: 16,
          primaryColor: "#3b82f6",
          accentColor: "#06b6d4",
          secondaryColor: "#6b7280",
        },
        variables: {
          // Portfolio template variables
          profile_emoji: "👨‍💻",
          tagline: "Creative Developer & Designer",
          about_text:
            "I'm a passionate developer with a love for creating beautiful, functional digital experiences.",
          skill1_icon: "⚛️",
          skill1_title: "React Development",
          skill1_description:
            "Building modern web applications with React and Next.js",
          skill2_icon: "🎨",
          skill2_title: "UI/UX Design",
          skill2_description:
            "Creating intuitive and beautiful user interfaces",
          skill3_icon: "🚀",
          skill3_title: "Full Stack",
          skill3_description:
            "End-to-end development from database to deployment",
          project1_icon: "💼",
          project1_title: "E-commerce Platform",
          project1_description:
            "A full-stack e-commerce solution with modern features",
          project1_demo: "#",
          project1_github: "#",
          project2_icon: "📱",
          project2_title: "Mobile App",
          project2_description:
            "Cross-platform mobile application with React Native",
          project2_demo: "#",
          project2_github: "#",
          blog1_icon: "📝",
          blog1_title: "Getting Started with React",
          blog1_excerpt: "Learn the fundamentals of React development...",
          blog1_date: "Dec 15, 2024",
          blog2_icon: "🎯",
          blog2_title: "Design Systems",
          blog2_excerpt: "Building consistent design systems for better UX...",
          blog2_date: "Dec 10, 2024",
          blog3_icon: "⚡",
          blog3_title: "Performance Optimization",
          blog3_excerpt: "Tips and tricks for faster web applications...",
          blog3_date: "Dec 5, 2024",
          contact_intro: "Let's work together on your next project!",
          contact_email: "hello@yourname.com",
          contact_phone: "+1 (555) 123-4567",
          contact_location: "San Francisco, CA",
          social_twitter: "#",
          social_github: "#",
          social_linkedin: "#",
          social_instagram: "#",
          footer_text: "© 2024 Your Name. All rights reserved.",
        },
      },
      {
        id: -6,
        name: "Business Template 1",
        business_name: "Your Business",
        description: "Professional business landing page",
        content: template1Content,
        styles: {
          fontFamily:
            "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          backgroundColor: "#1e40af",
          textColor: "#000000;",
          headingSize: 28,
          paragraphSize: 16,
          primaryColor: "#3b82f6",
          accentColor: "#06b6d4",
          secondaryColor: "#e5e7eb",
        },
        variables: {
          // Business template variables
          cta_text: "Get Started Today",
          service1_title: "Consulting",
          service1_description:
            "Expert advice to help your business grow and succeed.",
          service2_title: "Strategy",
          service2_description:
            "Comprehensive planning and strategic implementation.",
          service3_title: "Support",
          service3_description:
            "Ongoing support to ensure your continued success.",
          about_text:
            "We are a team of experienced professionals dedicated to delivering exceptional results for our clients.",
          stat1_number: "500+",
          stat1_label: "Happy Clients",
          stat2_number: "10+",
          stat2_label: "Years Experience",
          stat3_number: "99%",
          stat3_label: "Success Rate",
          social_facebook: "#",
          social_twitter: "#",
          social_linkedin: "#",
          social_instagram: "#",
          footer_text: "© 2024 Your Business. All rights reserved.",
        },
      },
    ];
    // Process each template's content with Liquid
    for (const template of liquidTemplates) {
      try {
        // Render the Liquid template with the template's data
        template.content = await liquid.parseAndRender(
          template.content,
          template
        );
      } catch (error) {
        console.error(`Error rendering template ${template.name}:`, error);
        template.content = ""; // Fallback to empty content on error
      }
    }

    return liquidTemplates;
  } catch (error) {
    console.error("Error loading liquid templates:", error);
    return [];
  }
};
