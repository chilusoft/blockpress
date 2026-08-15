import type { CmsBlockType, CmsPageBlock } from './cmsBlocks';
import { createPageBlock } from './cmsBlocks';

export type CmsBlockDefinition = {
  type: CmsBlockType;
  label: string;
  description: string;
  icon: string;
  create: () => CmsPageBlock;
};

export const CMS_BLOCK_REGISTRY: CmsBlockDefinition[] = [
  {
    type: 'section',
    label: 'Section',
    description: 'Heading with grid rows and resizable columns',
    icon: '▦',
    create: () => createPageBlock('section'),
  },
  {
    type: 'richText',
    label: 'Rich text',
    description: 'Full-width WYSIWYG content block',
    icon: '¶',
    create: () => createPageBlock('richText'),
  },
  {
    type: 'cta',
    label: 'Call to action',
    description: 'Prominent CTA panel with buttons',
    icon: '◎',
    create: () => createPageBlock('cta'),
  },
  {
    type: 'spacer',
    label: 'Spacer',
    description: 'Vertical spacing between blocks',
    icon: '↕',
    create: () => createPageBlock('spacer'),
  },
  {
    type: 'divider',
    label: 'Divider',
    description: 'Horizontal rule separator',
    icon: '—',
    create: () => createPageBlock('divider'),
  },
];

export function getBlockDefinition(type: CmsBlockType): CmsBlockDefinition | undefined {
  return CMS_BLOCK_REGISTRY.find((item) => item.type === type);
}
