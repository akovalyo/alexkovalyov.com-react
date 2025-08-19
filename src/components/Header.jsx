import mainImg from "../assets/main_f.jpg";
import { motion, useTransform } from "framer-motion";
import { scrollToSection } from '../utils/navigation';

export default function Header({scrollY}) {
  const yLoc = useTransform(scrollY, [0, 300], [0, 400]);
  const textScale = useTransform(scrollY, [0, 300], [1, 1.2]);
  const imageOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);
  const buttonsOpacity = useTransform(scrollY, [0, 300], [1, 0]);

    return <header className="main-header">
        <motion.img
          src={mainImg}
          alt=""
          style={{ opacity: imageOpacity }}
          className="header-background-image"
        />
        <div className="header-text">
          <motion.div style={{y:yLoc, scale:textScale}} className="welcome-header-content">
            <h1>Hello, I'm Alex. I'm a software developer.</h1>
            <p>Welcome to my creative space — a place for my projects, thoughts, and experiments.</p>
            <motion.div style={{opacity: buttonsOpacity}} className="header-buttons">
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