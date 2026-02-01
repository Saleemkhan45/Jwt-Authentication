// const bcrypt = require("bcryptjs")

// app.post("/register", async (req, res) => {
//     const {name, email, password} = req.body;

//     const hashedPassword = await bcrypt.hash(password, 10)

//     const user = await user.create({
//         name,
//         email,
//         password: hashedPassword
//     });
//     res. status(201).json({message: 'user Registred'})
// })

const bcrypt = require("bcryptjs");

app.post("/register", async (req, res) => {
    const {name, email, password} = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await user.create({
        name,
        email,
        password: hashedPassword
    })
    res.status(201).json({message: "user Registred"})
})