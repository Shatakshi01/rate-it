import React from 'react'
import { useState } from 'react'
import AddNewReview from '../AddNewReview/AddNewReview'
import ReviewCard from '../ReviewCard/ReviewCard'
import StatsSection from '../StatsSection/StatsSection'

function ReviewSection() {
  const [reviews, setReviews] = useState([])

  return (
    <div>
      <StatsSection reviews={reviews} />
      <AddNewReview reviews={reviews} setReviews={setReviews} />
        {reviews.map((currentReview) => (
          <ReviewCard key={currentReview?.index} currentReview={currentReview} />
        ))}
    </div>
  )
}

export default ReviewSection
