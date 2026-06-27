import { notFound } from 'next/navigation'
import TemplateRenderer, { TEMPLATE_SLUGS } from './TemplateRenderer'

// Blocked in production — only accessible during local development.
export default async function TemplatePage({
  params,
}: {
  params: Promise<{ template: string }>
}) {
  if (process.env.NODE_ENV === 'production') notFound()

  const { template } = await params
  if (!TEMPLATE_SLUGS.includes(template)) notFound()

  return <TemplateRenderer template={template} />
}
