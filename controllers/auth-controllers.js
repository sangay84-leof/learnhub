// home

const home = async (req, res) => { 
    try {
        res.send("Welcome to the Register Page Sangay.");
    } catch (error) {
        console.log(error);
        res.status(500).send("Internal Server Error");
    }
}

module.exports = { home }