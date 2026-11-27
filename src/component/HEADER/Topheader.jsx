import { Link } from 'react-router-dom'
import { IoCartOutline, IoHeartOutline, IoSearchOutline } from 'react-icons/io5'
import logo from '../../img/logo.png'
import { useCart } from '../../context/useCart'

function Topheader() {
  const { itemCount } = useCart()

  return (
    <div className='top-header'>
      <div className="container">
        <Link to="/"><img src={logo} className="logo" alt="Logo" /></Link>
        <form action="" className="searchbox">
          <input type="text" name="search" placeholder="Search for products" id="search" />
          <button type="submit" >
            <IoSearchOutline />
          </button>
        </form>
        <div className="header-icon">
         <div className="icon">
          <IoHeartOutline />
          <span className="count">0</span>
       </div>
        <div className="icon">

          <IoCartOutline />
            <span className="count">{itemCount}</span>
            </div>
          </div>
        </div>
      </div>
   
  )
}

export default Topheader
