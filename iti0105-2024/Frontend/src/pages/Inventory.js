import './NavBar.css';
import {NavLink, useNavigate} from 'react-router-dom';
import {useLayoutEffect, useState} from 'react'
import { ChevronDown, X } from 'lucide-react'
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import "bootstrap/dist/css/bootstrap.css";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import {GetToken, VerifyToken} from "./TokenVerifier";


const inventoryItems = [
    { id: 1, name: '1', image: '/placeholder.svg?height=50&width=50' },
    { id: 2, name: '2', image: '/placeholder.svg?height=50&width=50' },
    { id: 3, name: '3', image: '/placeholder.svg?height=50&width=50' },
    { id: 4, name: '4', image: '/placeholder.svg?height=50&width=50' },
    { id: 5, name: '5', image: '/placeholder.svg?height=50&width=50' },
    { id: 6, name: '6', image: '/placeholder.svg?height=50&width=50' },
]
const Inventory = () => {
    const [isFirstInventoryOpen, setIsFirstInventoryOpen] = useState(false)
    const [isSecondInventoryOpen, setIsSecondInventoryOpen] = useState(false)
    const [enlargedItem, setEnlargedItem] = useState(null)
    const navigate = useNavigate();
    useLayoutEffect(()  => {
        const check = async () => {
            if (await VerifyToken(GetToken()).then() === false) {
                navigate("../login")
            }
        }
        check().then()
    }, [navigate]);
    const InventoryDropdown = ({ isOpen, setIsOpen, label }) => (
        <div className="relative">
            <Button
                variant="outline"
                className="w-[200px]"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-haspopup="true"
            >
                {label} <ChevronDown className={`ml-2 h-4 w-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </Button>
            {isOpen && (
                <Card className=" top-full items-center left-0 mt-2 w-[400px] z-10 border-4 border-fuchsia-950 bg-black">
                    <CardContent className="p-2">
                        <div className="grid grid-cols-5 gap-3">
                            {inventoryItems.map((item) => (
                                <Button
                                    key={item.id}
                                    variant="ghost"
                                    className="p-2 h-auto aspect-square hover:shadow-lg hover:shadow-fuchsia-500"
                                    onClick={(e) => {
                                        e.stopPropagation()
                                        setEnlargedItem(item)
                                    }}
                                >
                                    <div className="flex flex-col items-center justify-center">
                                        <img src={item.image} alt={item.name} className="w-8 h-8 mb-1" />
                                        <span className="text-xs text-center text-fuchsia-600">{item.name}</span>
                                    </div>
                                </Button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )

    const closeEnlargedItem = () => {
        setEnlargedItem(null)
    }

    return (
        <>
            <nav className='navbar'>
                <div className='nav-links'>
                    <Row>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../'>Home</NavLink></Col>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../getpack'>Get Pack</NavLink></Col>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../shop'>Shop</NavLink></Col>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to='../inventory'>Inventory</NavLink></Col>
                    </Row>
                </div>
            </nav>
            <div className='nav-links'>
                <NavLink className='nav-links' style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginRight: '1vh', borderRadius: '60px'}}  to='../profile'>Go to profile</NavLink>
                <NavLink className='nav-links' style={{maxHeight: 'max-content', backgroundColor: '#4F0063', border: 'solid #DB00FF 2px', borderRadius: '60px'}}  to='../login'>Log Out</NavLink>
            </div>
            <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                    <InventoryDropdown
                        isOpen={isFirstInventoryOpen}
                        setIsOpen={setIsFirstInventoryOpen}
                        label="Inventory 1"
                    />
                    <div
                        className={`mt-4 transition-all duration-300 ${
                            isFirstInventoryOpen ? 'translate-y-[4vh]' : ''
                        }`}
                    >
                        <InventoryDropdown
                            isOpen={isSecondInventoryOpen}
                            setIsOpen={setIsSecondInventoryOpen}
                            label="Inventory 2"
                        />
                    </div>
                </div>

                {enlargedItem && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                        <Card className="w-[300px] aspect-square relative">
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute top-2"
                                onClick={closeEnlargedItem}
                            >
                                <X className="h-4 w-4" />
                                <span className="sr-only">Close</span>
                            </Button>
                            <CardContent className="p-6 flex flex-col items-center justify-center h-full border-4 border-fuchsia-500">
                                <img src={enlargedItem.image} alt={enlargedItem.name} className="w-32 h-32 mb-4 border-4 border-fuchsia-500" />
                                <span className="text-xl font-semibold">{enlargedItem.name}</span>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>
        </>
    );
};

export default Inventory;