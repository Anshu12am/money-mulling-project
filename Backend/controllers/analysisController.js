const fs = require("fs");
const csv = require("csv-parser");
const Transiction = require("../models/transictionModel");
const Account = require("../models/accountModel");
const analyzeGraph = require("../services/graphAnalysisService");

exports.analyzeFile = async (req,res)=>{
  if(!req.file){
    return res.status(400).json({error:"csv file is required"})
  }

  const transictions = [];

  fs.createReadStream(req.file.path).pipe(csv()).on("data",row=>{
    transictions.push({
      sender:row.sender,
      receiver:row.receiver,
      amount:Number(row.amount),
      timestamp:new Date()
    })
  }).on("end",async()=>{
    await Transiction.deleteMany();
    await Transiction.insertMany(transictions);

    const result = analyzeGraph(transictions);
    await Account.deleteMany();
    const accountToSave = Object.keys(result.accountDetails).map(id=>({
      accountId: id,
      ...result.accountDetails[id]
    }))
    await Account.insertMany(accountToSave);
    fs.unlinkSync(req.file.path);
    res.json(result)
  })

}