const sections = [
  {
    title: "Information we collect",
    body: "When you order or contact us on WhatsApp, we receive your name, phone number, message and any delivery details you send. Our hosting provider may also log technical data such as your IP address and browser type.",
  },
  {
    title: "How we use it",
    body: "We use your information to process orders, arrange delivery, answer questions and keep the website secure. We do not sell your information.",
  },
  {
    title: "Sharing",
    body: "We share only what is needed with delivery, payment and hosting providers. WhatsApp handles your messages under its own privacy policy.",
  },
  {
    title: "Keeping your data",
    body: "We keep order information only for as long as needed for our business and legal obligations.",
  },
  {
    title: "Your rights",
    body: "Under the Nigeria Data Protection Act 2023, you may ask to access, correct or delete your personal data, or object to how it is used.",
  },
  {
    title: "Contact us",
    body: "For privacy requests, email hello@example.com.",
  },
];

export const metadata = { title: "Privacy Policy | RaseBeauty" };

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-10 text-4xl font-light">Privacy Policy</h1>
      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.title} className="space-y-2">
            <h2 className="text-xl">{section.title}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
    </main>
  );
}