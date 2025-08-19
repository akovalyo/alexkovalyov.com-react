# alexkovalyov.com — React

Personal site built with React and Vite. Data is loaded from Firebase Realtime Database; UI uses Redux Toolkit and framer-motion.

## Stack
- React 19 + Vite 6
- Redux Toolkit
- Firebase (App + Realtime Database)
- framer-motion (progressive, JIT-loaded)
- react-markdown + remark/rehype (lazy-loaded on blog post route)

## Performance notes
- Route-level code-splitting for BlogPostPage via `React.lazy`
- Markdown renderer and plugins lazy-loaded on the post route
- framer-motion dynamically imported on demand (first expand click)
- Vite `manualChunks` splits large vendor bundles (react/router/firebase/motion/markdown)
