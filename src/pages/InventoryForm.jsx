import { useState } from "react";
import { addItem, removeItem } from "../actions";
import { useDispatch } from "react-redux";
const InventoryForm = () => {

    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState();
    const [type, setType] = useState("add");
    const dispatch = useDispatch();

    const handleAdd = (e) => {
        e.preventDefault();
        const payload = {
            itemName: name,
            itemQuantity: Number(quantity),
            entryType: type
        }
        if(type === "add"){
            dispatch(addItem(payload));
        }else{
            dispatch(removeItem(payload))
        }

        setName("");
        setQuantity(0)


    }

    return <div className="container">
        <h2>Inventory Admin App</h2>

        <form>
            <label>Item Name:</label><br/>
            <input type = "text" required value = {name} onChange = {(e) => setName(e.target.value) } />
            <br/><br/>
            <label>Item Quantity: </label><br/>
            <input type = "number" required value = {quantity} onChange = {e => setQuantity(e.target.value)}/>
            <br/><br/>
            <label>Enter Type:</label><br/>
            <select onChange = {e => setType(e.target.value) } >
                <option value = "add" >Add to Storage</option>
                 <option value = "remove">Remove from Storage</option>

            </select>
            <br/><br/>

            <button onClick = {handleAdd} >Add Item Data</button>
            
        </form>
    </div>
}

export default InventoryForm;