"use client";

export default function ErrorPage({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  void error;

  return (
    <main className="error-page">
      <span className="eyebrow">TEMPORARY ERROR</span>
      <h1>页面暂时没有准备好</h1>
      <p>可能是一次短暂的加载问题，你可以直接重新尝试。</p>
      <button className="button button--light" type="button" onClick={retry}>
        重新加载
      </button>
    </main>
  );
}
