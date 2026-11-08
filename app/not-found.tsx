import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found-page">
      <span className="eyebrow">404 / NOT FOUND</span>
      <h1>这里还没有开放</h1>
      <p>你访问的页面不存在，或者内容仍在整理中。</p>
      <Link className="button button--light" href="/">
        返回首页
      </Link>
    </main>
  );
}
