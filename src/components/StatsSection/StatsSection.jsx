import StatsCard from './StatsCard'

function StatsSection({ reviews }) {
  console.log('Stats section rendered ')

  const statCards = [
    { title: 'totalReview', value: 'Total Reviews' },
    { title: 'averageRating', value: 'Average Rating ' },
    { title: 'excellentCount', value: '5-star Reviews' },
  ]

  const getCardValue = (title) => {
    switch (title) {
      case 'totalReview': {
        return reviews.length
      }
      case 'averageRating': {
        const ratingMap = { Poor: 1, Average: 3, Excellent: 5 }
        if (reviews.length === 0) return 0

        const totalRatingSum = reviews.reduce((sum, review) => {
          return sum + (ratingMap[review.rating] || 0)
        }, 0)

        return totalRatingSum / reviews.length
      }
      case 'excellentCount': {
        const excellentReviews = reviews.filter(
          (review) => review.rating === 'Excellent'
        )
        return excellentReviews.length
      }
      default: {
        return 0
      }
    }
  }
  return (
    <div style={{ display: 'flex', gap: '16px', margin: '16px' }}>
      {statCards.map((currentCard) => (
        <StatsCard
          key={currentCard.title}
          cardTitle={currentCard.value}
          cardNumber={getCardValue(currentCard.title)}
        />
      ))}
    </div>
  )
}

export default StatsSection
