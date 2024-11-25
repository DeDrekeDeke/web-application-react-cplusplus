import { useState, useLayoutEffect } from 'react';
import { Button, Card, CardContent } from '@mui/material';
import { ChevronDown, Lock } from 'lucide-react';
import "bootstrap/dist/css/bootstrap.css";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { NavLink, useNavigate } from 'react-router-dom';
import { GetToken, VerifyToken } from './TokenVerifier';
import './Inventory.css';

export const inventoryTeachersData = [
    { id: 1, name: 'Luberg', fullname: 'Ago Luberg', image: require('../images/teachers/Ago_Luberg_common.png'), rarity: 'common', quantity: 0, locked: true },
    { id: 2, name: 'Tammet', fullname: 'Tanel Tammet', image: require('../images/teachers/Tanel_Tammet_common.png'), rarity: 'common', quantity: 0, locked: true },
    { id: 3, name: 'Penjam', fullname: 'Jaan Penjam', image: require('../images/teachers/Jaan_Penjam_common.png'), rarity: 'common', quantity: 0, locked: true },
    { id: 4, name: 'Meeran', fullname: 'Mohammad Tariq Meeran', image: require('../images/teachers/Mohammad_common.png'), rarity: 'common', quantity: 0, locked: true },
    { id: 5, name: 'Luberg', fullname: 'Ago Luberg', image: require('../images/teachers/Ago_Luberg_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
    { id: 6, name: 'Tammet', fullname: 'Tanel Tammet', image: require('../images/teachers/Tanel_Tammet_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
    { id: 7, name: 'Penjam', fullname: 'Jaan Penjam', image: require('../images/teachers/Jaan_Penjam_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
    { id: 8, name: 'Meeran', fullname: 'Mohammad Tariq Meeran', image: require('../images/teachers/Mohammad_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
    { id: 9, name: 'Luberg', fullname: 'Ago Luberg', image: require('../images/teachers/Ago_Luberg_rare.png'), rarity: 'rare', quantity: 0, locked: true },
    { id: 10, name: 'Tammet', fullname: 'Tanel Tammet', image: require('../images/teachers/Tanel_Tammet_rare.png'), rarity: 'rare', quantity: 0, locked: true },
    { id: 11, name: 'Penjam', fullname: 'Jaan Penjam', image: require('../images/teachers/Jaan_Penjam_rare.png'), rarity: 'rare', quantity: 0, locked: true },
    { id: 12, name: 'Meeran', fullname: 'Mohammad Tariq Meeran', image: require('../images/teachers/Mohammad_rare.png'), rarity: 'rare', quantity: 0, locked: true },
    { id: 13, name: 'Luberg', fullname: 'Ago Luberg', image: require('../images/teachers/Ago_Luberg_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
    { id: 14, name: 'Tammet', fullname: 'Tanel Tammet', image: require('../images/teachers/Tanel_Tammet_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
    { id: 15, name: 'Penjam', fullname: 'Jaan Penjam', image: require('../images/teachers/Jaan_Penjam_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
    { id: 16, name: 'Meeran', fullname: 'Mohammad Tariq Meeran', image: require('../images/teachers/Mohammad_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
];

export const inventoryBasketballPlayersData = [
    { id: 1, name: 'Varrak', fullname: 'Alar Varrak', image: require('../images/basketball_players/Alar_Varrak_pilt.png'), video: require('../images/basketball_players/Alar_Varrak_video.mp4'), quantity: 0, locked: true },
    { id: 2, name: 'Tassa', fullname: 'Aleksander Tassa', image: require('../images/basketball_players/Aleksander_Tassa_pilt.png'), video: require('../images/basketball_players/Aleksander_Tassa_video.mp4'), quantity: 0, locked: true },
    { id: 3, name: 'Arop', fullname: 'Birk Birger Arop', image: require('../images/basketball_players/Birk_Birger_Arop_pilt.png'), video: require('../images/basketball_players/Birk_Birger_Arop_video.mp4'), quantity: 0, locked: true },
    { id: 4, name: 'Välb', fullname: 'Kaarel Välb', image: require('../images/basketball_players/Kaarel_Välb_pilt.png'), video: require('../images/basketball_players/Kaarel_Välb_video.mp4'), quantity: 0, locked: true },
    { id: 5, name: 'Killing', fullname: 'Kris Killing', image: require('../images/basketball_players/Kris_Killing_pilt.png'), video: require('../images/basketball_players/Kris_Killing_video.mp4'), quantity: 0, locked: true },
    { id: 6, name: 'Kitsing', fullname: 'Kristjan Kitsing', image: require('../images/basketball_players/Kristjan_Kitsing_pilt.png'), video: require('../images/basketball_players/Kristjan_Kitsing_video.mp4'), quantity: 0, locked: true },
    { id: 7, name: 'Metsalu', fullname: 'Oliver Metsalu', image: require('../images/basketball_players/Oliver_Metsalu_pilt.png'), video: require('../images/basketball_players/Oliver_Metsalu_video.mp4'), quantity: 0, locked: true },
    { id: 8, name: 'Pehka', fullname: 'Ran Andre Pehka', image: require('../images/basketball_players/Ran_Andre_Pehka_pilt.png'), video: require('../images/basketball_players/Ran_Andre_Pehka_video.mp4'), quantity: 0, locked: true },
    { id: 9, name: 'Andre', fullname: 'Rasmus Andre', image: require('../images/basketball_players/Rasmus_Andre_pilt.png'), video: require('../images/basketball_players/Rasmus_Andre_video.mp4'), quantity: 0, locked: true },
    { id: 10, name: 'Post', fullname: 'Siim-Markus Post', image: require('../images/basketball_players/Siim_Markus_Post_pilt.png'), video: require('../images/basketball_players/Siim_Markus_Post_video.mp4'), quantity: 0, locked: true },
    { id: 11, name: 'Jurkatamm', fullname: 'Taavi Jurkatamm', image: require('../images/basketball_players/Taavi_Jurkatamm_pilt.png'), video: require('../images/basketball_players/Taavi_Jurkatamm_video.mp4'), quantity: 0, locked: true },
    { id: 12, name: 'Jürgens', fullname: 'Carlos Jürgens', image: require('../images/basketball_players/Carlos_Jürgens_pilt.png'), video: require('../images/basketball_players/Carlos_Jürgens_video.mp4'), quantity: 0, locked: true },

];


const Inventory = () => {
    const [inventoryTeachers, setInventoryTeachers] = useState(inventoryTeachersData); // Keep track of inventory items
    const [inventoryBasketball, setInventoryBasketball] = useState(inventoryBasketballPlayersData); // Keep track of basketball inventory items
    const [enlargedItem, setEnlargedItem] = useState(null); // Keep track of enlarged item
    const [isFirstInventoryOpen, setIsFirstInventoryOpen] = useState(false);
    const [isSecondInventoryOpen, setIsSecondInventoryOpen] = useState(false);
    const [errorMessage, setErrorMessage] = useState(""); // For showing error message on sell attempt
    const navigate = useNavigate();

    // Check user token for authentication
    useLayoutEffect(() => {
        const check = async () => {
            if (await VerifyToken(GetToken()) === false) {
                navigate("../login");
            }
        };
        check();
    }, [navigate]);

    // Handle the rarity classes for text and hover effects
    const getHoverEffectClass = (rarity) => {
        switch (rarity) {
            case 'common': return 'text-gray hover:shadow-gray-500';
            case 'uncommon': return 'hover:shadow-green-500';
            case 'rare': return 'hover:shadow-blue-500';
            case 'legendary': return 'hover:shadow-yellow-600';
            default: return 'hover:shadow-fuchsia-500';
        }
    };

    const getRarityClasses = (rarity) => {
        switch (rarity) {
            case 'common': return 'text-gray-500';
            case 'uncommon': return 'text-green-500';
            case 'rare': return 'text-blue-500';
            case 'legendary': return 'text-yellow-600';
            default: return 'text-fuchsia-500';
        }
    };

    const getRarityColor = (rarity) => {
        switch (rarity) {
            case 'common': return '#6B7280'; // gray-500
            case 'uncommon': return '#10B981'; // green-500
            case 'rare': return '#3B82F6'; // blue-500
            case 'legendary': return '#FFD700';
            default: return '#D946EF'; // fuchsia-500
        }
    };

    // Close enlarged item view
    const closeEnlargedItem = () => {
        setEnlargedItem(null);
        setErrorMessage(""); // Clear error message when closing the view
    };

    // Handle selling of item, update the inventory
    const handleSell = (e) => {
        e.stopPropagation(); // Prevent closing the enlarged item card

        // Only allow selling if the quantity is more than 1
        if (enlargedItem.quantity === 1) {
            setErrorMessage("You can't sell the last card!");
            return;
        }

        // Update the correct inventory state based on item type (teacher or basketball)
        const updatedInventory = enlargedItem.rarity ? [...inventoryTeachers] : [...inventoryBasketball]; 
        const itemIndex = updatedInventory.findIndex(item => item.id === enlargedItem.id);

        if (itemIndex !== -1) {
            const updatedItem = updatedInventory[itemIndex];
            updatedItem.quantity -= 1;

            if (updatedItem.quantity === 0) {
                updatedInventory.splice(itemIndex, 1); // Remove item if quantity is 0
            } else {
                updatedInventory[itemIndex] = updatedItem; // Update item with new quantity
            }

            // Update the inventory state based on the item type
            if (enlargedItem.rarity) {
                setInventoryTeachers(updatedInventory);
            } else {
                setInventoryBasketball(updatedInventory);
            }
            // Update the enlarged item (or close if quantity is 0)
            setEnlargedItem(updatedItem.quantity > 0 ? updatedItem : null);
            setErrorMessage(""); // Clear error message after successful sell
        }
    };

    // Inventory dropdown for displaying item categories

    const InventoryDropdown = ({ isOpen, setIsOpen, label, inventoryItems, setEnlargedItem }) => (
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
                <Card className="top-full items-center left-0 mt-2 w-[400px] z-10 border-4 border-fuchsia-950 bg-black">
                    <CardContent className="p-2">
                        <div className="grid grid-cols-4 gap-3">
                            {inventoryItems.filter(item => !item.image.endsWith('.mp4')).map((item, index) => (
                                <Button
                                    key={item.id}
                                    variant="ghost"
                                    className={`p-2 h-auto aspect-auto hover:shadow-lg ${getHoverEffectClass(item.rarity)} relative card-glow card-glow-${item.rarity} ${item.locked ? 'cursor-not-allowed opacity-50' : ''}`} 
                                    onClick={(e) => {
                                        if (item.locked) {
                                            e.preventDefault(); // Prevent click on locked items
                                            return; // Do not proceed further for locked items
                                        }
                                        e.stopPropagation();
                                        setEnlargedItem(item); // Set enlarged item on click for unlocked items
                                    }}
                                    disabled={item.locked} // Disable button entirely for locked items
                                >
                                    <div className="flex flex-col items-center justify-center">
                                        {item.locked ? (
                                            <div className="relative">
                                                <div className="absolute inset-0 bg-black bg-opacity-80 flex justify-center items-center">
                                                    <Lock className="text-white h-8 w-8" />
                                                </div>
                                                <img src={item.image} alt={item.name} className="w-[100px] h-[140px] object-cover opacity-30" />
                                            </div>
                                        ) : (
                                            <img src={item.image} alt={item.name} className="w-[100px] h-[140px] object-cover" />
                                        )}
                                        <span className={`text-xs mt-2 text-center ${getRarityClasses(item.rarity)}`}>{item.name}</span>
                                    </div>
                                    {item.quantity > 1 && (
                                        <span className="absolute bottom-6 bg-black text-white rounded-full text-xs w-6 h-6 flex items-center justify-center">
                                            {item.quantity}
                                        </span>
                                    )}
                                </Button>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    );

      

    return (
        <>
            <nav className="navbar">
                <div className="nav-links">
                    <Row>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to="../">Home</NavLink></Col>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to="../getpack">Get Pack</NavLink></Col>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to="../shop">Shop</NavLink></Col>
                        <Col><NavLink className={({isActive}) => (isActive ? "active" : "nav-links")} to="../inventory">Inventory</NavLink></Col>
                    </Row>
                </div>
            </nav>
            <div className="nav-links">
                <NavLink className="nav-links" style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginRight: '1vh', borderRadius: '60px'}} to="../profile">Go to profile</NavLink>
                <NavLink className="nav-links" style={{maxHeight: 'max-content', backgroundColor: '#4F0063', border: 'solid #DB00FF 2px', borderRadius: '60px'}} to="../login">Log Out</NavLink>
            </div>

            <div className="flex flex-col items-center space-y-4 text-white">
                <InventoryDropdown
                    isOpen={isFirstInventoryOpen}
                    setIsOpen={setIsFirstInventoryOpen}
                    label="Teachers"
                    inventoryItems={inventoryTeachers}
                    setEnlargedItem={setEnlargedItem}
                />

                <div className={`mt-4 ${isFirstInventoryOpen ? 'translate-y-[4vh]' : ''}`}>
                    <InventoryDropdown
                        isOpen={isSecondInventoryOpen}
                        setIsOpen={setIsSecondInventoryOpen}
                        label="Basketball"
                        inventoryItems={inventoryBasketball}
                        setEnlargedItem={setEnlargedItem}
                    />
                </div>

                {enlargedItem && (
                    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50" onClick={closeEnlargedItem}>
                        <Card className="w-[500px] aspect-auto relative"
                            style={{
                                '--rarity-color': getRarityColor(enlargedItem.rarity),
                                '--rarity-color-30': `${getRarityColor(enlargedItem.rarity)}4D`,
                                '--rarity-color-10': `${getRarityColor(enlargedItem.rarity)}1A`,
                                '--rarity-color-05': `${getRarityColor(enlargedItem.rarity)}0D`,
                            }}
                        >
                            <span className="btn-inner">
                                <span className="btn-label">
                                    <Button
                                        variant="contained"
                                        className="bg-red-200 text-red-600 px-4 py-2 rounded-md hover:bg-red-300 z-10"
                                        onClick={handleSell}
                                        disabled={enlargedItem.quantity <= 1}
                                    >
                                        Sell
                                    </Button>
                                    <br/>
                                    <span className={`text-lg font-bold ${getRarityClasses(enlargedItem.rarity)}`}>
                                            {enlargedItem.quantity > 1 && `${enlargedItem.quantity}x`}
                                        </span>
                                    {errorMessage && (
                                        <div className="text-red-600 mt-2 text-sm">{errorMessage}</div>
                                    )}
                                    <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                                    {enlargedItem.video && enlargedItem.video.endsWith('.mp4') ? (
                    <video
                        src={enlargedItem.video}
                        className="w-full h-full mb-4 object-contain"
                        loop
                        muted
                        autoPlay
                    />
                ) : (
                    <img
                        src={enlargedItem.image}
                        alt={enlargedItem.fullname}
                        className="max-w-full h-full object-contain mb-4"
                    />
                )}

                <span
                    className={`text-xl font-semibold ${getRarityClasses(enlargedItem.rarity)}`}
                >
                    {enlargedItem.fullname}
                </span>
                                    </CardContent>
                                </span>
                                <span className="btn-background" />
                            </span>
                        </Card>
                    </div>
                )}
            </div>
        </>
    );
};

export default Inventory;
