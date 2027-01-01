import Image from "next/image";
import type { ContentBlock } from "@/lib/types";
import { InlineText } from "./inline-text";

export function ContentBlocks({ blocks }: { blocks: ContentBlock[] }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "paragraph":
            return <p key={i}><InlineText text={block.text} /></p>;
          case "heading":
            return block.level === 2
              ? <h2 key={i} className="mt-8 text-2xl font-bold"><InlineText text={block.text} /></h2>
              : <h3 key={i} className="mt-6 text-xl font-semibold"><InlineText text={block.text} /></h3>;
          case "blockquote":
            return <blockquote key={i} className="border-l-4 pl-4 italic"><InlineText text={block.text} /></blockquote>;
          case "unordered-list":
            return <ul key={i} className="list-disc pl-6">{block.items.map((t, j) => <li key={j}><InlineText text={t} /></li>)}</ul>;
          case "ordered-list":
            return <ol key={i} className="list-decimal pl-6">{block.items.map((t, j) => <li key={j}><InlineText text={t} /></li>)}</ol>;
          case "image":
            return (
              <figure key={i}>
                <div className="relative aspect-video overflow-hidden rounded-lg">
                  <Image src={block.src} alt={block.alt} fill sizes="768px" className="object-cover" />
                </div>
                {block.caption && <figcaption className="mt-2 text-sm text-gray-500"><InlineText text={block.caption} /></figcaption>}
              </figure>
            );
          default: {
            const _exhaustive: never = block; // compile error if a case is missed
            return null;
          }
        }
      })}
    </div>
  );
}