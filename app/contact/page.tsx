import type { Metadata } from "next";

import { ContactMethods } from "@/components/contact-methods";

export const metadata: Metadata = {
  title: "联系合作｜星光引力",
  description: "与星光引力讨论 AI 产品、智能硬件、原创 IP 与创意科技合作。",
};

export default function ContactPage() {
  return (
    <main className="inner-page contact-page">
      <section className="contact-page__intro section-shell">
        <span className="eyebrow">CONTACT</span>
        <h1>从一个具体的问题开始</h1>
        <p>
          如果你正在定义新的 AI 产品、智能硬件、原创 IP 或年轻化消费体验，可以带着场景、问题和现有条件来交流。
        </p>
      </section>

      <section className="contact-page__body section-shell">
        <div className="contact-page__brief">
          <span>合作沟通建议包含</span>
          <ol>
            <li>你正在解决什么问题</li>
            <li>产品目前处于什么阶段</li>
            <li>希望共同完成的具体范围</li>
            <li>已有时间、团队与技术条件</li>
          </ol>
        </div>
        <ContactMethods />
      </section>
    </main>
  );
}
