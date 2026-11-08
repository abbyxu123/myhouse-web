import Link from "next/link";

export function ContactCta() {
  return (
    <section className="contact-cta section-shell">
      <span className="eyebrow">START A CONVERSATION</span>
      <h2>让一个想法，形成可以被看见和使用的产品</h2>
      <p>
        如果你正在探索 AI 产品、智能硬件、原创 IP 或新的消费体验，可以从一次具体的问题开始。
      </p>
      <Link className="button button--light" href="/contact">
        联系合作 <span aria-hidden="true">↗</span>
      </Link>
    </section>
  );
}
