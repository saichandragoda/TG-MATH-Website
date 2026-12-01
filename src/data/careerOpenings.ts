export type CareerOpening = {
  id: string
  title: string
  description: string
  location: string
  details: string
  jdPdf?: string
  isOpen: boolean
}

// Add roles here and put each JD PDF in public/careers. Use its /careers/... URL in jdPdf.
// Set isOpen to false to hide a filled or closed role without deleting its details.
const careerOpenings: CareerOpening[] = []

export default careerOpenings
