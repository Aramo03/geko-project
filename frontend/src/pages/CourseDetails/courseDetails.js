export function enrollmentPath(course) {
  const categoryId = course?.category?.id
  return categoryId ? `/contacts?category=${categoryId}` : '/contacts'
}
