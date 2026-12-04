---
title: "Perl meets TSX islands"
date: "2026-12-04"
description: "Mojoliciousのテンプレートを残したまま、TSXで書いた「読んだ」ボタンを1行で埋め込む。BarefootJSで部分導入する手順と、その確認です。"
image: "/blog/2026-12-04-barefootjs-perl-island/demo.png"
tags: ["perl", "mojolicious", "barefootjs", "advent-calendar"]
published: true
---

[Perl Advent Calendar 2026](https://qiita.com/advent-calendar/2026/perl) の4日目の記事です。

<blockquote class="twitter-tweet"><p lang="en" dir="ltr">why does it need to be so fast? because we are japanese !!!! <a href="https://x.com/uzulla">@uzulla</a> <a href="https://x.com/hashtag/yapceu2015?src=hash&amp;ref_src=twsrc%5Etfw">#yapceu2015</a></p>&mdash; @perlcon <a href="https://x.com/perlcon/status/639421623423102976?ref_src=twsrc%5Etfw">September 3, 2015</a></blockquote> <script async src="https://platform.x.com/widgets.js" charset="utf-8"></script>

YAPC::EU 2015 での[@uzulla](https://x.com/uzulla)さんの言葉です。いい言葉ですね。

この記事は、この言葉に強引に関連づけをします。

---

## UIを部分的にインタラクティブにするには？

<div class="article-media" style="position:relative;width:100%;padding-top:calc(56.25% + 45px)"><iframe src="https://slide.community/embed/@kfly8/perl-meets-tsx-islands" title="Perl meets TSX islands" loading="lazy" width="960" height="585" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allowfullscreen></iframe></div>

記事の既読管理をするアプリがあったとしましょう。もちろん、このアプリはPerlで動かしています。
問題は点線で囲んだ「読んだ」ボタンです。このボタンを押した時、期待する挙動は、既読APIを叩いて、更新するというものでしょう。つまり、UIを部分的にインタラクティブにする必要があります。

Reactを利用してSPA構成で動かすのでしょうか？

いえ、SSRです。私は日本人なので、情報を遅延して見せるよりも、即時に見せたいです。ページの主要コンテンツであり、サーバー側でわかりきった状態であれば、サーバー側で値を埋めてレンダリングすべきだと思います。

（もちろん、現実はより複雑で、例えば、SEO不要 & ログイン必須のアプリであれば、SPAで十分だと思います。チームメンバーの得意技術に依ることもあるでしょう。そもそも、遅延は良くないと言いながら、この記事の提出に遅刻をしました😊）


## UIコンポーネントはTSXで書きたい

Perlのテンプレートで、再利用可能な部品をいくらか作ることができます。が、それでも、私はUI部品はTSXで書きたいです。見た目と振る舞いを1か所に閉じ込めた**完全なUI部品**が作れるからです。

以下は既読をトグルするボタンコンポーネントです。書き込みは `createMutation` に任せています。`save()` を呼んだときだけPOSTし、送信中は `save.isPending()` でボタンを押せなくし、失敗したら表示を戻します。こういったフロントエンドでの振る舞いを、TSXなら完全に記述できます。

```tsx
'use client'
import { createSignal, createMutation, http } from '@barefootjs/client'

export function ReadToggle(props: { id: number; read: boolean }) {
  const [read, setRead] = createSignal(props.read)
  const [, save] = createMutation(() =>
    http.post(`/entries/${props.id}/read`, { read: read() }),
  )

  const toggle = () => {
    setRead(!read())
    save().catch(() => setRead(!read()))
  }

  return (
    <button type="button" className="read" aria-pressed={read()} disabled={save.isPending()} onClick={toggle}>
      {read() ? '✓ Read' : 'Mark as read'}
    </button>
  )
}
```


## けど、Perlで動かしたい

<div class="article-media" style="position:relative;width:100%;padding-top:calc(56.25% + 45px)"><iframe src="https://slide.community/embed/@kfly8/perl-meets-tsx-islands/3" title="Perl meets TSX islands" loading="lazy" width="960" height="585" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allowfullscreen></iframe></div>

TSXを動かすために、Next.js、TanStack StartといったNode.jsの層を追加するのでしょうか？

いえ、追加しません。私は日本人なので、無駄を省きたいと思っています。禅の哲学です。

Perlのアプリケーションなら、Perlでそのまま動かしたいです。


## Perlのまま、動かせます

<div class="article-media" style="position:relative;width:100%;padding-top:calc(56.25% + 45px)"><iframe src="https://slide.community/embed/@kfly8/perl-meets-tsx-islands/4" title="Perl meets TSX islands" loading="lazy" width="960" height="585" style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" allowfullscreen></iframe></div>

[BarefootJS](https://github.com/piconic-ai/barefootjs) は、TSXを各言語のテンプレートとクライアントJSにコンパイルします。MojoliciousのEPにも出力できます。v0.42.0で追加された `bf->island` を利用すれば、TSXで書いたUIコンポーネントをPerlのページに部分的に適用できます。Perlのページに浮かぶ island です。

そのための準備は、次のとおりです。

```sh
npm i -D vite @barefootjs/vite @barefootjs/mojolicious @barefootjs/client @barefootjs/jsx
cpanm Mojolicious::Plugin::BarefootJS
```

`vite build` で、EPテンプレートとクライアントJSが出力されます。

```ts
// vite.config.ts
import { defineConfig } from 'vite'
import { barefoot } from '@barefootjs/mojolicious/vite'

export default defineConfig({
  base: '/bf/',
  publicDir: false,
  build: { outDir: 'public/bf', emptyOutDir: true },
  plugins: barefoot({ components: ['components'], templates: 'dist/templates' }),
})
```

Perl側は、プラグインを読み込み、テンプレートの置き場所を足し、レイアウトでスクリプトを出力します。

```perl
plugin 'BarefootJS';
push @{ app->renderer->paths }, app->home->child('dist/templates');
```

```html
<%== bf->scripts %>
```

このコードの全容は [kobaken.co/demos/perl-advent-2026](https://github.com/kfly8/kobaken.co/tree/main/demos/perl-advent-2026) にあります。

こんなセットアップはAIが簡単にやってくれるでしょう。

## おわりに

SPA、SSR with Node.js を利用せず、Perlアプリに部分的にTSXを利用する第三の選択肢、BarefootJSの提案でした。

5日目は [@John_7701](https://x.com/John_7701) さんの「日本語で書ける DSL を正規表現だけで作ったら、どこで壊れるか」です。お楽しみに！
