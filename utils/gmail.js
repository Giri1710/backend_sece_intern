const nodemailer = require ('nodemailer')
require('dotenv').config()
let sendemail =async(email,userName)=>{
    try{
    const transporter = await nodemailer.createTransport({
    service:'gmail',//instead of host port it will act as combination of both host and port
    auth:{
        user:process.env.GMAILUSER,
        pass:process.env.GMAILPASSWORD
    }
})

let messageformat ={
    from: process.env.GMAILUSER, // sender address
    to: email, // list of recipients
    subject: "account creation on Hackhub", // subject line
    text: `Hi ,${userName} your account has been created successfully`, // plain text body
    html: "<b>Account Created Successfully</b>", // HTML body
  }

  await transporter.sendMail(messageformat)
  console.log('email sent successfully 🟢');
}catch(err){
    console.log('email not sent 🟥',err.message);
}
}

module.exports=sendemail;

