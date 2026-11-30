import Link from "next/link";

import { launchContent } from "@/content/launch";

export function LaunchFounder() {
  return (
    <section className="launch-founder section-shell" id="about">
      <div className="launch-founder__copy">
        <p className="eyebrow">{launchContent.founder.eyebrow}</p>
        <h2>{launchContent.founder.title.en}</h2>
        <p className="launch-founder__title-zh" lang="zh-CN">
          {launchContent.founder.title.zh}
        </p>
        <div className="launch-founder__summary">
          <p>{launchContent.founder.summary.en}</p>
          <p lang="zh-CN">{launchContent.founder.summary.zh}</p>
        </div>
        <Link className="text-link" href="/about">
          Company &amp; practice / 了解公司 <span aria-hidden="true">↗</span>
        </Link>
      </div>

      <div className="launch-founder__visual" aria-hidden="true">
        <span className="launch-founder__orbit launch-founder__orbit--outer" />
        <span className="launch-founder__orbit launch-founder__orbit--inner" />
        <div className="launch-founder__core">
          <strong>AI</strong>
          <span>PRODUCT</span>
          <span>DESIGN</span>
        </div>
      </div>
    </section>
  );
}
