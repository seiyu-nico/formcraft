import React, { useMemo, useCallback } from 'react';
import { Render } from '@measured/puck';
import { FormProvider, useFormContext } from '../../context/FormContext';
import { formCraftConfig } from '../config';
import type { FormRendererProps } from './FormRenderer.types';
import type { FormEditorData } from '../types';

/**
 * フォーム定義データの有効性をチェックする
 */
function isValidFormData(data: unknown): data is FormEditorData {
  if (!data || typeof data !== 'object') return false;
  const d = data as Record<string, unknown>;
  if (!Array.isArray(d.content)) return false;
  return d.content.every(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof (item as Record<string, unknown>).type === 'string' &&
      typeof (item as Record<string, unknown>).props === 'object'
  );
}

/**
 * FormProvider 内でフォーム送信を処理する内部コンポーネント
 */
const FormRendererInner: React.FC<{
  data: FormEditorData;
  onSubmit?: (values: Record<string, unknown>) => void | Promise<void>;
  className?: string;
}> = ({ data, onSubmit, className }) => {
  const { values } = useFormContext();

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (onSubmit) {
        onSubmit(values);
      }
    },
    [onSubmit, values]
  );

  return (
    <form onSubmit={handleSubmit} className={className}>
      <Render config={formCraftConfig} data={data} />
    </form>
  );
};

FormRendererInner.displayName = 'FormRendererInner';

export const FormRenderer: React.FC<FormRendererProps> = ({
  data,
  onSubmit,
  initialValues,
  fallback,
  className,
}) => {
  const mergedInitialValues = useMemo(() => {
    const defaults: Record<string, unknown> = {};

    // フォーム定義内の defaultProps から name と値を抽出
    if (isValidFormData(data)) {
      for (const item of data.content) {
        const props = item.props as Record<string, unknown>;
        if (props.name && typeof props.name === 'string') {
          if (props.defaultValue !== undefined) {
            defaults[props.name] = props.defaultValue;
          }
        }
      }
    }

    // initialValues prop で上書き
    return { ...defaults, ...initialValues };
  }, [data, initialValues]);

  // 無効なデータの場合はフォールバックを表示
  if (!isValidFormData(data)) {
    return <>{fallback || <div />}</>;
  }

  return (
    <FormProvider initialValues={mergedInitialValues}>
      <FormRendererInner data={data} onSubmit={onSubmit} className={className} />
    </FormProvider>
  );
};

FormRenderer.displayName = 'FormRenderer';
