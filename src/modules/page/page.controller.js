exports.viewPage = async(req,res,next)=>{
    try{
        res.render("page/profile")
    }catch(err){
        next(err)
    }
}