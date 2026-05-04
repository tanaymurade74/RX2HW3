
const initialState = { inventory: [] , removedItems: [], remainingItems: 0 };

const inventoryReducer = (state = initialState, action) => {

    switch(action.type){
        case "ADD_ITEM":
            return {...state, inventory: [...state.inventory, action.payload]};
        case "REMOVE_ITEM":
            return {...state, removedItems: [...state.removedItems, action.payload]};
        case "FETCH_ITEM":
            return {...state, inventory: action.payload}
        case "FETCH_REMOVE_ITEM":
            return {...state, removedItems: action.payload}        
        default:
            return state;       

    }

}

export default inventoryReducer; 