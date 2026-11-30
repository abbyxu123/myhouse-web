import Link from "next/link";

import { launchContent } from "@/content/launch";

export function LaunchContact() {
  return (
    <section className="launch-contact section-shell" id="contact">
      <span className="launch-contact__index">04 — CONTACT</span>
      <div className="launch-contact__copy">
        <p className="eyebrow">{launchContent.contact.eyebrow}</p>
        <h2>{launchContent.contact.title.en}</h2>
        <p className="launch-contact__title-zh" lang="zh-CN">
          {launchContent.contact.title.zh}
        </p>
      </div>
      <div className="launch-contact__action">
        <p>{launchContent.contact.summary.en}</p>
        <p lang="zh-CN">{launchContent.contact.summary.zh}</p>
        <Link
          aria-label={`${launchContent.contact.action.en} / ${launchContent.contact.action.zh}`}
          className="button button--light"
          href="/contact"
        >
          {launchContent.contact.action.en}
          <span aria-hidden="true">↗</span>
        </Link>
      </div>
    </section>
  );
}
