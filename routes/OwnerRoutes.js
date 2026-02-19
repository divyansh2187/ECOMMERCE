const express = require(`express`);
const router = express.Router();
const OwnerModel = require(`../models/owner`);


if (process.env.NODE_ENV === "development") {

    router.post("/create", async(req, res) => {
        let owner = await OwnerModel.find();
        if (owner.length > 0) {
            return res
                .send(503)
                .send("unauthorized")
        }
        let { fullname, email, password } = req.body;


        let createdOwner = await OwnerModel.create({
            fullname,
            email,
            password,
        })

        res.status(201)
            .send(createdOwner); 
    });


    router.get("/", (req, res) => {
        res.send("hey  its working");
    });

}

module.exports = router;