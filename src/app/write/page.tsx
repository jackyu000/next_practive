'use client'
import { useState } from 'react'
import { supabase } from "../../../lib/supabase"
import { useRouter } from 'next/navigation'
export default function Write() {
    const router = useRouter()
    const [form, setForm] = useState({ slug: '', title: '', excerpt: '', content: ''})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitMessage, setSubmitMessage] = useState<{type: 'success' | 'error', text: string} | null>(null)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value })
      }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)
        setSubmitMessage(null)
        
        try {
            const { error } = await supabase.from('posts').insert([
                {
                  slug: form.slug,
                  title: form.title,
                  excerpt: form.excerpt,
                  content: form.content,
                  created_at: new Date().toISOString()
                }
            ])
          
            if (!error) {
                setSubmitMessage({ type: 'success', text: 'Post created successfully!' })
                setForm({slug: '', title: '', excerpt: '', content: ''})
                
                // Redirect to the new post after a short delay
                setTimeout(() => {
                    router.push(`/blog/${form.slug}`)
                }, 1500)
            } else {
                setSubmitMessage({ type: 'error', text: `Error: ${error.message}` })
                console.error('Insert error:', error.message)
            }
        } catch (err) {
            setSubmitMessage({ type: 'error', text: 'An unexpected error occurred' })
            console.error('Submit error:', err)
        } finally {
            setIsSubmitting(false)
        }
    }

    return (
        <main className="container py-16 animate-fade-in">
            <div className="max-w-3xl mx-auto">
                <header className="mb-10 animate-slide-in-left">
                    <h1 className="text-3xl font-bold text-primary mb-2">Create New Post</h1>
                    <p className="text-muted">Share your thoughts and ideas with the world</p>
                </header>
                
                {submitMessage && (
                    <div className={`p-4 mb-6 rounded-lg animate-fade-in ${
                        submitMessage.type === 'success' ? 'bg-green-50 text-green-700 border border-green-200' : 
                        'bg-red-50 text-red-700 border border-red-200'
                    }`}>
                        {submitMessage.text}
                    </div>
                )}
                
                <form onSubmit={handleSubmit} className="space-y-6 animate-scale-in">
                    <div className="space-y-2">
                        <label htmlFor="slug" className="block text-sm font-medium text-primary">URL Slug</label>
                        <div className="relative">
                            <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-muted">/blog/</span>
                            <input
                                id="slug"
                                name="slug"
                                type="text"
                                placeholder="your-post-url"
                                value={form.slug}
                                onChange={handleChange}
                                required
                                className="w-full px-4 py-3 pl-14 rounded-lg border border-primary/20 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
                            />
                        </div>
                        <p className="text-xs text-muted">This will be the URL of your post. Use lowercase letters, numbers, and hyphens only.</p>
                    </div>
                    
                    <div className="space-y-2">
                        <label htmlFor="title" className="block text-sm font-medium text-primary">Title</label>
                        <input
                            id="title"
                            name="title"
                            type="text"
                            placeholder="An engaging title for your post"
                            value={form.title}
                            onChange={handleChange}
                            required
                            className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <label htmlFor="excerpt" className="block text-sm font-medium text-primary">Excerpt</label>
                        <textarea
                            id="excerpt"
                            name="excerpt"
                            placeholder="A brief summary of your post (1-2 sentences)"
                            value={form.excerpt}
                            onChange={handleChange}
                            required
                            rows={3}
                            className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
                        />
                    </div>
                    
                    <div className="space-y-2">
                        <label htmlFor="content" className="block text-sm font-medium text-primary">Content</label>
                        <textarea
                            id="content"
                            name="content"
                            placeholder="Write your post content here..."
                            value={form.content}
                            onChange={handleChange}
                            required
                            rows={12}
                            className="w-full px-4 py-3 rounded-lg border border-primary/20 bg-background/50 focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/40 transition-all"
                        />
                        <p className="text-xs text-muted">You can use plain text for now. Markdown support coming soon!</p>
                    </div>
                    
                    <div className="pt-4">
                        <button 
                            type="submit"
                            disabled={isSubmitting}
                            className={`px-6 py-3 rounded-lg bg-primary hover:bg-accent text-white font-medium transition-all hover:-translate-y-0.5 hover-glow flex items-center justify-center ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {isSubmitting ? (
                                <>
                                    <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Publishing...
                                </>
                            ) : 'Publish Post'}
                        </button>
                    </div>
                </form>
            </div>
        </main>
    );
}