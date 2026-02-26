import type { FormEditorData, FormCraftPuckConfig, PuckOverrides, PuckPlugin } from '../types';

export interface FormEditorProps {
  /** エディタの初期データ */
  data?: FormEditorData;

  /** Publish ボタン押下時のコールバック */
  onPublish: (data: FormEditorData) => void;

  /** エディタ内容変更時のコールバック */
  onChange?: (data: FormEditorData) => void;

  /** 追加の Puck コンポーネント定義（デフォルト Config にマージ） */
  customComponents?: Partial<FormCraftPuckConfig['components']>;

  /** Puck UI のカスタマイズ（iframe, header, fields 等のレンダリング差し替え） */
  puckOverrides?: Partial<PuckOverrides>;

  /** エディタヘッダーに追加するアクションボタン */
  headerActions?: React.ReactNode;

  /** Puck プラグイン */
  plugins?: PuckPlugin[];

  /** エディタのタイトル */
  headerTitle?: string;

  /** エディタの高さ */
  height?: string | number;
}
