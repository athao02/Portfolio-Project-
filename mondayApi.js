import "dotenv/config";

const MONDAY_QUERY = `query {
  boards(ids: 18397429145) {
    items_page {
      items {
        id
        name
        column_values {
          id
          text
        }
      }
    }
  }
}
`;
    

// Make API Request 
// () => key request 

export const fetchFromMondayAPI  = async() => {
    //check if the token exsists. If not, error 
    if(!process.env.MONDAY_TOKEN) {
        throw new Error (
            "Missing MONDAY_TOKEN! Add it to your .env file."
        );
    }

const responcse = await fetch("https://api.monday.com/v2",{
    method:"POST",
    headers: {
        "Content-Type":"application/json", 
        Authorization: process.env.MONDAY_TOKEN,
    },
    body: JSON.stringify({query: MONDAY_TOKEN}),
});
// turn the response into a JavaScript object 
const data = await response.JSON();

return data;
}

fetchFromMondayAPI()
.then((data) => {
    console.log("yay! I fetched the data from monday.com!", ressult.status)

    // show the FUL JSON 
    //console.log(JSON.stringify(data, null, 2));
    console.log(result.data)
})
.catch((Error) => {
    console.error("reall!! You've have failed this city :(:")
    console.error("reason:", err.message);  

    process.exit(1);
})