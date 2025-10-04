import Rating from '@mui/material/Rating';
import Button from '@mui/material/Button';
import { useState } from 'react';
function App() {

  const[value,setValue]=useState(3);

  return (
    <>
      <Rating
        name="simple-controlled"
        value={value}
        onChange={(event, newValue) => {
      setValue(newValue);
      }}
      />

      <Button variant="text">Text</Button>
      <Button variant="contained">Contained</Button>
      <Button variant="outlined">Outlined</Button>
    </>
  )
}

export default App
