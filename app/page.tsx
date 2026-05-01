'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { ThemeToggle } from '@/components/theme-toggle'
import { 
  Sparkles, 
  ArrowRight, 
  Users, 
  MessageSquare, 
  Star,
  GraduationCap,
  Zap,
  Shield
} from 'lucide-react'
import { demoUsers } from '@/lib/mock-data'

export default function LandingPage() {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-primary">
            <Sparkles className="w-6 h-6" />
            SkillSwap
          </Link>
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <Link href="/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/signup">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-24 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-3xl text-center">
            <Badge variant="secondary" className="mb-4">
              <Zap className="w-3 h-3 mr-1" />
              Peer-to-Peer Learning Platform
            </Badge>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-balance">
              Exchange Skills,{' '}
              <span className="text-primary">Grow Together</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              Connect with university peers, share your expertise, and learn new skills. 
              SkillSwap makes it easy to find the perfect learning partner.
            </p>
            <div className="mt-10 flex items-center justify-center gap-4">
              <Link href="/signup">
                <Button size="lg" className="h-12 px-8 gap-2">
                  Start Swapping
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button variant="outline" size="lg" className="h-12 px-8">
                  View Demo
                </Button>
              </Link>
            </div>
            
            {/* Avatars */}
            <div className="mt-12 flex items-center justify-center gap-4">
              <div className="flex -space-x-3">
                {demoUsers.slice(0, 4).map((user) => (
                  <img
                    key={user.id}
                    src={user.avatar}
                    alt={user.name}
                    className="w-10 h-10 rounded-full border-2 border-background"
                  />
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-sm text-muted-foreground">500+ students exchanging skills</p>
              </div>
            </div>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-primary/5 blur-3xl" />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">How SkillSwap Works</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              A simple three-step process to start exchanging skills with peers
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                icon: GraduationCap,
                title: 'Create Your Profile',
                description: 'Sign up and list the skills you can teach and want to learn. Add your university and expertise level.',
              },
              {
                icon: Users,
                title: 'Find Your Match',
                description: 'Our smart matching algorithm connects you with peers who have complementary skills and interests.',
              },
              {
                icon: MessageSquare,
                title: 'Start Exchanging',
                description: 'Connect via chat, schedule sessions, exchange knowledge, and rate your experience.',
              },
            ].map((feature, index) => (
              <Card key={index} className="relative overflow-hidden border-0 bg-card shadow-lg">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Preview Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Popular Skills Being Exchanged</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              From programming to public speaking, find peers with the skills you need
            </p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {[
              'React', 'Python', 'UI/UX Design', 'Node.js', 'Flutter', 
              'Data Science', 'Machine Learning', 'Public Speaking',
              'Project Management', 'Figma', 'JavaScript', 'Mobile Development',
              'DevOps', 'Cloud Computing', 'Content Writing'
            ].map((skill) => (
              <Badge key={skill} variant="secondary" className="px-4 py-2 text-sm">
                {skill}
              </Badge>
            ))}
          </div>
        </div>
      </section>

      {/* User Cards Preview */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Meet Our Community</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Join students from top universities across the region
            </p>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {demoUsers.slice(0, 3).map((user) => (
              <Card key={user.id} className="border-0 shadow-lg overflow-hidden">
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
                        <span className="text-sm text-muted-foreground">({user.totalReviews} reviews)</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 space-y-2">
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">Teaches</p>
                      <div className="flex flex-wrap gap-1">
                        {user.skillsOffered.slice(0, 3).map((skill) => (
                          <Badge key={skill} variant="default" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-medium text-muted-foreground mb-1">Wants to Learn</p>
                      <div className="flex flex-wrap gap-1">
                        {user.skillsWanted.slice(0, 2).map((skill) => (
                          <Badge key={skill} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-center">
            {[
              { icon: Shield, value: '100%', label: 'Verified Students' },
              { icon: Star, value: '4.8', label: 'Average Rating' },
              { icon: Users, value: '500+', label: 'Active Users' },
            ].map((stat, index) => (
              <div key={index}>
                <stat.icon className="w-8 h-8 mx-auto mb-4 text-primary" />
                <div className="text-3xl font-bold">{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary/5">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Learning?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto mb-8">
            Join SkillSwap today and connect with peers who can help you grow
          </p>
          <Link href="/signup">
            <Button size="lg" className="h-12 px-8 gap-2">
              Create Free Account
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-lg font-bold text-primary">
              <Sparkles className="w-5 h-5" />
              SkillSwap
            </div>
            <p className="text-sm text-muted-foreground">
              Built with love for university students. A hackathon project.
            </p>
            <div className="flex items-center gap-4">
              <ThemeToggle />
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
