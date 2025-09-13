import { Button, Card, CardContent } from '@mui/material'
import React from 'react'

function ReviewCard({ index, currentReview, reviews, setReviews }) {
  const buttons = ['delete', 'edit', 'view']

  const handleAction = (action) => {
    return () => {
      switch (action) {
        case 'delete': {
          console.log('delete in switch case')
          break
        }
        case 'view': {
          console.log('view in switch case')
          break
        }
        case 'edit': {
          console.log('edit in switch case')
          break
        }
      }
    }
  }

  const getCurrentButtonLabel = (action) => {
    switch (action) {
      case 'delete': {
        return (
          <svg
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
          >
            <line x1='18' y1='6' x2='6' y2='18' />
            <line x1='6' y1='6' x2='18' y2='18' />
          </svg>
        )
      }
      case 'edit': {
        return (
          <svg
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
          >
            <path d='M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7' />
            <path d='M18.5 2.5a2.12 2.12 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z' />
          </svg>
        )
      }
      case 'view': {
        return (
          <svg
            width='16'
            height='16'
            viewBox='0 0 24 24'
            fill='none'
            stroke='currentColor'
            strokeWidth='2'
          >
            <path d='M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z' />
            <circle cx='12' cy='12' r='3' />
          </svg>
        )
      }
      default: {
        return action
      }
    }
  }

  return (
    <Card sx={{ margin: '16px', maxWidth: '400px' }}>
      <CardContent>{currentReview?.title}</CardContent>
      <CardContent>{currentReview?.description}</CardContent>
      <CardContent>{currentReview?.rating}</CardContent>
      {buttons.map((currentButton) => {
        return (
          <Button variant='contained' onClick={handleAction(currentButton)}>
            {getCurrentButtonLabel(currentButton)}
          </Button>
        )
      })}
    </Card>
  )
}

export default ReviewCard
