import type { FormCraftPuckConfig } from '../types';
import { fieldComponents } from './fields';
import { layoutComponents } from './layouts';
import { categories } from './categories';

/** FormCraft 用の統合 Puck Config */
export const formCraftConfig: FormCraftPuckConfig = {
  components: {
    ...fieldComponents,
    ...layoutComponents,
  },
  categories,
};

export { fieldComponents } from './fields';
export { layoutComponents } from './layouts';
export { categories } from './categories';
