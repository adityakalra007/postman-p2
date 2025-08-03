

const logger = (req,res,next)=>{
    console.log("Hello from Logger");
    next();

}

module.exports = logger;
