import { TiUser } from "react-icons/ti";
import Container from '../Commponents/Container'
import logo from '../assets/logo.png'
import card from '../assets/card.png'
import { FaBarsProgress, FaCartShopping, FaSearchengin, FaSortDown, FaSortUp } from "react-icons/fa6";
import { useState } from "react";
import { RiDeleteBack2Fill } from "react-icons/ri";
const Header = () => {
    let [show, setShow] = useState(false)
    let [shop, setShop] = useState(false)
    return (
        <>
            <div className="bg-[#FFFFFF]">
                <Container>
                    <div className="py-[10px] flex justify-between  items-center">
                        <div className="w-4/12">
                            <a href="#"><img src={logo} alt="logo" /></a>
                        </div>
                        <div className="w-4/12">
                            <ul className='flex gap-3 items-center'>
                                <li className='text-[#767676] font-DM text-[14px] hover:text-[#262626] hover:font-bold hover:scale-150 duration-300 cursor-pointer w-[70px]'>Home</li>
                                <li className='text-[#767676] font-DM text-[14px] hover:text-[#262626] hover:font-bold hover:scale-150 duration-300 cursor-pointer w-[70px]'>Shop</li>
                                <li className='text-[#767676] font-DM text-[14px] hover:text-[#262626] hover:font-bold hover:scale-150 duration-300 cursor-pointer w-[70px]'>About</li>
                                <li className='text-[#767676] font-DM text-[14px] hover:text-[#262626] hover:font-bold hover:scale-150 duration-300 cursor-pointer w-[70px]'>Contacts</li>
                                <li className='text-[#767676] font-DM text-[14px] hover:text-[#262626] hover:font-bold hover:scale-150 duration-300 cursor-pointer w-[70px]'>Journal</li>
                            </ul>
                        </div>
                        <div className="w-4/12"></div>
                    </div>

                </Container>
            </div>
            <div className=" bg-[#F5F5F3]">
                <Container>
                    <div className="py-[10px] flex items-center justify-between">
                        <div className="w-3/12 flex items-center gap-2">
                            <FaBarsProgress />
                            <h1>Shop by Category</h1>
                        </div>
                        <div className="w-5/12 flex ">
                            <div className=" relative">
                                <form action="">
                                    <input className=' bg-[#FFFFFF] rounded-[5px] outline-none pl-[5px] w-[520px] px-[40px] py-[10px]' type="text" placeholder='Search Products' />
                                </form>
                                <div className=" absolute top-[23%]   right-2 ">
                                    <FaSearchengin className='text-[25px]' />
                                </div>
                            </div>
                        </div>
                        <div className="w-3/12 ">
                            <div className="flex justify-end items-center gap-5 relative">
                                <div onClick={() => setShow(!show)} className="flex items-center select-none relative">
                                    <TiUser className="text-[20px] " />
                                    <div className="flex items-center">
                                        {show ?

                                            <FaSortDown />
                                            :

                                            <FaSortUp />
                                        }
                                    </div>
                                    {show ? 
                                    ''
                                    : 
                                    
                                    <div className=" absolute top-[40px] right-0 w-[170px] border-1 text-center border-[#F0F0F0]">
                                        <div className="py-[5px] border-b-1 border-[#F0F0F0] hover:bg-[#2B2B2B] hover:text-[#FFFFFF] font-DM hover:font-bold text-[14px] duration-300">
                                            <a href="#">My Account</a>
                                        </div>
                                        <div className="py-[5px] border-b-1 border-[#F0F0F0] hover:bg-[#2B2B2B] hover:text-[#FFFFFF] font-DM hover:font-bold text-[14px] duration-300">

                                            <a href="#">Log Out</a>
                                        </div>



                                    </div>
                                    }
                                </div>
                                <div onClick={() => setShop(!shop)} className=" relative">
                                    <FaCartShopping />
                                </div>
                                <div className=" absolute top-[50px] right-0 w-[360px] bg-amber-300">
                                    <div className="flex items-center gap-2">
                                        <div className="w-[30%] p-[5px]">
                                            <img src={card} alt="Card-Product"  />
                                        </div>
                                        <div className=" flex items-center gap-3 ">
                                            <div className="">
                                                <p>Black Smart Watch</p>
                                            <p>$44.00</p>
                                            </div>
                                        <div className="">
                                        </div>
                                            <RiDeleteBack2Fill />
                                        </div>
                                    </div>
                                    <div className="pl-[5px] pb-[10px]">
                                        <p>Subtotal: <span>$44.00</span></p>
                                        <div className="flex gap-3 items-center justify-between px-[20px]">
                                            <div className="px-[30px] py-[10px] border-[#262626] hover:bg-[#262626] text-[#262626] text-[14px] font-bold hover:text-[#FFFFFF]  font-DM border-1 duration-300"><a href="#">View Cart</a></div>
                                            <div className="px-[30px] py-[10px] border-[#262626] hover:bg-[#262626] text-[#262626] text-[14px] font-bold hover:text-[#FFFFFF]  font-DM border-1 duration-300"><a href="">Checkout</a></div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </Container>
            </div>

        </>
    )
}

export default Header