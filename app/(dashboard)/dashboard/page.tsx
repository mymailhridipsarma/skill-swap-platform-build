'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { demoUsers, getMatchesForUser, availableSkills } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { 
  Search, 
  Star, 
  ArrowRight,
  Users,
  MessageSquare,
  Trophy,
  TrendingUp
} from 'lucide-react'

export default function DashboardPage() {
  const { user } = useAuth()
  const [searchQuery, setSearchQuery] = useState('')
  const [skillFilter, setSkillFilter] = useState<string>('all')
  const [levelFilter, setLevelFilter] = useState<string>('all')

  if (!user) return null

  const matches = getMatchesForUser(user.id)
  const suggestedUsers = demoUsers.filter(u => u.id !== user.id)

  const filteredUsers = suggestedUsers.filter(u => {
    const matchesSearch = searchQuery === '' || 
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.skillsOffered.some(s => s.toLowerCase().includes(searchQuery.toLowerCase())) ||
      u.skillsWanted.some(s => s.toLowerCase().includes(searchQuery.toLowerCase()))
    
    const matchesSkill = skillFilter === 'all' || 
      u.skillsOffered.includes(skillFilter) ||
      u.skillsWanted.includes(skillFilter)
    
    const matchesLevel = levelFilter === 'all' || u.level === levelFilter

    return matchesSearch && matchesSkill && matchesLevel
  })

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Welcome Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">
          Welcome back, {user.name.split(' ')[0]}
        </h1>
        <p className="text-muted-foreground">
          Find your perfect skill exchange partner today
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Matches Found', value: matches.length, icon: Users, color: 'text-primary' },
          { label: 'Messages', value: 12, icon: MessageSquare, color: 'text-accent' },
          { label: 'Exchanges Done', value: user.completedExchanges, icon: Trophy, color: 'text-amber-500' },
          { label: 'Your Rating', value: user.rating.toFixed(1), icon: Star, color: 'text-primary' },
        ].map((stat, index) => (
          <Card key={index} className="border-0 shadow-md">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
                <stat.icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search skills (Python, Design, etc.)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-11"
          />
        </div>
        <Select value={skillFilter} onValueChange={setSkillFilter}>
          <SelectTrigger className="w-full sm:w-48 h-11">
            <SelectValue placeholder="Filter by skill" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Skills</SelectItem>
            {availableSkills.slice(0, 10).map((skill) => (
              <SelectItem key={skill} value={skill}>{skill}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={levelFilter} onValueChange={setLevelFilter}>
          <SelectTrigger className="w-full sm:w-40 h-11">
            <SelectValue placeholder="Filter by level" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Levels</SelectItem>
            <SelectItem value="Beginner">Beginner</SelectItem>
            <SelectItem value="Intermediate">Intermediate</SelectItem>
            <SelectItem value="Expert">Expert</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Suggested Matches Section */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-semibold">Suggested Matches</h2>
            <p className="text-sm text-muted-foreground">Based on your skills and interests</p>
          </div>
          <Link href="/matches">
            <Button variant="ghost" className="gap-2">
              View All
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredUsers.map((matchUser) => (
            <UserCard key={matchUser.id} user={matchUser} currentUserId={user.id} />
          ))}
        </div>

        {filteredUsers.length === 0 && (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Users className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">
                No matches found with your current filters.<br />
                Try adjusting your search criteria.
              </p>
            </CardContent>
          </Card>
        )}
      </div>

      {/* Quick Actions */}
      <Card className="border-0 shadow-md bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-primary" />
            Quick Actions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid sm:grid-cols-3 gap-4">
            <Link href="/profile">
              <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                <span className="font-medium">Update Profile</span>
                <span className="text-xs text-muted-foreground">Add more skills</span>
              </Button>
            </Link>
            <Link href="/requests">
              <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                <span className="font-medium">Post Request</span>
                <span className="text-xs text-muted-foreground">Ask for help</span>
              </Button>
            </Link>
            <Link href="/matches">
              <Button variant="outline" className="w-full h-auto py-4 flex-col gap-2">
                <span className="font-medium">Find Matches</span>
                <span className="text-xs text-muted-foreground">Browse peers</span>
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function UserCard({ user, currentUserId }: { user: typeof demoUsers[0], currentUserId: string }) {
  return (
    <Card className="border-0 shadow-lg overflow-hidden transition-all hover:shadow-xl hover:-translate-y-1">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-14 h-14 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold truncate">{user.name}</h3>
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
            <p className="text-sm text-muted-foreground truncate">{user.university}</p>
            <div className="flex items-center gap-1 mt-1">
              <Star className="w-4 h-4 fill-primary text-primary" />
              <span className="text-sm font-medium">{user.rating}</span>
              <span className="text-sm text-muted-foreground">({user.totalReviews})</span>
            </div>
          </div>
        </div>
        
        <div className="mt-4 space-y-3">
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1.5">Teaches</p>
            <div className="flex flex-wrap gap-1.5">
              {user.skillsOffered.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="default" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {user.skillsOffered.length > 3 && (
                <Badge variant="secondary" className="text-xs">
                  +{user.skillsOffered.length - 3}
                </Badge>
              )}
            </div>
          </div>
          <div>
            <p className="text-xs font-medium text-muted-foreground mb-1.5">Wants to Learn</p>
            <div className="flex flex-wrap gap-1.5">
              {user.skillsWanted.slice(0, 2).map((skill) => (
                <Badge key={skill} variant="secondary" className="text-xs">
                  {skill}
                </Badge>
              ))}
              {user.skillsWanted.length > 2 && (
                <Badge variant="outline" className="text-xs">
                  +{user.skillsWanted.length - 2}
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 flex gap-2">
          <Link href={`/profile/${user.id}`} className="flex-1">
            <Button variant="outline" className="w-full" size="sm">
              View Profile
            </Button>
          </Link>
          <Link href={`/messages?user=${user.id}`} className="flex-1">
            <Button className="w-full" size="sm">
              Request Swap
            </Button>
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
