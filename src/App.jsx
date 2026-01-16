import React, { useState, useEffect } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import Header from './components/Header';
import LeftDrawer from './components/LeftDrawer';
import MainView from './components/MainView';
import RightPanel from './components/RightPanel';
import Modals from './components/Modals';
import { useScene } from './hooks/useScene';

const theme = createTheme({
  palette: {
    mode: 'light',
  },
});

function App() {
  const [mode, setMode] = useState('view');
  const [drawerOpen, setDrawerOpen] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedObject, setSelectedObject] = useState(null);
  const sceneHook = useScene();

  useEffect(() => {
    console.log('Current mode:', mode);
  }, [mode]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.ctrlKey && e.key === 'z') sceneHook.undo();
      if (e.ctrlKey && e.key === 'y') sceneHook.redo();
      if (e.key === '1') setMode('view');
      if (e.key === '2') setMode('config');
      if (e.key === '3') setMode('edit');
      if (e.key === '4') setMode('light');
      if (e.key === '5') setMode('monitor');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [sceneHook]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div className="flex flex-col h-screen">
        <Header mode={mode} setMode={setMode} />
        <div className="flex flex-1">
          <LeftDrawer open={drawerOpen} setOpen={setDrawerOpen} mode={mode} sceneHook={sceneHook} />
          <MainView mode={mode} sceneHook={sceneHook} setSelectedObject={setSelectedObject} setModalOpen={setModalOpen} />
          <RightPanel mode={mode} sceneHook={sceneHook} />
        </div>
        <Modals open={modalOpen} setOpen={setModalOpen} selectedObject={selectedObject} />
      </div>
    </ThemeProvider>
  );
}

export default App;