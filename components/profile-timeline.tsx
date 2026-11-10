import type { FounderFact } from "@/content/types";
import { profilePageContent } from "@/content/founder";

export function ProfileTimeline({ facts }: Readonly<{ facts: readonly FounderFact[] }>) {
  return (
    <section className="profile-timeline section-shell">
      <div className="profile-timeline__heading">
        <span className="eyebrow">CURRICULUM VITAE</span>
        <h2>CV 履历</h2>
      </div>
      {facts.length > 0 ? (
        <ol>
          {facts.map((fact) => (
            <li key={fact.id}>
              <span>{fact.period ?? fact.category}</span>
              <h3>{fact.title}</h3>
              <p>{fact.detail}</p>
            </li>
          ))}
        </ol>
      ) : (
        <div className="profile-timeline__pending">
          <strong>信息审核中</strong>
          <p>{profilePageContent.cvPendingNote}</p>
          <p>当前本地版不使用效果图中尚未核实的姓名、教育、奖项或客户信息。</p>
        </div>
      )}
    </section>
  );
}
