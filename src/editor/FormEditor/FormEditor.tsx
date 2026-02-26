import React, { useMemo, useEffect } from 'react';
import { Puck } from '@measured/puck';
import type { Overrides } from '@measured/puck';
import '@measured/puck/puck.css';
import { formCraftConfig } from '../config';
import type { FormEditorProps } from './FormEditor.types';
import type { FormEditorData, FormCraftPuckConfig } from '../types';

const defaultData: FormEditorData = {
  content: [],
  root: {},
};

/**
 * Puck の DropZone ラッパーが CSS Grid レイアウトを壊さないよう修正する CSS
 */
const PUCK_LAYOUT_FIX_CSS = `
.grid > [data-puck-dropzone] {
  display: grid !important;
  grid-template-columns: inherit !important;
  gap: inherit !important;
  grid-column: 1 / -1 !important;
}
`;

/**
 * iframe 内にメインドキュメントのスタイルシートを注入するオーバーライド
 */
const TailwindIframeOverride: Overrides['iframe'] = ({ children, document }) => {
  useEffect(() => {
    if (!document) return;

    // メインドキュメントの全 style / link[rel=stylesheet] を iframe にコピー
    const parentStyles = Array.from(window.document.querySelectorAll('style, link[rel="stylesheet"]'));
    const injected: Node[] = [];

    for (const el of parentStyles) {
      // Puck 自身の CSS は除外（既に iframe に含まれている）
      if (el instanceof HTMLLinkElement && el.href.includes('puck')) continue;
      const clone = el.cloneNode(true);
      document.head.appendChild(clone);
      injected.push(clone);
    }

    return () => {
      for (const node of injected) {
        node.parentNode?.removeChild(node);
      }
    };
  }, [document]);

  // React レンダリングで直接 <style> を出力（useEffect のタイミング問題を回避）
  return React.createElement(
    React.Fragment,
    null,
    React.createElement('style', null, PUCK_LAYOUT_FIX_CSS),
    children
  );
};

export const FormEditor: React.FC<FormEditorProps> = ({
  data,
  onPublish,
  onChange,
  customComponents,
  puckOverrides,
  headerActions,
  plugins,
  headerTitle,
  height,
}) => {
  const config = useMemo<FormCraftPuckConfig>(() => {
    if (!customComponents) return formCraftConfig;
    return {
      ...formCraftConfig,
      components: {
        ...formCraftConfig.components,
        ...customComponents,
      },
    };
  }, [customComponents]);

  const overrides = useMemo<Partial<Overrides> | undefined>(() => {
    const base: Partial<Overrides> = {
      iframe: TailwindIframeOverride,
    };

    if (!puckOverrides) return base;

    // ユーザーの overrides とマージ（iframe は内部のものを優先）
    return {
      ...puckOverrides,
      iframe: puckOverrides.iframe || base.iframe,
    };
  }, [puckOverrides]);

  const containerStyle = useMemo(
    () =>
      height
        ? ({ height: typeof height === 'number' ? `${height}px` : height } as React.CSSProperties)
        : undefined,
    [height]
  );

  return (
    <div style={containerStyle}>
      <Puck
        config={config}
        data={data || defaultData}
        onPublish={onPublish}
        onChange={onChange}
        overrides={overrides}
        plugins={plugins}
        headerTitle={headerTitle}
        headerActions={headerActions}
      />
    </div>
  );
};

FormEditor.displayName = 'FormEditor';
