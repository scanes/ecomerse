import { useEffect, useState } from 'react'
import Slideproduct from '../component/Slideproduct/Slideproduct'
import './InfoPages.css'

export function AboutPage() {
  return (
    <main className="info-page container">
      <h1>About us</h1>
      <p>Welcome to our store. We bring together a selection of products across technology and everyday accessories.</p>
    </main>
  )
}

export function ContactPage() {
  return (
    <main className="info-page container">
      <h1>Contact</h1>
      <p>Have a question about an order or a product? Contact our store team for assistance.</p>
    </main>
  )
}

export function BlogPage() {
  return (
    <main className="info-page container">
      <h1>Blog</h1>
      <p>News, product highlights, and useful tips from our store.</p>
    </main>
  )
}

const accessoryCategories = ['mobile-accessories', 'sports-accessories', 'womens-watches']

export function AccessoriesPage() {
  const [products, setProducts] = useState({})
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchAccessories = async () => {
      try {
        const results = await Promise.all(
          accessoryCategories.map(async (category) => {
            const response = await fetch(
              `https://dummyjson.com/products/category/${category}`,
            )

            if (!response.ok) {
              throw new Error(`Failed to load ${category} (${response.status})`)
            }

            const data = await response.json()
            return [category, data.products]
          }),
        )

        setProducts(Object.fromEntries(results))
      } catch (fetchError) {
        console.error('Error fetching accessories:', fetchError)
        setError('Unable to load accessories. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchAccessories()
  }, [])

  return (
    <main className="accessories-page">
      <div className="info-page container">
        <h1>Accessories</h1>
        <p>Browse accessories and complementary products.</p>
      </div>
      {loading && <p className="accessories-message">Loading accessories...</p>}
      {error && <p className="accessories-message" role="alert">{error}</p>}
      {!loading && !error && accessoryCategories.map((category) => (
        <Slideproduct
          key={category}
          data={products[category] || []}
          title={category.replaceAll('-', ' ')}
        />
      ))}
    </main>
  )
}
