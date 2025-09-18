export default function Header() {
  return (
    <header className="border-b border-primary/10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 animate-fade-in">
      <div className="container py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 animate-slide-in-left">
            <h1 className="text-xl font-semibold text-primary hover:text-accent transition-colors hover-lift animate-float">
              <a href="/">Practice Blog</a>
            </h1>
          </div>
          
          <nav className="flex items-center gap-6 animate-slide-in-right">
            <a href="/" className="text-muted hover:text-foreground transition-colors hover-lift">Home</a>
            <a href="/blog" className="text-muted hover:text-foreground transition-colors hover-lift">Blog</a>
            <a href="/about" className="text-muted hover:text-foreground transition-colors hover-lift">About</a>
            <a href="/write" className="button bg-primary hover:bg-accent text-foreground px-4 py-2 rounded-md transition-all hover:-translate-y-0.5 hover-glow">
              Write
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}