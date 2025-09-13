import {
  Dialog,
  DialogTitle,
  FormControl,
  FormLabel,
  Input,
  Select,
  MenuItem,
  Button,
} from '@mui/material'
import { useEffect, useState } from 'react'

function AddNewReviewModal({ open, onClose, reviews, setReviews }) {
  const [newReview, setNewReview] = useState({
    index: reviews.length + 1,
    title: '',
    description: '',
    rating: '',
  })

  const handleChange = (field) => {
    return (event) => {
      const value = event.target.value
      setNewReview({
        ...newReview,
        [field]: value,
      })
    }
  }

  const handleSubmit = () => {
    setReviews([...reviews, newReview])
    onClose()
    console.log(reviews)
  }

  return (
    <d>
      <Dialog onClose={onClose} open={open}>
        <DialogTitle>Add new Review </DialogTitle>
        <FormControl>
          <FormLabel>Title</FormLabel>
          <Input
            fullWidth={true}
            placeholder='Enter Title'
            onChange={handleChange('title')}
          />
          <FormLabel>Description</FormLabel>
          <Input onChange={handleChange('description')}></Input>
          <FormLabel>Rate</FormLabel>
          <Select
            labelId='demo-simple-select-label'
            value={newReview.rating}
            onChange={handleChange('rating')}
            fullWidth={true}
          >
            <MenuItem value={'Poor'}>Poor</MenuItem>
            <MenuItem value={'Average'}>Average</MenuItem>
            <MenuItem value={'Excellent'}>Excellent</MenuItem>
          </Select>
          <Button variant='contained' onClick={handleSubmit}>
            Submit Review
          </Button>
        </FormControl>
      </Dialog>
    </d>
  )
}

export default AddNewReviewModal
