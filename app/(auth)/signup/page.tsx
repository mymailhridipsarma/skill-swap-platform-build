'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '@/lib/auth-context'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { FieldGroup, Field, FieldLabel } from '@/components/ui/field'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Badge } from '@/components/ui/badge'
import { Spinner } from '@/components/ui/spinner'
import { universities, availableSkills } from '@/lib/mock-data'
import { ArrowRight, Sparkles, X, Plus, Upload } from 'lucide-react'

export default function SignupPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    university: '',
    bio: '',
    skillsOffered: [] as string[],
    skillsWanted: [] as string[],
    customSkill: '',
    customSkills: [] as string[],
  })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [step, setStep] = useState(1)
  const { signup } = useAuth()
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (step < 3) {
      setStep(step + 1)
      return
    }

    setError('')
    setIsLoading(true)

    try {
      const success = await signup({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        university: formData.university,
        bio: formData.bio,
        skillsOffered: formData.skillsOffered,
        skillsWanted: formData.skillsWanted,
        customSkills: formData.customSkills,
      })
      if (success) {
        router.push('/dashboard')
      } else {
        setError('Signup failed. Please try again.')
      }
    } catch {
      setError('An error occurred. Please try again.')
    } finally {
      setIsLoading(false)
    }
  }

  const toggleSkill = (skill: string, type: 'offered' | 'wanted') => {
    const key = type === 'offered' ? 'skillsOffered' : 'skillsWanted'
    setFormData(prev => ({
      ...prev,
      [key]: prev[key].includes(skill)
        ? prev[key].filter(s => s !== skill)
        : [...prev[key], skill]
    }))
  }

  const addCustomSkill = () => {
    if (formData.customSkill.trim() && !formData.customSkills.includes(formData.customSkill.trim())) {
      setFormData(prev => ({
        ...prev,
        customSkills: [...prev.customSkills, prev.customSkill.trim()],
        customSkill: '',
      }))
    }
  }

  const removeCustomSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      customSkills: prev.customSkills.filter(s => s !== skill),
    }))
  }

  return (
    <div className="min-h-screen flex">
      {/* Left side - Illustration */}
      <div className="hidden lg:flex lg:w-1/2 bg-primary/5 items-center justify-center p-12">
        <div className="max-w-lg text-center">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-primary/10 flex items-center justify-center">
            <Sparkles className="w-16 h-16 text-primary" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-4 text-balance">
            Join the SkillSwap Community
          </h1>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Create your profile, showcase your skills, and start exchanging knowledge with peers today.
          </p>
          
          {/* Progress indicator */}
          <div className="mt-12 flex items-center justify-center gap-2">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 rounded-full transition-all duration-300 ${
                  s === step ? 'w-8 bg-primary' : s < step ? 'w-2 bg-primary' : 'w-2 bg-border'
                }`}
              />
            ))}
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            Step {step} of 3: {step === 1 ? 'Basic Info' : step === 2 ? 'Your Skills' : 'Final Details'}
          </p>
        </div>
      </div>

      {/* Right side - Signup form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="mb-8">
            <Link href="/" className="flex items-center gap-2 text-2xl font-bold text-primary">
              <Sparkles className="w-8 h-8" />
              SkillSwap
            </Link>
          </div>

          <Card className="border-0 shadow-lg">
            <CardHeader className="space-y-1 pb-4">
              <CardTitle className="text-2xl font-bold">Create your account</CardTitle>
              <CardDescription>
                {step === 1 && 'Start with your basic information'}
                {step === 2 && 'Tell us about your skills'}
                {step === 3 && 'Add your profile details'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {step === 1 && (
                  <FieldGroup>
                    <Field>
                      <FieldLabel htmlFor="name">Full Name</FieldLabel>
                      <Input
                        id="name"
                        placeholder="Enter your name"
                        value={formData.name}
                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                        required
                        className="h-11"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="email">Email</FieldLabel>
                      <Input
                        id="email"
                        type="email"
                        placeholder="you@university.edu"
                        value={formData.email}
                        onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                        required
                        className="h-11"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="password">Password</FieldLabel>
                      <Input
                        id="password"
                        type="password"
                        placeholder="Create a password"
                        value={formData.password}
                        onChange={(e) => setFormData(prev => ({ ...prev, password: e.target.value }))}
                        required
                        className="h-11"
                      />
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="university">University</FieldLabel>
                      <Select
                        value={formData.university}
                        onValueChange={(value) => setFormData(prev => ({ ...prev, university: value }))}
                      >
                        <SelectTrigger className="h-11">
                          <SelectValue placeholder="Select your university" />
                        </SelectTrigger>
                        <SelectContent>
                          {universities.map((uni) => (
                            <SelectItem key={uni} value={uni}>
                              {uni}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </Field>
                  </FieldGroup>
                )}

                {step === 2 && (
                  <div className="space-y-6">
                    <div>
                      <FieldLabel className="mb-3 block">Skills You Can Teach</FieldLabel>
                      <div className="flex flex-wrap gap-2">
                        {availableSkills.slice(0, 12).map((skill) => (
                          <Badge
                            key={skill}
                            variant={formData.skillsOffered.includes(skill) ? 'default' : 'outline'}
                            className="cursor-pointer transition-colors"
                            onClick={() => toggleSkill(skill, 'offered')}
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      {formData.skillsOffered.length > 0 && (
                        <p className="mt-2 text-xs text-muted-foreground">
                          Selected: {formData.skillsOffered.join(', ')}
                        </p>
                      )}
                    </div>

                    <div>
                      <FieldLabel className="mb-3 block">Skills You Want to Learn</FieldLabel>
                      <div className="flex flex-wrap gap-2">
                        {availableSkills.slice(0, 12).map((skill) => (
                          <Badge
                            key={skill}
                            variant={formData.skillsWanted.includes(skill) ? 'default' : 'outline'}
                            className="cursor-pointer transition-colors"
                            onClick={() => toggleSkill(skill, 'wanted')}
                          >
                            {skill}
                          </Badge>
                        ))}
                      </div>
                      {formData.skillsWanted.length > 0 && (
                        <p className="mt-2 text-xs text-muted-foreground">
                          Selected: {formData.skillsWanted.join(', ')}
                        </p>
                      )}
                    </div>

                    <div>
                      <FieldLabel className="mb-3 block">Add Custom Skills</FieldLabel>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Type a custom skill"
                          value={formData.customSkill}
                          onChange={(e) => setFormData(prev => ({ ...prev, customSkill: e.target.value }))}
                          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSkill())}
                          className="h-11"
                        />
                        <Button type="button" variant="outline" size="icon" className="h-11 w-11" onClick={addCustomSkill}>
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      {formData.customSkills.length > 0 && (
                        <div className="flex flex-wrap gap-2 mt-3">
                          {formData.customSkills.map((skill) => (
                            <Badge key={skill} variant="secondary" className="gap-1">
                              {skill}
                              <X
                                className="w-3 h-3 cursor-pointer"
                                onClick={() => removeCustomSkill(skill)}
                              />
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {step === 3 && (
                  <FieldGroup>
                    <Field>
                      <FieldLabel>Profile Picture</FieldLabel>
                      <div className="flex items-center gap-4">
                        <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center overflow-hidden">
                          <img
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${formData.name || 'user'}`}
                            alt="Avatar preview"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <Button type="button" variant="outline" className="gap-2">
                          <Upload className="w-4 h-4" />
                          Upload Photo
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground mt-2">
                        For demo, we use a generated avatar based on your name
                      </p>
                    </Field>
                    <Field>
                      <FieldLabel htmlFor="bio">Bio</FieldLabel>
                      <Textarea
                        id="bio"
                        placeholder="Tell others about yourself, your experience, and what you are looking to learn..."
                        value={formData.bio}
                        onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                        rows={4}
                        className="resize-none"
                      />
                    </Field>
                  </FieldGroup>
                )}

                {error && (
                  <p className="text-sm text-destructive">{error}</p>
                )}

                <div className="flex gap-3">
                  {step > 1 && (
                    <Button
                      type="button"
                      variant="outline"
                      className="flex-1 h-11"
                      onClick={() => setStep(step - 1)}
                    >
                      Back
                    </Button>
                  )}
                  <Button type="submit" className="flex-1 h-11" disabled={isLoading}>
                    {isLoading ? (
                      <Spinner className="w-4 h-4" />
                    ) : step < 3 ? (
                      <>
                        Continue
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      'Create Account'
                    )}
                  </Button>
                </div>
              </form>

              <p className="mt-6 text-center text-sm text-muted-foreground">
                Already have an account?{' '}
                <Link href="/login" className="font-medium text-primary hover:underline">
                  Sign In
                </Link>
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
