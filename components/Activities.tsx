export const Activities = () => {
  const activities = [
    { date: '2015-08-22', url: 'https://speakerdeck.com/kfly8/kong-jian-qing-bao-tan-suo-ji-chu-lun', title: '空間情報探索基礎論 | YAPC::Asia 2015' },
    { date: '2016-10-24', url: 'https://speakerdeck.com/kfly8/yun-yong-5nian-mu-falsewei-zhi-gemufalsexin-mi-purodakutokai-fa', title: '運用５年目の位置ゲームの新米プロダクト開発 #pmconfjp' },
    { date: '2018-11-13', url: 'https://tech.mobilefactory.jp/entry/2018/11/13/120500', title: '社内ISUCONをオリジナル問題で開催しました' },
    { date: '2018-10-24', url: 'https://kfly8.hatenablog.com/entry/2018/10/24/133501', title: 'WEB+DB PRESS vol.107 「Perl Hackers Hub」 第52回「Perlで堅牢な開発」に寄稿しました' },
    { date: '2019-02-05', url: 'https://blog.yapcjapan.org/entry/2019/02/05/160000', title: 'YAPC::Tokyoを終えて' },
    { date: '2019-09-09', url: 'https://tech.mobilefactory.jp/entry/2019/09/09/180000', title: 'The Perl Conference 2019 in Pittsburghに行ってきた' },
    { date: '2020-07-21', url: 'https://speakerdeck.com/kfly8/ming-ri-karadekiruxin-ren-falseonbodeingugaido',  title: '明日からできる新人のオンボーディングガイド | #kichijojipm 23' },
    { date: '2020-08-30', url: 'https://github.com/isucon/isucon10-qualify/pull/117', title: 'ISUCON10で参考実装のPerl移植をしました' },
    { date: '2021-03-30', url: 'https://speakerdeck.com/kfly8/yan-xiu-haibentodenakukomiyuniteizuo-ri', title: '研修はイベントでなくコミュニティ作り | #kichijojipm 26' },
    { date: '2021-08-13', url: 'https://github.com/isucon/isucon11-qualify/pull/1099', title: 'ISUCON11で参考実装のPerl移植をしました' },
    { date: '2021-12-15', url: 'https://kfly8.hatenablog.com/entry/2021/12/15/213610', title: 'WEB+DB Press Vol.126で「ISUCONの実装から最近のPerlを学ぶ」という題の記事を寄稿しました' },
    { date: '2021-12-25', url: 'https://tech.mobilefactory.jp/entry/2021/12/25/000000', title: '技術ブログが書ける開発をする'},
    { date: '2022-06-30', url: 'https://tech.mobilefactory.jp/entry/2022/06/30/200000', title: 'Perlの技術研修' },
    { date: '2022-07-14', url: 'https://github.com/isucon/isucon12-qualify/pull/164', title: 'ISUCON12で参考実装のPerl移植をしました' },
    { date: '2022-07-22', url: 'https://tech.mobilefactory.jp/entry/2022/07/22/184000', title: 'OSSのスポンサーを始めるときに、技術広報目線で考えたこと' },
    { date: '2022-08-30', url: 'https://kfly8.hatenablog.com/entry/2022/08/30/185300', title: 'エンジニアのためのお祭りの技術カンファレンスをオンラインで実施する｜YAPC::Japan::Onlineの場合' },
    { date: '2023-03-22', url: 'https://kfly8.hatenablog.com/entry/2023/03/22/015343', title: 'YAPC::Kyoto 2023 の運営をしました' },
    { date: '2023-04-07', url: 'https://ossan.fm/episode/235', title: 'Ossan.fm 235. コミュニティ活動への想い(ゲスト:kobakenさん)' },
    { date: '2023-06-17', url: 'https://kfly8.hatenablog.com/entry/2023/06/17/133950', title: '最近プログラミングが楽しい' },
    { date: '2023-08-26', url: 'https://kfly8.hatenablog.com/entry/2023/08/26/214805', title: 'ドキュメントでプログラミング言語に貢献する' },
    { date: '2023-11-09', url: 'https://kfly8.hatenablog.com/entry/2023/11/09/092623', title: 'perldoc.jp のこの1年の変化まとめと、次の1年' },
    { date: '2023-11-25', url: 'https://twitter.com/kfly8/status/1731330122635255994', title: 'ISUCON13で参考実装のPerl移植をしました' },
    { date: '2024-02-10', url: 'https://yapcjapan.org/2024hiroshima/', title: 'YAPC::Hiroshima 2024 の運営リーダーをしました' },
    { date: '2024-03-29', url: 'https://findy-code.io/engineer-lab/yapc2024', title: 'インタビュー「なぜ、YAPCはこれほど愛されるカンファレンスになったのか。運営の裏側をHiroshima 2024スタッフたちに聞いた」' },
    { date: '2024-05-30', url: 'https://findy-code.io/engineer-lab/influential-books-4', title: '寄稿「あなたのキャリアに影響を与えた本は何ですか？ 著名エンジニアの方々に聞いてみた【第四弾】」' },
    { date: '2025-03-08', url: 'https://speakerdeck.com/kfly8/perlnosheng-kinokori', title: 'きのこカンファレンス前夜祭で登壇「Perlの生きのこり」' },
    { date: '2025-09-15', url: 'https://github.com/kfly8/Mojolicious-Plugin-Inertia', title: 'Mojolicious::Plugin::Inertia をリリース' },
    { date: '2025-11-14', url: 'https://speakerdeck.com/kfly8/puroziekutonokong-qi-wodu-ndekai-fa-sitekureruperlnoaiturugahosii', title: 'YAPC::Fukuoka 2025 LT「プロジェクトの空気を読んで開発してくれるPerlのAIツールがほしい」' },
    { date: '2025-11-15', url: 'https://speakerdeck.com/kfly8/perlnosheng-kinokori-yapc-fukuoka-2025', title: 'YAPC::Fukuoka 2025 登壇「Perlの生きのこり」' },
    { date: '2025-12-20', url: 'https://github.com/piconic-ai/barefootjs', title: 'BarefootJS の開発を開始' },
    { date: '2026-08-08', url: 'https://github.com/piconic-ai/agent-koans', title: 'agent-koans をリリース' },
    { date: '2026-09-03', url: 'https://slide.community/@kfly8/barefootjs-testing', title: 'ToKyoto.js #3 登壇「BarefootJSの事例からみるテスト技法六選」' },
    { date: '2026-09-12', url: 'https://koma.piconic.ai/', title: 'koma をリリース' },
    { date: '2026-09-12', url: 'https://sora.piconic.ai/', title: 'sora をリリース' },
    { date: '2026-09-25', url: 'https://edit.piconic.ai/', title: 'pedit をリリース' },
    { date: '2026-09-26', url: 'https://peitho-studio.piconic.ai/', title: 'Peitho Studio をリリース' },
    { date: '2026-11-27', url: 'https://slide.community/', title: 'slide.community をリリース' },
    { date: '2026-12-08', url: 'https://perladvent.org/2026/2026-12-08.html', title: 'Perl Advent Calendar 2026 に寄稿「Perl meets TSX islands」' },
  ]

  const formatMMDD = (date: Date) => {
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = (date.getDate()).toString().padStart(2, '0');
    return `${month}-${day}`
  }

  const displayActivities = activities.reverse().map((activity, index, arr) => {
    const currentDate  = new Date(activity.date);
    const previousDate = index > 0 ? new Date(arr[index - 1].date) : null;
    const displayDate  = previousDate && currentDate.getFullYear() === previousDate.getFullYear() ? formatMMDD(currentDate) : activity.date

    return { ...activity, displayDate }
  });

  return (
    <>
      <section className="pr-8">
        <h1>Activities</h1>
        <ul>
          { displayActivities.map((activity) => (
            <li key={activity.url} className="flex items-baseline my-5">
              <span className="whitespace-nowrap font-light font-mono mr-[13px] w-20 text-right">{activity.displayDate}</span>
              <span className="flex-1">
                <a
                  href={activity.url}
                  className="underline decoration-dotted underline-offset-[0.2em] decoration-[var(--color-text-sub)] tracking-[0.03em] hover:decoration-[var(--color-text-main)]"
                >
                  {activity.title}
                </a>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

