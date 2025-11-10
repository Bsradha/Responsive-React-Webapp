import React from 'react'
const navItems =[
    {name:"Home",href:'#'},
    {name:"About",href:'#about'},
    {name:"Company",href:'#company'},
    {name:"Services",href:'#Services'},
    {name:"Contact",href:'#contact'},

]
const Navbar = () => {
    const [isMenuOpen,setIsMenu] = useState(false);
    const toggleMenu =  () => setIsMenuOpen(!isMenuOpen);
  return (
    <nav className='fixed'>
        <div className=''>
            {/* Login */}
            <div className=''></div>            
        </div>
    </nav>
  )
}

export default Navbar
