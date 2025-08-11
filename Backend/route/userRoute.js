import express from 'express';
import { userModel, newsModel, contactUsModel } from '../model/table.js';
import { modelNames } from 'mongoose';

const router = express.Router();

router.post("/user-register", async(req, res)=>{
    const {name, email, password, contact, address} = req.body;
    const {profile} = req.files;
    profile.mv("uploads/"+profile?.name,(err)=>{
        if(err){
            res.send(err);
        }
    });
    const isExist = await userModel.findOne({email});
    if(isExist){
        res.send("user already exist...");
    }else{
        const data = new userModel({name, email , password, contact, address,profile:profile?.name});
        const result = await data.save();
        console.log("user registered!");
        res.json({
            code: 200,
            message: "User registered successfully!",
            data: result
         })
    }
});

router.put('/user-update', async (req, res) => {
   try {
      const { name, email, password, contact, address, _id } = req.body;
      const { profile } = req.files;
      profile.mv("uploads/" + profile.name, (err) => {
         if (err) {
            res.json({
               code: 400,
               message: "Failed File Upload!",
               data: ''
            })
         }
      });
      const resutl = await userModel.findByIdAndUpdate({ _id }, { name, email, password, contact, address, profile: profile?.name }, { new: true })
      if (resutl) {
         res.json({
            code: 200,
            message: "Profile Updated successfully..",
            data: resutl
         })
      } else {

         res.json({
            code: 400,
            message: "Profile Update Failed.",
            data: ''
         })
      }
   } catch (err) {
      res.json({
         code: 500,
         message: "internal server error",
         data: ""
      });
   }

})
router.post("/login", async(req,res)=>{
    try{
        const {email,password} = req.body;
        const result = await userModel.findOne({email, password});
        if(result){
            res.json({
                code: 200,
                message: 'login successfully',
                data: result
            })
            console.log(result);
            
        }else{
            res.json({
                code: 400,
                message: 'invalid credentials',
                data: ""
            })
            console.log('invalid credentials');
        }

    }catch(err){
        res.json({
            code: 500,
            message: 'internal server error',
            data: ''
        })
        console.log('internal server error')
    }
});

router.post('/add-news', async (req, res) => {
   try {
      const { title, category, city, type, url, desc, userId } = req.body;
      const isExist = await newsModel.findOne({ title });
      if (isExist) {
         res.json({
            code: 400,
            message: "Title Already Exist.",
            data: isExist
         })
      } else {
         const data = new newsModel({ title, category, type, city, url, desc, userId });
         const result = await data.save();
         res.json({
            code: 200,
            message: "News Added Successfully.",
            data: result
         })
      }
   } catch (err) {
      res.json({
         code: 500,
         message: "Internal Server Error",
         data: ""
      })
   }
})

router.put('/user-edit-news',async(req, res)=>{
   const { title, category, city, type, url, desc, userId } = req.body;
   const result = await newsModel.findByIdAndUpdate({_id: userId},{ title, category, city, type, url, desc, userId }, {new: true});
   if(result){
      res.json({
         code: 200, 
         message: 'News Updated successfully!!!!',
         data: result
      })
   }else{
      res.json({
         code: 400,
         message: 'Failed to update the news',
         data: ""
      })
   }
})

router.get('/user-your-news', async(req, res)=>{
    try{
        const {userId} = req.query;
        const result = await newsModel.find({userId}).sort({createdAt:-1});
        res.json({
            code: 200,
            message: 'news fetched successfully',
            data: result
        });
    }catch(err){
        res.json({
            code: 500,
            message: 'internal server error',
            data: ""
        })
    }  
})

router.get("/all-approved-news", async (req, res) => {
   try {
      const result = await newsModel.find({ isApproved: true }).sort({ createdAt: -1 });
      res.json({
         code: 200,
         message: "Data fetched succeessfully..",
         data: result
      })
   } catch (err) {
      res.json({
         code: 500,
         message: "Internal Server Error",
         data: ""
      })
   }
})

router.get('/admin-all-list', async(req, res)=>{
    try{
        const result = await newsModel.find().sort({createdAt:-1});
        res.json({
            code: 200,
            message:'all news fetched successfully',
            data: result
        })

    }catch(err){
        res.json({
            code: 500,
            message: 'internal server error',
            data: ""
        })
    }
});

router.put('/admin-news-approved', async(req, res)=>{
    try{
        const {_id, isApproved} = req.body;
        const result = await newsModel.findByIdAndUpdate({_id}, {isApproved}, {new: true})
        if(result){
            res.json({
                code: 200,
                message: 'Updated successfully',
                data: result
            })
        }else{
            res.json({
                code: 400,
                message:"update failed",
                data:''
            })
        }
    }catch(err){
        res.json({
            code: 500,
            message: 'internal server error',
            data: ""
        })
    }
})


router.get('/top-ten-news', async (req, res) => {
   try {
      const result = await newsModel.find({ type: "image", isApproved: true }).sort({ createdAt: -1 }).limit(10);
      res.json({
         code: 200,
         message: "Data fetched successfully",
         data: result
      })

   } catch (err) {
      res.json({
         code: 500,
         message: "Internal Server Error",
         data: ""
      })
   }
})

router.get('/top-category', async (req, res) => {
   try {
      const result = await newsModel.find({ type: "image", isApproved: true }).sort({ createdAt: -1 })
      const seen = new Set();
      const uniqueArray = result?.filter((item) => {
         if (!seen.has(item?.category)) {
            seen.add(item?.category)
            return true;
         }
         return false
      }).slice(0,6)
      res.json({
         code: 200,
         message: "Data fetched successfully",
         data: uniqueArray
      })

   } catch (err) {
      res.json({
         code: 500,
         message: "Internal Server Error",
         data: ""
      })
   }
})
router.get('/top-city', async (req, res) => {
   try {
      const result = await newsModel.find({ type: "image", isApproved: true }).sort({ createdAt: -1 })
      const seen = new Set();
      const uniqueArray = result?.filter((item) => {
         if (!seen.has(item?.city)) {
            seen.add(item?.city)
            return true;
         }
         return false
      })
      res.json({
         code: 200,
         message: "Data fetched successfully",
         data: uniqueArray
      })

   } catch (err) {
      res.json({
         code: 500,
         message: "Internal Server Error",
         data: ""
      })
   }
})

router.get('/top-video', async (req, res) => {
   try {
      const result = await newsModel.find({ type: "video", isApproved: true }).sort({ createdAt: -1 }); 
     
      res.json({
         code: 200,
         message: "Data fetched successfully",
         data: result
      })

   } catch (err) {
      res.json({
         code: 500,
         message: "Internal Server Error",
         data: ""
      })
   }
})
router.post('/delete-news',async(req,res)=>{
   const {_id}=req.body;
   const result=  await newsModel.findByIdAndDelete({_id:_id});
    if(result){
      res.json({
         code:200,
         message:"News Deleted Successfully",
         data:result
      })
    }else{
      res.json({
         code:400,
         message:"News Deleted failed",
         data:result
      })
    }
})

router.get('/admin-contact-us', async(req,res)=>{
   try{
      const result = await contactUsModel.find().sort({createdAt:-1});
      if(result){
         res.json({
            code: 200,
            message: 'form fetched successfully',
            data: result
         })
      }else{
         res.json({
            code: 400,
            message: 'form fetch failed',
            data: ""
         })
      }
   }catch(err){
      res.json({
         code: 500,
         message: 'internal server error',
         data:""
      })
   }
})
router.post('/add-contact-us', async(req,res)=>{
   try{
      const {name, email, phone, message}=req.body;
      const data = new contactUsModel({name, email, phone, message});
      const result = await data.save();
      if(result){
         res.json({
            code: 200,
            message: 'form submitted successfully',
            data: result
         })
      }else{
         res.json({
            code: 400,
            message: 'form submission failed',
            data: ""
         })
      }
   }catch(err){
      res.json({
         code: 500,
         message: 'internal server error',
         data:""
      })
   }
})

export default router;
