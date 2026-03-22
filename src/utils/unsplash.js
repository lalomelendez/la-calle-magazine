const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY
const UNSPLASH_APP_ID = import.meta.env.VITE_UNSPLASH_APP_ID

export async function searchUnsplashPhotos(query, perPage = 10) {
  const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=${perPage}`

  const response = await fetch(url, {
    headers: {
      Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
    },
  })

  if (!response.ok) {
    throw new Error(`Unsplash API error: ${response.status}`)
  }

  const data = await response.json()
  return data.results.map((photo) => ({
    url: photo.urls.regular,
    thumb: photo.urls.thumb,
    alt: photo.alt_description || photo.urls.description,
    credit: {
      name: photo.user.name,
      link: photo.user.links.html,
    },
  }))
}

export async function getRandomPhoto(query) {
  const url = `https://api.unsplash.com/photos/random?query=${encodeURIComponent(query)}`

  const response = await fetch(url, {
    headers: {
      Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
    },
  })

  if (!response.ok) {
    throw new Error(`Unsplash API error: ${response.status}`)
  }

  const photo = await response.json()
  return {
    url: photo.urls.regular,
    thumb: photo.urls.thumb,
    alt: photo.alt_description,
    credit: {
      name: photo.user.name,
      link: photo.user.links.html,
    },
  }
}

export { UNSPLASH_APP_ID }
