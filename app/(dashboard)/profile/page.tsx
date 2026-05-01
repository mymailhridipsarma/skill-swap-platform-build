'use client'

import { useState, useRef } from 'react'
import { useAuth } from '@/lib/auth-context'
import { universities, availableSkills, mockReviews } from '@/lib/mock-data'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Spinner } from '@/components/ui/spinner'
import { 
  Star, 
  Edit2, 
  Save,
  X,
  Plus,
  Trophy,
  BookOpen,
  MessageSquare,
  Camera,
  Upload,
  ImageIcon
} from 'lucide-react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'

export default function ProfilePage() {
  const { user, updateProfile, updateAvatar } = useAuth()
  const [isEditing, setIsEditing] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false)
  const [photoDialogOpen, setPhotoDialogOpen] = useState(false)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [editData, setEditData] = useState({
    name: user?.name || '',
    bio: user?.bio || '',
    university: user?.university || '',
    skillsOffered: user?.skillsOffered || [],
    skillsWanted: user?.skillsWanted || [],
    customSkill: '',
    customSkills: user?.customSkills || [],
  })

  if (!user) return null

  const userReviews = mockReviews.filter(r => r.toUserId === user.id)

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))
    updateProfile({
      name: editData.name,
      bio: editData.bio,
      university: editData.university,
      skillsOffered: editData.skillsOffered,
      skillsWanted: editData.skillsWanted,
      customSkills: editData.customSkills,
    })
    setIsSaving(false)
    setIsEditing(false)
  }

  const toggleSkill = (skill: string, type: 'offered' | 'wanted') => {
    const key = type === 'offered' ? 'skillsOffered' : 'skillsWanted'
    setEditData(prev => ({
      ...prev,
      [key]: prev[key].includes(skill)
        ? prev[key].filter(s => s !== skill)
        : [...prev[key], skill]
    }))
  }

  const addCustomSkill = () => {
    if (editData.customSkill.trim() && !editData.customSkills.includes(editData.customSkill.trim())) {
      setEditData(prev => ({
        ...prev,
        customSkills: [...prev.customSkills, prev.customSkill.trim()],
        customSkill: '',
      }))
    }
  }

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select an image file')
        return
      }
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB')
        return
      }
      
      const reader = new FileReader()
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string)
      }
      reader.readAsDataURL(file)
    }
  }

  const handleUploadPhoto = async () => {
    if (!previewUrl) return
    
    setIsUploadingPhoto(true)
    // Simulate upload delay
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    // Update avatar with the preview URL (in a real app, this would be the uploaded URL)
    updateAvatar(previewUrl)
    
    setIsUploadingPhoto(false)
    setPhotoDialogOpen(false)
    setPreviewUrl(null)
    
    // Reset file input
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  const cancelPhotoUpload = () => {
    setPreviewUrl(null)
    setPhotoDialogOpen(false)
    if (fileInputRef.current) {
      fileInputRef.current.value = ''
    }
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      {/* Profile Header */}
      <Card className="border-0 shadow-lg mb-8">
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="relative group">
              <img
                src={user.avatar}
                alt={user.name}
                className="w-24 h-24 rounded-full object-cover"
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
              
              {/* Photo Upload Button */}
              <Dialog open={photoDialogOpen} onOpenChange={setPhotoDialogOpen}>
                <DialogTrigger asChild>
                  <button 
                    className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity cursor-pointer"
                    aria-label="Change profile photo"
                  >
                    <Camera className="w-6 h-6 text-white" />
                  </button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Change Profile Photo</DialogTitle>
                    <DialogDescription>
                      Upload a new profile photo. Supported formats: JPG, PNG, GIF. Max size: 5MB
                    </DialogDescription>
                  </DialogHeader>
                  
                  <div className="space-y-4">
                    {/* Preview Area */}
                    <div className="flex justify-center">
                      {previewUrl ? (
                        <div className="relative">
                          <img
                            src={previewUrl}
                            alt="Preview"
                            className="w-32 h-32 rounded-full object-cover border-4 border-primary"
                          />
                          <button
                            onClick={() => setPreviewUrl(null)}
                            className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="w-32 h-32 rounded-full border-2 border-dashed border-muted-foreground flex items-center justify-center bg-muted">
                          <ImageIcon className="w-10 h-10 text-muted-foreground" />
                        </div>
                      )}
                    </div>
                    
                    {/* File Input */}
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileSelect}
                      className="hidden"
                      id="photo-upload"
                    />
                    
                    {!previewUrl && (
                      <Button
                        variant="outline"
                        className="w-full"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        <Upload className="w-4 h-4 mr-2" />
                        Choose Photo
                      </Button>
                    )}
                    
                    {/* Action Buttons */}
                    {previewUrl && (
                      <div className="flex gap-3">
                        <Button
                          variant="outline"
                          className="flex-1"
                          onClick={cancelPhotoUpload}
                        >
                          Cancel
                        </Button>
                        <Button
                          className="flex-1"
                          onClick={handleUploadPhoto}
                          disabled={isUploadingPhoto}
                        >
                          {isUploadingPhoto ? (
                            <>
                              <Spinner className="w-4 h-4 mr-2" />
                              Uploading...
                            </>
                          ) : (
                            <>
                              <Upload className="w-4 h-4 mr-2" />
                              Upload Photo
                            </>
                          )}
                        </Button>
                      </div>
                    )}
                    
                    {/* Alternative: Change from gallery */}
                    {previewUrl && (
                      <Button
                        variant="ghost"
                        className="w-full text-sm"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Choose a different photo
                      </Button>
                    )}
                  </div>
                </DialogContent>
              </Dialog>
            </div>
            
            <div className="flex-1 min-w-0">
              {isEditing ? (
                <Input
                  value={editData.name}
                  onChange={(e) => setEditData(prev => ({ ...prev, name: e.target.value }))}
                  className="text-2xl font-bold h-auto py-1 mb-2"
                />
              ) : (
                <h1 className="text-2xl font-bold mb-1">{user.name}</h1>
              )}
              
              {isEditing ? (
                <Select
                  value={editData.university}
                  onValueChange={(value) => setEditData(prev => ({ ...prev, university: value }))}
                >
                  <SelectTrigger className="w-full max-w-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {universities.map((uni) => (
                      <SelectItem key={uni} value={uni}>{uni}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ) : (
                <p className="text-muted-foreground mb-2">{user.university}</p>
              )}
              
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-primary text-primary" />
                  <span className="font-semibold">{user.rating.toFixed(1)}</span>
                  <span className="text-muted-foreground text-sm">({user.totalReviews} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Trophy className="w-4 h-4" />
                  <span className="text-sm">{user.completedExchanges} exchanges</span>
                </div>
              </div>
            </div>

            <div className="flex gap-2 self-start">
              {isEditing ? (
                <>
                  <Button variant="outline" size="sm" onClick={() => setIsEditing(false)}>
                    <X className="w-4 h-4 mr-1" />
                    Cancel
                  </Button>
                  <Button size="sm" onClick={handleSave} disabled={isSaving}>
                    {isSaving ? <Spinner className="w-4 h-4" /> : <Save className="w-4 h-4 mr-1" />}
                    Save
                  </Button>
                </>
              ) : (
                <Button variant="outline" size="sm" onClick={() => setIsEditing(true)}>
                  <Edit2 className="w-4 h-4 mr-1" />
                  Edit Profile
                </Button>
              )}
            </div>
          </div>

          {/* Bio */}
          <div className="mt-6">
            <h3 className="text-sm font-medium text-muted-foreground mb-2">About</h3>
            {isEditing ? (
              <Textarea
                value={editData.bio}
                onChange={(e) => setEditData(prev => ({ ...prev, bio: e.target.value }))}
                rows={3}
                className="resize-none"
              />
            ) : (
              <p className="text-foreground">{user.bio}</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="skills" className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="skills" className="gap-2">
            <BookOpen className="w-4 h-4" />
            Skills
          </TabsTrigger>
          <TabsTrigger value="reviews" className="gap-2">
            <Star className="w-4 h-4" />
            Reviews
          </TabsTrigger>
          <TabsTrigger value="activity" className="gap-2">
            <MessageSquare className="w-4 h-4" />
            Activity
          </TabsTrigger>
        </TabsList>

        <TabsContent value="skills">
          <div className="grid md:grid-cols-2 gap-6">
            {/* Skills Offered */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Skills I Can Teach</CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <div className="flex flex-wrap gap-2">
                    {availableSkills.slice(0, 15).map((skill) => (
                      <Badge
                        key={skill}
                        variant={editData.skillsOffered.includes(skill) ? 'default' : 'outline'}
                        className="cursor-pointer transition-colors"
                        onClick={() => toggleSkill(skill, 'offered')}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {user.skillsOffered.map((skill) => (
                      <Badge key={skill} variant="default">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Skills Wanted */}
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Skills I Want to Learn</CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing ? (
                  <div className="flex flex-wrap gap-2">
                    {availableSkills.slice(0, 15).map((skill) => (
                      <Badge
                        key={skill}
                        variant={editData.skillsWanted.includes(skill) ? 'secondary' : 'outline'}
                        className="cursor-pointer transition-colors"
                        onClick={() => toggleSkill(skill, 'wanted')}
                      >
                        {skill}
                      </Badge>
                    ))}
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {user.skillsWanted.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Custom Skills */}
            <Card className="border-0 shadow-md md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Custom Skills</CardTitle>
              </CardHeader>
              <CardContent>
                {isEditing && (
                  <div className="flex gap-2 mb-4">
                    <Input
                      placeholder="Add a custom skill"
                      value={editData.customSkill}
                      onChange={(e) => setEditData(prev => ({ ...prev, customSkill: e.target.value }))}
                      onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addCustomSkill())}
                    />
                    <Button type="button" variant="outline" onClick={addCustomSkill}>
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {(isEditing ? editData.customSkills : user.customSkills).map((skill) => (
                    <Badge key={skill} variant="outline" className="gap-1">
                      {skill}
                      {isEditing && (
                        <X
                          className="w-3 h-3 cursor-pointer"
                          onClick={() => setEditData(prev => ({
                            ...prev,
                            customSkills: prev.customSkills.filter(s => s !== skill)
                          }))}
                        />
                      )}
                    </Badge>
                  ))}
                  {(isEditing ? editData.customSkills : user.customSkills).length === 0 && (
                    <p className="text-sm text-muted-foreground">No custom skills added yet</p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reviews">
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
                  <p className="text-sm text-muted-foreground">Complete skill exchanges to get reviews</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { action: 'Completed skill exchange with Abhijeet Sharma', time: '2 days ago', type: 'exchange' },
                  { action: 'Received a 5-star review from Ananya Reddy', time: '3 days ago', type: 'review' },
                  { action: 'Started learning Flutter with Abhijeet', time: '1 week ago', type: 'learning' },
                  { action: 'Connected with Kavya Sharma', time: '1 week ago', type: 'connection' },
                  { action: 'Matched with Rahul Verma for Python exchange', time: '2 weeks ago', type: 'exchange' },
                ].map((activity, index) => (
                  <div key={index} className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                    <div className={`w-2 h-2 rounded-full ${
                      activity.type === 'exchange' ? 'bg-accent' :
                      activity.type === 'review' ? 'bg-primary' :
                      activity.type === 'learning' ? 'bg-amber-500' :
                      'bg-muted-foreground'
                    }`} />
                    <div className="flex-1">
                      <p className="text-sm">{activity.action}</p>
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
