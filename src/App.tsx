import { useState, useRef } from 'react'

// ─── TYPES ──────────────────────────────────────────────────────────────────

type Screen = 'login' | 'register' | 'onboarding' | 'home' | 'explore' | 'messages' | 'calendar' | 'myprofile' | 'userprofile' | 'chat'
type SkillLevel = 'Expert' | 'Advanced' | 'Intermediate' | 'Beginner'
type ConnectState = 'idle' | 'pending' | 'connected'

interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: Date;
  isRead: boolean;
}

interface Conversation {
  id: string;
  user: User;
  messages: Message[];
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
  isSwapActive: boolean;
}

interface Skill { name: string; level: SkillLevel }
interface Review { id: string; reviewer: string; reviewerAvatar: string; rating: number; text: string; skillSwapped: string; date: string }
interface User {
  id: string; name: string; age: number; location: string; distance: string
  avatar: string; coverPhoto: string; bio: string; rating: number; reviewCount: number
  sessionsCompleted: number; matchScore: number; skillsOffered: Skill[]; skillsWanted: string[]
  availability: string[]; portfolio: string[]; reviews: Review[]; isOnline: boolean; responseTime: string
  jobTitle: string
}

// ─── DATA ────────────────────────────────────────────────────────────────────

const USERS: User[] = [
  {
    id: '1', name: 'Arya Santoso', age: 28, location: 'Jakarta Selatan', distance: '1.2 km',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&auto=format',
    coverPhoto: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=200&fit=crop&auto=format',
    jobTitle: 'Senior UI/UX Designer · Gojek',
    bio: "6+ years crafting delightful product experiences. I specialize in design systems, zero-to-one products, and interaction design. Let's swap skills and grow together.",
    rating: 4.9, reviewCount: 47, sessionsCompleted: 52, matchScore: 92,
    skillsOffered: [{ name: 'UI Design', level: 'Expert' }, { name: 'Figma', level: 'Expert' }, { name: 'Prototyping', level: 'Advanced' }],
    skillsWanted: ['React', 'TypeScript', 'Motion Design'],
    availability: ['Mon', 'Wed', 'Fri'],
    portfolio: [
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=300&h=200&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1586281380349-632531db7ed4?w=300&h=200&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=200&fit=crop&auto=format',
    ],
    reviews: [
      { id: 'r1', reviewer: 'Bima Pratama', reviewerAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format', rating: 5, text: 'Arya helped me redesign my entire app flow. Incredibly detailed feedback and very patient. Highly recommend!', skillSwapped: 'UI Design ↔ Python', date: '2 days ago' },
      { id: 'r2', reviewer: 'Siti Lestari', reviewerAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format', rating: 5, text: 'Best SkillSwap session ever. Got actionable Figma tips I still use daily.', skillSwapped: 'Figma ↔ Node.js', date: '1 week ago' },
    ],
    isOnline: true, responseTime: '~15 min',
  },
  {
    id: '2', name: 'Dira Rahmawati', age: 25, location: 'Bandung', distance: '2.8 km',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&auto=format',
    coverPhoto: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=200&fit=crop&auto=format',
    jobTitle: 'Full-Stack Developer · Tokopedia',
    bio: "React and Node.js are my superpowers. I love teaching web development to designers who want to bridge the gap. Currently learning Figma — let's trade!",
    rating: 4.8, reviewCount: 31, sessionsCompleted: 38, matchScore: 88,
    skillsOffered: [{ name: 'React', level: 'Expert' }, { name: 'Node.js', level: 'Advanced' }, { name: 'TypeScript', level: 'Advanced' }],
    skillsWanted: ['UI Design', 'Figma', 'Video Editing'],
    availability: ['Tue', 'Thu', 'Sat'],
    portfolio: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&h=200&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1607705703571-c5a8695f18f6?w=300&h=200&fit=crop&auto=format',
    ],
    reviews: [
      { id: 'r3', reviewer: 'Andi Kurniawan', reviewerAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&auto=format', rating: 5, text: 'Dira explained React hooks so clearly. Within 3 sessions I could build my own components from scratch!', skillSwapped: 'React ↔ Illustration', date: '1 week ago' },
    ],
    isOnline: true, responseTime: '~30 min',
  },
  {
    id: '3', name: 'Rizki Hamdani', age: 32, location: 'Jakarta Pusat', distance: '3.5 km',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop&auto=format',
    coverPhoto: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=400&h=200&fit=crop&auto=format',
    jobTitle: 'Motion Designer · VICE Indonesia',
    bio: '8 years animating stories that move people. Certified Adobe trainer. I can take your static designs and bring them to life. Open to all skill trades.',
    rating: 4.7, reviewCount: 23, sessionsCompleted: 27, matchScore: 79,
    skillsOffered: [{ name: 'Motion Design', level: 'Expert' }, { name: 'After Effects', level: 'Expert' }, { name: 'Video Editing', level: 'Advanced' }],
    skillsWanted: ['Python', 'Data Analysis', 'Photography'],
    availability: ['Mon', 'Tue', 'Sun'],
    portfolio: [
      'https://images.unsplash.com/photo-1574717024453-354056afd6fc?w=300&h=200&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1536240478700-b869ad10f95a?w=300&h=200&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=300&h=200&fit=crop&auto=format',
    ],
    reviews: [
      { id: 'r4', reviewer: 'Putri Anjani', reviewerAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&auto=format', rating: 5, text: 'Rizki is a creative genius. He taught me keyframe animation in just 2 hours!', skillSwapped: 'Motion Design ↔ UI Design', date: '3 days ago' },
    ],
    isOnline: false, responseTime: '~2 hrs',
  },
  {
    id: '4', name: 'Nadia Kusuma', age: 27, location: 'Depok', distance: '4.1 km',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop&auto=format',
    coverPhoto: 'https://images.unsplash.com/photo-1509718443690-d8e2fb3474b7?w=400&h=200&fit=crop&auto=format',
    jobTitle: 'Data Scientist · Bukalapak',
    bio: 'Turning raw data into business gold. Specializing in predictive modeling and NLP. Teaching Python and ML to anyone willing to swap a creative skill.',
    rating: 4.9, reviewCount: 18, sessionsCompleted: 21, matchScore: 85,
    skillsOffered: [{ name: 'Python', level: 'Expert' }, { name: 'Data Analysis', level: 'Expert' }, { name: 'Machine Learning', level: 'Advanced' }],
    skillsWanted: ['Graphic Design', 'Copywriting', 'Photography'],
    availability: ['Wed', 'Fri', 'Sat', 'Sun'],
    portfolio: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&h=200&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=300&h=200&fit=crop&auto=format',
    ],
    reviews: [],
    isOnline: true, responseTime: '~45 min',
  },
  {
    id: '5', name: 'Bagas Wicaksono', age: 30, location: 'Tangerang', distance: '5.2 km',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200&h=200&fit=crop&auto=format',
    coverPhoto: 'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=400&h=200&fit=crop&auto=format',
    jobTitle: 'Photographer & Videographer',
    bio: 'Commercial photographer with 200+ brand campaigns under my belt. Willing to teach composition, lighting, and post-processing in exchange for tech or design skills.',
    rating: 4.8, reviewCount: 42, sessionsCompleted: 55, matchScore: 74,
    skillsOffered: [{ name: 'Photography', level: 'Expert' }, { name: 'Lightroom', level: 'Expert' }, { name: 'Storytelling', level: 'Advanced' }],
    skillsWanted: ['UI Design', 'React', 'Branding'],
    availability: ['Sat', 'Sun'],
    portfolio: [
      'https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=300&h=200&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=300&h=200&fit=crop&auto=format',
    ],
    reviews: [],
    isOnline: false, responseTime: '~3 hrs',
  },
]

const CONVERSATIONS_DATA: Conversation[] = [
  {
    id: 'c1',
    user: USERS[0],
    messages: [
      { id: 'msg1', senderId: USERS[0].id, text: 'Hey! I saw you\'re looking to learn React.', timestamp: new Date(Date.now() - 3600000), isRead: true },
      { id: 'msg2', senderId: 'me', text: 'Yes! I\'m really interested in improving my React skills.', timestamp: new Date(Date.now() - 3500000), isRead: true },
      { id: 'msg3', senderId: USERS[0].id, text: 'Perfect! I can teach you React in exchange for some UI design tips.', timestamp: new Date(Date.now() - 3400000), isRead: true },
      { id: 'msg4', senderId: 'me', text: 'That sounds like a great deal! When would you like to start?', timestamp: new Date(Date.now() - 3300000), isRead: true },
      { id: 'msg5', senderId: USERS[0].id, text: 'Sure! How about we start with component design systems?', timestamp: new Date(Date.now() - 120000), isRead: false },
    ],
    lastMessage: 'Sure! How about we start with component design systems?',
    lastMessageTime: '2m ago',
    unread: 1,
    isSwapActive: true,
  },
  {
    id: 'c2',
    user: USERS[1],
    messages: [
      { id: 'msg6', senderId: 'me', text: 'Hi Dira! I\'d love to learn React from you.', timestamp: new Date(Date.now() - 86400000), isRead: true },
      { id: 'msg7', senderId: USERS[1].id, text: 'Hey! That\'s awesome. What do you want to learn first?', timestamp: new Date(Date.now() - 86000000), isRead: true },
      { id: 'msg8', senderId: 'me', text: 'Hooks would be great! I\'m still a bit confused about useEffect.', timestamp: new Date(Date.now() - 85000000), isRead: true },
      { id: 'msg9', senderId: USERS[1].id, text: "I've attached some React hooks exercises. Try them before Thursday!", timestamp: new Date(Date.now() - 3600000), isRead: true },
    ],
    lastMessage: "I've attached some React hooks exercises. Try them before Thursday!",
    lastMessageTime: '1h ago',
    unread: 0,
    isSwapActive: true,
  },
  {
    id: 'c3',
    user: USERS[2],
    messages: [
      { id: 'msg10', senderId: USERS[2].id, text: 'Hey! Can we schedule a session for motion design?', timestamp: new Date(Date.now() - 172800000), isRead: true },
      { id: 'msg11', senderId: 'me', text: 'Absolutely! How about Tuesday at 3pm?', timestamp: new Date(Date.now() - 172000000), isRead: true },
      { id: 'msg12', senderId: USERS[2].id, text: 'Can we reschedule Tuesday session to Thursday instead?', timestamp: new Date(Date.now() - 10800000), isRead: false },
    ],
    lastMessage: 'Can we reschedule Tuesday session to Thursday instead?',
    lastMessageTime: '3h ago',
    unread: 1,
    isSwapActive: false,
  },
  {
    id: 'c4',
    user: USERS[3],
    messages: [
      { id: 'msg13', senderId: 'me', text: 'Thanks for the Python session yesterday!', timestamp: new Date(Date.now() - 172800000), isRead: true },
      { id: 'msg14', senderId: USERS[3].id, text: 'You\'re welcome! I had a great time too.', timestamp: new Date(Date.now() - 172000000), isRead: true },
      { id: 'msg15', senderId: USERS[3].id, text: 'Great session! Here is the Python notebook link I promised.', timestamp: new Date(Date.now() - 86400000), isRead: true },
    ],
    lastMessage: 'Great session! Here is the Python notebook link I promised.',
    lastMessageTime: '1d ago',
    unread: 0,
    isSwapActive: false,
  },
]

const MESSAGES_DATA = CONVERSATIONS_DATA.map(c => ({
  id: c.id,
  user: c.user,
  lastMessage: c.lastMessage,
  time: c.lastMessageTime,
  unread: c.unread,
  isSwapActive: c.isSwapActive,
}))

const TRENDING_SEARCH = [
  { query: 'UI Design', category: 'Design', count: '2.4k users', icon: '🎨' },
  { query: 'React Development', category: 'Tech', count: '1.8k users', icon: '⚛️' },
  { query: 'Motion Design', category: 'Creative', count: '1.2k users', icon: '✨' },
  { query: 'Python & Data', category: 'Tech', count: '3.1k users', icon: '🐍' },
  { query: 'Photography', category: 'Creative', count: '980 users', icon: '📷' },
]

const ALL_SKILLS_OFFER = [
  'UI Design', 'UX Research', 'Figma', 'Prototyping', 'Illustration', 'Graphic Design',
  'React', 'TypeScript', 'Node.js', 'Python', 'Machine Learning', 'Data Analysis',
  'Motion Design', 'After Effects', 'Video Editing', 'Photography', 'Lightroom',
  'Copywriting', 'Content Writing', 'SEO', 'Social Media Marketing',
  'Spanish', 'Japanese', 'Mandarin', 'English',
  'Guitar', 'Piano', 'Singing', 'Music Production',
  'Cooking', 'Baking', 'Yoga', 'Personal Training',
]

const ALL_SKILLS_LEARN = [
  'React', 'TypeScript', 'Motion Design', 'UI Design', 'Figma', 'Python',
  'Photography', 'Video Editing', 'Data Analysis', 'Machine Learning',
  'Public Speaking', 'Copywriting', 'Branding', 'Illustration',
  'Spanish', 'Japanese', 'Guitar', 'Piano',
  'Investing', 'Digital Marketing', 'Excel / Sheets', 'Notion',
]

interface CalendarSession {
  id: string;
  date: number;
  month: string;
  user: User;
  skill: string;
  time: string;
  type: 'teach' | 'learn';
}

const CALENDAR_SESSIONS: CalendarSession[] = [
  { id: 'cs1', date: 22, month: 'Jul', user: USERS[0], skill: 'UI Design', time: '19:00 – 20:30', type: 'teach' },
  { id: 'cs2', date: 24, month: 'Jul', user: USERS[1], skill: 'React', time: '10:00 – 11:30', type: 'learn' },
  { id: 'cs3', date: 25, month: 'Jul', user: USERS[2], skill: 'Motion Design', time: '14:00 – 15:00', type: 'learn' },
  { id: 'cs4', date: 28, month: 'Jul', user: USERS[3], skill: 'Python', time: '20:00 – 21:30', type: 'learn' },
]

const LEVEL_COLORS: Record<SkillLevel, { bg: string; text: string; dot: string }> = {
  Expert: { bg: '#DBEAFE', text: '#1D4ED8', dot: '#2563EB' },
  Advanced: { bg: '#D1FAE5', text: '#065F46', dot: '#10B981' },
  Intermediate: { bg: '#FEF3C7', text: '#92400E', dot: '#F59E0B' },
  Beginner: { bg: '#F1F5F9', text: '#475569', dot: '#64748B' },
}

// ─── LOGIN SCREEN ──────────────────────────────────────────────────────────────

function LoginScreen({ onLogin, onSwitchToRegister }: { onLogin: () => void; onSwitchToRegister: () => void }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({})

  const validate = () => {
    const newErrors: { email?: string; password?: string } = {}
    if (!email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid'
    if (!password) newErrors.password = 'Password is required'
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onLogin()
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff', padding: '52px 24px 40px' }}>
      <div style={{ marginBottom: 40, textAlign: 'center' }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔄</div>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 28, color: '#1E293B', margin: '0 0 8px' }}>SkillSwap</h1>
        <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>Swap skills, grow together</p>
      </div>

      <form onSubmit={handleSubmit} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{ width: '100%', height: 50, borderRadius: 14, border: `1.5px solid ${errors.email ? '#EF4444' : '#E2E8F0'}`, background: '#F8FAFC', padding: '0 16px', fontSize: 14, color: '#1E293B', outline: 'none', transition: 'border-color 150ms ease' }}
          />
          {errors.email && <p style={{ fontSize: 12, color: '#EF4444', marginTop: 6, marginBottom: 0 }}>{errors.email}</p>}
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{ width: '100%', height: 50, borderRadius: 14, border: `1.5px solid ${errors.password ? '#EF4444' : '#E2E8F0'}`, background: '#F8FAFC', padding: '0 16px', fontSize: 14, color: '#1E293B', outline: 'none', transition: 'border-color 150ms ease' }}
          />
          {errors.password && <p style={{ fontSize: 12, color: '#EF4444', marginTop: 6, marginBottom: 0 }}>{errors.password}</p>}
        </div>

        <button type="submit" className="btn-press" style={{ width: '100%', height: 54, borderRadius: 16, border: 'none', background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: '#fff', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 8px 24px rgba(37,99,235,0.25)', marginTop: 'auto' }}>
          Log In
        </button>
      </form>

      <div style={{ marginTop: 24, textAlign: 'center' }}>
        <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>
          Don't have an account? <button onClick={onSwitchToRegister} style={{ background: 'none', border: 'none', color: '#2563EB', fontWeight: 600, fontSize: 14, cursor: 'pointer', padding: 0 }}>Sign Up</button>
        </p>
      </div>
    </div>
  )
}

// ─── REGISTER SCREEN ───────────────────────────────────────────────────────────

function RegisterScreen({ onRegister, onSwitchToLogin }: { onRegister: () => void; onSwitchToLogin: () => void }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [errors, setErrors] = useState<{ name?: string; email?: string; password?: string; confirmPassword?: string }>({})

  const validate = () => {
    const newErrors: { name?: string; email?: string; password?: string; confirmPassword?: string } = {}
    if (!name) newErrors.name = 'Name is required'
    if (!email) newErrors.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email is invalid'
    if (!password) newErrors.password = 'Password is required'
    else if (password.length < 6) newErrors.password = 'Password must be at least 6 characters'
    if (!confirmPassword) newErrors.confirmPassword = 'Confirm password is required'
    else if (password !== confirmPassword) newErrors.confirmPassword = 'Passwords do not match'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onRegister()
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#fff', padding: '52px 24px 40px', overflowY: 'auto' }}>
      <div style={{ marginBottom: 32 }}>
        <div style={{ fontSize: 40, marginBottom: 12 }}>🚀</div>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 26, color: '#1E293B', margin: '0 0 6px' }}>Create Account</h1>
        <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>Start your skill swapping journey</p>
      </div>

      <form onSubmit={handleSubmit} style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Full Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="John Doe"
            style={{ width: '100%', height: 50, borderRadius: 14, border: `1.5px solid ${errors.name ? '#EF4444' : '#E2E8F0'}`, background: '#F8FAFC', padding: '0 16px', fontSize: 14, color: '#1E293B', outline: 'none', transition: 'border-color 150ms ease' }}
          />
          {errors.name && <p style={{ fontSize: 12, color: '#EF4444', marginTop: 6, marginBottom: 0 }}>{errors.name}</p>}
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            style={{ width: '100%', height: 50, borderRadius: 14, border: `1.5px solid ${errors.email ? '#EF4444' : '#E2E8F0'}`, background: '#F8FAFC', padding: '0 16px', fontSize: 14, color: '#1E293B', outline: 'none', transition: 'border-color 150ms ease' }}
          />
          {errors.email && <p style={{ fontSize: 12, color: '#EF4444', marginTop: 6, marginBottom: 0 }}>{errors.email}</p>}
        </div>

        <div style={{ marginBottom: 16 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            style={{ width: '100%', height: 50, borderRadius: 14, border: `1.5px solid ${errors.password ? '#EF4444' : '#E2E8F0'}`, background: '#F8FAFC', padding: '0 16px', fontSize: 14, color: '#1E293B', outline: 'none', transition: 'border-color 150ms ease' }}
          />
          {errors.password && <p style={{ fontSize: 12, color: '#EF4444', marginTop: 6, marginBottom: 0 }}>{errors.password}</p>}
        </div>

        <div style={{ marginBottom: 24 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Confirm Password</label>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="••••••••"
            style={{ width: '100%', height: 50, borderRadius: 14, border: `1.5px solid ${errors.confirmPassword ? '#EF4444' : '#E2E8F0'}`, background: '#F8FAFC', padding: '0 16px', fontSize: 14, color: '#1E293B', outline: 'none', transition: 'border-color 150ms ease' }}
          />
          {errors.confirmPassword && <p style={{ fontSize: 12, color: '#EF4444', marginTop: 6, marginBottom: 0 }}>{errors.confirmPassword}</p>}
        </div>

        <button type="submit" className="btn-press" style={{ width: '100%', height: 54, borderRadius: 16, border: 'none', background: 'linear-gradient(135deg, #10B981, #059669)', color: '#fff', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 8px 24px rgba(16,185,129,0.25)', marginTop: 'auto' }}>
          Sign Up
        </button>
      </form>

      <div style={{ marginTop: 24, textAlign: 'center' }}>
        <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>
          Already have an account? <button onClick={onSwitchToLogin} style={{ background: 'none', border: 'none', color: '#2563EB', fontWeight: 600, fontSize: 14, cursor: 'pointer', padding: 0 }}>Log In</button>
        </p>
      </div>
    </div>
  )
}

// ─── SVG ICONS ────────────────────────────────────────────────────────────────

const Icon = {
  Home: ({ active }: { active?: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#2563EB' : '#94A3B8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
      <polyline points="9,22 9,12 15,12 15,22" />
    </svg>
  ),
  Search: ({ size = 24, color = '#94A3B8' }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Message: ({ active, size = 24 }: { active?: boolean; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active ? '#2563EB' : '#94A3B8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
    </svg>
  ),
  Calendar: ({ active }: { active?: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#2563EB' : '#94A3B8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  User: ({ active, size = 24 }: { active?: boolean; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={active ? '#2563EB' : '#94A3B8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  ),
  Star: ({ filled = false, size = 14 }: { filled?: boolean; size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? '#F59E0B' : 'none'} stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  ),
  Plus: ({ size = 16, color = '#fff' }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Check: ({ size = 16, color = '#fff' }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20,6 9,17 4,12" />
    </svg>
  ),
  Bell: ({ hasDot = false }: { hasDot?: boolean }) => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'relative' }}>
      <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9" />
      <path d="M13.73 21a2 2 0 01-3.46 0" />
      {hasDot && <circle cx="18" cy="6" r="4" fill="#F59E0B" stroke="white" strokeWidth="1.5" />}
    </svg>
  ),
  Location: ({ size = 14 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  ArrowLeft: () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="19" y1="12" x2="5" y2="12" />
      <polyline points="12,19 5,12 12,5" />
    </svg>
  ),
  Filter: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="4" y1="6" x2="20" y2="6" />
      <line x1="8" y1="12" x2="16" y2="12" />
      <line x1="11" y1="18" x2="13" y2="18" />
    </svg>
  ),
  Send: ({ size = 18 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22,2 15,22 11,13 2,9" />
    </svg>
  ),
  Clock: ({ size = 14 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polyline points="12,6 12,12 16,14" />
    </svg>
  ),
  Zap: ({ size = 14, color = '#F59E0B' }: { size?: number; color?: string }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color} stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
    </svg>
  ),
  Award: ({ size = 14 }: { size?: number }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="6" />
      <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
    </svg>
  ),
  Close: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Grid: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round">
      <rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" /><rect x="3" y="14" width="7" height="7" />
    </svg>
  ),
  Share: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#64748B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" /><line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
    </svg>
  ),
  BookOpen: () => (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2563EB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
      <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
    </svg>
  ),
  Lightning: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="#F59E0B" stroke="none">
      <polygon points="13,2 3,14 12,14 11,22 21,10 12,10" />
    </svg>
  ),
}

// ─── MATCH SCORE RING ─────────────────────────────────────────────────────────

function MatchRing({ score, size = 52 }: { score: number; size?: number }) {
  const r = (size - 8) / 2
  const circ = 2 * Math.PI * r
  const offset = circ - (score / 100) * circ
  const color = score >= 85 ? '#2563EB' : score >= 70 ? '#10B981' : '#F59E0B'
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#E2E8F0" strokeWidth="3.5" />
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke={color} strokeWidth="3.5"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 1s ease' }} />
      </svg>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 13, fontWeight: 700, color, fontFamily: 'Poppins, sans-serif', lineHeight: 1 }}>{score}%</span>
      </div>
    </div>
  )
}

// ─── SKILL BADGE ──────────────────────────────────────────────────────────────

function SkillBadge({ skill, size = 'md' }: { skill: Skill; size?: 'sm' | 'md' }) {
  const c = LEVEL_COLORS[skill.level]
  const pad = size === 'sm' ? '3px 8px' : '4px 10px'
  const fs = size === 'sm' ? 11 : 12
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: c.bg, color: c.text, borderRadius: 20, padding: pad, fontSize: fs, fontWeight: 500, fontFamily: 'Inter, sans-serif', whiteSpace: 'nowrap' }}>
      <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.dot, flexShrink: 0 }} />
      {skill.name}
      <span style={{ opacity: 0.7, fontSize: fs - 1 }}>{skill.level}</span>
    </span>
  )
}

function SimpleSkillTag({ name }: { name: string }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', background: '#F1F5F9', color: '#475569', borderRadius: 20, padding: '4px 10px', fontSize: 12, fontWeight: 500, whiteSpace: 'nowrap' }}>
      + {name}
    </span>
  )
}

// ─── STAR RATING ──────────────────────────────────────────────────────────────

function StarRating({ rating, count }: { rating: number; count?: number }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
      <Icon.Star filled size={13} />
      <span style={{ fontSize: 13, fontWeight: 600, color: '#1E293B' }}>{rating.toFixed(1)}</span>
      {count !== undefined && <span style={{ fontSize: 12, color: '#94A3B8' }}>({count})</span>}
    </div>
  )
}

// ─── PROFILE CARD "CONNECT TRUST" ────────────────────────────────────────────

function ProfileCard({ user, onViewProfile, connectState, onConnect, onMessage }: {
  user: User
  onViewProfile: (u: User) => void
  connectState: ConnectState
  onConnect: () => void
  onMessage: () => void
}) {
  const [msgPressed, setMsgPressed] = useState(false)

  const handleConnect = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (connectState === 'idle') onConnect()
  }

  const handleMsg = (e: React.MouseEvent) => {
    e.stopPropagation()
    onMessage()
  }

  const scoreColor = user.matchScore >= 85 ? '#2563EB' : user.matchScore >= 70 ? '#10B981' : '#F59E0B'
  const scoreBg = user.matchScore >= 85 ? '#DBEAFE' : user.matchScore >= 70 ? '#D1FAE5' : '#FEF3C7'

  return (
    <div className="card-hover" onClick={() => onViewProfile(user)} style={{ background: '#fff', borderRadius: 20, overflow: 'hidden', boxShadow: '0 2px 16px rgba(30,41,59,0.08)', cursor: 'pointer', position: 'relative' }}>
      {/* Match Score Badge */}
      <div style={{ position: 'absolute', top: 12, right: 12, zIndex: 10, background: scoreBg, borderRadius: 12, padding: '4px 10px', display: 'flex', alignItems: 'center', gap: 5 }}>
        <Icon.Zap size={12} color={scoreColor} />
        <span style={{ fontSize: 12, fontWeight: 700, color: scoreColor, fontFamily: 'Poppins, sans-serif' }}>{user.matchScore}% Match</span>
      </div>

      {/* Cover Photo */}
      <div style={{ height: 80, background: '#E2E8F0', position: 'relative' }}>
        <img src={user.coverPhoto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 40%, rgba(0,0,0,0.3))' }} />
      </div>

      {/* Avatar */}
      <div style={{ padding: '0 16px' }}>
        <div style={{ marginTop: -28, marginBottom: 10, position: 'relative', display: 'inline-block' }}>
          <div style={{ width: 60, height: 60, borderRadius: '50%', border: '3px solid #fff', overflow: 'hidden', boxShadow: '0 4px 12px rgba(0,0,0,0.12)' }}>
            <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          {/* Online indicator */}
          {user.isOnline && (
            <div style={{ position: 'absolute', bottom: 3, right: 3, width: 12, height: 12, borderRadius: '50%', background: '#10B981', border: '2px solid #fff' }} />
          )}
        </div>

        {/* Name & Title */}
        <div style={{ marginBottom: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 16, color: '#1E293B' }}>{user.name}</span>
            <span style={{ fontSize: 11, color: '#94A3B8' }}>·</span>
            <span style={{ fontSize: 11, color: '#94A3B8' }}>{user.age}</span>
          </div>
          <p style={{ fontSize: 12, color: '#64748B', margin: '2px 0 0', lineHeight: 1.3 }}>{user.jobTitle}</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 3 }}>
              <Icon.Location size={12} />
              <span style={{ fontSize: 11, color: '#64748B' }}>{user.distance}</span>
            </div>
            <StarRating rating={user.rating} count={user.reviewCount} />
          </div>
        </div>

        {/* Skills Offered */}
        <div style={{ marginBottom: 10 }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Teaches</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {user.skillsOffered.map(s => <SkillBadge key={s.name} skill={s} size="sm" />)}
          </div>
        </div>

        {/* Skills Wanted */}
        <div style={{ marginBottom: 14 }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Wants to Learn</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
            {user.skillsWanted.map(s => <SimpleSkillTag key={s} name={s} />)}
          </div>
        </div>

        {/* Response info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingBottom: 14, borderBottom: '1px solid #F1F5F9' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Icon.Clock size={12} />
            <span style={{ fontSize: 11, color: '#64748B' }}>Responds {user.responseTime}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            <Icon.Award size={12} />
            <span style={{ fontSize: 11, color: '#64748B' }}>{user.sessionsCompleted} swaps done</span>
          </div>
        </div>

        {/* CTAs */}
        <div style={{ display: 'flex', gap: 10, padding: '12px 0' }}>
          {/* Connect button */}
          <button
            className="btn-press"
            onClick={handleConnect}
            style={{
              flex: 1, height: 42, borderRadius: 12, border: 'none', cursor: connectState === 'pending' ? 'default' : 'pointer',
              background: connectState === 'idle' ? '#2563EB' : connectState === 'pending' ? '#10B981' : '#10B981',
              color: '#fff', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              transition: 'background 300ms ease, transform 80ms ease',
            }}
          >
            {connectState === 'idle' && <><Icon.Plus size={15} /> Connect</>}
            {connectState === 'pending' && <><Icon.Check size={15} /> Request Sent</>}
            {connectState === 'connected' && <><Icon.Check size={15} /> Connected</>}
          </button>

          {/* Message button */}
          <button
            className="btn-press"
            onClick={handleMsg}
            onMouseDown={() => setMsgPressed(true)}
            onMouseUp={() => setMsgPressed(false)}
            style={{
              flex: 1, height: 42, borderRadius: 12, border: '1.5px solid #10B981', cursor: 'pointer',
              background: msgPressed ? '#D1FAE5' : 'transparent',
              color: '#10B981', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14,
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
              transition: 'background 150ms ease',
            }}
          >
            <Icon.Message active={false} size={16} />
            Message
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── BOTTOM NAV ───────────────────────────────────────────────────────────────

function BottomNav({ active, onNavigate, msgUnread }: { active: Screen; onNavigate: (s: Screen) => void; msgUnread: number }) {
  const items = [
    { id: 'home' as Screen, label: 'Home', icon: (a: boolean) => <Icon.Home active={a} /> },
    { id: 'explore' as Screen, label: 'Explore', icon: (a: boolean) => <Icon.Search color={a ? '#2563EB' : '#94A3B8'} /> },
    { id: 'messages' as Screen, label: 'Messages', icon: (a: boolean) => <Icon.Message active={a} /> },
    { id: 'calendar' as Screen, label: 'Calendar', icon: (a: boolean) => <Icon.Calendar active={a} /> },
    { id: 'myprofile' as Screen, label: 'Profile', icon: (a: boolean) => <Icon.User active={a} /> },
  ]
  return (
    <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: '#fff', borderTop: '1px solid #F1F5F9', display: 'flex', padding: '8px 0 20px', zIndex: 100, boxShadow: '0 -4px 20px rgba(30,41,59,0.06)' }}>
      {items.map(item => {
        const isActive = active === item.id
        return (
          <button key={item.id} onClick={() => onNavigate(item.id)}
            style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', position: 'relative' }}>
            <div style={{ position: 'relative' }}>
              {item.icon(isActive)}
              {item.id === 'messages' && msgUnread > 0 && (
                <div className="badge-bounce" style={{ position: 'absolute', top: -4, right: -4, minWidth: 16, height: 16, borderRadius: 8, background: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 4px', border: '2px solid #fff' }}>
                  <span style={{ fontSize: 9, fontWeight: 700, color: '#fff' }}>{msgUnread}</span>
                </div>
              )}
            </div>
            <span style={{ fontSize: 10, fontWeight: isActive ? 600 : 400, color: isActive ? '#2563EB' : '#94A3B8', fontFamily: 'Inter, sans-serif' }}>{item.label}</span>
            {isActive && <div style={{ position: 'absolute', top: 0, width: 4, height: 4, borderRadius: '50%', background: '#2563EB' }} />}
          </button>
        )
      })}
    </div>
  )
}

// ─── SMART SEARCH BAR ─────────────────────────────────────────────────────────

function SmartSearch({ query, onChange, onFocus, onBlur, focused }: {
  query: string; onChange: (v: string) => void; onFocus: () => void; onBlur: () => void; focused: boolean
}) {
  const ref = useRef<HTMLInputElement>(null)
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ display: 'flex', alignItems: 'center', background: focused ? '#fff' : '#F1F5F9', borderRadius: 14, padding: '0 14px', height: 46, gap: 10, border: focused ? '1.5px solid #2563EB' : '1.5px solid transparent', transition: 'all 200ms ease', boxShadow: focused ? '0 0 0 3px rgba(37,99,235,0.1)' : 'none' }}>
        <Icon.Search size={18} color={focused ? '#2563EB' : '#94A3B8'} />
        <input ref={ref} value={query} onChange={e => onChange(e.target.value)} onFocus={onFocus} onBlur={onBlur}
          placeholder="Search skills or people..."
          style={{ flex: 1, background: 'none', border: 'none', outline: 'none', fontSize: 14, color: '#1E293B', fontFamily: 'Inter, sans-serif' }} />
        {query && (
          <button onClick={() => onChange('')} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'flex' }}>
            <Icon.Close />
          </button>
        )}
      </div>
    </div>
  )
}

// ─── ONBOARDING ───────────────────────────────────────────────────────────────

function OnboardingScreen({ onComplete }: { onComplete: (teach: string[], learn: string[]) => void }) {
  const [step, setStep] = useState(0)
  const [teachSkills, setTeachSkills] = useState<string[]>([])
  const [learnSkills, setLearnSkills] = useState<string[]>([])

  const toggleTeach = (s: string) => {
    setTeachSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : prev.length < 3 ? [...prev, s] : prev)
  }
  const toggleLearn = (s: string) => {
    setLearnSkills(prev => prev.includes(s) ? prev.filter(x => x !== s) : prev.length < 3 ? [...prev, s] : prev)
  }

  const steps = [
    {
      title: 'What can you\nteach others?',
      sub: 'Pick up to 3 skills you are confident teaching',
      skills: ALL_SKILLS_OFFER,
      selected: teachSkills,
      toggle: toggleTeach,
    },
    {
      title: "What do you want\nto learn?",
      sub: 'Pick up to 3 skills you want to grow in',
      skills: ALL_SKILLS_LEARN,
      selected: learnSkills,
      toggle: toggleLearn,
    },
  ]

  const current = steps[step]
  const canProceed = step === 0 ? teachSkills.length > 0 : learnSkills.length > 0

  if (step === 2) {
    // Welcome screen
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '40px 24px', textAlign: 'center' }}>
        <div style={{ width: 96, height: 96, borderRadius: '50%', background: 'linear-gradient(135deg, #2563EB, #10B981)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24, boxShadow: '0 12px 40px rgba(37,99,235,0.3)' }}>
          <span style={{ fontSize: 40 }}>🎉</span>
        </div>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 28, color: '#1E293B', margin: '0 0 12px', lineHeight: 1.2 }}>You're all set!</h1>
        <p style={{ fontSize: 15, color: '#64748B', lineHeight: 1.6, margin: '0 0 8px' }}>We found <strong style={{ color: '#2563EB' }}>47 people</strong> near you who match your skill interests.</p>
        <p style={{ fontSize: 14, color: '#94A3B8', marginBottom: 40 }}>Start swapping skills and unlock new opportunities.</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 40 }}>
          {[...teachSkills, ...learnSkills].map(s => (
            <span key={s} style={{ background: '#DBEAFE', color: '#2563EB', borderRadius: 20, padding: '6px 14px', fontSize: 13, fontWeight: 500 }}>{s}</span>
          ))}
        </div>
        <button onClick={() => onComplete(teachSkills, learnSkills)} className="btn-press"
          style={{ width: '100%', height: 54, borderRadius: 16, border: 'none', background: 'linear-gradient(135deg, #2563EB, #1D4ED8)', color: '#fff', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 16, cursor: 'pointer', boxShadow: '0 8px 24px rgba(37,99,235,0.3)' }}>
          Explore SkillSwap
        </button>
      </div>
    )
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '48px 24px 24px' }}>
        {/* Progress */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 32 }}>
          {[0, 1].map(i => (
            <div key={i} style={{ flex: 1, height: 4, borderRadius: 2, background: i <= step ? '#2563EB' : '#E2E8F0', transition: 'background 300ms ease' }} />
          ))}
        </div>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center', marginBottom: 8 }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: step === 0 ? '#DBEAFE' : '#D1FAE5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ fontSize: 18 }}>{step === 0 ? '🎓' : '🌱'}</span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 600, color: step === 0 ? '#2563EB' : '#10B981', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Step {step + 1} of 2</span>
        </div>
        <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 26, color: '#1E293B', margin: '0 0 8px', lineHeight: 1.25, whiteSpace: 'pre-line' }}>{current.title}</h2>
        <p style={{ fontSize: 14, color: '#64748B', margin: 0 }}>{current.sub} <span style={{ color: current.selected.length === 3 ? '#10B981' : '#F59E0B', fontWeight: 600 }}>({current.selected.length}/3)</span></p>
      </div>

      {/* Skill Grid */}
      <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '0 24px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, paddingBottom: 16 }}>
          {current.skills.map(skill => {
            const selected = current.selected.includes(skill)
            const disabled = !selected && current.selected.length >= 3
            return (
              <button key={skill} onClick={() => !disabled && current.toggle(skill)}
                style={{ padding: '10px 16px', borderRadius: 12, border: `1.5px solid ${selected ? '#2563EB' : '#E2E8F0'}`, background: selected ? '#2563EB' : '#fff', color: selected ? '#fff' : disabled ? '#CBD5E1' : '#1E293B', fontSize: 14, fontWeight: selected ? 600 : 400, fontFamily: 'Inter, sans-serif', cursor: disabled ? 'not-allowed' : 'pointer', transition: 'all 150ms ease', opacity: disabled ? 0.5 : 1 }}>
                {skill}
              </button>
            )
          })}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '16px 24px 32px' }}>
        <button disabled={!canProceed} onClick={() => setStep(s => s + 1)} className="btn-press"
          style={{ width: '100%', height: 54, borderRadius: 16, border: 'none', background: canProceed ? 'linear-gradient(135deg, #2563EB, #1D4ED8)' : '#E2E8F0', color: canProceed ? '#fff' : '#94A3B8', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 16, cursor: canProceed ? 'pointer' : 'not-allowed', transition: 'all 200ms ease', boxShadow: canProceed ? '0 8px 24px rgba(37,99,235,0.25)' : 'none' }}>
          {step === 0 ? 'Continue →' : 'Finish Setup →'}
        </button>
      </div>
    </div>
  )
}

// ─── HOME SCREEN ──────────────────────────────────────────────────────────────

function HomeScreen({ connectStates, onConnect, onMessage, onViewProfile, teachSkills, sessions }: {
  connectStates: Record<string, ConnectState>
  onConnect: (id: string) => void
  onMessage: (u: User) => void
  onViewProfile: (u: User) => void
  teachSkills: string[]
  sessions: CalendarSession[]
}) {
  const [searchQuery, setSearchQuery] = useState('')
  const [searchFocused, setSearchFocused] = useState(false)
  const [activeCategory, setActiveCategory] = useState('All')

  const categories = ['All', 'Design', 'Tech', 'Creative', 'Language', 'Wellness']

  const filtered = USERS.filter(u =>
    u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    u.skillsOffered.some(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '52px 20px 16px', background: '#fff', borderBottom: '1px solid #F1F5F9' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <p style={{ fontFamily: 'Inter, sans-serif', fontSize: 13, color: '#94A3B8', margin: '0 0 2px' }}>Welcome back 👋</p>
            <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: '#1E293B', margin: 0 }}>Your Dashboard</h1>
          </div>
          <div style={{ position: 'relative' }}>
            <div style={{ width: 42, height: 42, borderRadius: 12, background: '#F8FAFC', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <Icon.Bell hasDot />
            </div>
          </div>
        </div>
      </div>

      {/* Feed */}
      <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 100px', background: '#F8FAFC' }}>
        {/* Upcoming Sessions */}
        {sessions.length > 0 && (
          <div style={{ marginBottom: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>Upcoming Sessions</p>
            </div>
            <div style={{ display: 'flex', gap: 12, overflowX: 'auto' }}>
              {sessions.slice(0, 3).map(session => (
                <div key={session.id} style={{ minWidth: 260, background: '#fff', borderRadius: 16, padding: '14px', boxShadow: '0 2px 8px rgba(30,41,59,0.06)', display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, background: session.type === 'teach' ? '#DBEAFE' : '#D1FAE5', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 16, fontWeight: 700, color: session.type === 'teach' ? '#2563EB' : '#10B981' }}>{session.date}</span>
                    <span style={{ fontSize: 9, color: session.type === 'teach' ? '#2563EB' : '#10B981' }}>JUL</span>
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, color: '#1E293B', margin: '0 0 2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{session.skill}</p>
                    <p style={{ fontSize: 12, color: '#64748B', margin: '0 0 3px' }}>with {session.user.name}</p>
                    <p style={{ fontSize: 11, color: '#94A3B8', margin: 0, display: 'flex', alignItems: 'center', gap: 4 }}><Icon.Clock size={10} />{session.time}</p>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: session.type === 'teach' ? '#2563EB' : '#10B981', background: session.type === 'teach' ? '#DBEAFE' : '#D1FAE5', padding: '3px 8px', borderRadius: 20, textTransform: 'uppercase' }}>{session.type === 'teach' ? 'Teach' : 'Learn'}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Stats banner */}
        {!searchQuery && (
          <div style={{ background: 'linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%)', borderRadius: 16, padding: '16px 18px', marginBottom: 16, display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 8px 24px rgba(37,99,235,0.25)' }}>
            <div>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 12, margin: '0 0 4px', fontFamily: 'Inter' }}>Matched for your skills</p>
              <p style={{ color: '#fff', fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 20, margin: 0 }}>47 users nearby</p>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end', marginBottom: 6 }}>
                {teachSkills.slice(0, 2).map(s => (
                  <span key={s} style={{ background: 'rgba(255,255,255,0.2)', borderRadius: 20, padding: '3px 8px', fontSize: 11, color: '#fff' }}>{s}</span>
                ))}
              </div>
              <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: 11 }}>
                <Icon.Lightning /> Active now: 12
              </span>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div style={{ marginBottom: 16 }}>
          <SmartSearch query={searchQuery} onChange={setSearchQuery} onFocus={() => setSearchFocused(true)} onBlur={() => setTimeout(() => setSearchFocused(false), 200)} focused={searchFocused} />
        </div>

        {/* Search suggestions */}
        {searchFocused && !searchQuery && (
          <div className="slide-up" style={{ marginBottom: 16, background: '#fff', borderRadius: 14, boxShadow: '0 8px 32px rgba(30,41,59,0.12)', border: '1px solid #F1F5F9', overflow: 'hidden', zIndex: 50, position: 'relative' }}>
            <p style={{ padding: '12px 16px 8px', fontSize: 11, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em', margin: 0 }}>🔥 Trending Now</p>
            {TRENDING_SEARCH.map(s => (
              <button key={s.query} onClick={() => { setSearchQuery(s.query); setSearchFocused(false) }}
                style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                <span style={{ fontSize: 20 }}>{s.icon}</span>
                <div style={{ flex: 1 }}>
                  <span style={{ fontSize: 14, fontWeight: 500, color: '#1E293B', display: 'block' }}>{s.query}</span>
                  <span style={{ fontSize: 12, color: '#94A3B8' }}>{s.category} · {s.count}</span>
                </div>
                <span style={{ fontSize: 12, color: '#2563EB', fontWeight: 600 }}>→</span>
              </button>
            ))}
          </div>
        )}

        <p style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {searchQuery ? `${filtered.length} results for "${searchQuery}"` : 'Recommended for You'}
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(user => (
            <ProfileCard key={user.id} user={user}
              connectState={connectStates[user.id] || 'idle'}
              onConnect={() => onConnect(user.id)}
              onMessage={() => onMessage(user)}
              onViewProfile={onViewProfile}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── EXPLORE SCREEN ───────────────────────────────────────────────────────────

function ExploreScreen({ connectStates, onConnect, onMessage, onViewProfile }: {
  connectStates: Record<string, ConnectState>
  onConnect: (id: string) => void
  onMessage: (u: User) => void
  onViewProfile: (u: User) => void
}) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)

  const [minRating, setMinRating] = useState(0)
  const [maxDist, setMaxDist] = useState(10)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedDays, setSelectedDays] = useState<string[]>([])
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

  const categories = [
    { name: 'Design', icon: '🎨', color: '#2563EB' },
    { name: 'Tech', icon: '💻', color: '#10B981' },
    { name: 'Creative', icon: '✨', color: '#F59E0B' },
    { name: 'Language', icon: '🗣️', color: '#EF4444' },
    { name: 'Wellness', icon: '🧘', color: '#8B5CF6' },
    { name: 'Music', icon: '🎵', color: '#EC4899' },
  ]

  const filtered = USERS.filter(u => {
    const q = query.toLowerCase()
    const matchQ = !q || u.name.toLowerCase().includes(q) || u.skillsOffered.some(s => s.name.toLowerCase().includes(q)) || u.skillsWanted.some(s => s.toLowerCase().includes(q))
    const matchR = u.rating >= minRating
    const dist = parseFloat(u.distance) || 0
    const matchD = dist <= maxDist
    const matchDays = selectedDays.length === 0 || selectedDays.some(d => u.availability.includes(d))
    const matchCat = !selectedCategory || u.skillsOffered.some(s => s.name.toLowerCase().includes(selectedCategory.toLowerCase())) || u.skillsWanted.some(s => s.toLowerCase().includes(selectedCategory.toLowerCase()))
    return matchQ && matchR && matchD && matchDays && matchCat
  })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Header */}
      <div style={{ padding: '52px 20px 16px', background: '#fff', borderBottom: '1px solid #F1F5F9' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, marginBottom: 14 }}>
          <div>
            <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: '#1E293B', margin: '0 0 4px' }}>Discover Skills</h1>
            <p style={{ fontSize: 13, color: '#94A3B8', margin: 0 }}>Browse categories, featured swappers, and filtered matches</p>
          </div>
          <button onClick={() => setShowFilters(p => !p)} className="btn-press"
            style={{ width: 46, height: 46, borderRadius: 14, border: `1.5px solid ${showFilters ? '#2563EB' : '#E2E8F0'}`, background: showFilters ? '#DBEAFE' : '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
            <Icon.Filter />
          </button>
        </div>
        <SmartSearch query={query} onChange={setQuery} onFocus={() => setFocused(true)} onBlur={() => setTimeout(() => setFocused(false), 200)} focused={focused} />

        {/* Suggestions */}
        {focused && !query && (
          <div className="slide-up" style={{ marginTop: 8, background: '#fff', borderRadius: 14, boxShadow: '0 8px 32px rgba(30,41,59,0.12)', border: '1px solid #F1F5F9', zIndex: 50, position: 'relative' }}>
            {TRENDING_SEARCH.map(s => (
              <button key={s.query} onClick={() => { setQuery(s.query); setFocused(false) }}
                style={{ width: '100%', padding: '10px 16px', display: 'flex', alignItems: 'center', gap: 12, background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}>
                <span style={{ fontSize: 18 }}>{s.icon}</span>
                <span style={{ fontSize: 14, fontWeight: 500, color: '#1E293B', flex: 1 }}>{s.query}</span>
                <span style={{ fontSize: 11, color: '#94A3B8' }}>{s.count}</span>
              </button>
            ))}
          </div>
        )}

        {/* Filter Panel */}
        {showFilters && (
          <div className="slide-up" style={{ marginTop: 12, background: '#F8FAFC', borderRadius: 14, padding: '16px', border: '1px solid #E2E8F0' }}>
            <div style={{ marginBottom: 14 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Min Rating</p>
              <div style={{ display: 'flex', gap: 6 }}>
                {[0, 4, 4.5, 4.8].map(r => (
                  <button key={r} onClick={() => setMinRating(r)}
                    style={{ padding: '6px 12px', borderRadius: 20, border: `1.5px solid ${minRating === r ? '#F59E0B' : '#E2E8F0'}`, background: minRating === r ? '#FEF3C7' : '#fff', color: minRating === r ? '#92400E' : '#64748B', fontSize: 12, cursor: 'pointer', fontWeight: minRating === r ? 600 : 400 }}>
                    {r === 0 ? 'Any' : `${r}+ ⭐`}
                  </button>
                ))}
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Distance: {maxDist === 10 ? 'Any' : `< ${maxDist}km`}</p>
              <input type="range" min="1" max="10" value={maxDist} onChange={e => setMaxDist(Number(e.target.value))}
                style={{ width: '100%', accentColor: '#2563EB' }} />
            </div>
            <div>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#64748B', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Available Days</p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {days.map(d => (
                  <button key={d} onClick={() => setSelectedDays(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d])}
                    style={{ padding: '6px 12px', borderRadius: 20, border: `1.5px solid ${selectedDays.includes(d) ? '#10B981' : '#E2E8F0'}`, background: selectedDays.includes(d) ? '#D1FAE5' : '#fff', color: selectedDays.includes(d) ? '#065F46' : '#64748B', fontSize: 12, cursor: 'pointer', fontWeight: selectedDays.includes(d) ? 600 : 400 }}>
                    {d}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results */}
      <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', padding: '12px 20px 100px', background: '#F8FAFC' }}>
        <div style={{ marginBottom: 20 }}>
          <p style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Browse by Category</p>
          <div className="hide-scrollbar" style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
            {categories.map(cat => (
              <button key={cat.name} onClick={() => setSelectedCategory(selectedCategory === cat.name ? null : cat.name)} className="btn-press"
                style={{ minWidth: 88, padding: '12px 14px', borderRadius: 16, border: `1.5px solid ${selectedCategory === cat.name ? cat.color : '#E2E8F0'}`, background: selectedCategory === cat.name ? `${cat.color}14` : '#fff', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4, cursor: 'pointer' }}>
                <span style={{ fontSize: 22 }}>{cat.icon}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: selectedCategory === cat.name ? cat.color : '#64748B' }}>{cat.name}</span>
              </button>
            ))}
          </div>
        </div>

        {!query && !selectedCategory && (
          <div style={{ marginBottom: 20 }}>
            <p style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Featured Swappers</p>
            <div className="hide-scrollbar" style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
              {USERS.slice(0, 3).map(user => (
                <button key={user.id} onClick={() => onViewProfile(user)}
                  style={{ minWidth: 180, background: '#fff', borderRadius: 18, padding: '14px', border: 'none', boxShadow: '0 2px 10px rgba(30,41,59,0.06)', cursor: 'pointer', textAlign: 'left' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 52, height: 52, borderRadius: 14, overflow: 'hidden', flexShrink: 0 }}>
                      <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ minWidth: 0 }}>
                      <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13, color: '#1E293B', margin: '0 0 2px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user.name}</p>
                      <p style={{ fontSize: 11, color: '#94A3B8', margin: 0 }}>{user.matchScore}% match</p>
                    </div>
                  </div>
                  <p style={{ fontSize: 12, color: '#64748B', margin: '0 0 8px', lineHeight: 1.4 }}>{user.skillsOffered[0]?.name} · {user.skillsOffered[1]?.name}</p>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    {user.skillsWanted.slice(0, 2).map(skill => (
                      <span key={skill} style={{ background: '#F1F5F9', color: '#475569', borderRadius: 20, padding: '3px 8px', fontSize: 10, fontWeight: 500 }}>{skill}</span>
                    ))}
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        <p style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          {filtered.length} {filtered.length === 1 ? 'result' : 'results'} found
        </p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {filtered.map(user => (
            <ProfileCard key={user.id} user={user}
              connectState={connectStates[user.id] || 'idle'}
              onConnect={() => onConnect(user.id)}
              onMessage={() => onMessage(user)}
              onViewProfile={onViewProfile}
            />
          ))}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 0' }}>
              <div style={{ fontSize: 48, marginBottom: 12 }}>🔍</div>
              <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, color: '#1E293B', marginBottom: 8 }}>No results found</p>
              <p style={{ fontSize: 14, color: '#94A3B8' }}>Try adjusting your filters or search term</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── MESSAGES SCREEN ──────────────────────────────────────────────────────────

function MessagesScreen({ onOpenChat }: { onOpenChat: (c: Conversation) => void }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '52px 20px 16px', background: '#fff', borderBottom: '1px solid #F1F5F9' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: '#1E293B', margin: 0 }}>Messages</h1>
        <p style={{ fontSize: 13, color: '#94A3B8', margin: '4px 0 0' }}>{MESSAGES_DATA.filter(m => m.unread > 0).length} unread conversations</p>
      </div>

      <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', background: '#F8FAFC', paddingBottom: 100 }}>
        {/* Active swaps */}
        <div style={{ padding: '14px 20px 8px' }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>Active Swaps</p>
          <div className="hide-scrollbar" style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
            {CONVERSATIONS_DATA.filter(m => m.isSwapActive).map(c => (
              <button key={c.id} onClick={() => onOpenChat(c)}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, background: 'none', border: 'none', cursor: 'pointer', minWidth: 64 }}>
                <div style={{ position: 'relative' }}>
                  <div style={{ width: 56, height: 56, borderRadius: '50%', overflow: 'hidden', border: '2.5px solid #2563EB' }}>
                    <img src={c.user.avatar} alt={c.user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </div>
                  {c.user.isOnline && <div style={{ position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, background: '#10B981', borderRadius: '50%', border: '2px solid #F8FAFC' }} />}
                  {c.unread > 0 && (
                    <div style={{ position: 'absolute', top: 0, right: 0, minWidth: 18, height: 18, borderRadius: 9, background: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid #F8FAFC' }}>
                      <span style={{ fontSize: 9, fontWeight: 700, color: '#fff' }}>{c.unread}</span>
                    </div>
                  )}
                </div>
                <span style={{ fontSize: 11, color: '#1E293B', fontWeight: 500, maxWidth: 60, textAlign: 'center', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.user.name.split(' ')[0]}</span>
              </button>
            ))}
          </div>
        </div>

        {/* All conversations */}
        <div style={{ padding: '8px 0' }}>
          <p style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', margin: '0 20px 8px' }}>All Conversations</p>
          {CONVERSATIONS_DATA.map(c => (
            <button key={c.id} onClick={() => onOpenChat(c)}
              style={{ width: '100%', padding: '14px 20px', display: 'flex', alignItems: 'center', gap: 14, background: c.unread > 0 ? '#fff' : 'transparent', border: 'none', cursor: 'pointer', textAlign: 'left', borderBottom: '1px solid #F1F5F9' }}>
              <div style={{ position: 'relative', flexShrink: 0 }}>
                <div style={{ width: 52, height: 52, borderRadius: '50%', overflow: 'hidden' }}>
                  <img src={c.user.avatar} alt={c.user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                {c.user.isOnline && <div style={{ position: 'absolute', bottom: 1, right: 1, width: 12, height: 12, background: '#10B981', borderRadius: '50%', border: '2px solid #fff' }} />}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                  <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: c.unread > 0 ? 600 : 500, fontSize: 14, color: '#1E293B' }}>{c.user.name}</span>
                  <span style={{ fontSize: 11, color: '#94A3B8' }}>{c.lastMessageTime}</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  {c.isSwapActive && <span style={{ background: '#DBEAFE', color: '#2563EB', borderRadius: 4, padding: '1px 5px', fontSize: 9, fontWeight: 700, textTransform: 'uppercase', flexShrink: 0 }}>SWAP</span>}
                  <p style={{ fontSize: 13, color: c.unread > 0 ? '#1E293B' : '#94A3B8', fontWeight: c.unread > 0 ? 500 : 400, margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.lastMessage}</p>
                </div>
              </div>
              {c.unread > 0 && (
                <div style={{ minWidth: 20, height: 20, borderRadius: 10, background: '#F59E0B', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#fff' }}>{c.unread}</span>
                </div>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── CHAT SCREEN ──────────────────────────────────────────────────────────────

function ChatScreen({ conversation, onBack, onSendMessage }: { 
  conversation: Conversation; 
  onBack: () => void; 
  onSendMessage: (text: string) => void;
}) {
  const [messageText, setMessageText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = () => {
    if (messageText.trim()) {
      onSendMessage(messageText);
      setMessageText('');
      setTimeout(scrollToBottom, 100);
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: true });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: '#F8FAFC' }}>
      {/* Header */}
      <div style={{ 
        padding: '52px 20px 12px', 
        background: '#fff', 
        borderBottom: '1px solid #F1F5F9',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
      }}>
        <button onClick={onBack} className="btn-press"
          style={{ 
            width: 36, height: 36, borderRadius: 10, 
            border: '1px solid #E2E8F0', background: '#F8FAFC',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer',
          }}>
          <Icon.ArrowLeft />
        </button>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1 }}>
          <div style={{ position: 'relative' }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', overflow: 'hidden' }}>
              <img src={conversation.user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            {conversation.user.isOnline && (
              <div style={{ 
                position: 'absolute', bottom: -1, right: -1, 
                width: 12, height: 12, background: '#10B981', 
                borderRadius: '50%', border: '2px solid #fff' 
              }} />
            )}
          </div>
          <div style={{ flex: 1 }}>
            <h2 style={{ 
              fontFamily: 'Poppins, sans-serif', 
              fontWeight: 600, fontSize: 15, 
              color: '#1E293B', margin: 0,
              lineHeight: 1.2,
            }}>
              {conversation.user.name}
            </h2>
            <p style={{ 
              fontSize: 12, color: conversation.user.isOnline ? '#10B981' : '#94A3B8', 
              margin: 0, lineHeight: 1.3,
            }}>
              {conversation.user.isOnline ? 'Online' : 'Offline'}
            </p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div 
        className="hide-scrollbar" 
        style={{ 
          flex: 1, 
          overflowY: 'auto', 
          padding: '16px 20px',
          display: 'flex',
          flexDirection: 'column',
          gap: 12,
        }}
      >
        {conversation.messages.map((msg, idx) => {
          const isOwn = msg.senderId === 'me';
          return (
            <div 
              key={msg.id} 
              className="slide-up"
              style={{ 
                display: 'flex', 
                justifyContent: isOwn ? 'flex-end' : 'flex-start',
                animationDelay: `${idx * 50}ms`,
              }}
            >
              <div style={{ 
                maxWidth: '75%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: isOwn ? 'flex-end' : 'flex-start',
                gap: 4,
              }}>
                {!isOwn && idx > 0 && conversation.messages[idx-1].senderId === 'me' && (
                  <div style={{ marginTop: 4 }}>
                    <div style={{ width: 28, height: 28, borderRadius: '50%', overflow: 'hidden' }}>
                      <img src={conversation.user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </div>
                )}
                <div style={{ 
                  padding: '10px 14px', 
                  borderRadius: isOwn ? '18px 18px 4px 18px' : '18px 18px 18px 4px', 
                  background: isOwn ? '#2563EB' : '#fff',
                  color: isOwn ? '#fff' : '#1E293B',
                  fontSize: 14,
                  lineHeight: 1.5,
                  boxShadow: isOwn ? '0 4px 12px rgba(37, 99, 235, 0.25)' : '0 2px 8px rgba(30, 41, 59, 0.06)',
                }}>
                  {msg.text}
                </div>
                <span style={{ 
                  fontSize: 11, 
                  color: '#94A3B8',
                  padding: '0 4px',
                }}>
                  {formatTime(msg.timestamp)}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div style={{ 
        padding: '12px 20px 20px', 
        background: '#fff', 
        borderTop: '1px solid #F1F5F9',
        display: 'flex',
        gap: 10,
        alignItems: 'flex-end',
      }}>
        <div style={{ 
          flex: 1, 
          background: '#F8FAFC',
          borderRadius: 24,
          border: '1px solid #E2E8F0',
          padding: '10px 16px',
          display: 'flex',
          alignItems: 'flex-end',
          gap: 8,
        }}>
          <textarea
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type a message..."
            style={{ 
              flex: 1, 
              border: 'none', 
              background: 'transparent',
              outline: 'none',
              fontSize: 14,
              color: '#1E293B',
              resize: 'none',
              maxHeight: 120,
              lineHeight: 1.5,
              fontFamily: 'Inter, sans-serif',
            }}
            rows={1}
          />
        </div>
        <button 
          onClick={handleSend}
          disabled={!messageText.trim()}
          className="btn-press"
          style={{ 
            width: 48, height: 48, 
            borderRadius: '50%', 
            border: 'none', 
            background: messageText.trim() ? 'linear-gradient(135deg, #2563EB, #1D4ED8)' : '#E2E8F0',
            color: messageText.trim() ? '#fff' : '#94A3B8',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: messageText.trim() ? 'pointer' : 'not-allowed',
            boxShadow: messageText.trim() ? '0 4px 12px rgba(37, 99, 235, 0.3)' : 'none',
          }}
        >
          <Icon.Send size={20} />
        </button>
      </div>
    </div>
  );
}

// ─── CALENDAR SCREEN ──────────────────────────────────────────────────────────

function CalendarScreen({ sessions, onAddSession }: { 
  sessions: CalendarSession[], 
  onAddSession: (session: CalendarSession) => void 
}) {
  const [selectedDate, setSelectedDate] = useState<number | null>(22)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [newSession, setNewSession] = useState<Partial<CalendarSession>>({
    date: selectedDate || 22,
    month: 'Jul',
    type: 'learn',
    time: '10:00 – 11:30',
  })
  const daysOfWeek = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
  const calDates = Array.from({ length: 31 }, (_, i) => i + 1)
  const sessionDates = sessions.map(s => s.date)

  const selectedSessions = selectedDate ? sessions.filter(s => s.date === selectedDate) : []

  const handleSchedule = () => {
    if (newSession.user && newSession.skill) {
      onAddSession({
        ...newSession,
        id: Date.now().toString(),
      } as CalendarSession)
      setShowScheduleModal(false)
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: '52px 20px 20px', background: '#fff', borderBottom: '1px solid #F1F5F9' }}>
        <h1 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: '#1E293B', margin: '0 0 4px' }}>Schedule</h1>
        <p style={{ fontSize: 13, color: '#94A3B8', margin: '0 0 20px' }}>July 2026</p>

        {/* Day labels */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 0, marginBottom: 8 }}>
          {daysOfWeek.map((d, i) => (
            <div key={i} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600, color: '#94A3B8', padding: '4px 0' }}>{d}</div>
          ))}
        </div>

        {/* Calendar grid — July 2026 starts on Wednesday (offset 3) */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
          {Array.from({ length: 3 }, (_, i) => <div key={`e${i}`} />)}
          {calDates.map(d => {
            const hasSession = sessionDates.includes(d)
            const isSelected = d === selectedDate
            const isPast = d < 21
            return (
              <button key={d} onClick={() => setSelectedDate(d)}
                style={{ aspectRatio: '1', borderRadius: 10, border: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: isPast ? 'default' : 'pointer', background: isSelected ? '#2563EB' : isPast ? 'transparent' : hasSession ? '#DBEAFE' : 'transparent', opacity: isPast ? 0.35 : 1, position: 'relative', gap: 2 }}>
                <span style={{ fontSize: 13, fontWeight: isSelected ? 700 : d === 21 ? 600 : 400, color: isSelected ? '#fff' : d === 21 ? '#2563EB' : '#1E293B' }}>{d}</span>
                {hasSession && !isSelected && <div style={{ width: 4, height: 4, borderRadius: '50%', background: '#2563EB' }} />}
                {isSelected && hasSession && <div style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.7)' }} />}
              </button>
            )
          })}
        </div>
      </div>

      {/* Sessions for selected date */}
      <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', background: '#F8FAFC', padding: '16px 20px 100px' }}>
        <p style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 12 }}>
          {selectedDate ? `Sessions on July ${selectedDate}` : 'Select a date'}
        </p>

        {selectedSessions.length > 0 ? (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {selectedSessions.map(session => (
              <div key={session.id} style={{ background: '#fff', borderRadius: 16, padding: '16px', display: 'flex', alignItems: 'center', gap: 14, boxShadow: '0 2px 8px rgba(30,41,59,0.06)' }}>
                <div style={{ width: 4, height: 56, borderRadius: 2, background: session.type === 'teach' ? '#2563EB' : '#10B981', flexShrink: 0 }} />
                <div style={{ width: 46, height: 46, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                  <img src={session.user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, color: '#1E293B', margin: '0 0 3px' }}>{session.skill}</p>
                  <p style={{ fontSize: 12, color: '#64748B', margin: '0 0 4px' }}>with {session.user.name}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <Icon.Clock size={12} />
                    <span style={{ fontSize: 12, color: '#94A3B8' }}>{session.time}</span>
                    <span style={{ padding: '2px 8px', borderRadius: 20, background: session.type === 'teach' ? '#DBEAFE' : '#D1FAE5', color: session.type === 'teach' ? '#2563EB' : '#10B981', fontSize: 10, fontWeight: 700, textTransform: 'uppercase' }}>{session.type === 'teach' ? 'Teaching' : 'Learning'}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div style={{ textAlign: 'center', padding: '48px 0' }}>
            <div style={{ fontSize: 40, marginBottom: 12 }}>📅</div>
            <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, color: '#1E293B', marginBottom: 6 }}>No sessions scheduled</p>
            <p style={{ fontSize: 13, color: '#94A3B8' }}>Connect with someone to schedule a swap</p>
          </div>
        )}

        {/* Upcoming sessions summary */}
        <p style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: 24, marginBottom: 12 }}>All Upcoming Sessions</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {sessions.sort((a, b) => a.date - b.date).map(s => (
            <button key={s.id} onClick={() => setSelectedDate(s.date)}
              style={{ background: '#fff', borderRadius: 14, padding: '12px 14px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 1px 6px rgba(30,41,59,0.05)', border: `1.5px solid ${selectedDate === s.date ? '#2563EB' : 'transparent'}`, cursor: 'pointer', textAlign: 'left' }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: s.type === 'teach' ? '#DBEAFE' : '#D1FAE5', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: s.type === 'teach' ? '#2563EB' : '#10B981', lineHeight: 1 }}>{s.date}</span>
                <span style={{ fontSize: 8, color: s.type === 'teach' ? '#2563EB' : '#10B981', textTransform: 'uppercase' }}>JUL</span>
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13, color: '#1E293B', margin: '0 0 2px' }}>{s.skill}</p>
                <p style={{ fontSize: 11, color: '#94A3B8', margin: 0 }}>{s.time} · {s.user.name.split(' ')[0]}</p>
              </div>
              <span style={{ fontSize: 11, fontWeight: 600, color: s.type === 'teach' ? '#2563EB' : '#10B981', background: s.type === 'teach' ? '#DBEAFE' : '#D1FAE5', padding: '3px 8px', borderRadius: 20 }}>{s.type === 'teach' ? '↑ Teach' : '↓ Learn'}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

// ─── MY PROFILE SCREEN ────────────────────────────────────────────────────────

function MyProfileScreen({ teachSkills, learnSkills: _learnSkills, onLogout }: { teachSkills: string[]; learnSkills: string[]; onLogout: () => void }) {
  const learnSkills = _learnSkills
  const myUser = {
    name: 'You', avatar: 'https://images.unsplash.com/photo-1544723795-3fb6469f5b39?w=200&h=200&fit=crop&auto=format',
    bio: 'Building my skill portfolio one swap at a time. Open to connecting with passionate learners.', sessionsCompleted: 3, rating: 5.0, reviewCount: 3
  }

  const stats = [
    { label: 'Swaps Done', value: myUser.sessionsCompleted, color: '#2563EB' },
    { label: 'Rating', value: '5.0 ⭐', color: '#F59E0B' },
    { label: 'Connections', value: 8, color: '#10B981' },
  ]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', paddingBottom: 20 }}>
        {/* Cover */}
        <div style={{ height: 140, marginTop: 0, background: 'linear-gradient(135deg, #2563EB, #10B981)', position: 'relative' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'radial-gradient(circle at 70% 30%, rgba(255,255,255,0.15) 0%, transparent 60%)' }} />
        </div>

        <div style={{ padding: '0 20px' }}>
          {/* Avatar */}
          <div style={{ marginTop: -40, marginBottom: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ width: 80, height: 80, borderRadius: '50%', border: '4px solid #fff', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.12)' }}>
              <img src={myUser.avatar} alt="You" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <button style={{ height: 36, padding: '0 16px', borderRadius: 10, border: '1.5px solid #E2E8F0', background: '#fff', color: '#1E293B', fontSize: 13, fontWeight: 500, cursor: 'pointer', fontFamily: 'Inter, sans-serif' }}>
              Edit Profile
            </button>
          </div>

          {/* Name */}
          <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: '#1E293B', margin: '0 0 4px' }}>Your Profile</h2>
          <p style={{ fontSize: 14, color: '#64748B', margin: '0 0 14px', lineHeight: 1.5 }}>{myUser.bio}</p>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: 12, marginBottom: 20 }}>
            {stats.map(stat => (
              <div key={stat.label} style={{ flex: 1, background: '#fff', borderRadius: 14, padding: '12px', textAlign: 'center', boxShadow: '0 2px 8px rgba(30,41,59,0.06)' }}>
                <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 18, color: stat.color, margin: '0 0 2px' }}>{stat.value}</p>
                <p style={{ fontSize: 11, color: '#94A3B8', margin: 0 }}>{stat.label}</p>
              </div>
            ))}
          </div>

          {/* Skills Offered */}
          <div style={{ background: '#fff', borderRadius: 16, padding: '16px', marginBottom: 14, boxShadow: '0 2px 8px rgba(30,41,59,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: '#DBEAFE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon.BookOpen />
              </div>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 15, color: '#1E293B' }}>Skills I Teach</span>
            </div>
            {teachSkills.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {teachSkills.map(s => (
                  <span key={s} style={{ background: '#DBEAFE', color: '#1D4ED8', borderRadius: 20, padding: '6px 14px', fontSize: 13, fontWeight: 500 }}>{s}</span>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 13, color: '#94A3B8' }}>No skills added yet</p>
            )}
          </div>

          {/* Skills Wanted */}
          <div style={{ background: '#fff', borderRadius: 16, padding: '16px', marginBottom: 14, boxShadow: '0 2px 8px rgba(30,41,59,0.06)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
              <div style={{ width: 28, height: 28, borderRadius: 8, background: '#D1FAE5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon.Zap size={14} color="#10B981" />
              </div>
              <span style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 15, color: '#1E293B' }}>Skills I Want to Learn</span>
            </div>
            {learnSkills.length > 0 ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                {learnSkills.map(s => (
                  <span key={s} style={{ background: '#D1FAE5', color: '#065F46', borderRadius: 20, padding: '6px 14px', fontSize: 13, fontWeight: 500 }}>{s}</span>
                ))}
              </div>
            ) : (
              <p style={{ fontSize: 13, color: '#94A3B8' }}>No skills added yet</p>
            )}
          </div>

          {/* Match score widget */}
          <div style={{ background: 'linear-gradient(135deg, #1E293B, #334155)', borderRadius: 16, padding: '18px', boxShadow: '0 4px 20px rgba(30,41,59,0.2)', marginBottom: 16 }}>
            <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 15, color: '#fff', margin: '0 0 14px' }}>Your Skill Match Overview</p>
            <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
              <MatchRing score={89} size={64} />
              <div>
                <p style={{ color: '#fff', fontWeight: 600, fontSize: 16, margin: '0 0 4px', fontFamily: 'Poppins, sans-serif' }}>89% avg match</p>
                <p style={{ color: '#94A3B8', fontSize: 12, margin: 0 }}>with 47 users nearby</p>
                <p style={{ color: '#10B981', fontSize: 12, margin: '4px 0 0', fontWeight: 500 }}>↑ 12% this week</p>
              </div>
            </div>
          </div>

          {/* Logout button */}
          <button onClick={onLogout} className="btn-press" style={{ width: '100%', height: 50, borderRadius: 14, border: '1.5px solid #EF4444', background: 'transparent', color: '#EF4444', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            🚪 Log Out
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── USER PROFILE FULL VIEW ───────────────────────────────────────────────────

function UserProfileScreen({ user, connectState, onConnect, onMessage, onBack }: {
  user: User
  connectState: ConnectState
  onConnect: () => void
  onMessage: () => void
  onBack: () => void
}) {
  const [activeTab, setActiveTab] = useState<'about' | 'portfolio' | 'reviews'>('about')
  const tabs = ['about', 'portfolio', 'reviews'] as const

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div className="hide-scrollbar" style={{ flex: 1, overflowY: 'auto', paddingBottom: 20 }}>
        {/* Cover photo */}
        <div style={{ height: 180, marginTop: 44, position: 'relative', background: '#E2E8F0' }}>
          <img src={user.coverPhoto} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0.2) 0%, rgba(0,0,0,0.5) 100%)' }} />

          {/* Back button */}
          <button onClick={onBack} className="btn-press"
            style={{ position: 'absolute', top: 52, left: 16, width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer' }}>
            <Icon.ArrowLeft />
          </button>

          {/* Share */}
          <button className="btn-press"
            style={{ position: 'absolute', top: 52, right: 16, width: 38, height: 38, borderRadius: 12, background: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', cursor: 'pointer' }}>
            <Icon.Share />
          </button>
        </div>

        <div style={{ padding: '0 20px 20px', background: '#fff', borderBottom: '1px solid #F1F5F9' }}>
          {/* Avatar + Match */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: -32 }}>
            <div style={{ position: 'relative' }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', border: '4px solid #fff', overflow: 'hidden', boxShadow: '0 4px 16px rgba(0,0,0,0.15)' }}>
                <img src={user.avatar} alt={user.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              {user.isOnline && <div style={{ position: 'absolute', bottom: 4, right: 4, width: 14, height: 14, background: '#10B981', borderRadius: '50%', border: '3px solid #fff' }} />}
            </div>
            <MatchRing score={user.matchScore} size={60} />
          </div>

          {/* Info */}
          <div style={{ marginTop: 12, marginBottom: 16 }}>
            <h2 style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 22, color: '#1E293B', margin: '0 0 3px' }}>{user.name}</h2>
            <p style={{ fontSize: 13, color: '#64748B', margin: '0 0 8px' }}>{user.jobTitle}</p>
            <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icon.Location size={13} />
                <span style={{ fontSize: 12, color: '#64748B' }}>{user.location} · {user.distance}</span>
              </div>
              <StarRating rating={user.rating} count={user.reviewCount} />
              <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                <Icon.Clock size={13} />
                <span style={{ fontSize: 12, color: '#64748B' }}>Responds {user.responseTime}</span>
              </div>
            </div>
          </div>

          {/* Skills Offered */}
          <div style={{ marginBottom: 12 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Teaches</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {user.skillsOffered.map(s => <SkillBadge key={s.name} skill={s} />)}
            </div>
          </div>

          {/* Skills Wanted */}
          <div style={{ marginBottom: 16 }}>
            <p style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', marginBottom: 8, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Wants to Learn</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {user.skillsWanted.map(s => <SimpleSkillTag key={s} name={s} />)}
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 18 }}>
            {[
              { label: 'Swaps Done', value: user.sessionsCompleted, icon: '🔄' },
              { label: 'Reviews', value: user.reviewCount, icon: '⭐' },
              { label: 'Availability', value: user.availability.length + 'd/wk', icon: '📅' },
            ].map(s => (
              <div key={s.label} style={{ flex: 1, background: '#F8FAFC', borderRadius: 12, padding: '10px', textAlign: 'center' }}>
                <p style={{ fontSize: 16, margin: '0 0 2px' }}>{s.icon}</p>
                <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 700, fontSize: 16, color: '#1E293B', margin: '0 0 2px' }}>{s.value}</p>
                <p style={{ fontSize: 10, color: '#94A3B8', margin: 0 }}>{s.label}</p>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={onConnect} className="btn-press"
              style={{ flex: 1, height: 50, borderRadius: 14, border: 'none', cursor: connectState === 'pending' ? 'default' : 'pointer', background: connectState === 'idle' ? 'linear-gradient(135deg, #2563EB, #1D4ED8)' : '#10B981', color: '#fff', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 6px 20px rgba(37,99,235,0.25)', transition: 'background 300ms ease' }}>
              {connectState === 'idle' && <><Icon.Plus size={16} /> Connect</>}
              {connectState === 'pending' && <><Icon.Check size={16} /> Request Sent</>}
              {connectState === 'connected' && <><Icon.Check size={16} /> Connected</>}
            </button>
            <button onClick={onMessage} className="btn-press"
              style={{ flex: 1, height: 50, borderRadius: 14, border: '1.5px solid #10B981', background: 'transparent', color: '#10B981', fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 15, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer' }}>
              <Icon.Message size={16} /> Message
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ background: '#fff', borderBottom: '1px solid #F1F5F9', display: 'flex', padding: '0 20px' }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)}
              style={{ flex: 1, padding: '14px 0', border: 'none', background: 'none', cursor: 'pointer', fontFamily: 'Poppins, sans-serif', fontWeight: activeTab === tab ? 600 : 400, fontSize: 14, color: activeTab === tab ? '#2563EB' : '#94A3B8', borderBottom: `2px solid ${activeTab === tab ? '#2563EB' : 'transparent'}`, transition: 'all 150ms ease', textTransform: 'capitalize' }}>
              {tab}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ padding: '20px 20px 40px', background: '#F8FAFC' }}>
          {activeTab === 'about' && (
            <div>
              <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.7, marginBottom: 20 }}>{user.bio}</p>
              <p style={{ fontSize: 12, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 10 }}>Available Days</p>
              <div style={{ display: 'flex', gap: 8 }}>
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(d => (
                  <div key={d} style={{ width: 36, height: 36, borderRadius: 10, background: user.availability.includes(d) ? '#2563EB' : '#E2E8F0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontSize: 10, fontWeight: 600, color: user.availability.includes(d) ? '#fff' : '#94A3B8' }}>{d.slice(0, 2)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'portfolio' && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 10 }}>
              {user.portfolio.map((img, i) => (
                <div key={i} style={{ borderRadius: 14, overflow: 'hidden', aspectRatio: '4/3', background: '#E2E8F0' }}>
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
              {user.portfolio.length === 0 && <p style={{ fontSize: 13, color: '#94A3B8', gridColumn: '1/-1' }}>No portfolio items yet.</p>}
            </div>
          )}

          {activeTab === 'reviews' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {user.reviews.map(r => (
                <div key={r.id} style={{ background: '#fff', borderRadius: 16, padding: '16px', boxShadow: '0 2px 8px rgba(30,41,59,0.06)' }}>
                  <div style={{ display: 'flex', gap: 10, marginBottom: 10, alignItems: 'center' }}>
                    <div style={{ width: 38, height: 38, borderRadius: '50%', overflow: 'hidden', flexShrink: 0 }}>
                      <img src={r.reviewerAvatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 13, color: '#1E293B', margin: '0 0 2px' }}>{r.reviewer}</p>
                      <div style={{ display: 'flex', gap: 2 }}>
                        {Array.from({ length: 5 }, (_, i) => <Icon.Star key={i} filled={i < r.rating} size={11} />)}
                      </div>
                    </div>
                    <span style={{ fontSize: 11, color: '#94A3B8' }}>{r.date}</span>
                  </div>
                  <p style={{ fontSize: 13, color: '#475569', lineHeight: 1.6, margin: '0 0 8px' }}>{r.text}</p>
                  <span style={{ background: '#F1F5F9', color: '#64748B', borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 500 }}>🔄 {r.skillSwapped}</span>
                </div>
              ))}
              {user.reviews.length === 0 && (
                <div style={{ textAlign: 'center', padding: '40px 0' }}>
                  <p style={{ fontSize: 32, marginBottom: 8 }}>💬</p>
                  <p style={{ fontSize: 14, color: '#94A3B8' }}>No reviews yet. Be the first!</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ─── QUICK MESSAGE SHEET ──────────────────────────────────────────────────────

function QuickMessageSheet({ user, onClose }: { user: User; onClose: () => void }) {
  const [msg, setMsg] = useState('')
  const suggestions = [
    `Hi ${user.name.split(' ')[0]}! I love your ${user.skillsOffered[0]?.name} skills. Can we swap?`,
    `Hey! I can teach you ${user.skillsWanted[0] ?? 'my skills'} in exchange for ${user.skillsOffered[0]?.name}.`,
    `Would love to schedule a SkillSwap session with you!`,
  ]
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 200, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div onClick={onClose} style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)' }} />
      <div className="slide-up-sheet" style={{ position: 'relative', background: '#fff', borderRadius: '20px 20px 0 0', padding: '20px 20px 40px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 40, height: 40, borderRadius: '50%', overflow: 'hidden' }}>
              <img src={user.avatar} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            <div>
              <p style={{ fontFamily: 'Poppins, sans-serif', fontWeight: 600, fontSize: 14, color: '#1E293B', margin: 0 }}>Message {user.name.split(' ')[0]}</p>
              <p style={{ fontSize: 11, color: '#94A3B8', margin: 0 }}>Start your SkillSwap conversation</p>
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 4 }}><Icon.Close /></button>
        </div>

        <p style={{ fontSize: 11, fontWeight: 600, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 8 }}>Quick Starters</p>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 16 }}>
          {suggestions.map((s, i) => (
            <button key={i} onClick={() => setMsg(s)}
              style={{ padding: '10px 14px', borderRadius: 12, border: `1.5px solid ${msg === s ? '#2563EB' : '#E2E8F0'}`, background: msg === s ? '#DBEAFE' : '#F8FAFC', color: '#475569', fontSize: 13, textAlign: 'left', cursor: 'pointer', lineHeight: 1.4, fontFamily: 'Inter, sans-serif' }}>
              {s}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'flex-end' }}>
          <textarea value={msg} onChange={e => setMsg(e.target.value)} placeholder="Type your message..."
            style={{ flex: 1, borderRadius: 14, border: '1.5px solid #E2E8F0', padding: '12px 14px', fontSize: 14, fontFamily: 'Inter, sans-serif', resize: 'none', outline: 'none', minHeight: 56, maxHeight: 100, color: '#1E293B', background: '#F8FAFC' }} />
          <button disabled={!msg.trim()} className="btn-press"
            style={{ width: 48, height: 48, borderRadius: 14, border: 'none', background: msg.trim() ? '#2563EB' : '#E2E8F0', color: msg.trim() ? '#fff' : '#94A3B8', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: msg.trim() ? 'pointer' : 'not-allowed', flexShrink: 0 }}>
            <Icon.Send size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}

// ─── APP ROOT ─────────────────────────────────────────────────────────────────

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [screen, setScreen] = useState<Screen>('login')
  const [prevScreen, setPrevScreen] = useState<Screen>('home')
  const [connectStates, setConnectStates] = useState<Record<string, ConnectState>>({})
  const [viewingUser, setViewingUser] = useState<User | null>(null)
  const [messagingUser, setMessagingUser] = useState<User | null>(null)
  const [activeConversation, setActiveConversation] = useState<Conversation | null>(null)
  const [conversations, setConversations] = useState<Conversation[]>(CONVERSATIONS_DATA)
  const [calendarSessions, setCalendarSessions] = useState<CalendarSession[]>(CALENDAR_SESSIONS)
  const [teachSkills, setTeachSkills] = useState<string[]>([])
  const [learnSkills, setLearnSkills] = useState<string[]>([])

  const totalUnread = conversations.reduce((acc, c) => acc + c.unread, 0)

  const handleLogin = () => {
    setIsAuthenticated(true)
    setScreen('onboarding')
  }

  const handleRegister = () => {
    setIsAuthenticated(true)
    setScreen('onboarding')
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setScreen('login')
    setTeachSkills([])
    setLearnSkills([])
    setConnectStates({})
  }

  const handleOnboardingComplete = (teach: string[], learn: string[]) => {
    setTeachSkills(teach)
    setLearnSkills(learn)
    setScreen('home')
  }

  const handleConnect = (userId: string) => {
    setConnectStates(prev => ({ ...prev, [userId]: prev[userId] === 'idle' || !prev[userId] ? 'pending' : 'connected' }))
  }

  const handleMessage = (user: User) => {
    const existing = conversations.find(c => c.user.id === user.id);
    if (existing) {
      handleOpenChat(existing);
    } else {
      setMessagingUser(user);
    }
  }

  const handleViewProfile = (user: User) => {
    setViewingUser(user)
    setPrevScreen(screen)
    setScreen('userprofile')
  }

  const handleNavigate = (s: Screen) => {
    setScreen(s)
  }

  const handleOpenChat = (conversation: Conversation) => {
    setActiveConversation(conversation);
    setPrevScreen(screen);
    setScreen('chat');
  };

  const handleSendMessage = (text: string) => {
    if (!activeConversation) return;

    const newMessage: Message = {
      id: Date.now().toString(),
      senderId: 'me',
      text,
      timestamp: new Date(),
      isRead: true,
    };

    const updatedConversation: Conversation = {
      ...activeConversation,
      messages: [...activeConversation.messages, newMessage],
      lastMessage: text,
      lastMessageTime: 'Just now',
    };

    setConversations(prev =>
      prev.map(c => (c.id === updatedConversation.id ? updatedConversation : c))
    );
    setActiveConversation(updatedConversation);
  };

  const handleAddSession = (session: CalendarSession) => {
    setCalendarSessions(prev => [...prev, session]);
  };

  const handleBack = () => {
    if (screen === 'chat') {
      setActiveConversation(null);
      setScreen(prevScreen);
    } else {
      setScreen(prevScreen);
      setViewingUser(null);
    }
  };

  const showNav = screen !== 'login' && screen !== 'register' && screen !== 'onboarding' && screen !== 'userprofile' && screen !== 'chat'

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#0F172A', padding: '0' }}>
      {/* Phone Frame */}
      <div style={{ width: 375, height: 812, background: '#F8FAFC', borderRadius: 48, overflow: 'hidden', position: 'relative', boxShadow: '0 40px 80px rgba(0,0,0,0.5), 0 0 0 8px #1E293B, 0 0 0 10px #334155', flexShrink: 0 }}>
        {/* Status bar */}
        {screen !== 'login' && screen !== 'register' && screen !== 'onboarding' && (
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 44, background: 'transparent', zIndex: 200, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 24px 0' }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: '#1E293B', fontFamily: 'Inter, sans-serif' }}>9:41</span>
            <div style={{ display: 'flex', gap: 5, alignItems: 'center' }}>
              <svg width="16" height="12" viewBox="0 0 16 12" fill="#1E293B"><rect x="0" y="4" width="3" height="8" rx="0.5" /><rect x="4.5" y="2.5" width="3" height="9.5" rx="0.5" /><rect x="9" y="0.5" width="3" height="11.5" rx="0.5" /><rect x="13.5" y="0" width="2.5" height="12" rx="0.5" opacity="0.3" /></svg>
              <svg width="16" height="12" viewBox="0 0 24 12" fill="none" stroke="#1E293B" strokeWidth="2"><path d="M1 1s5.5-1 11 1 11-1 11-1" strokeLinecap="round" /><path d="M4 5s4-1 8 1 8-1 8-1" strokeLinecap="round" /><path d="M7 9s2.5-1 5 1 5-1 5-1" strokeLinecap="round" /><circle cx="12" cy="12" r="1" fill="#1E293B" stroke="none" /></svg>
              <div style={{ width: 25, height: 12, borderRadius: 3, border: '1.5px solid #1E293B', position: 'relative', display: 'flex', alignItems: 'center', padding: '0 2px' }}>
                <div style={{ width: '80%', height: 7, borderRadius: 1.5, background: '#1E293B' }} />
                <div style={{ position: 'absolute', right: -4, top: '50%', transform: 'translateY(-50%)', width: 3, height: 5, borderRadius: '0 1px 1px 0', background: '#1E293B' }} />
              </div>
            </div>
          </div>
        )}

        {/* Screens */}
        <div style={{ position: 'absolute', inset: 0, overflowY: screen === 'login' || screen === 'register' || screen === 'onboarding' ? 'auto' : 'hidden', display: 'flex', flexDirection: 'column' }}>
          {screen === 'login' && <LoginScreen onLogin={handleLogin} onSwitchToRegister={() => setScreen('register')} />}
          {screen === 'register' && <RegisterScreen onRegister={handleRegister} onSwitchToLogin={() => setScreen('login')} />}
          {screen === 'onboarding' && <OnboardingScreen onComplete={handleOnboardingComplete} />}
          {screen === 'home' && <HomeScreen connectStates={connectStates} onConnect={handleConnect} onMessage={handleMessage} onViewProfile={handleViewProfile} teachSkills={teachSkills} sessions={calendarSessions} />}
          {screen === 'explore' && <ExploreScreen connectStates={connectStates} onConnect={handleConnect} onMessage={handleMessage} onViewProfile={handleViewProfile} />}
          {screen === 'messages' && <MessagesScreen onOpenChat={handleOpenChat} />}
          {screen === 'calendar' && <CalendarScreen sessions={calendarSessions} onAddSession={handleAddSession} />}
          {screen === 'myprofile' && <MyProfileScreen teachSkills={teachSkills} learnSkills={learnSkills} onLogout={handleLogout} />}
          {screen === 'userprofile' && viewingUser && (
            <UserProfileScreen user={viewingUser} connectState={connectStates[viewingUser.id] || 'idle'} onConnect={() => handleConnect(viewingUser.id)} onMessage={() => {
              const existing = conversations.find(c => c.user.id === viewingUser.id);
              if (existing) {
                handleOpenChat(existing);
              } else {
                setMessagingUser(viewingUser);
              }
            }} onBack={handleBack} />
          )}
          {screen === 'chat' && activeConversation && (
            <ChatScreen 
              conversation={activeConversation} 
              onBack={handleBack} 
              onSendMessage={handleSendMessage} 
            />
          )}
        </div>

        {/* Bottom Nav */}
        {showNav && (
          <BottomNav active={screen} onNavigate={handleNavigate} msgUnread={totalUnread} />
        )}

        {/* Quick Message Sheet */}
        {messagingUser && (
          <QuickMessageSheet user={messagingUser} onClose={() => setMessagingUser(null)} />
        )}
      </div>
    </div>
  )
}
