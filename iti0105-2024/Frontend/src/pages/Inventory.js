import {useState, useLayoutEffect, useEffect, useRef} from 'react';
import { Button, Card, CardContent } from '@mui/material';
import { ChevronDown, Lock } from 'lucide-react';
import "bootstrap/dist/css/bootstrap.css";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import { NavLink, useNavigate } from 'react-router-dom';
import { GetToken, VerifyToken } from './TokenVerifier';
import './Inventory.css';


const Inventory = () => {
    const inventoryTeachersData = [
        { id: 1, id2: "Teachers-C-AgoLuberg", name: 'Luberg', fullname: 'Ago Luberg', image: require('../images/teachers/Ago_Luberg_common.png'), rarity: 'common', quantity: 0, locked: true },
        { id: 3, id2: "Teachers-C-MohammadTariqMeeran", name: 'Meeran', fullname: 'Mohammad Tariq Meeran', image: require('../images/teachers/Mohammad_common.png'), rarity: 'common', quantity: 0, locked: true },
        { id: 2, id2: "Teachers-C-JaanPenjam", name: 'Penjam', fullname: 'Jaan Penjam', image: require('../images/teachers/Jaan_Penjam_common.png'), rarity: 'common', quantity: 0, locked: true },
        { id: 4, id2: "Teachers-C-TanelTammet", name: 'Tammet', fullname: 'Tanel Tammet', image: require('../images/teachers/Tanel_Tammet_common.png'), rarity: 'common', quantity: 0, locked: true },
        { id: 5, id2: "Teachers-U-AgoLuberg", name: 'Luberg', fullname: 'Ago Luberg', image: require('../images/teachers/Ago_Luberg_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 8, id2: "Teachers-U-MohammadTariqMeeran", name: 'Meeran', fullname: 'Mohammad Tariq Meeran', image: require('../images/teachers/Mohammad_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 7, id2: "Teachers-U-JaanPenjam", name: 'Penjam', fullname: 'Jaan Penjam', image: require('../images/teachers/Jaan_Penjam_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 6, id2: "Teachers-U-TanelTammet", name: 'Tammet', fullname: 'Tanel Tammet', image: require('../images/teachers/Tanel_Tammet_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 9, id2: "Teachers-R-AgoLuberg", name: 'Luberg', fullname: 'Ago Luberg', image: require('../images/teachers/Ago_Luberg_rare.png'), rarity: 'rare', quantity: 0, locked: true },
        { id: 12, id2: "Teachers-R-MohammadTariqMeeran", name: 'Meeran', fullname: 'Mohammad Tariq Meeran', image: require('../images/teachers/Mohammad_rare.png'), rarity: 'rare', quantity: 0, locked: true },
        { id: 11, id2: "Teachers-R-JaanPenjam", name: 'Penjam', fullname: 'Jaan Penjam', image: require('../images/teachers/Jaan_Penjam_rare.png'), rarity: 'rare', quantity: 0, locked: true },
        { id: 10, id2: "Teachers-R-TanelTammet", name: 'Tammet', fullname: 'Tanel Tammet', image: require('../images/teachers/Tanel_Tammet_rare.png'), rarity: 'rare', quantity: 0, locked: true },
        { id: 13, id2: "Teachers-E-AgoLuberg", name: 'Luberg', fullname: 'Ago Luberg', image: require('../images/teachers/Ago_Luberg_epic.png'), video: require('../images/teachers/Ago_Luberg_epic.mp4'), rarity: 'epic', quantity: 0, locked: true },
        { id: 16, id2: "Teachers-E-MohammadTariqMeeran", name: 'Meeran', fullname: 'Mohammad Tariq Meeran', image: require('../images/teachers/Mohammad_epic.png'), video: require('../images/teachers/Mohammad_epic.mp4'), rarity: 'epic', quantity: 0, locked: true },
        { id: 15, id2: "Teachers-E-JaanPenjam", name: 'Penjam', fullname: 'Jaan Penjam', image: require('../images/teachers/Jaan_Penjam_epic.png'), video: require('../images/teachers/Jaan_Penjam_epic.mp4'), rarity: 'epic', quantity: 0, locked: true },
        { id: 14, id2: "Teachers-E-TanelTammet", name: 'Tammet', fullname: 'Tanel Tammet', image: require('../images/teachers/Tanel_Tammet_epic.png'), video: require('../images/teachers/Tanel_Tammet_epic.mp4'), rarity: 'epic', quantity: 0, locked: true },
        { id: 17, id2: "Teachers-L-AgoLuberg", name: 'Luberg', fullname: 'Ago Luberg', image: require('../images/teachers/Ago_Luberg_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
        { id: 20, id2: "Teachers-L-MohammadTariqMeeran", name: 'Meeran', fullname: 'Mohammad Tariq Meeran', image: require('../images/teachers/Mohammad_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
        { id: 19, id2: "Teachers-L-JaanPenjam", name: 'Penjam', fullname: 'Jaan Penjam', image: require('../images/teachers/Jaan_Penjam_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
        { id: 18, id2: "Teachers-L-TanelTammet", name: 'Tammet', fullname: 'Tanel Tammet', image: require('../images/teachers/Tanel_Tammet_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
    ];
    const inventoryBasketballData = [
        { id: 1, id2: "Basketball-C-Arop", name: 'Arop', fullname: 'Birk Birger Arop', image: require('../images/basketball_players/Birk_Birger_Arop_pilt.png'), video: require('../images/basketball_players/Birk_Birger_Arop_video.mp4'), rarity: 'common', quantity: 0, locked: true },
        { id: 2, id2: "Basketball-C-Pehka", name: 'Pehka', fullname: 'Ran Andre Pehka', image: require('../images/basketball_players/Ran_Andre_Pehka_pilt.png'), video: require('../images/basketball_players/Ran_Andre_Pehka_video.mp4'), rarity: 'common', quantity: 0, locked: true },
        { id: 3, id2: "Basketball-C-Tassa", name: 'Tassa', fullname: 'Aleksander Tassa', image: require('../images/basketball_players/Aleksander_Tassa_pilt.png'), video: require('../images/basketball_players/Aleksander_Tassa_video.mp4'), rarity: 'common', quantity: 0, locked: true },
        { id: 4, id2: "Basketball-U-Jurkatamm", name: 'Jurkatamm', fullname: 'Taavi Jurkatamm', image: require('../images/basketball_players/Taavi_Jurkatamm_uncommon_pilt.png'), video: require('../images/basketball_players/Taavi_Jurkatamm_uncommon_video.mp4'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 5, id2: "Basketball-U-Killing", name: 'Killing', fullname: 'Kris Killing', image: require('../images/basketball_players/Kris_Killing_uncommon_pilt.png'), video: require('../images/basketball_players/Kris_Killing_uncommon_video.mp4'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 6, id2: "Basketball-U-Valb", name: 'Välb', fullname: 'Kaarel Välb', image: require('../images/basketball_players/Kaarel_Välb_uncommon_pilt.png'), video: require('../images/basketball_players/Kaarel_Välb_uncommon_video.mp4'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 7, id2: "Basketball-R-Andre", name: 'Andre', fullname: 'Rasmus Andre', image: require('../images/basketball_players/Rasmus_Andre_rare_pilt.png'), video: require('../images/basketball_players/Rasmus_Andre_rare_video.mp4'), rarity: 'rare', quantity: 0, locked: true },
        { id: 8, id2: "Basketball-R-Jurgens", name: 'Jürgens', fullname: 'Carlos Jürgens', image: require('../images/basketball_players/Carlos_Jürgens_rare_pilt.png'), video: require('../images/basketball_players/Carlos_Jürgens_rare_video.mp4'), rarity: 'rare', quantity: 0, locked: true },
        { id: 9, id2: "Basketball-R-Varrak", name: 'Varrak', fullname: 'Alar Varrak', image: require('../images/basketball_players/Alar_Varrak_rare_pilt.png'), video: require('../images/basketball_players/Alar_Varrak_rare_video.mp4'), rarity: 'rare', quantity: 0, locked: true },        
        { id: 10, id2: "Basketball-E-Kitsing", name: 'Kitsing', fullname: 'Kristjan Kitsing', image: require('../images/basketball_players/Kristjan_Kitsing_epic_pilt.png'), video: require('../images/basketball_players/Kristjan_Kitsing_epic_video.mp4'), rarity: 'epic', quantity: 0, locked: true },
        { id: 11, id2: "Basketball-E-Post", name: 'Post', fullname: 'Siim-Markus Post', image: require('../images/basketball_players/Siim_Markus_Post_epic_pilt.png'), video: require('../images/basketball_players/Siim_Markus_Post_epic_video.mp4'), rarity: 'epic', quantity: 0, locked: true },
        { id: 12, id2: "Basketball-L-Metsalu", name: 'Metsalu', fullname: 'Oliver Metsalu', image: require('../images/basketball_players/Oliver_Metsalu_legendary_pilt.png'), video: require('../images/basketball_players/Oliver_Metsalu_legendary_video.mp4'), rarity: 'legendary', quantity: 0, locked: true },
    ];
    const inventoryChristmasData = [
        { id: 1, id2: "Christmas-C-Taltech", name: 'Taltech', fullname: 'Taltech - Christmas', image: require('../images/christmas/Christmas_TalTech_common.png'), rarity: 'common', quantity: 0, locked: true },
        { id: 2, id2: "Christmas-C-Spordiklubi", name: 'Sport', fullname: 'Spordiklubi - Christmas', image: require('../images/christmas/Christmas_TalTech_Spordiklubi_common.png'), rarity: 'common', quantity: 0, locked: true },
        { id: 3, id2: "Christmas-U-Tipikas", name: 'Juulius', fullname: 'Juulius Tipikas - Christmas', image: require('../images/christmas/Christmas_Juulius_Tipikas_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 4, id2: "Christmas-U-Voll", name: 'Hendrik', fullname: 'Hendrik Voll - Christmas', image: require('../images/christmas/Hendrik_Voll_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 5, id2: "Christmas-R-Kitsing", name: 'Kristjan', fullname: 'Kristjan Kitsing - Christmas', image: require('../images/christmas/Christmas_Kristjan_Kitsing_rare.png'), rarity: 'rare', quantity: 0, locked: true },
        { id: 6, id2: "Christmas-R-Tux", name: 'Tux', fullname: 'Killer Tux - Christmas', image: require('../images/christmas/Tux_killer.png'), rarity: 'rare', quantity: 0, locked: true },
        { id: 7, id2: "Christmas-E-Luberg", name: 'Ago', fullname: 'Ago Luberg - Christmas', image: require('../images/christmas/Ago_Luberg_Epic.png'), rarity: 'epic', quantity: 0, locked: true },
        { id: 8, id2: "Christmas-L-Land", name: 'Tiit', fullname: 'Tiit Land - Christmas', image: require('../images/christmas/Tiit_Land_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
        ];
    const inventoryTaltechData = [
        { id: 1, id2: "Taltech-C-Loodusteaduskond", name: 'Loodus', fullname: 'Loodusteaduskond - Taltech', image: require('../images/taltech/Loodusteaduskond_common.png'), rarity: 'common', quantity: 0, locked: true },
        { id: 2, id2: "Taltech-C-Majandusteaduskond", name: 'Majandus', fullname: 'Majandusteaduskond - Taltech', image: require('../images/taltech/Majandusteaduskond_common.png'), rarity: 'common', quantity: 0, locked: true },
        { id: 3, id2: "Taltech-U-Mereakadeemia", name: 'Meri', fullname: 'Mereakadeemia - Taltech', image: require('../images/taltech/Mereakadeemia_uncommon.png'), rarity: 'uncommon', quantity: 0, locked: true },
        { id: 4, id2: "Taltech-R-Inseneeriateaduskond", name: 'Inseneeria', fullname: 'Inseneeriateaduskond - Taltech', image: require('../images/taltech/Inseneeria_teaduskond_rare.png'), rarity: 'rare', quantity: 0, locked: true },
        { id: 5, id2: "Taltech-R-Taltech", name: 'Taltech', fullname: 'Taltechi logo - Taltech', image: require('../images/taltech/TalTech_logo_rare.png'), rarity: 'rare', quantity: 0, locked: true },
        { id: 6, id2: "Taltech-E-Tux", name: 'Tux', fullname: 'Tux - Taltech', image: require('../images/taltech/Tux_epic.png'), rarity: 'epic', quantity: 0, locked: true },
        { id: 7, id2: "Taltech-E-IT", name: 'IT', fullname: 'IT-teaduskond - Taltech', image: require('../images/taltech/It_teaduskond_epic.png'), rarity: 'epic', quantity: 0, locked: true },
        { id: 8, id2: "Taltech-L-Tipikas", name: 'Juulius', fullname: 'Juulius Tipikas - Taltech', image: require('../images/taltech/Juulius_Tipikas_legendary.png'), rarity: 'legendary', quantity: 0, locked: true },
        ];

    const [inventoryTeachers, setInventoryTeachers] = useState(inventoryTeachersData);
    const [inventoryBasketball, setInventoryBasketball] = useState(inventoryBasketballData);
    const [inventoryChristmas, setInventoryChristmas] = useState(inventoryChristmasData);
    const [inventoryTaltech, setInventoryTaltech] = useState(inventoryTaltechData);

    const [isFirstInventoryOpen, setIsFirstInventoryOpen] = useState(false);
    const [isSecondInventoryOpen, setIsSecondInventoryOpen] = useState(false);
    const [isThirdInventoryOpen, setIsThirdInventoryOpen] = useState(false);
    const [isFourthInventoryOpen, setIsFourthInventoryOpen] = useState(false);

    const [enlargedItem, setEnlargedItem] = useState(null);
    const [errorMessage, setErrorMessage] = useState("");
    const navigate = useNavigate();
    const initialized = useRef(false)

    const [karbux, setKarbux] = useState(''); // User's KarBux

    const token = GetToken();
    let serviceAddress = "http://127.0.0.1:8080/"

            const get_karbux = async () => {
                try {
                    const response_karbux = await fetch(serviceAddress + 'nexus/0', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            'operation' : 'get_karbux',
                            'token' : token,
                        }),
                    });
                    if (!response_karbux.ok) {
                        alert('Access was: "Failed to connect');
                        return
                    }
                    const karbux2 = await response_karbux.json();
                    setKarbux(karbux2['result']);
                } 
                catch (error) {
                    alert('Access was: "Failed to connect');
                }
            };
            get_karbux().then()

    useLayoutEffect(() => {
        if (!initialized.current) {
            initialized.current = true
            const check = async () => {
                if (await VerifyToken(GetToken()) === false) {
                    navigate("../login");
                }
            };
            check().then();

            const token = GetToken();
            let serviceAddress = "http://127.0.0.1:8080/"

            const get_inventory = async () => {
                try {
                    const response = await fetch(serviceAddress + 'nexus/0', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            'operation' : 'get_inventory',
                            'token' : token,
                            "collection" : "Teachers"
                        }),
                    });
                    if (!response.ok) {
                        navigate("../login");
                        return
                    }
                    const data = await response.json();
                    const updatedInventoryTeachers = inventoryTeachersData.map((teacher) => {
                        const quantityFromJson = data[teacher.id2];
                        console.log(quantityFromJson)
                        return {
                            ...teacher,
                            quantity: quantityFromJson !== undefined ? quantityFromJson : teacher.quantity,
                            locked: quantityFromJson > 0 ? false : teacher.locked
                        };
                    });
                    setInventoryTeachers(updatedInventoryTeachers);

                } catch (error) {
                    navigate("../login");
                }
            };
            get_inventory().then()

            const get_basketball = async () => {
                try {
                    const response = await fetch(serviceAddress + 'nexus/0', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            'operation' : 'get_inventory',
                            'token' : token,
                            "collection" : "Basketball"
                        }),
                    });
                    if (!response.ok) {
                        navigate("../login");
                        return
                    }
                    const data = await response.json();

                    const updatedInventoryBasketball = inventoryBasketballData.map((teacher) => {
                        const quantityFromJson = data[teacher.id2];
                        console.log(quantityFromJson)
                        return {
                            ...teacher,
                            quantity: quantityFromJson !== undefined ? quantityFromJson : teacher.quantity,
                            locked: quantityFromJson > 0 ? false : teacher.locked
                        };
                    });
                    setInventoryBasketball(updatedInventoryBasketball);

                } catch (error) {
                    navigate("../login");
                }
            };
            get_basketball().then()
            const get_christmas = async () => {
                try {
                    const response = await fetch(serviceAddress + 'nexus/0', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            'operation' : 'get_inventory',
                            'token' : token,
                            "collection" : "Christmas"
                        }),
                    });
                    if (!response.ok) {
                        navigate("../login");
                        return
                    }
                    const data = await response.json();

                    const updatedInventoryChristmas = inventoryChristmasData.map((christmas) => {
                        const quantityFromJson = data[christmas.id2];
                        console.log(quantityFromJson)
                        return {
                            ...christmas,
                            quantity: quantityFromJson !== undefined ? quantityFromJson : christmas.quantity,
                            locked: quantityFromJson > 0 ? false : christmas.locked
                        };
                    });
                    setInventoryChristmas(updatedInventoryChristmas);

                } catch (error) {
                    navigate("../login");
                }
            };
            get_christmas().then()

            const get_taltech = async () => {
                try {
                    const response = await fetch(serviceAddress + 'nexus/0', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            'operation' : 'get_inventory',
                            'token' : token,
                            "collection" : "Taltech"
                        }),
                    });
                    if (!response.ok) {
                        navigate("../login");
                        return
                    }
                    const data = await response.json();

                    const updatedInventoryTaltech = inventoryTaltechData.map((taltech) => {
                        const quantityFromJson = data[taltech.id2];
                        console.log(quantityFromJson)
                        return {
                            ...taltech,
                            quantity: quantityFromJson !== undefined ? quantityFromJson : taltech.quantity,
                            locked: quantityFromJson > 0 ? false : taltech.locked
                        };
                    });
                    setInventoryTaltech(updatedInventoryTaltech);

                } catch (error) {
                    navigate("../login");
                }
            };
            get_taltech().then()
        }
    }, [navigate]);

    const [_, forceUpdate] = useState(0);
    useEffect(() => {
        forceUpdate((prev) => prev + 1);
    }, [inventoryTeachers]);

    const [_2, forceUpdate2] = useState(0);
    useEffect(() => {
        forceUpdate2((prev) => prev + 1);
    }, [inventoryBasketball]);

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
            case 'common': return '#6B7280';
            case 'uncommon': return '#10B981';
            case 'rare': return '#3B82F6';
            case 'legendary': return '#FFD700';
            default: return '#D946EF';
        }
    };

    const getSellValue = (rarity) => {
        switch (rarity) {
          case 'common': return 50;
          case 'uncommon': return 100;
          case 'rare': return 200;
          case 'epic': return 400;
          case 'legendary': return 800;
          default: return 0;
        }
      };
    
    const closeEnlargedItem = () => {
        setEnlargedItem(null);
        setErrorMessage("");
    };

    const handleSell = (e) => {
        e.stopPropagation();
    
        if (enlargedItem.quantity === 1) {
            setErrorMessage("You can't sell the last card!");
            return;
        }
    
        let updatedInventory;
        let setInventoryFunction;
    
        if (enlargedItem.id2.startsWith("Teachers-")) {
            updatedInventory = [...inventoryTeachers];
            setInventoryFunction = setInventoryTeachers;
        } else if (enlargedItem.id2.startsWith("Basketball-")) {
            updatedInventory = [...inventoryBasketball];
            setInventoryFunction = setInventoryBasketball;
        } else if (enlargedItem.id2.startsWith("Christmas-")) {
            updatedInventory = [...inventoryChristmas];
            setInventoryFunction = setInventoryChristmas;
        } else if (enlargedItem.id2.startsWith("Taltech-")) {
            updatedInventory = [...inventoryTaltech];
            setInventoryFunction = setInventoryTaltech;
        } else {
            setErrorMessage("Unknown item type!");
            return;
        }
    
        const itemIndex = updatedInventory.findIndex(item => item.id === enlargedItem.id);
        
        const token = GetToken();
        let serviceAddress = "http://127.0.0.1:8080/"
        if (itemIndex !== -1) {
            const updatedItem = { ...updatedInventory[itemIndex] };
            console.log(updatedItem, updatedItem.quantity)
            const sell_card = async () => {
                try {
                    const response = await fetch(serviceAddress + 'nexus/0', {
                        method: 'POST',
                        headers: {
                            'Content-Type': 'application/json'
                        },
                        body: JSON.stringify({
                            'operation' : 'sell_card',
                            'token' : token,
                            "card" : updatedItem.id2,
                            "quantity" : updatedItem.quantity
                        }),
                    });
                    if (!response.ok) {
                        alert('Access was: "Failed to connect');
                        return
                    }
                    updatedItem.quantity -= 1;
                    updatedInventory[itemIndex] = updatedItem;
                    
                    setInventoryFunction(updatedInventory);
                    setEnlargedItem(updatedItem);
                    setErrorMessage("");
                } catch (error) {
                    alert('Access was: "Failed to connect');
                }
            };
            sell_card().then()
        

        } else {
            setErrorMessage("Item not found in inventory!");
        }
    };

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
                <Card className="top-full items-center left-0 mt-2 w-full sm:w-[600px] md:w-[700px] lg:w-[800px] z-10 border-4 border-fuchsia-950 bg-black">
                    <CardContent className="p-2">
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                            {inventoryItems.filter(item => !item.image.endsWith('.mp4')).map((item) => (
                                <Button
                                    key={item.id}
                                    variant="ghost"
                                    className={`p-2 h-auto aspect-auto hover:shadow-lg ${getHoverEffectClass(item.rarity)} relative card-glow card-glow-${item.rarity} ${item.locked ? 'cursor-not-allowed opacity-50' : ''}`} 
                                    onClick={(e) => {
                                        if (item.locked) {
                                            e.preventDefault();
                                            return;
                                        }
                                        e.stopPropagation();
                                        setEnlargedItem(item);
                                    }}
                                    disabled={item.locked}
                                >
                                    <div className="flex flex-col items-center justify-center">
                                        {item.locked ? (
                                            <div className="relative">
                                                <div className="absolute inset-0 bg-black bg-opacity-80 flex justify-center items-center">
                                                    <Lock className="text-white h-8 w-8" />
                                                </div>
                                                <img src={item.image} alt={item.name} className="w-full sm:w-[120px] md:w-[150px] lg:w-[180px] xl:w-[200px] h-auto max-h-[280px] object-cover opacity-30" />
                                            </div>
                                        ) : (
                                            <img src={item.image} alt={item.name} className="w-full sm:w-[120px] md:w-[150px] lg:w-[180px] xl:w-[200px] h-auto max-h-[280px] object-cover" />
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
        {/* KarBux Display */}
        <div className="karbux-display">
                KarBux: {karbux}
            </div>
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
                <NavLink className="nav-links" style={{maxHeight: 'max-content', backgroundColor: '#240053', border: 'solid #4900A9 2px', marginRight: '1vh', borderRadius: '60px'}} to="../profile">Go to Profile</NavLink>

            </div>

            <div className="flex flex-col items-center space-y-4 text-white">
                <InventoryDropdown
                    isOpen={isFirstInventoryOpen}
                    setIsOpen={setIsFirstInventoryOpen}
                    label="Teacher"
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

                <div className={`mt-4 ${isFirstInventoryOpen ? 'translate-y-[4vh]' : ''}${isSecondInventoryOpen ? 'translate-y-[4vh]' : ''}`}>
                    <InventoryDropdown
                        isOpen={isThirdInventoryOpen}
                        setIsOpen={setIsThirdInventoryOpen}
                        label="Christmas"
                        inventoryItems={inventoryChristmas}
                        setEnlargedItem={setEnlargedItem}
                    />
                </div>

                <div className={`mt-4 ${isFirstInventoryOpen ? 'translate-y-[4vh]' : ''}${isSecondInventoryOpen ? 'translate-y-[4vh]' : ''}${isThirdInventoryOpen ? 'translate-y-[4vh]' : ''}`}>
                    <InventoryDropdown
                        isOpen={isFourthInventoryOpen}
                        setIsOpen={setIsFourthInventoryOpen}
                        label="Taltech"
                        inventoryItems={inventoryTaltech}
                        setEnlargedItem={setEnlargedItem}
                    />
                </div>


                {enlargedItem && (
                    <div className="fixed-overlay" onClick={closeEnlargedItem}>
                        <Card className="enlarged-card relative"
                            style={{
                                '--rarity-color': getRarityColor(enlargedItem.rarity),
                                '--rarity-color-30': `${getRarityColor(enlargedItem.rarity)}4D`,
                                '--rarity-color-10': `${getRarityColor(enlargedItem.rarity)}1A`,
                                '--rarity-color-05': `${getRarityColor(enlargedItem.rarity)}0D`,
                            }}
                            oonClick={(e) => {
                                e.stopPropagation();
                                closeEnlargedItem();
                            }}
                        >
                            <span className="btn-label">
                                    <Button
                                        variant="contained"
                                        className="bg-red-200 text-red-600 px-3 py-1 rounded-md hover:bg-red-300 z-10"
                                        onClick={handleSell}
                                        disabled={enlargedItem.quantity <= 1}
                                    >
                                        Sell for {getSellValue(enlargedItem.rarity)}
                                    </Button>
                                    <br/>
                                    <span className={`text-lg font-bold ${getRarityClasses(enlargedItem.rarity)}`}>
                                        {enlargedItem.quantity > 1 && `${enlargedItem.quantity}x`}
                                    </span>
                                    {errorMessage && (
                                        <div className="text-red-600 mt-1 text-sm">{errorMessage}</div>
                                    )}
                                </span>
                            <span className="btn-inner">
                                <CardContent className="p-6 flex flex-col items-center justify-center h-full">
                                    {enlargedItem.video && enlargedItem.video.endsWith('.mp4') ? (
                                        <video
                                            src={enlargedItem.video}
                                            className="mb-4 object-contain"
                                            loop
                                            muted
                                            autoPlay
                                        />
                                    ) : (
                                        <img
                                            src={enlargedItem.image}
                                            alt={enlargedItem.fullname}
                                            className="mb-4 object-contain"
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
                        </Card>
                    </div>
                )}
            </div>
        </>
    );
};

export default Inventory;