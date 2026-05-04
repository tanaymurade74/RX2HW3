import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { getInventoryItems, getRemovedItems } from "../actions";
const RemainingItems = () => {
    const inventory = useSelector(state => state.inventory);
    const removedItems = useSelector(state => state.removedItems);
    const dispatch = useDispatch();

   

    const inventoryTotal = inventory.reduce((acc, item) => acc + Number(item.itemQuantity), 0);
    const removedTotal = removedItems.reduce((acc, item) => acc + Number(item.itemQuantity), 0);

     useEffect(() => {
        dispatch(getInventoryItems());
        dispatch(getRemovedItems());
    }, [])

    
   return <div>
    <h2>Remaining Items in Inventory</h2>

    <h3>Inventory Total: {inventoryTotal - removedTotal} </h3>
   </div>
}

export default RemainingItems;