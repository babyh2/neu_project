import { contactContent as content } from "@/content/contact";
export function ContactFields() {
  return (
    <section className="contact-fields" aria-labelledby="contact-fields-title">
      <h2 id="contact-fields-title">{content.messageSectionHeading}</h2>
      <p className="contact-notice">{content.demoNotice}</p>
      {content.fields.map((field) => (
        <div className="contact-field" key={field.id}>
          <label htmlFor={`contact-${field.id}`}>{field.label}</label>
          {field.type === "textarea" ? (
            <textarea id={`contact-${field.id}`} name={field.id} rows={5} />
          ) : (
            <input id={`contact-${field.id}`} name={field.id} type={field.type} />
          )}
        </div>
      ))}
    </section>
  );
}
