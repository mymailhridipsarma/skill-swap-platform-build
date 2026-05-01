export type SkillLevel = 'Beginner' | 'Intermediate' | 'Expert'
export type Gender = 'male' | 'female'

export interface User {
  id: string
  name: string
  email: string
  university: string
  bio: string
  avatar: string
  gender: Gender
  skillsOffered: string[]
  skillsWanted: string[]
  customSkills: string[]
  level: SkillLevel
  rating: number
  totalReviews: number
  completedExchanges: number
}

export interface Notification {
  id: string
  type: 'match' | 'message' | 'review' | 'request'
  title: string
  description: string
  fromUserId: string
  fromUserName: string
  fromUserAvatar: string
  read: boolean
  createdAt: string
}

export interface SkillRequest {
  id: string
  userId: string
  userName: string
  userAvatar: string
  skillName: string
  description: string
  createdAt: string
}

export interface Message {
  id: string
  senderId: string
  receiverId: string
  content: string
  timestamp: string
  type: 'text' | 'image' | 'pdf' | 'voice'
  attachmentUrl?: string
}

export interface Review {
  id: string
  fromUserId: string
  fromUserName: string
  fromUserAvatar: string
  toUserId: string
  rating: number
  feedback: string
  createdAt: string
}

export interface Match {
  id: string
  user: User
  mutualSkillsOffered: string[]
  mutualSkillsWanted: string[]
  status: 'pending' | 'accepted' | 'rejected'
}

export const universities = [
  'Gauhati University',
  'Assam University',
  'Dibrugarh University',
  'Tezpur University',
  'Cotton University',
  'Bodoland University',
  'Krishna Kanta Handiqui State Open University',
  'Assam Agricultural University',
  'Assam Science and Technology University',
  'Mahapurusha Srimanta Sankaradeva Viswavidyalaya',
  'IIT Guwahati',
  'Delhi University',
  'Mumbai University',
  'Jadavpur University',
  'Anna University',
]

export const availableSkills = [
  'Python',
  'JavaScript',
  'React',
  'Node.js',
  'UI/UX Design',
  'Figma',
  'Data Science',
  'Machine Learning',
  'Web Development',
  'Mobile Development',
  'Flutter',
  'Swift',
  'Kotlin',
  'Java',
  'C++',
  'Public Speaking',
  'Presentation Skills',
  'Project Management',
  'Digital Marketing',
  'Graphic Design',
  'Video Editing',
  'Photography',
  'Content Writing',
  'SEO',
  'Database Management',
  'Cloud Computing',
  'DevOps',
  'Cybersecurity',
]

// Male avatar URL generator
const getMaleAvatar = (seed: string) => 
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=b6e3f4&accessories=prescription02&accessoriesProbability=30&clothesColor=3c4f5c,65c9ff,5199e4&clothing=blazerAndSweater,collarAndSweater,hoodie&eyebrows=default,defaultNatural,flatNatural&eyes=default,happy&facialHair=beardMedium,beardLight&facialHairProbability=30&hairColor=2c1b18,4a312c&mouth=default,smile&skinColor=d08b5b,ae5d29,edb98a,ffdbb4`

// Female avatar URL generator
const getFemaleAvatar = (seed: string) => 
  `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}&backgroundColor=ffdfbf,ffd5dc&accessories=prescription01&accessoriesProbability=20&clothesColor=ff488e,ffafb9,a7ffc4&clothing=collarAndSweater,graphicShirt,overall&eyebrows=default,defaultNatural&eyes=default,happy,wink&facialHairProbability=0&hairColor=2c1b18,4a312c,724133,a55728&mouth=default,smile&skinColor=d08b5b,ae5d29,edb98a,ffdbb4&top=bigHair,bob,bun,curly,curvy,dreads,frida,fro,longButNotTooLong,miaWallace,shavedSides,straight01,straight02,straightAndStrand`

export const demoUsers: User[] = [
  {
    id: '1',
    name: 'Azadul Hoque',
    email: 'azadul@example.com',
    university: 'Gauhati University',
    bio: 'Passionate full-stack developer with 3+ years of experience. Love building scalable web applications and mentoring beginners.',
    avatar: getMaleAvatar('Azadul'),
    gender: 'male',
    skillsOffered: ['React', 'Node.js', 'Python', 'Database Management'],
    skillsWanted: ['UI/UX Design', 'Mobile Development'],
    customSkills: ['API Development', 'System Design'],
    level: 'Expert',
    rating: 4.9,
    totalReviews: 28,
    completedExchanges: 35,
  },
  {
    id: '2',
    name: 'Abhijeet Sharma',
    email: 'abhijeet@example.com',
    university: 'Tezpur University',
    bio: 'App developer focused on creating beautiful mobile experiences. Currently learning advanced Flutter patterns.',
    avatar: getMaleAvatar('Abhijeet'),
    gender: 'male',
    skillsOffered: ['Flutter', 'Kotlin', 'Mobile Development'],
    skillsWanted: ['Backend Development', 'DevOps', 'Cloud Computing'],
    customSkills: ['Firebase Integration'],
    level: 'Intermediate',
    rating: 4.6,
    totalReviews: 15,
    completedExchanges: 18,
  },
  {
    id: '3',
    name: 'Hridip Das',
    email: 'hridip@example.com',
    university: 'Dibrugarh University',
    bio: 'Aspiring UI designer with a keen eye for aesthetics. Learning the fundamentals of user-centered design.',
    avatar: getMaleAvatar('Hridip'),
    gender: 'male',
    skillsOffered: ['Figma', 'Graphic Design'],
    skillsWanted: ['JavaScript', 'React', 'Web Development'],
    customSkills: ['Color Theory'],
    level: 'Beginner',
    rating: 4.2,
    totalReviews: 8,
    completedExchanges: 6,
  },
  {
    id: '4',
    name: 'Priya Gupta',
    email: 'priya@example.com',
    university: 'Assam University',
    bio: 'Content strategist and SEO specialist. Love helping businesses grow their online presence through quality content.',
    avatar: getFemaleAvatar('Priya'),
    gender: 'female',
    skillsOffered: ['Content Writing', 'SEO', 'Digital Marketing'],
    skillsWanted: ['JavaScript', 'React', 'Python'],
    customSkills: ['Technical Writing', 'Copywriting'],
    level: 'Intermediate',
    rating: 4.4,
    totalReviews: 12,
    completedExchanges: 10,
  },
  {
    id: '5',
    name: 'Sneha Patel',
    email: 'sneha@example.com',
    university: 'Cotton University',
    bio: 'Project manager and presentation expert. I help teams communicate their ideas effectively and manage projects efficiently.',
    avatar: getFemaleAvatar('Sneha'),
    gender: 'female',
    skillsOffered: ['Presentation Skills', 'Project Management', 'Public Speaking'],
    skillsWanted: ['Data Science', 'Python', 'Machine Learning'],
    customSkills: ['Team Leadership', 'Agile Methodology'],
    level: 'Intermediate',
    rating: 4.7,
    totalReviews: 22,
    completedExchanges: 25,
  },
  {
    id: '6',
    name: 'Rahul Verma',
    email: 'rahul@example.com',
    university: 'IIT Guwahati',
    bio: 'Data scientist with expertise in machine learning and AI. Passionate about solving real-world problems with data.',
    avatar: getMaleAvatar('Rahul'),
    gender: 'male',
    skillsOffered: ['Data Science', 'Machine Learning', 'Python'],
    skillsWanted: ['Web Development', 'UI/UX Design'],
    customSkills: ['Deep Learning', 'NLP'],
    level: 'Expert',
    rating: 4.8,
    totalReviews: 30,
    completedExchanges: 40,
  },
  {
    id: '7',
    name: 'Ananya Reddy',
    email: 'ananya@example.com',
    university: 'Anna University',
    bio: 'Frontend developer with a passion for creating accessible and beautiful web experiences.',
    avatar: getFemaleAvatar('Ananya'),
    gender: 'female',
    skillsOffered: ['React', 'JavaScript', 'Web Development'],
    skillsWanted: ['Mobile Development', 'Flutter', 'Backend Development'],
    customSkills: ['Accessibility', 'Performance Optimization'],
    level: 'Intermediate',
    rating: 4.5,
    totalReviews: 18,
    completedExchanges: 20,
  },
  {
    id: '8',
    name: 'Vikram Singh',
    email: 'vikram@example.com',
    university: 'Delhi University',
    bio: 'Cloud architect and DevOps enthusiast. Love automating everything and building scalable infrastructure.',
    avatar: getMaleAvatar('Vikram'),
    gender: 'male',
    skillsOffered: ['Cloud Computing', 'DevOps', 'Cybersecurity'],
    skillsWanted: ['Frontend Development', 'React', 'UI/UX Design'],
    customSkills: ['AWS', 'Kubernetes', 'Docker'],
    level: 'Expert',
    rating: 4.9,
    totalReviews: 25,
    completedExchanges: 32,
  },
  {
    id: '9',
    name: 'Meera Nair',
    email: 'meera@example.com',
    university: 'Mumbai University',
    bio: 'Video editor and photographer with 5 years of experience in content creation.',
    avatar: getFemaleAvatar('Meera'),
    gender: 'female',
    skillsOffered: ['Video Editing', 'Photography', 'Graphic Design'],
    skillsWanted: ['Python', 'Web Development', 'SEO'],
    customSkills: ['Adobe Premiere', 'After Effects', 'Lightroom'],
    level: 'Expert',
    rating: 4.7,
    totalReviews: 20,
    completedExchanges: 28,
  },
  {
    id: '10',
    name: 'Arjun Mehta',
    email: 'arjun@example.com',
    university: 'Jadavpur University',
    bio: 'Backend developer specializing in Node.js and database optimization. Building robust APIs is my passion.',
    avatar: getMaleAvatar('Arjun'),
    gender: 'male',
    skillsOffered: ['Node.js', 'Database Management', 'Java'],
    skillsWanted: ['React', 'Flutter', 'UI/UX Design'],
    customSkills: ['PostgreSQL', 'MongoDB', 'Redis'],
    level: 'Intermediate',
    rating: 4.6,
    totalReviews: 16,
    completedExchanges: 22,
  },
  {
    id: '11',
    name: 'Kavya Sharma',
    email: 'kavya@example.com',
    university: 'Tezpur University',
    bio: 'UI/UX designer with a background in psychology. I create user-centered designs that delight and engage.',
    avatar: getFemaleAvatar('Kavya'),
    gender: 'female',
    skillsOffered: ['UI/UX Design', 'Figma', 'Graphic Design'],
    skillsWanted: ['React', 'JavaScript', 'Mobile Development'],
    customSkills: ['User Research', 'Prototyping', 'Design Systems'],
    level: 'Intermediate',
    rating: 4.8,
    totalReviews: 24,
    completedExchanges: 30,
  },
  {
    id: '12',
    name: 'Rohan Joshi',
    email: 'rohan@example.com',
    university: 'Gauhati University',
    bio: 'Cybersecurity enthusiast and ethical hacker. Passionate about keeping the digital world safe.',
    avatar: getMaleAvatar('Rohan'),
    gender: 'male',
    skillsOffered: ['Cybersecurity', 'Python', 'C++'],
    skillsWanted: ['Web Development', 'Cloud Computing', 'Machine Learning'],
    customSkills: ['Penetration Testing', 'Network Security'],
    level: 'Expert',
    rating: 4.9,
    totalReviews: 19,
    completedExchanges: 25,
  },
]

export const mockNotifications: Notification[] = [
  {
    id: '1',
    type: 'match',
    title: 'New Match Found!',
    description: 'You matched with Kavya Sharma for UI/UX Design exchange',
    fromUserId: '11',
    fromUserName: 'Kavya Sharma',
    fromUserAvatar: getFemaleAvatar('Kavya'),
    read: false,
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    type: 'message',
    title: 'New Message',
    description: 'Rahul Verma sent you a message about Python tutoring',
    fromUserId: '6',
    fromUserName: 'Rahul Verma',
    fromUserAvatar: getMaleAvatar('Rahul'),
    read: false,
    createdAt: '2024-01-15T09:15:00Z',
  },
  {
    id: '3',
    type: 'review',
    title: 'New Review',
    description: 'Ananya Reddy gave you a 5-star review!',
    fromUserId: '7',
    fromUserName: 'Ananya Reddy',
    fromUserAvatar: getFemaleAvatar('Ananya'),
    read: false,
    createdAt: '2024-01-14T16:45:00Z',
  },
  {
    id: '4',
    type: 'request',
    title: 'Skill Request',
    description: 'Vikram Singh wants to learn React from you',
    fromUserId: '8',
    fromUserName: 'Vikram Singh',
    fromUserAvatar: getMaleAvatar('Vikram'),
    read: true,
    createdAt: '2024-01-14T11:20:00Z',
  },
  {
    id: '5',
    type: 'match',
    title: 'Match Accepted!',
    description: 'Meera Nair accepted your skill exchange request',
    fromUserId: '9',
    fromUserName: 'Meera Nair',
    fromUserAvatar: getFemaleAvatar('Meera'),
    read: true,
    createdAt: '2024-01-13T14:30:00Z',
  },
]

export const mockSkillRequests: SkillRequest[] = [
  {
    id: '1',
    userId: '3',
    userName: 'Hridip Das',
    userAvatar: getMaleAvatar('Hridip'),
    skillName: 'React Basics',
    description: 'Looking for someone to teach me React fundamentals. I can exchange Figma design skills in return.',
    createdAt: '2024-01-15T10:30:00Z',
  },
  {
    id: '2',
    userId: '4',
    userName: 'Priya Gupta',
    userAvatar: getFemaleAvatar('Priya'),
    skillName: 'Python for Beginners',
    description: 'Need help understanding Python basics for data analysis. Happy to help with content writing or SEO.',
    createdAt: '2024-01-14T15:45:00Z',
  },
  {
    id: '3',
    userId: '2',
    userName: 'Abhijeet Sharma',
    userAvatar: getMaleAvatar('Abhijeet'),
    skillName: 'AWS Deployment',
    description: 'Want to learn how to deploy mobile backends on AWS. Can teach Flutter or mobile development in exchange.',
    createdAt: '2024-01-13T09:15:00Z',
  },
  {
    id: '4',
    userId: '9',
    userName: 'Meera Nair',
    userAvatar: getFemaleAvatar('Meera'),
    skillName: 'Web Development Basics',
    description: 'Looking to learn HTML, CSS, and JavaScript basics. Can teach video editing and photography in exchange.',
    createdAt: '2024-01-12T14:00:00Z',
  },
  {
    id: '5',
    userId: '8',
    userName: 'Vikram Singh',
    userAvatar: getMaleAvatar('Vikram'),
    skillName: 'UI/UX Design Fundamentals',
    description: 'Want to improve my design skills for better cloud dashboards. Offering DevOps and cloud computing tutorials.',
    createdAt: '2024-01-11T11:30:00Z',
  },
]

export const mockReviews: Review[] = [
  {
    id: '1',
    fromUserId: '2',
    fromUserName: 'Abhijeet Sharma',
    fromUserAvatar: getMaleAvatar('Abhijeet'),
    toUserId: '1',
    rating: 5,
    feedback: 'Amazing teacher! Azadul explained React concepts so clearly. Highly recommend!',
    createdAt: '2024-01-10T14:00:00Z',
  },
  {
    id: '2',
    fromUserId: '3',
    fromUserName: 'Hridip Das',
    fromUserAvatar: getMaleAvatar('Hridip'),
    toUserId: '1',
    rating: 5,
    feedback: 'Very patient and knowledgeable. Helped me understand Node.js basics.',
    createdAt: '2024-01-08T11:30:00Z',
  },
  {
    id: '3',
    fromUserId: '5',
    fromUserName: 'Sneha Patel',
    fromUserAvatar: getFemaleAvatar('Sneha'),
    toUserId: '2',
    rating: 4,
    feedback: 'Great Flutter session! Abhijeet is very helpful and responsive.',
    createdAt: '2024-01-05T16:45:00Z',
  },
  {
    id: '4',
    fromUserId: '7',
    fromUserName: 'Ananya Reddy',
    fromUserAvatar: getFemaleAvatar('Ananya'),
    toUserId: '1',
    rating: 5,
    feedback: 'Excellent Python tutoring session! Very clear explanations and practical examples.',
    createdAt: '2024-01-04T10:20:00Z',
  },
  {
    id: '5',
    fromUserId: '11',
    fromUserName: 'Kavya Sharma',
    fromUserAvatar: getFemaleAvatar('Kavya'),
    toUserId: '6',
    rating: 5,
    feedback: 'Rahul is an amazing data science mentor. Learned so much in just one session!',
    createdAt: '2024-01-03T15:00:00Z',
  },
]

export const mockMessages: Message[] = [
  {
    id: '1',
    senderId: '1',
    receiverId: '2',
    content: 'Hey Abhijeet! Ready for our React session today?',
    timestamp: '2024-01-15T09:00:00Z',
    type: 'text',
  },
  {
    id: '2',
    senderId: '2',
    receiverId: '1',
    content: 'Yes! I have been going through the docs. Can we start with hooks?',
    timestamp: '2024-01-15T09:05:00Z',
    type: 'text',
  },
  {
    id: '3',
    senderId: '1',
    receiverId: '2',
    content: 'Perfect! I will share some examples. Here is a PDF with the basics.',
    timestamp: '2024-01-15T09:10:00Z',
    type: 'text',
  },
  {
    id: '4',
    senderId: '6',
    receiverId: '1',
    content: 'Hi! I saw you are interested in learning Data Science. Would love to help!',
    timestamp: '2024-01-15T08:30:00Z',
    type: 'text',
  },
  {
    id: '5',
    senderId: '11',
    receiverId: '1',
    content: 'Thanks for accepting the match! When would you like to start our UI/UX session?',
    timestamp: '2024-01-14T16:00:00Z',
    type: 'text',
  },
]

export function getMatchesForUser(userId: string): Match[] {
  const currentUser = demoUsers.find(u => u.id === userId)
  if (!currentUser) return []

  return demoUsers
    .filter(user => user.id !== userId)
    .map(user => {
      const mutualOffered = user.skillsOffered.filter(skill => 
        currentUser.skillsWanted.includes(skill)
      )
      const mutualWanted = user.skillsWanted.filter(skill =>
        currentUser.skillsOffered.includes(skill)
      )
      
      return {
        id: `match-${userId}-${user.id}`,
        user,
        mutualSkillsOffered: mutualOffered,
        mutualSkillsWanted: mutualWanted,
        status: 'pending' as const,
      }
    })
    .filter(match => match.mutualSkillsOffered.length > 0 || match.mutualSkillsWanted.length > 0)
}

export function searchUsers(query: string, currentUserId?: string): User[] {
  const lowerQuery = query.toLowerCase()
  return demoUsers
    .filter(user => {
      if (currentUserId && user.id === currentUserId) return false
      return (
        user.name.toLowerCase().includes(lowerQuery) ||
        user.skillsOffered.some(skill => skill.toLowerCase().includes(lowerQuery)) ||
        user.skillsWanted.some(skill => skill.toLowerCase().includes(lowerQuery)) ||
        user.university.toLowerCase().includes(lowerQuery)
      )
    })
}
