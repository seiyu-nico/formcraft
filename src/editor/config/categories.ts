import type { Config } from '@measured/puck';

/** Puck サイドバーのカテゴリ定義 */
export const categories: Config['categories'] = {
  fields: {
    title: 'フィールド',
    components: [
      'TextInput',
      'TextArea',
      'Select',
      'Checkbox',
      'Radio',
      'Toggle',
      'Slider',
      'CheckboxList',
    ],
    defaultExpanded: true,
  },
  layout: {
    title: 'レイアウト',
    components: ['Section', 'Grid', 'Tabs', 'Repeater'],
    defaultExpanded: true,
  },
};
