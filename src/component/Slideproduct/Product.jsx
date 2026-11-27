import StarIcon from '@mui/icons-material/Star'
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import ShareIcon from '@mui/icons-material/Share' 
import { Link } from 'react-router-dom'
import { useCart } from '../../context/useCart'

function Product({ data }) {
  const { addToCart } = useCart()

  return (
    <div className='product'>
      <div className="img">
        <Link className="product-main-link" to={`/product/${data.id}`}>
          <img src={data.thumbnail} alt={data.title} />
          <p className='name-product'>{data.title}</p>
          <div className="star" aria-label={`Rated ${data.rating} out of 5`}>
            {[1, 2, 3, 4, 5].map((star) => (
              <StarIcon
                key={star}
                style={{ color: star <= Math.round(data.rating) ? '#f5a623' : '#d9d9d9' }}
              />
            ))}
          </div>
          <p className='price'>${data.price}</p>
        </Link>
        <div className="product-actions">
          <button className="product-action" type="button" aria-label="Add to favorites">
            <FavoriteBorderIcon />
          </button>
          <button className="product-action" type="button" aria-label="Share product">
            <ShareIcon />
          </button>
        </div>
        <button
          className='icon'
          type='button'
          aria-label={`Add ${data.title} to cart`}
          onClick={() => addToCart(data)}
        >
          <ShoppingCartIcon />
        </button>
      </div>
    </div>
  )
}

export default Product
