import { capabilities } from "@/content/site";
import { getPublicEntries } from "@/lib/public-content";

export function CapabilityGrid() {
  const publicCapabilities = getPublicEntries(capabilities);

  return (
    <div className="capability-grid">
      {publicCapabilities.map((capability, index) => (
        <article className="capability-card" key={capability.id}>
          <span className="capability-card__index">0{index + 1}</span>
          <h3>{capability.title}</h3>
          <p>{capability.description}</p>
        </article>
      ))}
    </div>
  );
}
