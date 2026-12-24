import { guardEnv } from 'guard-env'

const env = guardEnv(process.env, {
    NEXT_PUBLIC_BASE_URL: String,
})

export const BASE_URL = env.NEXT_PUBLIC_BASE_URL as string

/** The picture shown when a page is shared. A JPEG, because some sites still ignore WebP here. */
export const OPEN_GRAPH_IMAGE = `${BASE_URL}/images/open-graph.jpg`
export const OPEN_GRAPH_IMAGE_SIZE = { width: 1200, height: 630 }
