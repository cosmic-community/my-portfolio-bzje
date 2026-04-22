export const metadata = {
  title: 'Contact | My Portfolio',
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-extrabold mb-4">
            Get in <span className="gradient-text">Touch</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <a
            href="mailto:hello@example.com"
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center border border-gray-100"
          >
            <div className="text-4xl mb-4">📧</div>
            <h3 className="font-bold mb-2">Email</h3>
            <p className="text-gray-600 text-sm">hello@example.com</p>
          </a>

          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center border border-gray-100"
          >
            <div className="text-4xl mb-4">💻</div>
            <h3 className="font-bold mb-2">GitHub</h3>
            <p className="text-gray-600 text-sm">@username</p>
          </a>

          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 text-center border border-gray-100"
          >
            <div className="text-4xl mb-4">💼</div>
            <h3 className="font-bold mb-2">LinkedIn</h3>
            <p className="text-gray-600 text-sm">/in/username</p>
          </a>
        </div>

        <div className="gradient-bg rounded-3xl p-12 text-white text-center shadow-2xl">
          <h2 className="text-3xl font-bold mb-4">Let's Create Something Amazing</h2>
          <p className="text-lg opacity-90 mb-6">
            I'm currently available for freelance work and collaborations.
          </p>
          <a
            href="mailto:hello@example.com"
            className="inline-block px-8 py-4 bg-white text-indigo-600 font-bold rounded-full hover:bg-gray-100 transition-colors"
          >
            Send me an email →
          </a>
        </div>
      </div>
    </div>
  );
}