'use client'

import { use } from 'react'
import Link from 'next/link'
import { demoUsers, mockReviews } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { 
  Star, 
  MessageSquare,
  Trophy,
  ArrowLeft,
  Calendar
} from 'lucide-react'

export default function UserProfilePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params)
  const user = demoUsers.find(u => u.id === id)
  const userReviews = mockReviews.filter(r => r.toUserId === id)

  if (!user) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h1 className="text-2xl font-bold mb-4">User Not Found</h1>
        <p className="text-muted-foreground mb-4">The user you are looking for does not exist.</p>
        <Link href="/dashboard">
          <Button>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Back Button */}
      <Link href="/dashboard" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-6">
        <ArrowLeft className="w-4 h-4 mr-2" />
        Back to Dashboard
      </Link>

      {/* Profile Header */}
      <Card className="border-0 shadow-lg mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="relative">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full"
              />
              <Badge 
                className={`absolute -bottom-2 left-1/2 -translate-x-1/2 ${
                  user.level === 'Expert' ? 'bg-amber-500 hover:bg-amber-600' :
                  user.level === 'Intermediate' ? 'bg-blue-500 hover:bg-blue-600' :
                  'bg-muted-foreground'
                }`}
              >
                {user.level}
              </Badge>
            </div>
            
            <div className="flex-1 min-w-0">
              <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
              <p className="text-muted-foreground mb-2">{user.university}</p>
              
              <div className="flex flex-wrap items-center gap-4 mt-3">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <span className="font-semibold">{user.rating.toFixed(1)}</span>
                  <span className="text-muted-foreground text-sm">({user.totalReviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Trophy className="w-4 h-4" />
                  <span className="text-sm">{user.completedExchanges} exchanges</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">Member since 2024</span>
                </div>
              </div>
            </div>

            <Link href={`/messages?user=${user.id}`}>
              <Button className="gap-2">
                <MessageSquare className="w-4 h-4" />
                Request Swap
              </Button>
            </Link>
          </div>

          {/* Bio */}
          <div className="mt-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">About</h3>
            <p className="text-foreground">{user.bio}</p>
          </div>
        </CardContent>
      </Card>

      {/* Skills Section */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Skills They Can Teach</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {user.skillsOffered.map((skill) => (
                <Badge key={skill} variant="default">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="text-lg">Skills They Want to Learn</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {user.skillsWanted.map((skill) => (
                <Badge key={skill} variant="secondary">
                  {skill}
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {user.customSkills.length > 0 && (
          <Card className="border-0 shadow-md md:col-span-2">
            <CardHeader>
              <CardTitle className="text-lg">Custom Skills</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {user.customSkills.map((skill) => (
                  <Badge key={skill} variant="outline">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Reviews Section */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Reviews ({userReviews.length})</span>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 fill-primary text-primary" />
              <span className="text-2xl font-bold">{user.rating.toFixed(1)}</span>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {userReviews.length > 0 ? (
            <div className="space-y-4">
              {userReviews.map((review) => (
                <div key={review.id} className="flex gap-4 p-4 rounded-lg bg-muted/50">
                  <img
                    src={review.fromUserAvatar}
                    alt={review.fromUserName}
                    className="w-10 h-10 rounded-full"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium">{review.fromUserName}</span>
                      <div className="flex items-center gap-1">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < review.rating
                                ? 'fill-primary text-primary'
                                : 'text-muted-foreground'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                    <p className="text-sm text-foreground">{review.feedback}</p>
                    <p className="text-xs text-muted-foreground mt-2">
                      {new Date(review.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <Star className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
              <p className="text-muted-foreground">No reviews yet</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
