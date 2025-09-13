import React from 'react'
import { Button } from '@mui/material';
import { useState , useEffect } from 'react';
import AddNewReviewModal from '../AddNewReviewModals/AddNewReviewModal';


function AddNewReview({reviews , setReviews}) {
  const [open, setOpen] = useState(false)

  const openModal = () => {
    setOpen(true)
  }

  const handleClose = () => {
    setOpen(false)
  }

    useEffect(() => {
    console.log('review changes in main page ')
    console.log(reviews)
  }, [reviews])
  return (
    <div>
      <Button variant='contained' onClick={openModal}>
        + Add new review
      </Button>
        {open && <AddNewReviewModal open={open} onClose={handleClose} reviews={reviews} setReviews={setReviews}/>}
    </div>
  )
}

export default AddNewReview
