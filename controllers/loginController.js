export const login = async (req,res)=>{

 try{

  const {email,password} = req.body;

  const user = await User.findOne({email});

  if(!user){
   return res.status(400).json({message:"Invalid credentials"});
  }

  const isMatch = await bcrypt.compare(password,user.password);

  if(!isMatch){
   return res.status(400).json({message:"Invalid credentials"});
  }

  const token = generateToken(user._id,user.role);

  res.json({
   token,
   user:{
    id:user._id,
    name:user.name,
    role:user.role
   }
  });

 }catch(err){

  res.status(500).json({message:"Login failed"});

 }

};

export const getMe = async (req,res)=>{
 res.json(req.user);
};