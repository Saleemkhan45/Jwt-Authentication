// const jwt = require("jsonwebtoken");

// app.post("/login", async (req, res) => {
//     const {email, password} = req.body;

//     const user = await user.findOne({email});
//     if(!user) return res.status(404).json({message: "user not found"});

//     const isMatch = await bcrypt.compare(password, user.password);
//     if(!isMatch) return res.status(401).json({message: "Wrong password and email"})

//         const token = jwt.sign(
//             {id: user._id},
//             "SECRETE_KEY",
//             {expiresIn: "1h"}
//         );
//         res.json({token})
// })



//LOGIN USER (COMPARE PASSWORD)
const jwt = require("jsonwebtoken");
app.post("/login", async (req, res) => {
    const {email, password} = req.body;

    const user = await user.findOne({ email });
    if(!user) return res.status(404).json({message: "User not found"});

    const isMatch = await bcrypt.compare(password, user.password);
    if(!isMatch) return res.status(401).json({message: "Wrong email and password"})

        const token = jwt.sign(
            { id: user._id},
            "SECRETE_ KEY",
            {expiresIn: "1h"}
        )
        res.json({token})
})
