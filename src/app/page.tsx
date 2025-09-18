export default function Home() {
  return (
    <main className="container">
      <section className="grid">
        <div className="card">
          <h1 className="text-3xl font-bold mb-4">
            Welcome to my blog
          </h1>
          <p className="text-muted">
            I'm excited to share my thoughts on web development, embedded systems, and all things tech. Whether you're a beginner or a seasoned developer, I hope you find something helpful here.
          </p>
        </div>

        <div className="flex">
          <div className="card flex-1">
            <h2 className="text-xl font-semibold">Latest Posts</h2>
            <div className="space-y-4 mt-4">
              {/* Placeholder for blog posts */}
              <div className="p-4 bg-secondary rounded-md">
                <h3 className="font-medium">Getting Started with Next.js</h3>
                <p className="text-sm text-muted mt-2">Learn the basics of Next.js and build your first app...</p>
              </div>
            </div>
          </div>

          <div className="card flex-1">
            <h2 className="text-xl font-semibold">Featured Projects</h2>
            <div className="space-y-4 mt-4">
              {/* Placeholder for projects */}
              <div className="p-4 bg-secondary rounded-md">
                <h3 className="font-medium">Market Practice App</h3>
                <p className="text-sm text-muted mt-2">A modern web application built with Next.js...</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
