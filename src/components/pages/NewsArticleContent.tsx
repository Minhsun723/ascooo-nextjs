import Image from "next/image";
import Link from "next/link";
import type { NewsItem } from "@/types/content";

export function NewsArticleContent({ item }: { item: NewsItem }) {
  return (
    <article className="p-news-article">
      <div className="p-news-article__container">
        <header className="p-news-article__header js-reveal">
          <div className="p-news-article__date">
            <span>{item.date}</span>
          </div>
          <h1 className="p-news-article__title">{item.title}</h1>
        </header>
        <div className="p-news-article__content js-reveal">
          {item.image ? (
            <Image
              className="p-news-article__image"
              src={item.image.src}
              alt={item.image.alt}
              width={item.image.width}
              height={item.image.height}
              unoptimized
            />
          ) : null}
          {item.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {item.externalUrl ? (
            <p>
              <a className="c-btn" href={item.externalUrl} target="_blank" rel="noopener noreferrer">
                造訪網站 ↗
              </a>
            </p>
          ) : null}
          <br />
          <Link className="p-news-article__back" href="/news">
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
            返回列表
          </Link>
        </div>
      </div>
    </article>
  );
}
