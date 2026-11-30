import { launchContent } from "@/content/launch";

export function LaunchCapabilities() {
  return (
    <section
      aria-labelledby="launch-capabilities-title"
      className="launch-capabilities section-shell"
      id="capabilities"
    >
      <div className="launch-section-heading">
        <p className="eyebrow">CAPABILITIES / 能力</p>
        <h2 id="launch-capabilities-title">
          One integrated practice,
          <br />
          from direction to reality.
        </h2>
        <p>从方向判断到产品落地，以同一套创意与技术方法持续推进。</p>
      </div>

      <div className="launch-capability-list">
        {launchContent.capabilities.map((capability, index) => (
          <article className="launch-capability" key={capability.id}>
            <span className="launch-capability__index">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="launch-capability__title">
              <h3>{capability.title.en}</h3>
              <span>{capability.title.zh}</span>
            </div>
            <div className="launch-capability__description">
              <p>{capability.description.en}</p>
              <p lang="zh-CN">{capability.description.zh}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
