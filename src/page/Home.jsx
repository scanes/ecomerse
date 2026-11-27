import Heroslider from '../component/Heroslider'
import './Home.css'
import Slideproduct from '../component/Slideproduct/Slideproduct'
import { useEffect, useState } from 'react'

const categories = [
  'smartphones',
  'mobile-accessories',
  'laptops',
  'sports-accessories',
  'womens-watches',
]

function Home() {
  const [products, setProducts] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const results = await Promise.all(
          categories.map(async (category) => {
            const response = await fetch(`https://dummyjson.com/products/category/${category}`)

            if (!response.ok) {
              throw new Error(`Failed to load ${category} (${response.status})`)
            }

            const data = await response.json()
            return [category, data.products]
          })
        )

        setProducts(Object.fromEntries(results))
      } catch (error) {
        console.error('Error fetching products:', error)
        setError('Unable to load products. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchProducts()
  }, [])

  return (
    <main className="home-page">
      <Heroslider />
      {loading && <p>Loading products...</p>}
      {error && <p role="alert">{error}</p>}
      {!loading && !error && categories.map((category) => (
        <Slideproduct
          key={category}
          data={products[category]}
          title={category}
        />
      ))}
    </main>
  )
}

export default Home
