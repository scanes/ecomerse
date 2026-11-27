import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useCart } from '../context/useCart'
import './Productdetails.css'

function Productdetaills() {
  const { addToCart } = useCart()
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [selectedImage, setSelectedImage] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await fetch(`https://dummyjson.com/products/${id}`)

        if (!response.ok) {
          throw new Error(`Product request failed (${response.status})`)
        }

        const data = await response.json()
        setProduct(data)
        setSelectedImage(data.thumbnail || data.images?.[0] || '')
      } catch (fetchError) {
        console.error('Error fetching product:', fetchError)
        setError('Unable to load this product. Please try again later.')
      } finally {
        setLoading(false)
      }
    }

    fetchProduct()
  }, [id])

  if (loading) {
    return <main className="product-details container"><p>Loading product...</p></main>
  }

  if (error || !product) {
    return (
      <main className="product-details container">
        <p role="alert">{error || 'Product not found.'}</p>
        <Link className="product-details-back" to="/">Back to products</Link>
      </main>
    )
  }

  const images = [...new Set([product.thumbnail, ...(product.images || [])].filter(Boolean))]

  return (
    <main className="product-details container">
      <Link className="product-details-back" to="/">← Back to products</Link>

      <section className="product-details-content" aria-labelledby="product-title">
        <div className="product-details-gallery">
          <div className="product-details-image">
            <img src={selectedImage} alt={product.title} />
          </div>
          {images.length > 1 && (
            <div className="product-details-thumbnails" aria-label="Product images">
              {images.map((image) => (
                <button
                  className={image === selectedImage ? 'active' : ''}
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View ${product.title} image`}
                  aria-pressed={image === selectedImage}
                >
                  <img src={image} alt="" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="product-details-info">
          <p className="product-details-category">{product.category}</p>
          <h1 id="product-title">{product.title}</h1>
          <p className="product-details-rating">
            <span aria-label={`${product.rating} out of 5 stars`}>★</span> {product.rating} / 5
            {product.brand && <span className="product-details-brand"> · {product.brand}</span>}
          </p>
          <p className="product-details-price">${product.price}</p>
          {product.discountPercentage > 0 && (
            <p className="product-details-discount">
              {product.discountPercentage}% off
            </p>
          )}
          <p className="product-details-description">{product.description}</p>
          <p className="product-details-stock">
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>
          <button
            className="product-details-cart"
            type="button"
            disabled={product.stock <= 0}
            onClick={() => addToCart(product)}
          >
            Add to cart
          </button>
        </div>
      </section>
    </main>
  )
}

export default Productdetaills
