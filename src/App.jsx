import { RouterProvider, createBrowserRouter } from "react-router-dom";
import MainPage from "./pages/MainPage";
// Lazy route for blog post page
import { Suspense, lazy } from "react";
import LoadingIndicator from "./components/LoadingIndicator";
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
  return <RouterProvider router={router} />;
}

export default App;
