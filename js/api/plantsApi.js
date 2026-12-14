
export const getPlantsData = async () =>{

    const response = await fetch("http://localhost:3000/plants");

    if(!response.ok){
        throw new Error("Error while Fetching Data");
    }

    return await response.json();
}

export const createPlant = async (plant) =>{
    
    const response = await fetch("http://localhost:3000/plants" , {
        method : "POST",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify(plant)
    })
    
     if(!response.ok){
         throw new Error("Error while Creating Plant");
        }
        
        return await response.json();



}

export const updatePlant = async (id , plant) =>{
    const response = await fetch(`http://localhost:3000/plants/${id}` , {
        method : "PATCH",
        headers : {"Content-Type" : "application/json"},
        body : JSON.stringify(plant)
    })
     if(!response.ok){
         throw new Error("Error while Updating Plant");
        }
        
        return await response.json();
}

export const deletePlant = async (id) =>{
    const response = await fetch(`http://localhost:3000/plants/${id}` ,{
        method : "DELETE"
    })

    if(!response.ok){
         throw new Error("Error while Deleting Plant");
        }
}

export const filterPlants = async (search = "" , category = "All" , sortBy = "name" , order = "asc", page = 1, limit = 8) =>{

    const params = new URLSearchParams();

    if(search){
        params.set("name_like" , search)
    }

    if(category !== "All"){

        params.set("category" , category)

    }

    if(sortBy){
        params.set("_sort" , sortBy);
        params.set("_order" , order)
    }

    params.set("_page", page); 
    params.set("_limit", limit);
    const response = await fetch(`http://localhost:3000/plants?${params}`)

    if(!response.ok){
         throw new Error("Error while fetching Plant");
        }
        
        const plants = await response.json();
        const total = Number(response.headers.get("X-Total-Count")) || plants.length;
        return {plants , total}
}
