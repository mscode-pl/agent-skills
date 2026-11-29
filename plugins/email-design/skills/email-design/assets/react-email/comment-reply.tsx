import { Button, Eyebrow, Message, Paragraph, Strong, Title } from "./_components/blocks";
import { Layout } from "./_components/Layout";
import { type Frame, type Locale } from "./_components/theme";

export type CommentReplyProps = {
  locale: Locale;
  author: string;
  thread: string;
  postedAt: string;
  // One entry per line. Outlook for Windows ignores white-space, so lines are joined with <br>.
  lines: string[];
  url: string;
  frame?: Frame;
};

const copy = {
  en: {
    subject: (author: string, thread: string) => `New reply from ${author}: ${thread}`,
    preview: (lines: string[]) => lines.join(" ").slice(0, 110),
    eyebrow: "New reply",
    title: (thread: string) => thread,
    body: (author: string) => (
      <>
        <Strong>{author}</Strong> replied to a thread you follow.
      </>
    ),
    cta: "Reply",
    footnote: "You can also reply to this email. Your answer is posted in the thread.",
    reason: "You are receiving this email because you follow this thread. Unfollow it in the thread menu.",
  },
  pl: {
    subject: (author: string, thread: string) => `Nowa odpowiedź od ${author}: ${thread}`,
    preview: (lines: string[]) => lines.join(" ").slice(0, 110),
    eyebrow: "Nowa odpowiedź",
    title: (thread: string) => thread,
    body: (author: string) => (
      <>
        <Strong>{author}</Strong> odpowiada w obserwowanym wątku.
      </>
    ),
    cta: "Odpowiedz",
    footnote: "Możesz też odpowiedzieć na tę wiadomość. Odpowiedź trafi do wątku.",
    reason: "Otrzymujesz tę wiadomość, ponieważ obserwujesz ten wątek. Wyłączysz to w menu wątku.",
  },
};

export const subject = (p: CommentReplyProps) => copy[p.locale].subject(p.author, p.thread);

export default function CommentReply(p: CommentReplyProps) {
  const t = copy[p.locale];
  return (
    <Layout
      locale={p.locale}
      subject={t.subject(p.author, p.thread)}
      preview={t.preview(p.lines)}
      reason={t.reason}
      frame={p.frame}
    >
      <Eyebrow>{t.eyebrow}</Eyebrow>
      <Title>{t.title(p.thread)}</Title>
      <Paragraph>{t.body(p.author)}</Paragraph>
      <Message author={p.author} meta={p.postedAt} lines={p.lines} />
      <Button href={p.url}>{t.cta}</Button>
      <Paragraph style={{ fontSize: 13, lineHeight: "20px", margin: 0 }}>{t.footnote}</Paragraph>
    </Layout>
  );
}

CommentReply.PreviewProps = {
  locale: "en",
  author: "Marta Kowalczyk",
  thread: "Checkout redesign, round 2",
  postedAt: "Today at 14:32",
  lines: [
    "I tested the new address form on a small Android phone and the postcode field is cut off.",
    "Can we drop the second column below 400px? Screenshot is in the Figma file.",
  ],
  url: "https://lumen.example/threads/482#reply-12",
} satisfies CommentReplyProps;
