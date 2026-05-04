import { useSelector, useDispatch } from "react-redux";
import { getRemovedItems } from "../actions";
import { useEffect } from "react";

const RemovedItems = () => {

    const removedItems = useSelector(state => state.removedItems)
    const dispatch = useDispatch();

    const totalRemovedItems = removedItems.reduce((acc, item) => acc + Number(item.itemQuantity), 0)

    useEffect(( ) => {
        dispatch(getRemovedItems())
    }, [])

    return <div>
        <h2>Removed Items</h2>
        {removedItems.map(item => (
            <ul>
                <li>{item.itemName} - {item.itemQuantity}</li>
            </ul>
        ))}
        <h3>Total Removed Items : {totalRemovedItems}</h3>
    </div>
}
export default RemovedItems;