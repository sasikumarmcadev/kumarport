import React, { useState, useEffect } from 'react';
import Lenis from '@studio-freight/lenis';
import { ThemeProvider } from 'next-themes';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import ProjectsContainer from './components/ProjectsContainer';
import ContactForm from './components/ContactForm';
import Footer from './components/Footer';
import SkillCard from './components/SkillCard';
import AnimatedSection from './components/AnimatedSection';
import ScrollToTop from './components/ScrollToTop';
import ProjectModal from './components/ProjectModal';
import TechScroll from './components/TechScroll';
import Navbar from './components/Navbar';
import Homebar from './components/Home';
import TimelineDemo from './components/About';
import AboutMe from './Aboutme';
import Cursor from './components/Cursor';

// Interfaces
interface Project {
  title: string;
  description: string;
  image: string;
  images?: string[];
  demoLink: string;
  githubLink: string;
  technologies?: string[];
  features?: string[];
}

// Data
const projects: Project[] = [
  {
    title: "Theadora Media",
    description: "A premium digital agency portfolio website built with a modern dark glassmorphism design. It delivers a cinematic browsing experience through smooth animations, fluid scrolling interactions, and high-performance visual effects. The platform showcases services and brand identity with a seamless experience across all devices.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641660/Screenshot_2026-05-01_184851_ngvhqk.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641660/Screenshot_2026-05-01_184851_ngvhqk.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641659/Screenshot_2026-05-01_184838_vqe1x6.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641545/Screenshot_2026-05-01_184809_wwjhin.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641659/Screenshot_2026-05-01_184828_pdh563.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641544/Screenshot_2026-05-01_184756_cp23tl.png"
    ],
    technologies: ["React.js", "TypeScript", "Framer Motion", "GSAP", "Three.js", "Lenis", "Tailwind CSS"],
    features: [
      "Cinematic UI Experience",
      "Smooth Animations (Framer Motion & GSAP)",
      "Fluid Scrolling with Lenis",
      "Dark Glassmorphism Design",
      "Interactive WebGL Visuals",
      "Optimized Responsive Layouts"
    ],
    demoLink: "https://adoradigitalmarketing.vercel.app/",
    githubLink: "https://github.com/yourusername/project2"
  },
  {
    title: "DeciMindAI",
    description: "An AI-powered academic productivity platform that transforms prompts into structured learning materials and professional documents. It generates comprehensive academic answers, presentations, and reports using advanced AI workflows. The system features a PPT generator, intelligent reasoning mode, and multimodal OCR support for complete study management.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641207/Screenshot_2026-05-01_184249_oeoyjm.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641207/Screenshot_2026-05-01_184249_oeoyjm.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641206/Screenshot_2026-05-01_184101_a2ocsi.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641207/Screenshot_2026-05-01_184151_u7drqs.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641206/Screenshot_2026-05-01_184114_hhm4uy.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777641207/Screenshot_2026-05-01_184241_ylbxui.png"
    ],
    technologies: ["Next.js", "Groq AI", "Firebase", "ShadCN UI", "PptxGenJS", "Tailwind CSS", "OCR.space API"],
    features: [
      "AI Study Assistant (Structured Answers)",
      "Intelligent Reasoning Mode (Chain of Thought)",
      "Automated PPT Generation with Preview",
      "Quiz Engine with Performance Analytics",
      "OCR & PDF Parsing for Document Automation",
      "Export to PDF, DOCX, and PPTX"
    ],
    demoLink: "https://decimindai.sasikumar.in/",
    githubLink: "#"
  },
  {
    title: "MMA Chit Funds Management System",
    description: "A modern full-stack platform designed to streamline chit fund operations with high performance and scalability. It enables efficient management of members, collections, and financial transactions while providing real-time analytics dashboards with role-based access. The system integrates automated reminders and WhatsApp notifications for seamless communication.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640502/Screenshot_2026-04-13_190944_f8prdv.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640502/Screenshot_2026-04-13_190944_f8prdv.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640502/Screenshot_2026-04-13_190809_a8n3du.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640502/Screenshot_2026-04-13_190932_wlzb0g.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640502/Screenshot_2026-04-13_190841_upmfki.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640502/Screenshot_2026-04-13_190917_hllgyr.png"
    ],
    technologies: ["Next.js", "React.js", "TypeScript", "AWS DynamoDB", "Redis", "MUI", "Tailwind CSS", "Recharts"],
    features: [
      "Real-time Analytics Dashboard",
      "Role-based Access Control (Admin & Officer)",
      "WhatsApp Business API Integration",
      "Automated Payment Reminders",
      "Member & Group Management (1L - 50L Plans)",
      "Secure Transaction Auditing & Receipt Generation"
    ],
    demoLink: "#",
    githubLink: "#"
  },
  {
    title: "Student Feedback Management System (SFMS)",
    description: "A full-stack web application designed to streamline the collection and analysis of student feedback for faculty. It provides secure authentication, a centralized dashboard for admins to manage institutional data, powerful analytics for academic insights, and automated PDF report generation.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640229/Screenshot_2026-05-01_182158_y5apq2.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640229/Screenshot_2026-05-01_182158_y5apq2.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640229/Screenshot_2026-05-01_182217_nfk5zt.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640228/Screenshot_2026-05-01_182256_yiycac.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1777640228/Screenshot_2026-05-01_182305_nvp0e1.png"
    ],
    technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "JWT", "html2pdf.js"],
    features: [
      "Role-based Authentication (Admin & Student)",
      "Structured Faculty Feedback Submission",
      "Centralized Management Dashboard",
      "Powerful Analytics with Filtering",
      "High-quality PDF Report Generation",
      "Secure API with Rate Limiting"
    ],
    demoLink: "https://rtcfeedback.sasikumar.in/",
    githubLink: "#"
  },
  {
    title: "Kailash Cottons",
    description: "An elegant e-commerce platform for premium cotton sarees, featuring a mobile-first design, interactive Instagram video feeds, and seamless store location integration. Developed to provide a premium online shopping experience for traditional saree enthusiasts.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1771938909/Screenshot_2026-01-31_204802_t1v3xy.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1771938898/Screenshot_2026-01-31_205050_dqwhv7.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1771938890/Screenshot_2026-01-31_204850_u5wesf.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1771938909/Screenshot_2026-01-31_204802_t1v3xy.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1771938917/Screenshot_2026-01-31_205130_zhbtca.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1771938920/Screenshot_2026-01-31_204741_oi5zer.png"
    ],
    technologies: ["React.js", "Tailwind CSS", "Lucide React", "Google Maps API"],
    features: ["Interactive Instagram Feeds", "Category-based Shopping", "Store Locator with Google Maps", "Brand Story Section", "WhatsApp Support Integration", "Responsive Mobile Navigation"],
    demoLink: "https://kailashcottons.in/",
    githubLink: "https://github.com/yourusername/project2"
  },
  {
    title: "Online Exam Portal",
    description: "Built a secure online exam interface using React and Tailwind CSS with fullscreen enforcement, timer, and auto-submission. Developed admin and student dashboards with bilingual support and backend API integration.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1769163965/Screenshot_2026-01-23_155040_nvay3q.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1769163965/Screenshot_2026-01-23_155040_nvay3q.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1769163965/Screenshot_2026-01-23_155150_t0zwum.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1769163965/Screenshot_2026-01-23_155205_i5espy.png"
    ],
    technologies: ["React.js", "CSS3", "Responsive Web Design", "Firebase Authentication & Database"],
    features: [
      "Mobile-Friendly Exam Interface",
      "Admin Dashboard for Exam Management",
      "Secure User Authentication via Access Code",
      "Automated Exam Evaluation & Result Tracking",
      "PDF Result Download for Students",
      "Bilingual Exam Support (English & Tamil)",
      "Modern & Clean UI"
    ],
    demoLink: "https://exam.saivedhaacademy.in/",
    githubLink: "https://github.com/yourusername/project2"
  },
  {
    title: "Vinayaga Crakers",
    description: "Vinayaga Crackers is a responsive e-commerce platform built with React.js and Tailwind CSS, featuring a festive-themed interface for easy cracker shopping. Customers can browse categories, place orders, and view price lists with a smooth, user-friendly experience. The Contact page is integrated with Firebase for inquiries and quick connections. An Admin Panel allows administrators to view order details and manage customer purchases. Admins can also generate and provide PDF downloads of product orders for customers.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1735041300/Project_2_haqnin.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1754975534/Screenshot_2025-08-12_103915_gfynhm.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1754975535/Screenshot_2025-08-12_104024_fufhgt.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1754975535/Screenshot_2025-08-12_103943_ikyp6u.png"
    ],
    technologies: ["React", "CSS3", "Responsive Design", "Firebase"],
    features: ["Mobile Friendly", "Admin Dashboard", "PDF Download for Customers", "Product Categories", "Modern UI", "User Authentication"],
    demoLink: "https://vinayagacrackers.vercel.app/",
    githubLink: "https://github.com/yourusername/project2"
  },
  {
    title: "RazorPay Gateway",
    description: "This project showcases a payment gateway integration using the Razorpay method, enabling smooth online transactions. It supports multiple payment options including UPI, credit cards, and debit cards for user convenience. With a secure and reliable checkout flow, it ensures fast and seamless payment experiences.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1755753053/vg6voi2umdwke1r4mk9h.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1755753053/vg6voi2umdwke1r4mk9h.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1755753029/xon7nrucpwqwdnndze6a.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1755753227/fg53nh3umtewszlmjduu.png"
    ],
    technologies: ["React", "TailwindCss"],
    features: ["RazerPay", "Payment Gateway Intergration"],
    demoLink: "https://razorpaymentgateway.vercel.app/",
    githubLink: "https://github.com/yourusername/project2"
  },
  {
    title: "Translator app",
    description: "Developed a real-time Translator App using React Native and Groq Cloud for ultra-fast AI model inference. Supports instant translation between multiple languages with a clean, mobile-friendly UI.Integrated speech input and output for seamless voice-based communication.",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1755064619/xf1h2mrce7nwhy1tssuy.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1755064619/xf1h2mrce7nwhy1tssuy.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1755064545/ipxbs44q8ri3zmvdmduj.png"
    ],
    technologies: ["React Native", "TailwindCss", "Responsive Design"],
    features: ["Voice features", "Fast Translate", "Groq Cloud Api"],
    demoLink: "https://translator.sasikumar.in/",
    githubLink: "https://github.com/yourusername/project2"
  },
  {
    title: "Sona Lacehouse",
    description: "Sona lacehouse online store built with React ",
    image: "https://res.cloudinary.com/dhw6yweku/image/upload/v1735041282/Project_1_c2b3oe.png",
    images: [
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1735041282/Project_1_c2b3oe.png",
      "https://res.cloudinary.com/dhw6yweku/image/upload/v1755064881/q3skwfexyds2hkz6lafo.png"
    ],
    technologies: ["React ", "TailwindCss"],
    features: ["Pdf view", "Googele Map"],
    demoLink: "https://translate-app-rn.vercel.app/",
    githubLink: "https://github.com/yourusername/project2"
  }
];

// Layout Component
const Layout: React.FC<{ children: React.ReactNode; onProjectSelect: (p: Project | null) => void }> = ({ children, onProjectSelect }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <Cursor />
      <Navbar />
      {children}
      <Footer />
      <ScrollToTop />
    </div>
  );
};

// Pages
const HomePage: React.FC<{ onProjectSelect: (p: Project | null) => void }> = ({ onProjectSelect }) => (
  <>
    <Homebar />
    <TechScroll />
    <AboutMe />
    <SkillCard />
    <TimelineDemo />
    <section id="projects" className="py-16 lg:px-10">
      <div className="container mx-auto px-6">
        <AnimatedSection direction="up">
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">Projects</h2>
          <ProjectsContainer projects={projects} onProjectSelect={onProjectSelect} />
        </AnimatedSection>
      </div>
    </section>
    <section id="contact" className="py-16 bg-gray-100 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <AnimatedSection direction="up">
          <h2 className="text-3xl font-bold text-center text-gray-800 dark:text-white mb-12">Contact Me</h2>
          <ContactForm />
        </AnimatedSection>
      </div>
    </section>
  </>
);

const AboutPage: React.FC = () => (
  <div className="pt-24 pb-16">
    <AboutMe />
    <SkillCard />
    <TimelineDemo />
  </div>
);

const ProjectsPage: React.FC<{ onProjectSelect: (p: Project | null) => void }> = ({ onProjectSelect }) => (
  <div className="pt-24 pb-16 lg:px-10">
    <div className="container mx-auto px-6">
      <AnimatedSection direction="up">
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-16">My Projects</h2>
        <ProjectsContainer projects={projects} onProjectSelect={onProjectSelect} />
      </AnimatedSection>
    </div>
  </div>
);

const ContactPage: React.FC = () => (
  <div className="pt-24 pb-16 bg-gray-100 dark:bg-gray-800">
    <div className="container mx-auto px-6">
      <AnimatedSection direction="up">
        <h2 className="text-4xl font-bold text-center text-gray-800 dark:text-white mb-16">Get In Touch</h2>
        <ContactForm />
      </AnimatedSection>
    </div>
  </div>
);

const AppContent: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 2.0,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
    } as any);

    let rafId: number;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <Router>
      <Layout onProjectSelect={setSelectedProject}>
        <Routes>
          <Route path="/" element={<HomePage onProjectSelect={setSelectedProject} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/projects" element={<ProjectsPage onProjectSelect={setSelectedProject} />} />
          <Route path="/contact" element={<ContactPage />} />
        </Routes>
      </Layout>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </Router>
  );
};

const App: React.FC = () => {
  return (
    <ThemeProvider enableSystem defaultTheme="system" attribute="class">
      <AppContent />
    </ThemeProvider>
  );
};

export default App;