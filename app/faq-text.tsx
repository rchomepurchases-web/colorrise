import Link from "next/link";

const faqLinkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;

export function faqPlainText(text: string) {
  return text.replace(faqLinkPattern, "$1");
}

export function LinkedText({ text }: { text: string }) {
  const parts: Array<string | { label: string; href: string }> = [];
  let lastIndex = 0;

  for (const match of text.matchAll(faqLinkPattern)) {
    const index = match.index ?? 0;
    if (index > lastIndex) parts.push(text.slice(lastIndex, index));
    parts.push({ label: match[1], href: match[2] });
    lastIndex = index + match[0].length;
  }

  if (lastIndex < text.length) parts.push(text.slice(lastIndex));

  return (
    <>
      {parts.map((part, index) =>
        typeof part === "string" ? (
          part
        ) : (
          <Link key={`${part.href}-${index}`} href={part.href}>
            {part.label}
          </Link>
        ),
      )}
    </>
  );
}

export function FaqAnswer({ text }: { text: string }) {
  return (
    <p>
      <LinkedText text={text} />
    </p>
  );
}
