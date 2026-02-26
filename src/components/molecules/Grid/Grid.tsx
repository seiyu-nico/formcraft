import React from 'react';
import { GridProps, GridColumns, ResponsiveColumns } from './Grid.types';

/**
 * Tailwind CSS v4 の JIT はテンプレートリテラルを検出できないため、
 * 静的なクラス名マッピングを使用する
 */
const gridColsMap: Record<number, string> = {
  1: 'grid-cols-1',
  2: 'grid-cols-2',
  3: 'grid-cols-3',
  4: 'grid-cols-4',
  5: 'grid-cols-5',
  6: 'grid-cols-6',
  7: 'grid-cols-7',
  8: 'grid-cols-8',
  9: 'grid-cols-9',
  10: 'grid-cols-10',
  11: 'grid-cols-11',
  12: 'grid-cols-12',
};

const responsivePrefixes: Record<string, string> = {
  sm: 'sm:',
  md: 'md:',
  lg: 'lg:',
  xl: 'xl:',
  '2xl': '2xl:',
};

export const Grid: React.FC<GridProps> = ({ columns = 2, children, className = '' }) => {
  const getGridClasses = (): string => {
    if (typeof columns === 'number') {
      return gridColsMap[columns] || `grid-cols-${columns}`;
    }

    const responsiveColumns = columns as ResponsiveColumns;
    const classes: string[] = [];

    if (responsiveColumns.default) {
      const cls = gridColsMap[responsiveColumns.default];
      if (cls) classes.push(cls);
    }

    for (const [breakpoint, prefix] of Object.entries(responsivePrefixes)) {
      const val = responsiveColumns[breakpoint as keyof ResponsiveColumns];
      if (val && typeof val === 'number') {
        const base = gridColsMap[val];
        if (base) classes.push(`${prefix}${base}`);
      }
    }

    return classes.join(' ');
  };

  return <div className={`grid gap-6 ${getGridClasses()} ${className}`}>{children}</div>;
};

Grid.displayName = 'Grid';
