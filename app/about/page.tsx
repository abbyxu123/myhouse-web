import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";

import { media } from "@/content/media";
import { siteContent } from "@/content/site";

export const metadata: Metadata = {
  title: "公司与创始人｜星光引力",
  description: "了解星光引力如何把创始人的创意方法转化为 AI 软件与智能硬件能力。",
};

export default function AboutPage() {
  return (
    <main className="inner-page about-page">
      <header className="about-hero section-shell">
        <div className="about-hero__copy">
          <span className="eyebrow">COMPANY × FOUNDER</span>
          <h1>公司方向，与创始人的实践来自同一条路径</h1>
          <p>{siteContent.founderIntegration}</p>
        </div>
        <div className="about-hero__visual" aria-hidden="true">
          <span className="about-hero__ring" />
          <Image src={media.aiChip.src} width={760} height={570} alt="" priority />
        </div>
      </header>

      <section className="about-narrative section-shell">
        <div className="about-narrative__lead">
          <span className="eyebrow">THE PRACTICE</span>
          <h2>不是从艺术转向科技，而是把两者放进同一个产品问题</h2>
        </div>
        <div className="about-narrative__body">
          <p>
            创意视觉建立感受、语气与辨识度；AI 软件组织信息、交互与决策；智能硬件让能力进入真实空间和日常动作。
          </p>
          <p>
            星光引力希望处理的正是这些交界处：一个想法怎样被定义，一项技术怎样被理解，一套体验怎样拥有自己的形态和表达。
          </p>
          <p className="about-narrative__pending">
            创始人公开姓名、完整履历与已核实荣誉将在本人确认后补充。本机预览不使用效果图中的临时姓名或未经核实信息。
          </p>
        </div>
      </section>

      <section className="about-values section-shell">
        <article>
          <span>CREATIVE</span>
          <h2>用审美建立理解</h2>
          <p>让视觉承担信息、情绪和产品定位，而不仅仅提供装饰。</p>
        </article>
        <article>
          <span>TECHNOLOGY</span>
          <h2>用技术扩展体验</h2>
          <p>选择与真实问题匹配的 AI 和硬件能力，不为了技术标签增加复杂度。</p>
        </article>
        <article>
          <span>PRODUCT</span>
          <h2>用产品连接两端</h2>
          <p>在用户、技术、商业与品牌之间，建立能够持续演进的共同结构。</p>
        </article>
      </section>

      <section className="about-next section-shell">
        <h2>从项目与个人主页，了解这套方法怎样进入真实实践</h2>
        <div className="about-next__actions">
          <Link className="button button--light" href="/projects">
            查看项目 <span aria-hidden="true">↗</span>
          </Link>
          <Link className="button button--ghost" href="/profile">
            查看个人主页 <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
