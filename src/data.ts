export type NavLink = { label: string; href: string }

export const NAV_LINKS: NavLink[] = [
  { label: 'About', href: '#about' },
  { label: 'Tracks', href: '#tracks' },
  { label: 'Events', href: '#events' },
  { label: 'Team', href: '#team' },
  { label: 'Join', href: '#join' },
]

export type Stat = { value: string; label: string }

export const STATS: Stat[] = [
  { value: '450+', label: 'Active members' },
  { value: '30+', label: 'Workshops run' },
  { value: '12', label: 'Hackathon wins' },
  { value: '8', label: 'AWS certs earned' },
]

export type Track = {
  title: string
  blurb: string
  tags: string[]
  icon: string
}

export const TRACKS: Track[] = [
  {
    title: 'Cloud Foundations',
    blurb:
      'Start from zero. Learn EC2, S3, IAM and VPC through hands-on labs and work toward the Cloud Practitioner certification.',
    tags: ['EC2', 'S3', 'IAM', 'VPC'],
    icon: 'cloud',
  },
  {
    title: 'Serverless & AI',
    blurb:
      'Build event-driven apps with Lambda, API Gateway and DynamoDB, then ship real ML features with Bedrock and SageMaker.',
    tags: ['Lambda', 'DynamoDB', 'Bedrock', 'SageMaker'],
    icon: 'spark',
  },
  {
    title: 'DevOps & Infra',
    blurb:
      'Automate everything. Infrastructure as code with CDK & Terraform, CI/CD pipelines, containers on ECS and observability.',
    tags: ['CDK', 'Terraform', 'ECS', 'CI/CD'],
    icon: 'infra',
  },
]

export type ClubEvent = {
  date: string
  title: string
  type: string
  desc: string
}

export const EVENTS: ClubEvent[] = [
  {
    date: 'Sep 18',
    title: 'Kickoff & Cloud 101',
    type: 'Workshop',
    desc: 'Meet the club, spin up your first EC2 instance and claim your AWS student credits.',
  },
  {
    date: 'Oct 04',
    title: 'Serverless Speedrun',
    type: 'Hack Night',
    desc: 'Ship a full serverless app in 3 hours using Lambda, API Gateway and DynamoDB.',
  },
  {
    date: 'Oct 22',
    title: 'Build with Bedrock',
    type: 'Guest Talk',
    desc: 'An AWS Solutions Architect walks through building generative-AI apps on Bedrock.',
  },
  {
    date: 'Nov 15',
    title: 'CloudHacks Hackathon',
    type: 'Hackathon',
    desc: '24 hours, real AWS credits and mentors on-site. Build something people actually use.',
  },
]

export type Member = {
  name: string
  role: string
  initials: string
}

export const TEAM: Member[] = [
  { name: 'Ava Chen', role: 'President', initials: 'AC' },
  { name: 'Diego Martins', role: 'VP, Technical', initials: 'DM' },
  { name: 'Priya Nair', role: 'VP, Events', initials: 'PN' },
  { name: 'Sam Okoro', role: 'Cloud Lead', initials: 'SO' },
]
