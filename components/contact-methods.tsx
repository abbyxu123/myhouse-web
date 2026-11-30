import { contact } from "@/content/contact";

export function ContactMethods() {
  if (!contact.verified || !contact.approvedForPublic) {
    return (
      <div className="contact-methods contact-methods--pending">
        <span>CONTACT DETAILS</span>
        <strong>{contact.note}</strong>
        <p>
          Public contact details will appear after final approval. 当前页面不展示未确认的邮箱、微信二维码或其他私人联系方式。
        </p>
      </div>
    );
  }

  return (
    <div className="contact-methods">
      {contact.email ? (
        <a href={`mailto:${contact.email}`}>
          <span>邮箱</span>
          <strong>{contact.email}</strong>
        </a>
      ) : null}
      {contact.wechatQrCode ? (
        <div>
          <span>微信</span>
          <strong>扫描公开二维码联系</strong>
        </div>
      ) : null}
    </div>
  );
}
