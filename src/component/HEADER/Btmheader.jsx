import React from 'react'
import { Link } from 'react-router-dom'
import { IoMenuOutline } from 'react-icons/io5'
import LoginIcon from '@mui/icons-material/Login';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
function Btmheader() {
  const [categoryList, setCategoryList] = React.useState([]);
  const navlinks = [
    {
      title: "Home", link: "/"
    },
    {
      title: "About", link: "/about"
    },
    {
      title: "Contact", link: "/contact"
    },
    {
      title: "Accessories", link: "/accessories"
    },
    {
      title: "Blog", link: "/blog"
    }
  ];

  React.useEffect(() => {
    fetch("https://dummyjson.com/products/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategoryList(data);
        console.log(data);
      });
  }, []);
  console.log(categoryList);

  return (
    <div className='btm-header'>
      <div className="container">
        <nav className="nav">
          <div className="category-nav">
               <button className="category-btn" type="button">
              <IoMenuOutline />
              <span>Categories</span>
            </button>
            <div className="category-list">
              {categoryList.map((category) => {
                return <Link to={category.slug} key={category.slug}>{category.name}</Link>;
              })}
            </div>
          </div>
          <div className="nav-links">
            {navlinks.map((item) => (
              <Link to={item.link} key={item.link}>
                {item.title}
              </Link>
            ))}
          </div>
        </nav>
        <div className="icon-nav">
          <Link to="/"><LoginIcon /></Link>
          <Link to="/"><PersonAddIcon /></Link>
        </div>
      </div>
      
    </div>
  )
}

export default Btmheader
