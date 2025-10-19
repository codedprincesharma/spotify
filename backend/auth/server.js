import app from "./src/app.js";
import connectDb from "./src/db/db.js";

connectDb()




app.listen(5000, () => console.log("Auth server running on port 5000"));