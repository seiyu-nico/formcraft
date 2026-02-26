import type { FormEditorData } from '../types';

export interface FormRendererProps {
  /** レンダリングするフォーム定義（Puck Data 形式） */
  data: FormEditorData;

  /** フォーム送信時のコールバック */
  onSubmit?: (values: Record<string, unknown>) => void | Promise<void>;

  /** フォームの初期値（フォーム定義の defaultProps を上書き） */
  initialValues?: Record<string, unknown>;

  /** フォールバック UI（無効なデータ時に表示） */
  fallback?: React.ReactNode;

  /** 追加の CSS クラス */
  className?: string;
}
