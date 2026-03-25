export interface Resume {
  id?: number
  name: string
  title: string
  email: string
  phone: string
  location: string
  summary: string
  skills: string[]
  hobbies: string[]
  colorIdentity: string
  photoUrl?: string
  createdAt?: string
  updatedAt?: string
}

export const defaultResume: Resume = {
  name: '',
  title: '',
  email: '',
  phone: '',
  location: '',
  summary: '',
  skills: [],
  hobbies: [],
  colorIdentity: '#3B82F6',
  photoUrl: '',
}
