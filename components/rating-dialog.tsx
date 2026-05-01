'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import { Spinner } from '@/components/ui/spinner'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Star } from 'lucide-react'
import { cn } from '@/lib/utils'

interface RatingDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  userName: string
  userAvatar: string
  onSubmit: (rating: number, feedback: string) => void
}

export function RatingDialog({ 
  open, 
  onOpenChange, 
  userName, 
  userAvatar,
  onSubmit 
}: RatingDialogProps) {
  const [rating, setRating] = useState(0)
  const [hoveredRating, setHoveredRating] = useState(0)
  const [feedback, setFeedback] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async () => {
    if (rating === 0) return
    
    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    onSubmit(rating, feedback)
    setIsSubmitting(false)
    setRating(0)
    setFeedback('')
    onOpenChange(false)
  }

  const ratingLabels = ['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent']

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center">Rate Your Experience</DialogTitle>
          <DialogDescription className="text-center">
            How was your skill exchange with {userName}?
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col items-center py-6">
          <img
            src={userAvatar}
            alt={userName}
            className="w-20 h-20 rounded-full mb-4"
          />
          <p className="font-semibold mb-6">{userName}</p>
          
          {/* Star Rating */}
          <div className="flex gap-2 mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="p-1 transition-transform hover:scale-110"
              >
                <Star
                  className={cn(
                    "w-8 h-8 transition-colors",
                    (hoveredRating || rating) >= star
                      ? "fill-primary text-primary"
                      : "text-muted-foreground"
                  )}
                />
              </button>
            ))}
          </div>
          
          {(rating > 0 || hoveredRating > 0) && (
            <p className="text-sm text-muted-foreground mb-6">
              {ratingLabels[hoveredRating || rating]}
            </p>
          )}

          {/* Feedback */}
          <div className="w-full">
            <Textarea
              placeholder="Share your experience (optional)..."
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              rows={3}
              className="resize-none"
            />
          </div>
        </div>

        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Skip
          </Button>
          <Button onClick={handleSubmit} disabled={rating === 0 || isSubmitting}>
            {isSubmitting ? <Spinner className="w-4 h-4" /> : 'Submit Rating'}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
