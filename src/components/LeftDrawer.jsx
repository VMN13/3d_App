import React from 'react';
import { Drawer, List, ListItem, ListItemText, Accordion, AccordionSummary, AccordionDetails, Slider, Switch, Select, MenuItem } from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

export default function LeftDrawer({ open, setOpen, mode, sceneHook }) {
  const { objects, lights, addObject, updateLight, applyPreset } = sceneHook;

  console.log('LeftDrawer mode:', mode);

  const renderContent = () => {
    switch (mode) {
      case 'view':
        return (
          <List>
            <ListItem>
              <ListItemText primary="Rotate" />
              <Slider defaultValue={0} min={0} max={360} onChange={(e, v) => sceneHook.rotateObject(v)} />
            </ListItem>
            <ListItem>
              <ListItemText primary="Zoom" />
              <Slider defaultValue={1} min={0.1} max={5} onChange={(e, v) => sceneHook.zoom(v)} />
            </ListItem>
            <ListItem>
              <ListItemText primary="Color" />
              <input type="color" onChange={(e) => sceneHook.changeColor(e.target.value)} />
            </ListItem>
            <ListItem>
              <Switch onChange={(e) => sceneHook.toggleWireframe(e.target.checked)} />
              <ListItemText primary="Wireframe" />
            </ListItem>
          </List>
        );
      case 'config':
        return (
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <ListItemText primary="Furniture" />
            </AccordionSummary>
            <AccordionDetails>
              {objects.map((obj, i) => (
                <div key={i}>
                  <Switch checked={obj.visible} onChange={() => sceneHook.toggleObject(i)} />
                  <ListItemText primary={obj.name} />
                </div>
              ))}
            </AccordionDetails>
          </Accordion>
        );
      case 'edit':
        return (
          <List>
            <ListItem button onClick={() => addObject('cube')}>
              <ListItemText primary="Add Cube" />
            </ListItem>
            <ListItem button onClick={() => addObject('sphere')}>
              <ListItemText primary="Add Sphere" />
            </ListItem>
            <ListItem button onClick={() => addObject('plane')}>
              <ListItemText primary="Add Plane" />
            </ListItem>
          </List>
        );
      case 'light':
        return (
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />}>
              <ListItemText primary="Lights" />
            </AccordionSummary>
            <AccordionDetails>
              {lights.map((light, i) => (
                <div key={i}>
                  <Switch checked={light.enabled} onChange={() => updateLight(i, { enabled: !light.enabled })} />
                  <ListItemText primary={light.type} />
                  <Slider value={light.intensity} min={0} max={10} onChange={(e, v) => updateLight(i, { intensity: v })} />
                  <input type="color" value={light.color} onChange={(e) => updateLight(i, { color: e.target.value })} />
                </div>
              ))}
              <Select defaultValue="day" onChange={(e) => applyPreset(e.target.value)}>
                <MenuItem value="day">Day</MenuItem>
                <MenuItem value="night">Night</MenuItem>
                <MenuItem value="showroom">Showroom</MenuItem>
              </Select>
            </AccordionDetails>
          </Accordion>
        );
      default:
        return <ListItem><ListItemText primary="Select a mode" /></ListItem>;
    }
  };

  return (
    <Drawer open={open} onClose={() => setOpen(false)}>
      <div style={{ width: 250 }}>
        {renderContent()}
      </div>
    </Drawer>
  );
}