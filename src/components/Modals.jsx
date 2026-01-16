import React from 'react';
import { Modal, Box, Typography } from '@mui/material';

const style = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: 400,
  bgcolor: 'background.paper',
  border: '2px solid #000',
  boxShadow: 24,
  p: 4,
};

export default function Modals({ open, setOpen, selectedObject }) {
  return (
    <Modal open={open} onClose={() => setOpen(false)}>
      <Box sx={style}>
        <Typography variant="h6" component="h2">
          Object Details
        </Typography>
        {selectedObject && (
          <Typography sx={{ mt: 2 }}>
            Name: {selectedObject.name}<br />
            Position: {JSON.stringify(selectedObject.position)}<br />
            Status: {selectedObject.status}
          </Typography>
        )}
      </Box>
    </Modal>
  );
}