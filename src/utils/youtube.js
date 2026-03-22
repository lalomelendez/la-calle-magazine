const YOUTUBE_API_KEY = import.meta.env.VITE_YOUTUBE_API_KEY

export async function searchYouTubeVideos(query, maxResults = 5) {
  const url = `https://www.googleapis.com/youtube/v3/search?part=snippet&type=video&q=${encodeURIComponent(query)}&maxResults=${maxResults}&key=${YOUTUBE_API_KEY}`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`YouTube API error: ${response.status}`)
  }

  const data = await response.json()
  return data.items.map((item) => ({
    videoId: item.id.videoId,
    title: item.snippet.title,
    channel: item.snippet.channelTitle,
    thumbnail: item.snippet.thumbnails?.medium?.url,
  }))
}

export async function getVideoDetails(videoId) {
  const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${videoId}&key=${YOUTUBE_API_KEY}`

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error(`YouTube API error: ${response.status}`)
  }

  const data = await response.json()
  if (data.items.length === 0) return null

  const item = data.items[0]
  return {
    videoId,
    title: item.snippet.title,
    channel: item.snippet.channelTitle,
    viewCount: item.statistics?.viewCount,
    thumbnail: item.snippet.thumbnails?.medium?.url,
  }
}
