import { Card } from '@mui/material';
import React from 'react'

function RateItHeader() {
  return (
    <Card  sx={{
        width: '100%',             
        backgroundColor: '#e3f2fd',
        textAlign: 'center',       
      }}>
    <h1> Welcome to Rate It </h1>
    <h4>Discover , rate and share your favorite movies books and resaturants ......</h4>
    </Card>
  );
}

export default RateItHeader
