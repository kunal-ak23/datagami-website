import { absUrl, courseId, graph, ORG_ID } from '@/lib/seo'

/** Course node for a programme page. Only properties the page itself states are passed in. */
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
  return graph({
    '@type': 'Course',
    '@id': courseId(course.url),
    name: course.name,
    description: course.description,
    // Datagami delivers the programme; a named partner (for example AAFM India or IBM) is credited as the
    // provider only when the page passes one.
    provider:
      course.provider && !/Datagami/.test(course.provider)
        ? { '@type': 'Organization', name: course.provider }
        : { '@id': ORG_ID },
    // timeRequired must be an ISO 8601 duration (for example P6M); plain-text durations are left out.
    ...(course.duration && /^P/.test(course.duration) && { timeRequired: course.duration }),
    ...(course.image && { image: absUrl(course.image) }),
    ...(course.credits && { numberOfCredits: course.credits }),
    ...(course.level && { educationalLevel: course.level }),
    ...(course.credential && { educationalCredentialAwarded: course.credential }),
    url: absUrl(course.url),
    mainEntityOfPage: { '@id': `${absUrl(course.url)}#webpage` },
  })
}
