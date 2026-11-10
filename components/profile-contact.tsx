import Link from "next/link";

import { ContactMethods } from "@/components/contact-methods";
import { founder } from "@/content/founder";

export function ProfileContact() {
  return (
    <section className="profile-contact section-shell">
      <div>
        <span className="eyebrow">APPLICATIONS × COLLABORATION</span>
        <h2>职业机会与合作联系</h2>
        <p>公开联系方式确认后，这里将同时承接应聘沟通与产品合作。</p>
        {founder.resumeUrl ? (
          <a className="button button--ghost" href={founder.resumeUrl} download>
            下载 PDF 简历
          </a>
        ) : null}
        <Link className="text-link" href="/contact">
          查看合作说明 <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <ContactMethods />
    </section>
  );
}
