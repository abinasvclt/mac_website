export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      
      {/* HERO SECTION */}
      <section className="min-h-screen flex flex-col justify-center items-center text-center px-6">
        <div className="max-w-5xl">
          
          <p className="text-cyan-400 uppercase tracking-[0.3em] mb-6 text-sm">
            AI Workflow Automation & Intelligent Systems
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
            Leave repetitive work to AI.
            <br />
            <span className="text-cyan-400">
              Use your intelligence for a better tomorrow.
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
            MAC builds intelligent workflow automation systems for
            businesses, educational institutions, healthcare providers,
            and engineering professionals.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-cyan-400 text-black px-8 py-4 rounded-full font-semibold hover:bg-cyan-300 transition">
              Explore Services
            </button>

            <button className="border border-gray-600 px-8 py-4 rounded-full hover:border-cyan-400 transition">
              Contact MAC
            </button>
          </div>

        </div>
      </section>

      {/* SERVICES */}
      <section className="px-6 py-24 border-t border-gray-900">
        <div className="max-w-7xl mx-auto">

          <div className="mb-16">
            <p className="text-cyan-400 uppercase tracking-[0.2em] text-sm mb-4">
              Services
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              AI Solutions Built Around Real Workflows
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

            {[
              "AI Business Automation",
              "AI Solutions for Education",
              "WhatsApp AI Systems",
              "Healthcare Workflow Automation",
              "AI for Engineering & Construction",
              "Custom AI Product Development",
            ].map((service, index) => (
              <div
                key={index}
                className="border border-gray-800 rounded-3xl p-8 hover:border-cyan-400 transition"
              >
                <h3 className="text-2xl font-semibold mb-4">
                  {service}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  Intelligent workflow systems designed to reduce repetitive work,
                  improve communication, and accelerate productivity.
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* PRODUCTS */}
      <section className="px-6 py-24 border-t border-gray-900">
        <div className="max-w-7xl mx-auto">

          <div className="mb-16">
            <p className="text-cyan-400 uppercase tracking-[0.2em] text-sm mb-4">
              Products
            </p>

            <h2 className="text-4xl md:text-5xl font-bold">
              AI Products & Platforms
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8">

            {[
              "WhatsApp Tally Assistant",
              "Malayalam LSRW Learning Platform",
              "Homework AI Systems",
              "HPC/NEP Automation Tools",
            ].map((product, index) => (
              <div
                key={index}
                className="bg-zinc-900 rounded-3xl p-10 border border-zinc-800"
              >
                <h3 className="text-3xl font-semibold mb-4">
                  {product}
                </h3>

                <p className="text-gray-400 leading-relaxed">
                  Scalable AI-powered platforms focused on workflow automation,
                  education enhancement, and intelligent business operations.
                </p>
              </div>
            ))}

          </div>

        </div>
      </section>

      {/* WHY MAC */}
      <section className="px-6 py-24 border-t border-gray-900">
        <div className="max-w-5xl mx-auto text-center">

          <p className="text-cyan-400 uppercase tracking-[0.2em] text-sm mb-4">
            Why MAC
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            AI Solutions Focused on
            <span className="text-cyan-400"> Outcomes</span>
          </h2>

          <p className="text-gray-400 text-lg leading-relaxed">
            We help organizations automate repetitive processes,
            streamline workflows, improve productivity,
            and accelerate intelligent decision-making using AI-powered systems.
          </p>

        </div>
      </section>

      {/* CONTACT */}
      <section className="px-6 py-24 border-t border-gray-900">
        <div className="max-w-4xl mx-auto text-center">

          <p className="text-cyan-400 uppercase tracking-[0.2em] text-sm mb-4">
            Contact
          </p>

          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            Build Your Next AI Workflow With MAC
          </h2>

          <p className="text-gray-400 text-lg mb-10">
            Let’s discuss how AI can automate and transform your workflows.
          </p>

          <button className="bg-cyan-400 text-black px-10 py-5 rounded-full font-semibold hover:bg-cyan-300 transition">
            Contact MAC
          </button>

        </div>
      </section>

    </main>
  );
}