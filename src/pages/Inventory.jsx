import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { getInventoryItems } from "../actions";
const Inventory = () => {
    const inventory = useSelector(state => state.inventory)
    
    console.log(inventory)
    const dispatch = useDispatch();


    const totalInventory = inventory.reduce((acc, item) => acc + Number(item.itemQuantity), 0)

    useEffect(() => {
        dispatch(getInventoryItems());
    }, [])


    return <div>
        <h2>Inventory Items</h2>
        {inventory.map((item, index)=> (
            <ul>
                <li key={index}>{item.itemName} - {item.itemQuantity}</li>
            </ul>
        ))}

        <h3>Total Inventory Items: {totalInventory}</h3>

    </div>
}

export default Inventory;