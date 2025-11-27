
exports.uploadSingle = (req, res,next) =>{
    try{
        if(!req.file){
            const err = new Error("File not Found");
            err.status =400;
            throw err;
        }
        res.status(200).json({
            success : true,
            message : "File uploaded successfully",
            file : req.file
        });

    }
    catch(error){
        next(error);
        console.error("Error uploading file:", error);
    }
}