import type { CourseId } from "@/lib/course"

/** Cookie that remembers the last course picked in this browser. The page reads it on the server. */
export const COURSE_COOKIE = "math-buddy-course"

const ONE_YEAR_SECONDS = 60 * 60 * 24 * 365

export function saveCourse(course: CourseId) {
  document.cookie = `${COURSE_COOKIE}=${course}; path=/; max-age=${ONE_YEAR_SECONDS}; samesite=lax`
}
