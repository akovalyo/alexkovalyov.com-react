import Header from "../components/Header";
import Projects from "../components/Projects";
import Blog from "../components/Blog";
import Contact from "../components/Contact";
import NavigationBar from "../components/NavigationBar";
import { useScroll} from 'framer-motion';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSection } from '../utils/navigation';

export default function MainPage() {
  const { scrollY } = useScroll();
  const location = useLocation();

  useEffect(() => {
    const target = location.state && location.state.scrollTo;
    if (target) {
      // Defer to next frame to ensure DOM is ready
      requestAnimationFrame(() => scrollToSection(target));
      // Optionally clear the state so it doesn't re-trigger on back/forward
      history.replaceState({}, document.title, location.pathname + location.search);
    }
  }, [location]);

  return (
    <>
      <NavigationBar scrollY={scrollY} />
      <Header scrollY={scrollY} />
      <Projects/>
      <Blog/>
      <Contact/>
      

    </>
  );
}
