import { cookies } from "next/headers"
import { MathBuddy } from "@/components/math-buddy"
import { parseCourse } from "@/lib/course"
import { COURSE_COOKIE } from "@/lib/course-preference"
import { visionStatus } from "@/lib/vision"

export const dynamic = "force-dynamic"

export default async function Home() {
  const cookieStore = await cookies()
  const initialCourse = parseCourse(cookieStore.get(COURSE_COOKIE)?.value) ?? "algebra-1"
  return <MathBuddy initialStatus={visionStatus()} initialCourse={initialCourse} />
}
