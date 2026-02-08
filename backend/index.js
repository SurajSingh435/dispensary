const express = require('express'); // include express
const app = express(); 
require('./connection.js') // database connection established.


const cookieparser = require("cookie-parser")  // include cookie(include this when we are trying login code in user.js -> Controller)
app.use(cookieparser()) // cookie parser ko pass krdiya.(include this when we are trying login code in user.js -> MODELS)


require('dotenv').config({path:"./.env"}) // config env.(nodemailer)


app.use(express.json()) // data aye body k andar to directly json mein convert hojye.


const cors = require("cors")  // cors error(handling)
app.use(cors({
  credentials:true,
  origin:"http://localhost:5173"
}));


const userRoutes = require('./Routes/user') // user k ley routes creation.
app.use("/api/auth",userRoutes)


const facilityRoutes = require('./Routes/facility.js')  // facility k liye routes creation.
app.use("/api/facility",facilityRoutes)


const medicineRoutes = require('./Routes/medicine.js') // medicine k liye routes creation.
app.use("/api/medicine",medicineRoutes)


const hospitalRoutes = require('./Routes/nearByHospital.js') // hospital k liye routes creation.
app.use("/api/hospital",hospitalRoutes)


const notificationRoutes = require('./Routes/notification.js')  // notification k liye routes creation.
app.use("/api/notification",notificationRoutes)


const gallaryRoutes = require('./Routes/gallary.js')
app.use("/api/gallary",gallaryRoutes)


const historyRoutes = require('./Routes/history.js')
app.use("/api/history",historyRoutes)



// port number 400 p listen kro
app.listen(process.env.PORT, () => {
  console.log("Example app listening on port",process.env.PORT)
})