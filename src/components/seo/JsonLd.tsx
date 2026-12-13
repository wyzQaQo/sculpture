/**
 * Emits an application/ld+json block during SSR.
 *
 * Server-safe: no hooks, no client directives, so it works inside the
 * [locale] layout and in every page wrapper. `data` is serialised verbatim —
 * keep it plain JSON-serialisable.
 */
interface JsonLdProps {
  data: Record<string, unknown> | Record<string, unknown>[];
}

export default function JsonLd({ data }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      // eslint-disable-next-line react/no-danger
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}