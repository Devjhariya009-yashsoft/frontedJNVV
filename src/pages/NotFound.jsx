import PageTemplate from './PageTemplate'

export default function NotFound() {
  return (
    <PageTemplate
      pageKey="NotFound"
      breadcrumbItems={[{ label: 'Page Not Found' }]}
    />
  )
}
