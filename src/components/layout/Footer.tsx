import { BookOpen, Wrench } from 'lucide-react';

/**
 * 画面最下部の共通フッター（知り合い公開版）。
 * 作曲ガイドと便利ツール（ビルド時に静的HTMLとして出力される別ページ: guide/plugin.ts）へのリンクだけを置く。
 */
export default function Footer() {
  return (
    <footer className="border-t border-surface-700 bg-surface-900 px-3 py-3 sm:px-4">
      <div className="mx-auto flex max-w-2xl flex-wrap items-center justify-center gap-x-4 gap-y-2 text-[11px] text-slate-500">
        <a href="./guide/" className="flex items-center gap-1 text-cyan-accent hover:brightness-110">
          <BookOpen size={12} />
          作曲ガイド
        </a>
        <a href="./tools/" className="flex items-center gap-1 text-cyan-accent hover:brightness-110">
          <Wrench size={12} />
          便利ツール
        </a>
      </div>
    </footer>
  );
}
