'use client'

import { useState, useRef, useEffect, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { useAuth } from '@/lib/auth-context'
import { demoUsers, mockMessages, type Message, type User } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { 
  Send, 
  Phone,
  Video,
  Paperclip,
  Mic,
  Image as ImageIcon,
  FileText,
  MoreVertical,
  Star,
  ArrowLeft
} from 'lucide-react'
import { cn } from '@/lib/utils'

function MessagesContent() {
  const { user } = useAuth()
  const searchParams = useSearchParams()
  const selectedUserId = searchParams.get('user')
  
  const [conversations] = useState(
    demoUsers.filter(u => u.id !== user?.id).map(u => ({
      user: u,
      lastMessage: mockMessages.find(m => 
        (m.senderId === u.id || m.receiverId === u.id)
      )?.content || 'Start a conversation...',
      unread: Math.floor(Math.random() * 3),
    }))
  )
  
  const [activeConversation, setActiveConversation] = useState<User | null>(
    selectedUserId ? demoUsers.find(u => u.id === selectedUserId) || conversations[0]?.user : conversations[0]?.user
  )
  
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [showMobileChat, setShowMobileChat] = useState(!!selectedUserId)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  if (!user) return null

  const handleSendMessage = () => {
    if (!newMessage.trim() || !activeConversation) return

    const message: Message = {
      id: `msg-${Date.now()}`,
      senderId: user.id,
      receiverId: activeConversation.id,
      content: newMessage.trim(),
      timestamp: new Date().toISOString(),
      type: 'text',
    }

    setMessages(prev => [...prev, message])
    setNewMessage('')

    // Simulate typing indicator and response
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      const response: Message = {
        id: `msg-${Date.now() + 1}`,
        senderId: activeConversation.id,
        receiverId: user.id,
        content: getRandomResponse(),
        timestamp: new Date().toISOString(),
        type: 'text',
      }
      setMessages(prev => [...prev, response])
    }, 2000)
  }

  const conversationMessages = messages.filter(
    m => activeConversation && 
    ((m.senderId === user.id && m.receiverId === activeConversation.id) ||
     (m.senderId === activeConversation.id && m.receiverId === user.id))
  )

  return (
    <div className="container mx-auto px-4 py-4 h-[calc(100vh-8rem)] md:h-[calc(100vh-5rem)]">
      <div className="h-full flex rounded-xl overflow-hidden border bg-card shadow-lg">
        {/* Conversations List */}
        <div className={cn(
          "w-full md:w-80 lg:w-96 border-r flex flex-col",
          showMobileChat && "hidden md:flex"
        )}>
          <div className="p-4 border-b">
            <h2 className="text-xl font-semibold">Messages</h2>
          </div>
          <ScrollArea className="flex-1">
            <div className="p-2">
              {conversations.map((conv) => (
                <button
                  key={conv.user.id}
                  onClick={() => {
                    setActiveConversation(conv.user)
                    setShowMobileChat(true)
                  }}
                  className={cn(
                    "w-full flex items-center gap-3 p-3 rounded-lg transition-colors text-left",
                    activeConversation?.id === conv.user.id
                      ? "bg-primary/10"
                      : "hover:bg-muted"
                  )}
                >
                  <div className="relative">
                    <img
                      src={conv.user.avatar}
                      alt={conv.user.name}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-card" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <span className="font-medium truncate">{conv.user.name}</span>
                      <span className="text-xs text-muted-foreground">2m ago</span>
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{conv.lastMessage}</p>
                  </div>
                  {conv.unread > 0 && (
                    <Badge className="h-5 w-5 p-0 flex items-center justify-center">
                      {conv.unread}
                    </Badge>
                  )}
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Chat Area */}
        <div className={cn(
          "flex-1 flex flex-col",
          !showMobileChat && "hidden md:flex"
        )}>
          {activeConversation ? (
            <>
              {/* Chat Header */}
              <div className="p-4 border-b flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="md:hidden"
                    onClick={() => setShowMobileChat(false)}
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </Button>
                  <img
                    src={activeConversation.avatar}
                    alt={activeConversation.name}
                    className="w-10 h-10 rounded-full"
                  />
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold">{activeConversation.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {activeConversation.level}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-primary text-primary" />
                      <span className="text-xs text-muted-foreground">
                        {activeConversation.rating} rating
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon">
                    <Phone className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <Video className="w-5 h-5" />
                  </Button>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </div>
              </div>

              {/* Messages */}
              <ScrollArea className="flex-1 p-4">
                <div className="space-y-4">
                  {/* Exchange Info Card */}
                  <Card className="bg-primary/5 border-primary/20 mb-6">
                    <CardContent className="p-4 text-center">
                      <p className="text-sm font-medium mb-2">Skill Exchange Match</p>
                      <div className="flex items-center justify-center gap-4 text-xs">
                        <div>
                          <p className="text-muted-foreground">You teach</p>
                          <Badge variant="default" className="mt-1">
                            {user.skillsOffered[0]}
                          </Badge>
                        </div>
                        <span className="text-muted-foreground">⇄</span>
                        <div>
                          <p className="text-muted-foreground">They teach</p>
                          <Badge variant="secondary" className="mt-1">
                            {activeConversation.skillsOffered[0]}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {conversationMessages.map((message) => (
                    <MessageBubble
                      key={message.id}
                      message={message}
                      isOwn={message.senderId === user.id}
                      senderAvatar={
                        message.senderId === user.id
                          ? user.avatar
                          : activeConversation.avatar
                      }
                    />
                  ))}

                  {isTyping && (
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <img
                        src={activeConversation.avatar}
                        alt=""
                        className="w-6 h-6 rounded-full"
                      />
                      <div className="flex gap-1">
                        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 rounded-full bg-muted-foreground animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                    </div>
                  )}

                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>

              {/* Message Input */}
              <div className="p-4 border-t">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="icon" className="text-muted-foreground">
                      <Paperclip className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hidden sm:flex">
                      <ImageIcon className="w-5 h-5" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-muted-foreground hidden sm:flex">
                      <FileText className="w-5 h-5" />
                    </Button>
                  </div>
                  <Input
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    className="flex-1"
                  />
                  <Button variant="ghost" size="icon" className="text-muted-foreground">
                    <Mic className="w-5 h-5" />
                  </Button>
                  <Button onClick={handleSendMessage} disabled={!newMessage.trim()}>
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center text-center p-8">
              <div>
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                  <Send className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Select a conversation</h3>
                <p className="text-muted-foreground">
                  Choose someone from the list to start chatting
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function MessageBubble({ 
  message, 
  isOwn, 
  senderAvatar 
}: { 
  message: Message
  isOwn: boolean
  senderAvatar: string 
}) {
  return (
    <div className={cn("flex gap-2", isOwn && "flex-row-reverse")}>
      <img
        src={senderAvatar}
        alt=""
        className="w-8 h-8 rounded-full flex-shrink-0"
      />
      <div className={cn(
        "max-w-[70%] rounded-2xl px-4 py-2",
        isOwn 
          ? "bg-primary text-primary-foreground rounded-tr-sm" 
          : "bg-muted rounded-tl-sm"
      )}>
        <p className="text-sm">{message.content}</p>
        <p className={cn(
          "text-xs mt-1",
          isOwn ? "text-primary-foreground/70" : "text-muted-foreground"
        )}>
          {new Date(message.timestamp).toLocaleTimeString([], { 
            hour: '2-digit', 
            minute: '2-digit' 
          })}
        </p>
      </div>
    </div>
  )
}

function getRandomResponse() {
  const responses = [
    "That sounds great! When are you free to start?",
    "I would love to learn that! Let me know what time works for you.",
    "Perfect! I can help you with that. How about this weekend?",
    "Thanks for reaching out! I am excited to exchange skills with you.",
    "Awesome! Let us schedule a session soon.",
  ]
  return responses[Math.floor(Math.random() * responses.length)]
}

export default function MessagesPage() {
  return (
    <Suspense fallback={<div className="flex items-center justify-center h-96">Loading...</div>}>
      <MessagesContent />
    </Suspense>
  )
}
