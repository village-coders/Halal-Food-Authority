import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Helmet } from "react-helmet-async";
import { ChevronDown } from "lucide-react";

const FAQPage = () => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(1);

  const faqs = t('faqPage.questions', { returnObjects: true });
  const faqList = Array.isArray(faqs) ? faqs : [];

  const faqSchema =
    faqList.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqList.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <div className="cert-procedure ">
      {faqSchema && (
        <Helmet>
          <script type="application/ld+json">
            {JSON.stringify(faqSchema)}
          </script>
        </Helmet>
      )}
      <section className="cert-hero">
        <h1>{t('faqPage.pageTitle')}</h1>
      </section>
      <section className="container faq-sec ">
        <div className="faq-column">
          <p className="title">
            {t('faqPage.description')}
          </p>
          <div className="faq-card">
            {faqList.map((faq) => (
              <div key={faq.id} className="faq-item border-bottom">
                <button
                  type="button"
                  className={`faq-question ${open === faq.id ? "active" : ""}`}
                  onClick={() => setOpen(open === faq.id ? null : faq.id)}
                  aria-expanded={open === faq.id}
                >
                  {faq.question}
                  <ChevronDown
                    className={`icon ${open === faq.id ? "rotate" : ""}`}
                    size={18}
                  />
                </button>
                {open === faq.id && (
                  <div className="faq-answer">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQPage;
