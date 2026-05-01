'use client'

import { useState } from 'react'
import { useAuth } from '@/lib/auth-context'
import { mockSkillRequests, type SkillRequest } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Spinner } from '@/components/ui/spinner'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { 
  PlusCircle, 
  MessageSquare,
  Clock,
  Hand,
  Sparkles
} from 'lucide-react'

export default function RequestsPage() {
  const { user } = useAuth()
  const [requests, setRequests] = useState<SkillRequest[]>(mockSkillRequests)
  const [newRequest, setNewRequest] = useState({ skillName: '', description: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  if (!user) return null

  const handleSubmitRequest = async () => {
    if (!newRequest.skillName.trim() || !newRequest.description.trim()) return

    setIsSubmitting(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const request: SkillRequest = {
      id: `req-${Date.now()}`,
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar,
      skillName: newRequest.skillName.trim(),
      description: newRequest.description.trim(),
      createdAt: new Date().toISOString(),
    }

    setRequests(prev => [request, ...prev])
    setNewRequest({ skillName: '', description: '' })
    setIsSubmitting(false)
    setIsDialogOpen(false)
  }

  const myRequests = requests.filter(r => r.userId === user.id)
  const otherRequests = requests.filter(r => r.userId !== user.id)

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold mb-2">Skill Requests</h1>
          <p className="text-muted-foreground">
            Post requests or help others learn new skills
          </p>
        </div>
        
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <PlusCircle className="w-4 h-4" />
              Post Request
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Post a Skill Request</DialogTitle>
            </DialogHeader>
            <form 
              onSubmit={(e) => { e.preventDefault(); handleSubmitRequest(); }}
              className="space-y-4 mt-4"
            >
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="skillName">Skill You Want to Learn</FieldLabel>
                  <Input
                    id="skillName"
                    placeholder="e.g., React Hooks, Data Analysis"
                    value={newRequest.skillName}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, skillName: e.target.value }))}
                    required
                  />
                </Field>
                <Field>
                  <FieldLabel htmlFor="description">Description</FieldLabel>
                  <Textarea
                    id="description"
                    placeholder="Describe what you want to learn and what you can offer in exchange..."
                    value={newRequest.description}
                    onChange={(e) => setNewRequest(prev => ({ ...prev, description: e.target.value }))}
                    rows={4}
                    required
                  />
                </Field>
              </FieldGroup>
              <div className="flex gap-3 justify-end">
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? <Spinner className="w-4 h-4" /> : 'Post Request'}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* My Requests */}
      {myRequests.length > 0 && (
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            My Requests
          </h2>
          <div className="space-y-4">
            {myRequests.map((request) => (
              <RequestCard key={request.id} request={request} isOwn />
            ))}
          </div>
        </div>
      )}

      {/* Other Requests */}
      <div>
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2">
          <Hand className="w-5 h-5 text-accent" />
          Help Others Learn
        </h2>
        {otherRequests.length > 0 ? (
          <div className="space-y-4">
            {otherRequests.map((request) => (
              <RequestCard key={request.id} request={request} />
            ))}
          </div>
        ) : (
          <Card className="border-dashed">
            <CardContent className="flex flex-col items-center justify-center py-12">
              <MessageSquare className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-muted-foreground text-center">
                No skill requests from others yet.<br />
                Check back later!
              </p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}

function RequestCard({ request, isOwn }: { request: SkillRequest; isOwn?: boolean }) {
  const timeAgo = getTimeAgo(new Date(request.createdAt))

  return (
    <Card className={`border-0 shadow-md ${isOwn ? 'bg-primary/5' : ''}`}>
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <img
            src={request.userAvatar}
            alt={request.userName}
            className="w-12 h-12 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold">{request.userName}</span>
              {isOwn && <Badge variant="secondary" className="text-xs">You</Badge>}
            </div>
            <Badge variant="outline" className="mb-3">
              {request.skillName}
            </Badge>
            <p className="text-foreground mb-3">{request.description}</p>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                {timeAgo}
              </div>
              {!isOwn && (
                <Button size="sm" className="gap-2">
                  <MessageSquare className="w-4 h-4" />
                  Offer Help
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function getTimeAgo(date: Date): string {
  const now = new Date()
  const diff = now.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  const hours = Math.floor(diff / (1000 * 60 * 60))
  const minutes = Math.floor(diff / (1000 * 60))

  if (days > 0) return `${days} day${days > 1 ? 's' : ''} ago`
  if (hours > 0) return `${hours} hour${hours > 1 ? 's' : ''} ago`
  if (minutes > 0) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`
  return 'Just now'
}
