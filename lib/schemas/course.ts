export function generateCourseSchema(course: {
  name: string
  description: string
  provider?: string
  duration?: string
  image?: string
  credits?: number
  level?: string
  credential?: string
  url: string
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: course.name,
    description: course.description,
    provider: {
      '@type': 'Organization',
      name: course.provider || 'Datagami Technology Services',
      url: 'https://www.datagami.in',
    },
    ...(course.duration && { timeRequired: course.duration }),
    ...(course.image && { image: `https://www.datagami.in${course.image}` }),
    ...(course.credits && { numberOfCredits: course.credits }),
    ...(course.level && { educationalLevel: course.level }),
    ...(course.credential && { educationalCredentialAwarded: course.credential }),
    url: `https://www.datagami.in${course.url}`,
  }
}
