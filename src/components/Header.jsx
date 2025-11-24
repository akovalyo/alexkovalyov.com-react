import { motion, useTransform } from "framer-motion";
import { scrollToSection } from '../utils/navigation';
import ThreeBackground from "./ThreeBackground";
import { Suspense } from "react";
import mainImg from "../assets/main_f.jpg";

export default function Header({ scrollY }) {
  const yLoc = useTransform(scrollY, [0, 300], [0, 400]);
  const textScale = useTransform(scrollY, [0, 300], [1, 1.2]);
  const buttonsOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const imageOpacity = useTransform(scrollY, [0, 300], [0.4, 0]); // Fade out on scroll, start at 0.4 opacity

  return <header className="main-header">
    <motion.img
      src={mainImg}
      alt="Background"
      style={{
        opacity: imageOpacity,
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        zIndex: -2,
        filter: 'grayscale(100%) contrast(1.2) brightness(0.8)' // Modern/moody look
      }}
    />
    <Suspense fallback={<div className="header-background-image" style={{ backgroundColor: '#242424' }} />}>
      <ThreeBackground />
    </Suspense>
    <div className="header-text">
      <motion.div style={{ y: yLoc, scale: textScale }} className="welcome-header-content">
        <h1>Hello, I'm Alex. I'm a software developer.</h1>
        <p>Welcome to my creative space — a place for my projects, thoughts, and experiments.</p>
        <motion.div style={{ opacity: buttonsOpacity }} className="header-buttons">
          <button onClick={() => scrollToSection('projects-section')} className="header-btn">
            Projects
          </button>
          <button onClick={() => scrollToSection('blog-section')} className="header-btn">
            Blog
          </button>
          <button onClick={() => scrollToSection('contact-section')} className="header-btn">
            Contact
          </button>
        </motion.div>
      </motion.div>
    </div>
  </header>
}