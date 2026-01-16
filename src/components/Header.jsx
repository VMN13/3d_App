import React from 'react';
import { AppBar, Toolbar, Typography, Button, IconButton } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';

export default function Header({ mode, setMode }) {
  const modes = [
    { key: 'view', label: 'View' },
    { key: 'config', label: 'Config' },
    { key: 'edit', label: 'Edit' },
    { key: 'light', label: 'Light' },
    { key: 'monitor', label: 'Monitor' },
  ];

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          3D App
        </Typography>
        {modes.map((m) => (
          <Button
            key={m.key}
            color={mode === m.key ? 'secondary' : 'inherit'}
            onClick={() => {
              console.log('Button clicked, setting mode to:', m.key);
              setMode(m.key);
            }}
          >
            {m.label}
          </Button>
        ))}
        <IconButton color="inherit">
          <Brightness4Icon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}