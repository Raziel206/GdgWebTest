export type DomainKey =
  | 'Web Development'
  | 'AI & ML'
  | 'App & Flutter'
  | 'Google Cloud'
  | 'UI/UX Design'
  | 'Content & Management'

export type EventCategory = 'All' | 'AI & ML' | 'Cloud & Web' | 'Design & Hackathons'

export type GoogleAccent = 'blue' | 'red' | 'yellow' | 'green'

export interface ChapterStat {
  label: string
  value: string
  note: string
  accent: GoogleAccent
}

export interface DomainInfo {
  id: string
  name: DomainKey
  shortTag: string
  accent: GoogleAccent
  summary: string
  stack: string[]
  leadName: string
  leadRole: string
  recentHighlight: string
}

export interface ChapterEvent {
  id: string
  title: string
  date: string
  category: Exclude<EventCategory, 'All'>
  format: string
  description: string
  image: string
  eventUrl: string
  featured?: boolean
}

export interface TeamMember {
  id: string
  name: string
  designation: string
  team: string
  accent: GoogleAccent
  image: string
  linkedinUrl?: string
  xUrl?: string
}

export interface AchievementItem {
  code: string
  title: string
  subtitle: string
  year: string
  accent: GoogleAccent
}

export interface MemberVoice {
  quote: string
  author: string
  role: string
  domain: string
}

export interface BlogArticle {
  title: string
  excerpt: string
  author: string
  date: string
  readTime: string
  tags: string[]
  url: string
}

export interface FaqItem {
  question: string
  answer: string
}

export type MemberStatus = 'Active' | 'Pending Review' | 'Core Candidate'

export interface MemberRegistrationInput {
  fullName: string
  email: string
  password: string
  rollNumber: string
  yearDepartment: string
  domain: DomainKey
  profileUrl: string
  motivation: string
}

export interface MemberRecord {
  uid: string
  fullName: string
  email: string
  rollNumber: string
  yearDepartment: string
  domain: DomainKey
  profileUrl: string
  motivation: string
  role: 'member'
  status: MemberStatus
  createdAt?: string
}

