import { Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Splash from './components/Splash.jsx';
import { screens } from './routes.generated.js';

function ScrollReset() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <>
      <Splash />
      <Suspense fallback={<div className="loading">Memuat…</div>}>
        <ScrollReset />
        <Routes>
          {screens.map(({ name, path, Component }) => (
            <Route key={name} path={path} element={<Component />} />
          ))}
        </Routes>
      </Suspense>
    </>
  );
}
