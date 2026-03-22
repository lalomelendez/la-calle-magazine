import spotsData from '../data/spotsData'
import dishesData from '../data/dishesData'
import chroniclesData from '../data/chroniclesData'

const database = {
  spots: spotsData,
  dishes: dishesData,
  chronicles: chroniclesData,
}

export async function fetchData(collection, delay = 800) {
  return new Promise((resolve) => {
    setTimeout(() => {
      const data = database[collection]
      if (data) {
        resolve(data)
      } else {
        reject(new Error(`Collection "${collection}" not found`))
      }
    }, delay)
  })
}

export async function fetchBySlug(collection, slug) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const items = database[collection]
      const item = items.find((i) => i.slug === slug)
      if (item) {
        resolve(item)
      } else {
        reject(new Error(`Item with slug "${slug}" not found in ${collection}`))
      }
    }, 800)
  })
}
