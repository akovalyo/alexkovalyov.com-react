import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainPage from "./pages/MainPage";
// Lazy route for blog post page
import { Suspense, lazy, useEffect } from "react";
import LoadingIndicator from "./components/LoadingIndicator";
import CustomCursor from "./components/CustomCursor";
import Lenis from 'lenis';

const BlogPostPage = lazy(() => import("./pages/BlogPostPage"));

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainPage />,
  },
  {
    path: "/blog/:id",
    element: (
      <Suspense fallback={<LoadingIndicator label="" />}>
        <BlogPostPage />
      </Suspense>
    ),
  },
]);

function App() {
  useEffect(() => {
    const lenis = new Lenis();

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <RouterProvider router={router} />
    </>
  );
}

export default App;
