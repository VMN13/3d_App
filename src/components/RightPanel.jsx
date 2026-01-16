import React from 'react';
import { Table, TableBody, TableCell, TableHead, TableRow, Paper } from '@mui/material';

export default function RightPanel({ mode, sceneHook }) {
  const { objects, fps } = sceneHook;

  console.log('RightPanel mode:', mode);

  if (mode !== 'monitor') return null;

  return (
    <Paper className="w-64 p-4">
      <h3>FPS: {fps}</h3>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Object</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {objects.map((obj, i) => (
            <TableRow key={i}>
              <TableCell>{obj.name}</TableCell>
              <TableCell style={{ color: obj.status === 'ok' ? 'green' : obj.status === 'warning' ? 'yellow' : 'red' }}>
                {obj.status}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}