import CmsBlockEditor from './CmsBlockEditor';
import CmsBlockRenderer from './CmsBlockRenderer';
import { useCmsPageEditOptional } from '../../context/CmsPageEditContext';
import { normalizePageBlocks } from '../../data/cmsBlocks';

type CmsPageBlocksProps = {
  data: Record<string, unknown>;
  className?: string;
  path?: string;
};

export default function CmsPageBlocks({ data, className = 'mt-16', path = 'blocks' }: CmsPageBlocksProps) {
  const edit = useCmsPageEditOptional();
  const blocks = normalizePageBlocks(data);

  if (edit?.editing) {
    return <CmsBlockEditor path={path} data={data} className={className} />;
  }

  if (blocks.length === 0) return null;

  return (
    <div className={className}>
      <CmsBlockRenderer blocks={blocks} />
    </div>
  );
}
