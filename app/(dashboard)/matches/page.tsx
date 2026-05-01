'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { demoUsers, getMatchesForUser, type User } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Star, 
  Check,
  X,
  MessageSquare,
  ArrowLeftRight,
  Users,
  Sparkles
} from 'lucide-react'

export default function MatchesPage() {
  const { user } = useAuth()
  const [pendingMatches, setPendingMatches] = useState(
    user ? getMatchesForUser(user.id) : []
  )
  const [acceptedMatches, setAcceptedMatches] = useState<typeof pendingMatches>([])

  if (!user) return null

  const handleAccept = (matchId: string) => {
    const match = pendingMatches.find(m => m.id === matchId)
    if (match) {
      setPendingMatches(prev => prev.filter(m => m.id !== matchId))
      setAcceptedMatches(prev => [...prev, { ...match, status: 'accepted' as const }])
    }
  }

  const handleReject = (matchId: string) => {
    setPendingMatches(prev => prev.filter(m => m.id !== matchId))
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">Your Matches</h1>
        <p className="text-muted-foreground">
          Connect with peers who have complementary skills
        </p>
      </div>

      <Tabs defaultValue="pending" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="pending" className="gap-2">
            <Users className="w-4 h-4" />
            Pending ({pendingMatches.length})
          </TabsTrigger>
          <TabsTrigger value="accepted" className="gap-2">
            <Check className="w-4 h-4" />
            Accepted ({acceptedMatches.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          {pendingMatches.length > 0 ? (
            <div className="space-y-4">
              {pendingMatches.map((match) => (
                <MatchCard
                  key={match.id}
                  match={match}
                  currentUser={user}
                  onAccept={() => handleAccept(match.id)}
                  onReject={() => handleReject(match.id)}
                  showActions
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Users}
              title="No pending matches"
              description="Check back later for new skill exchange opportunities"
            />
          )}
        </TabsContent>

        <TabsContent value="accepted">
          {acceptedMatches.length > 0 ? (
            <div className="space-y-4">
              {acceptedMatches.map((match) => (
                <MatchCard
                  key={match.id}
                  match={match}
                  currentUser={user}
                  accepted
                />
              ))}
            </div>
          ) : (
            <EmptyState
              icon={Sparkles}
              title="No accepted matches yet"
              description="Accept some pending matches to start exchanging skills"
            />
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

interface MatchCardProps {
  match: {
    id: string
    user: User
    mutualSkillsOffered: string[]
    mutualSkillsWanted: string[]
    status: 'pending' | 'accepted' | 'rejected'
  }
  currentUser: User
  onAccept?: () => void
  onReject?: () => void
  showActions?: boolean
  accepted?: boolean
}

function MatchCard({ match, currentUser, onAccept, onReject, showActions, accepted }: MatchCardProps) {
  const { user } = match

  return (
    <Card className="border-0 shadow-lg overflow-hidden">
      <CardContent className="p-0">
        <div className="flex flex-col lg:flex-row">
          {/* User Info */}
          <div className="flex-1 p-6">
            <div className="flex items-start gap-4">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-16 h-16 rounded-full"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <h3 className="text-xl font-semibold">{user.name}</h3>
                  <Badge 
                    variant="outline" 
                    className={
                      user.level === 'Expert' ? 'border-amber-500 text-amber-600 bg-amber-50 dark:bg-amber-950' :
                      user.level === 'Intermediate' ? 'border-blue-500 text-blue-600 bg-blue-50 dark:bg-blue-950' :
                      'border-muted-foreground'
                    }
                  >
                    {user.level}
                  </Badge>
                </div>
                <p className="text-muted-foreground">{user.university}</p>
                <div className="flex items-center gap-1 mt-1">
                  <Star className="w-4 h-4 fill-primary text-primary" />
                  <span className="font-medium">{user.rating}</span>
                  <span className="text-sm text-muted-foreground">({user.totalReviews} reviews)</span>
                </div>
              </div>
            </div>

            <p className="mt-4 text-sm text-muted-foreground line-clamp-2">
              {user.bio}
            </p>
          </div>

          {/* Skill Exchange Visualization */}
          <div className="lg:w-80 p-6 bg-muted/30 border-t lg:border-t-0 lg:border-l">
            <h4 className="text-sm font-medium text-muted-foreground mb-4 flex items-center gap-2">
              <ArrowLeftRight className="w-4 h-4" />
              Skill Exchange
            </h4>
            
            <div className="space-y-4">
              {/* What they can teach you */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">They can teach you:</p>
                <div className="flex flex-wrap gap-1.5">
                  {match.mutualSkillsOffered.length > 0 ? (
                    match.mutualSkillsOffered.map((skill) => (
                      <Badge key={skill} variant="default" className="text-xs">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    user.skillsOffered.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))
                  )}
                </div>
              </div>

              {/* What you can teach them */}
              <div>
                <p className="text-xs text-muted-foreground mb-2">You can teach them:</p>
                <div className="flex flex-wrap gap-1.5">
                  {match.mutualSkillsWanted.length > 0 ? (
                    match.mutualSkillsWanted.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))
                  ) : (
                    user.skillsWanted.slice(0, 3).map((skill) => (
                      <Badge key={skill} variant="outline" className="text-xs">
                        {skill}
                      </Badge>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="mt-6 flex gap-2">
              {showActions ? (
                <>
                  <Button 
                    variant="outline" 
                    className="flex-1" 
                    onClick={onReject}
                  >
                    <X className="w-4 h-4 mr-1" />
                    Pass
                  </Button>
                  <Button 
                    className="flex-1" 
                    onClick={onAccept}
                  >
                    <Check className="w-4 h-4 mr-1" />
                    Accept
                  </Button>
                </>
              ) : accepted ? (
                <>
                  <Link href={`/profile/${user.id}`} className="flex-1">
                    <Button variant="outline" className="w-full">
                      View Profile
                    </Button>
                  </Link>
                  <Link href={`/messages?user=${user.id}`} className="flex-1">
                    <Button className="w-full">
                      <MessageSquare className="w-4 h-4 mr-1" />
                      Message
                    </Button>
                  </Link>
                </>
              ) : null}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function EmptyState({ 
  icon: Icon, 
  title, 
  description 
}: { 
  icon: React.ElementType
  title: string
  description: string 
}) {
  return (
    <Card className="border-dashed">
      <CardContent className="flex flex-col items-center justify-center py-16">
        <Icon className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="text-lg font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground text-center max-w-sm">{description}</p>
      </CardContent>
    </Card>
  )
}
