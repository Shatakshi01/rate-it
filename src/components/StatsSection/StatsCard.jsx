import { Card, CardContent } from '@mui/material'
import React from 'react'

function StatsCard({cardTitle , cardNumber}) {

    console.log('Stats card rendered ');
    

  return (
    <Card sx={{
       display: 'flex',          
      justifyContent: 'space-around',
      alignItems: 'center', 
      width: '200px',  
    }}
  >
    <CardContent sx={{ textAlign: 'center' }}>{cardNumber}</CardContent>
    <CardContent sx={{ textAlign: 'center' }}>{cardTitle}</CardContent>
    </Card>
  )
}

export default StatsCard
