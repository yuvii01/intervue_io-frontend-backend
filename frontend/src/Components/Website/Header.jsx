import React, { useState } from 'react';
import Container from '../Container';
import { IoMdArrowDropdown } from "react-icons/io";
import { FaRegUser } from "react-icons/fa";
import { CiShoppingCart } from "react-icons/ci";
import { FaSearch } from "react-icons/fa";
import { GiHamburgerMenu } from "react-icons/gi";
import { Link } from 'react-router-dom';
import { IoClose } from "react-icons/io5";
import { useDispatch, useSelector } from 'react-redux';
import { logout } from '../../Reducers/UserSlice';
import { emptyCart } from '../../Reducers/cartSlice';

const Header = () => {
    const [toggle, setToggle] = useState(false);
    const dispatcher = useDispatch();
    const cart = useSelector(store => store.cart);
    const user = useSelector(store => store.user);
    console.log(user?.data?.role)
    console.log(user.data)
    const menuItems = [
        {
            name: "Home",
            url: "/"
        },
        {
            name: "Store",
            url: "/store"
        }, {
            name: "Iphone",
            url: "/iphone"
        }, {
            name: "Ipad",
            url: "/ipad"
        }, {
            name: "Macbook",
            url: "/macbook"
        }, {
            name: "Accessories",
            url: "/accessories"
        }
    ]

    console.log(user)

    return (
        <header className=' sticky top-0 bg-white z-[9999999999]'>
            <div className='shadow  	'>
                <Container >
                    <div className='hidden md:flex items-center p-3 justify-between '>
                        <div className='flex gap-3 items-center'>
                            <span>EN</span>
                            <IoMdArrowDropdown />
                            <span>₹</span>
                            <IoMdArrowDropdown />
                        </div>
                        <div className='flex gap-3 items-center'>
                            <FaRegUser />
                            {
                                user.data == null ?
                                    <Link to={'/login'}>
                                        <span>Login</span>
                                    </Link>
                                    :
                                    <>
                                       
                                       
                        </>
                            }

                        <Link to={'/cart'} className=' hover:text-red-500 cursor-pointer'>
                            <CiShoppingCart />
                        </Link>
                        
                        
                        <span className=''>{cart.data?.length} Items</span>
                        <span className='text-gray-400'>₹ {cart.total} </span>

                        {
                            (user?.data?.role === "admin" || user?.data?.role === "teacher") && 
                            <Link to={'/admin'}>
                                <span className='text-gray-400 hover:text-red-500'> Teacher Dashboard </span>
                            </Link>
                        }
                    
                        <FaSearch className='ml-10' />
                    </div>
            </div>
        </Container>
            </div >
           
        </header >
    );
}

export default Header;
