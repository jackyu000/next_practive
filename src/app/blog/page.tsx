'use client'

import BlogCard from "../../../components/BlogCard";
import type {Post} from "../../../components/BlogCard"
//import { posts } from "../../../data/posts";
import ZoomBoard from "components/ZoomBoard";


import { useEffect, useState } from 'react'


export default function Blog() {
    const [posts, setPosts] = useState<Post[]>([])

    useEffect(() => {
        fetch('/api/posts')
        .then((res) => res.json())
        .then((data) => setPosts(data))
    }, [])
    
    return (
        <ZoomBoard>
            {posts.map((post, i) => (
                <BlogCard 
                key={post.slug} 
                post={post} 
                initialPos={{
                    x: Math.floor(Math.random() * 800),   // random x position up to 800px
                    y: Math.floor(Math.random() * 600),   // random y position up to 600px
                  }}
                />
            ))}
        </ZoomBoard>
    );
}