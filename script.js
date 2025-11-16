

/* ===== DOM ELEMENT SELECTORS ===== */
// Get the search button element
const search = document.getElementById("search")
// Get the first h3 tag (used for displaying pokemon name)
const heading = document.getElementsByTagName("h3")[0]
// Get the first img tag (used for displaying pokemon sprite/image)
const image = document.getElementsByTagName("img")[0]
// Get the text input field where user types pokemon name
const charInput = document.getElementById("char_name")

/* ===== REAL-TIME SEARCH FUNCTIONALITY ===== */
// This event listener triggers whenever the user types or deletes text in the input field
charInput.addEventListener("input", () => {
    // Clear the image source immediately when user types/deletes
    image.src = ""
    // Clear the pokemon name heading
    heading.innerHTML = ""
})

/* ===== POKEMON SEARCH FUNCTION ===== */
// This event listener handles the search button click
search.addEventListener("click", () => {
    // Get the value from input field and convert to lowercase for API compatibility
    const search_item = document.getElementById("char_name").value.toLowerCase();
    
    // Make API call to Pokémon API to fetch pokemon data
    fetch(`https://pokeapi.co/api/v2/pokemon/${search_item}`)
    
    // First .then() handles the response from the server
    .then (response => {
        // Check if the response was successful (status code 200-299)
        if (!response.ok) {
            // If not successful, throw an error to be caught later
            throw new Error("ERROR OCCURED couldnt fetch data")
        }
        // Parse the response as JSON data
        return response.json()
    })
    
    // Second .then() handles the parsed JSON data from the API
    .then (data => {
        // Check if the pokemon name from API matches what user searched for
        if (search_item == data.name) {
            // Get the front sprite URL from the API response
            const pokemonsprite = data.sprites.front_default
            // Set the image source to display the pokemon sprite
            image.src = pokemonsprite
            // Display the pokemon name in uppercase
            heading.innerHTML = data.name.toUpperCase()
        }
    })
    
    // .catch() handles any errors that occurred during fetch or processing
    .catch(error => {
        // Log error to browser console for debugging purposes
        console.error("error, not found")
        // Display error message to user on the page
        heading.innerHTML = "POKÉMON NOT FOUND";
        // Clear the image when pokemon is not found
        image.src = "";
    })
})













// search.addEventListener("click",() =>{
//     fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//     .then (response => {
//         if (!response.ok)
//         {
//             throw new Error("ERROR OCCURED couldnt fetch data")
//         }
//         return response.json()
//         })
//     .then (data => console.log(data.name))
//     .catch(error => console.error(error)
//     )
 
//     // console.log("xxx")
// })

// }