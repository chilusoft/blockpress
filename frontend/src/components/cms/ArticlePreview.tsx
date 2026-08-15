import { Link } from 'react-router-dom';
import ArticleEditable from './ArticleEditable';
import ArticleBodySectionView from './ArticleBodySectionView';
import CmsColumnPicker from './CmsColumnPicker';
import CmsArticleEditableCollection, {
  CmsArticleCollectionItem,
} from './CmsArticleEditableCollection';
import { useCmsArticleEditOptional } from '../../context/CmsArticleEditContext';
import { getArticleSectionColumns, gridColumnClasses } from '../../data/cmsBlocks';
import type { CmsArticle } from '../../services/cmsService';
import { publicPath } from '../../routes/paths';

type ArticlePreviewProps = {
  article: CmsArticle;
  previewMode?: boolean;
};

export default function ArticlePreview({ article, previewMode = false }: ArticlePreviewProps) {
  const edit = useCmsArticleEditOptional();

  const title = edit?.draft.title ?? article.title;
  const excerpt = edit?.draft.excerpt ?? article.excerpt;
  const category = edit?.draft.category ?? article.category;
  const accent = edit?.draft.accent ?? article.accent;
  const readTime = edit?.draft.read_time ?? article.readTime;
  const publishedAt = edit?.draft.published_at ?? article.publishedAt;
  const body = edit?.draft.body ?? article.body;

  return (
    <div className="public-site min-h-screen">
      <article className={previewMode ? 'pointer-events-auto' : undefined}>
        <header className={`bg-gradient-to-br ${accent} text-white`}>
          <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
            {!previewMode && (
              <Link to={publicPath.articles} className="text-xs font-semibold text-slate-300 hover:text-white">
                ← All articles
              </Link>
            )}
            <ArticleEditable
              value={category}
              onChange={(value) => edit?.updateField('category', value)}
              as="p"
              className={`${previewMode ? '' : 'mt-10'} text-[11px] font-bold uppercase tracking-[0.16em] text-gold`}
            />
            <ArticleEditable
              value={title}
              onChange={(value) => edit?.updateField('title', value)}
              as="h1"
              className="font-display mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl"
            />
            <ArticleEditable
              value={excerpt}
              onChange={(value) => edit?.updateField('excerpt', value)}
              as="div"
              richText
              multiline
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg"
            />
            <div className="mt-8 flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-300">
              <span>{edit?.draft.author ?? article.author ?? 'Editor'}</span>
              <span aria-hidden>·</span>
              <span>{publishedAt}</span>
              <span aria-hidden>·</span>
              <span>{readTime}</span>
            </div>
          </div>
        </header>

        <div className={`mx-auto grid max-w-6xl gap-12 px-4 py-14 sm:px-6 ${previewMode ? '' : 'lg:grid-cols-[minmax(0,1fr)_260px]'} lg:px-8 lg:py-20`}>
          <div className="mx-auto max-w-3xl space-y-10">
            <CmsArticleEditableCollection
              layout="list"
              addLabel="Add section"
              itemCount={body.length}
              onAdd={() => edit?.appendBodySection()}
            >
              {body.map((section, sectionIndex) => {
                const columns = getArticleSectionColumns(section);
                const usesColumns = columns > 1;

                if (!edit?.editing) {
                  return <ArticleBodySectionView key={sectionIndex} section={section} />;
                }

                return (
                <CmsArticleCollectionItem
                  key={sectionIndex}
                  index={sectionIndex}
                  itemCount={body.length}
                  minItems={1}
                  onRemove={(index) => edit?.removeBodySection(index)}
                  className="rounded-xl border border-transparent transition-colors hover:border-gold/20"
                >
                  <section>
                    <div className="mb-4 flex flex-wrap items-center gap-3">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-gold-dark">
                        Section {sectionIndex + 1}
                      </span>
                      <CmsColumnPicker
                        value={columns}
                        onChange={(next) => edit?.setBodySectionColumns(sectionIndex, next)}
                        className="mb-0 flex-1"
                      />
                    </div>

                    {section.heading !== undefined && (
                      <ArticleEditable
                        value={section.heading || ''}
                        onChange={(value) => edit?.updateBodyField(sectionIndex, 'heading', 0, value)}
                        as="h2"
                        className="font-display text-2xl font-semibold text-navy-900 sm:text-3xl"
                      />
                    )}

                    {usesColumns ? (
                      <div className={`${section.heading ? 'mt-4' : ''} grid gap-6 ${gridColumnClasses[columns]}`}>
                        {(section.cells ?? []).map((cell, cellIndex) => (
                          <div
                            key={cellIndex}
                            className="rounded-xl border border-navy-900/10 bg-white/60 p-5"
                          >
                            <ArticleEditable
                              value={cell.title || ''}
                              onChange={(value) => edit?.updateBodyCell(sectionIndex, cellIndex, 'title', value)}
                              as="h3"
                              className="font-display text-lg font-semibold text-navy-900"
                            />
                            <ArticleEditable
                              value={cell.body}
                              onChange={(value) => edit?.updateBodyCell(sectionIndex, cellIndex, 'body', value)}
                              as="div"
                              richText
                              multiline
                              className="mt-3 text-base leading-8 text-navy-700/85 sm:text-[1.0625rem]"
                            />
                          </div>
                        ))}
                      </div>
                    ) : (
                      <CmsArticleEditableCollection
                        layout="list"
                        className={`${section.heading ? 'mt-4' : ''} space-y-5`}
                        addLabel="Add paragraph"
                        itemCount={section.paragraphs?.length ?? 0}
                        minItems={1}
                        onAdd={() => edit?.appendParagraph(sectionIndex)}
                      >
                        {(section.paragraphs ?? []).map((paragraph, paragraphIndex) => (
                          <CmsArticleCollectionItem
                            key={paragraphIndex}
                            index={paragraphIndex}
                            itemCount={section.paragraphs?.length ?? 0}
                            minItems={1}
                            onRemove={(index) => edit?.removeParagraph(sectionIndex, index)}
                          >
                            <ArticleEditable
                              value={paragraph}
                              onChange={(value) =>
                                edit?.updateBodyField(sectionIndex, 'paragraph', paragraphIndex, value)
                              }
                              as="div"
                              richText
                              multiline
                              className="text-base leading-8 text-navy-700/85 sm:text-[1.0625rem]"
                            />
                          </CmsArticleCollectionItem>
                        ))}
                      </CmsArticleEditableCollection>
                    )}
                  </section>
                </CmsArticleCollectionItem>
                );
              })}
            </CmsArticleEditableCollection>
          </div>
        </div>
      </article>
    </div>
  );
}
