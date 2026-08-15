import RichTextContent from './RichTextContent';
import {
  getArticleSectionColumns,
  gridColumnClasses,
  type CmsArticleBodySection,
} from '../../data/cmsBlocks';

export default function ArticleBodySectionView({ section }: { section: CmsArticleBodySection }) {
  const columns = getArticleSectionColumns(section);
  const usesColumns = columns > 1 && Boolean(section.cells?.length);

  return (
    <section>
      {section.heading && (
        <h2 className="font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
          {section.heading}
        </h2>
      )}

      {usesColumns ? (
        <div className={`${section.heading ? 'mt-4' : ''} grid gap-6 ${gridColumnClasses[columns]}`}>
          {section.cells!.map((cell, cellIndex) => (
            <div key={cellIndex} className="rounded-xl border border-navy-900/10 bg-white/60 p-5">
              {cell.title && (
                <h3 className="font-display text-lg font-semibold text-navy-900">{cell.title}</h3>
              )}
              <RichTextContent
                value={cell.body}
                as="div"
                className={`${cell.title ? 'mt-3' : ''} text-base leading-8 text-navy-700/85 sm:text-[1.0625rem]`}
              />
            </div>
          ))}
        </div>
      ) : (
        <div className={`${section.heading ? 'mt-4' : ''} space-y-5`}>
          {(section.paragraphs ?? []).map((paragraph, paragraphIndex) => (
            <RichTextContent
              key={paragraphIndex}
              value={paragraph}
              as="div"
              className="text-base leading-8 text-navy-700/85 sm:text-[1.0625rem]"
            />
          ))}
        </div>
      )}
    </section>
  );
}
