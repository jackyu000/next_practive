import type { NextApiRequest, NextApiResponse } from 'next'
import { supabase } from "../../../lib/supabase"

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const { slug } = req.query

  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('slug', slug)
    .single()

  if (error) return res.status(404).json({ error: 'Post not found' })

  return res.status(200).json(data)
}
