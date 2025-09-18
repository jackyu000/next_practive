'use client'

import type { Post } from "../../../../components/BlogCard"
import { useParams, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function BlogPost({ params }: { params: { slug: string } }) {
    const router = useRouter()
    const { slug } = useParams() as { slug: string }
    const [post, setPost] = useState<Post>()
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        setIsLoading(true)
        fetch(`/api/posts/${slug}`)
            .then((res) => res.json())
            .then((data) => {
                setPost(data)
                setIsLoading(false)
            })
            .catch((error) => {
                console.error('Error fetching post:', error)
                setIsLoading(false)
            })
    }, [slug])

    if (isLoading) {
        return (
            <div className="container py-12">
                <div className="max-w-3xl mx-auto">
                    <div className="animate-pulse space-y-4">
                        <div className="h-8 bg-primary/5 rounded w-3/4"></div>
                        <div className="h-4 bg-primary/5 rounded w-1/4"></div>
                        <div className="space-y-3 pt-6">
                            <div className="h-4 bg-primary/5 rounded"></div>
                            <div className="h-4 bg-primary/5 rounded"></div>
                            <div className="h-4 bg-primary/5 rounded w-5/6"></div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }

    if (!post) {
        return (
            <div className="container py-12">
                <div className="max-w-3xl mx-auto text-center space-y-4">
                    <h1 className="text-2xl font-semibold text-primary">Post Not Found</h1>
                    <p className="text-muted">The blog post you're looking for doesn't exist or has been moved.</p>
                    <button 
                        onClick={() => router.push('/blog')}
                        className="button bg-primary hover:bg-accent text-foreground px-4 py-2 rounded-md transition-all hover:-translate-y-0.5"
                    >
                        Back to Blog
                    </button>
                </div>
            </div>
        )
    }

    return (
        <main className="container py-16 min-h-[80vh]">
            <article className="max-w-3xl mx-auto animate-fade-in">
                {/* Header */}
                <header className="space-y-4 mb-8 stagger-animation">
                    <h1 className="text-4xl font-bold text-primary animate-slide-in-left">
                        {post.title}
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-muted animate-slide-in-right">
                        <time className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                            </svg>
                            {new Date().toLocaleDateString('en-US', { 
                                year: 'numeric', 
                                month: 'long', 
                                day: 'numeric' 
                            })}
                        </time>
                        <span className="text-primary/20">•</span>
                        <span className="flex items-center gap-1">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            5 min read
                        </span>
                    </div>
                </header>

                {/* Content */}
                <div className="prose prose-lg prose-primary max-w-none stagger-animation">
                    <p className="text-muted leading-relaxed mb-6 animate-fade-in">
                        {post.excerpt}
                    </p>
                    <div className="text-foreground leading-relaxed space-y-6 animate-scale-in">
                        {post.content}
                    </div>
                </div>

                {/* Footer */}
                <footer className="mt-24 pt-8 border-t border-primary/10 animate-fade-in" style={{ animationDelay: '0.3s' }}>
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                        <button 
                            onClick={() => router.push('/blog')}
                            className="text-muted hover:text-foreground transition-colors flex items-center gap-2"
                        >
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                            </svg>
                            Back to Blog
                        </button>
                        <div className="flex items-center gap-4">
                            <button className="text-muted hover:text-foreground transition-colors flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                </svg>
                                Share
                            </button>
                            <span className="text-primary/20">•</span>
                            <button className="text-muted hover:text-foreground transition-colors flex items-center gap-2">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
                                </svg>
                                Save
                            </button>
                        </div>
                    </div>
                </footer>
            </article>
        </main>
    )
}