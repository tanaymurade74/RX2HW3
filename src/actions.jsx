
export const addItem = (payload) => async (dispatch) => {

    try{
        const response = await fetch("https://inventory-storage-app-backend-student-neog.replit.app/add-to-store", {
            method: "POST",
            headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })

        if(!response.ok){
            throw new Error("Unable to add item to inventory");
        }
        console.log(response);
        const data =  await response.json();
        console.log(data)
        if(data){
            dispatch({type: "ADD_ITEM", payload: data.data})
        }
    }catch(error){
        console.log("Error while adding item", error);
    }

}


export const removeItem = (payload) => async (dispatch) => {
    try{
        const response = await fetch("https://inventory-storage-app-backend-student-neog.replit.app/remove-from-store",{
            method: "POST",
            headers: {
            "Content-Type": "application/json"
            },
            body: JSON.stringify(payload)
        })
        if(!response.ok){
            throw new Error("Error response");
        }

        const data = await response.json();
        if(data){
            dispatch({type: "REMOVE_ITEM", payload: data});
        }
    }catch(error){
        console.log("Error while trying to add dispatched Item", error);
    }
}


export const getInventoryItems = () => async (dispatch)=>{
    try{
        const response = await fetch("https://inventory-storage-app-backend-student-neog.replit.app/storage-items");
        // console.log(response)
        const data = await response.json();
        console.log("Data",data)

        dispatch({type: "FETCH_ITEM", payload: data})


        
        
    }catch(error){
        console.log("Error while fetching items", error);
    }
}


export const getRemovedItems = () => async(dispatch) => {
    try{
        const response = await fetch("https://inventory-storage-app-backend-student-neog.replit.app/dispatched-from-store");

        const data = await response.json();

        dispatch({type: "FETCH_REMOVE_ITEM", payload: data})
    }catch(error){
        console.log("Error fetching removed items", error);
    }
}