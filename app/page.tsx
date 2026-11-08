import Link from "next/link";

export default function HomePage() {
  return (
    <main>
      <h1>星光引力</h1>
      <p>以创意与技术，构建下一代产品体验。</p>
      <Link href="/projects">查看项目</Link>
    </main>
  );
}
