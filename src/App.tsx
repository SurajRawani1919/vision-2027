import { useEffect, type ComponentType } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { parseHash, useHashRoute, type RouteName } from './hooks/useHashRoute';
import Home from './pages/Home';
import GoalSelection from './pages/GoalSelection';
import GoalDetails from './pages/GoalDetails';
import Editor from './pages/Editor';
import Preview from './pages/Preview';
import NotFound from './pages/NotFound';

const PAGES: Record<RouteName, ComponentType> = {
  home: Home,
  goals: GoalSelection,
  details: GoalDetails,
  editor: Editor,
  preview: Preview,
  'not-found': NotFound,
};

const TITLES: Record<RouteName, string> = {
  home: 'VISION 2027 — Your Future Starts Here.',
  goals: 'Choose your focus · VISION 2027',
  details: 'Define your goals · VISION 2027',
  editor: 'Board editor · VISION 2027',
  preview: 'Preview · VISION 2027',
  'not-found': 'Page not found · VISION 2027',
};

export default function App() {
  const route = useHashRoute();
  const Page = PAGES[route.name];

  useEffect(() => {
    document.title = TITLES[route.name];
  }, [route.name]);

  return (
    <MotionConfig reducedMotion="user">
      <AnimatePresence
        mode="wait"
        onExitComplete={() => {
          // New page: start at the top, unless we're heading to a home-page section.
          if (!parseHash(window.location.hash).section) window.scrollTo(0, 0);
        }}
      >
        {/* Opacity only: a transform here would break the fixed navbar. */}
        <motion.div
          key={route.name}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <Page />
        </motion.div>
      </AnimatePresence>
    </MotionConfig>
  );
}
