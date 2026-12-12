/* global __dirname */

const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const path = require('path');
const multer  = require('multer');
const fs = require('fs');
const url = require('url');
const mimeTypes = {
    '.html': 'text/html',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.mp4': 'video/mp4',
};



const app = express();
const PORT = 3100;


//var urlencodedParser = bodyParser.urlencoded({ extended: false })
app.use(cookieParser());
//app.use(cors({origin: ['http://localhost:5500','http://127.0.0.1:5500']}));
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // for form data
//app.use(multer({ dest: path.join(__dirname, 'uploads/')}));
const filePath = path.join(__dirname, 'filerecs', 'user', 'userfile.json');

// Configure multer
//const upload = multer({ dest: path.join(__dirname, 'uploads/') });

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, path.join(__dirname, 'uploads/'));
  },
  filename: (req, file, cb) => {
    const timestamp = Date.now();
    const safeName = file.originalname.replace(/\s+/g, '-');
    cb(null, `${timestamp}-${safeName}`);
  }
});

const upload = multer({ storage: storage });
// Serve static files from the "frontend" folder
//app.use(express.static(path.join(__dirname, '../frontend' )));


app.use(express.static(
  path.join(__dirname, '../')));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

//app.use( express.static(
//  path.join(__dirname, '../../index.html')));

app.use(express.static(
  path.join(__dirname, '../../')));

app.use(express.static(
  path.join(__dirname, '../../resource')));

app.use(express.static(
  path.join(__dirname, '../frontend')));

console.log("__dirname ",__dirname );



console.log("Start: ");
app.get('/deleteUser/:userId', function (req, res) {
   // First read existing users.
//    console.log(" req.params.id " + req.params.userId);
   // console.log(" req.query.id " + req.query.userId);
    
    const contentId  = req.params.userId;
   if (contentId === "")
   {  console.log("No data to delete" );
      return;
   }
   
   try
   {
        const fileContent = fs.readFileSync(filePath, 'utf-8');
        var users = JSON.parse(fileContent);
        const id = req.params.userId.trim();
        //console.log( ' users before user = users["user" + id]');

//        var user = users["user" + id];
        var user = users[id];
        
        if (!user)  {
//            console.log( ' not found error ');
            return res.status(404).json({success: false, message: `user${id} not found`});
        }
//        console.log( ' users before delete ' +  user.userId + ' ' + user.name + ' ' + user.password + ' ' + user.profession);
//        delete users["user" + id];  
        delete users[id];  
        
        // Write back to file (overwrite value?)
//        console.log('users ' + users);
        fs.writeFileSync(filePath, JSON.stringify(users, null, 2));

        //console.log( ' Object.keys(users) ' + Object.keys(users) );
//        console.log( ' deleted. user.name ' +  user.userId + ' ' + user.name + ' ' + user.password + ' ' + user.profession);
      
        res.json({ message: `Data deleted successfully! : `,
                success: true,
                user: user.userId,
                name: user.name,
                password: user.password,
                profession: user.profession,
                id: user.userId                
        });
       // console.log('bye. server '); 
     
    } catch (err) {
        res.status(500).json({ error: 'File/database error', details: err.message });    
  }
   
     
   });

console.log("/listUsers");
// This responds a GET request for the /list_user page.
app.get('/listUsers', function (req, res) {
   console.log("Got a GET request for /list_user");
   //res.send('Page Listing');
    
    // Read existing file (or start empty if not found)
    let existingData = {};

    if (fs.existsSync(filePath)) {
//        console.log("filePath " + filePath);
        const fileContent = fs.readFileSync(filePath, 'utf-8', 
            function (err, data) {
                console.log( data );
                res.end( data );
            });
//        console.log("fileContent " + fileContent );

        existingData = JSON.parse(fileContent);
    }

    // Send back the updated data to frontend
    res.json({
      message: 'Records read successfully',
      count: Object.keys(existingData).length,
      data: existingData
    });
/*
    fs.readFile( __dirname + "/" + "users.json", 'utf8', 
        function (err, data) {
        console.log( data );
        res.end( data );
   });
   */
});


console.log('/:id');
app.get('/:userId', function (req, res) {
   // First read existing users.
//   console.log( 'filepath ' + filePath);
//   console.log( "req.body " + req.body.userId );
   


//   const contentId  = req.params.Id;

//   if (contentId === "")
//   {  console.log("No data to search " );
//      return;
//   } 

   
   
   var userData = {};
   const fileContent = fs.readFileSync(filePath, 'utf-8');
//     console.log( 'users ' + fileContent);
   
   var users = JSON.parse(fileContent);
   var userData = [users];
   const userId = req.params.userId.trim();
 
   
 //  console.log( ' userId ' + userId  );
//    const user = 
//          userData.find(
//                u => u.user === id);
//        

   
   var user = users[userId];
   
   if (!user)  {
//       console.log( ' not found error ' );
      return res.status(404).json({success: false, message: `user ${userId} not found`});
   }


    const newFiles = req.files; //new uploaded files
    //console.log("newFiles " , newFiles );  
    const finalFiles = {
        file: {
            originalname: user?.files?.file?.originalname || null,
            filename: user?.files?.file?.filename || null,
            path: user?.files?.file?.path || null,
            url: user?.files?.file?.originalname || null
        },
        fileImg: {
            originalname: user?.files?.fileImg?.originalname || null,
            filename: user?.files?.fileImg?.filename || null,
            path: user?.files?.fileImg?.path || null,
            url: user?.files?.fileImg?.originalname || null
        },
        fileVideo: {
            originalname: user?.files?.fileVideo?.originalname || null,
            filename: user?.files?.fileVideo?.filename || null,
            path: user?.files?.fileVideo?.path || null,
            url: user?.files?.fileVideo?.originalname || null
        }
    };

//    console.log("finalFiles " , finalFiles );
    res.json({ message: `Data retrieved successfully! : `,
                success: true,
                userData: user,
                files: finalFiles
                
     });
    
    

     
  // console.log('bye. server '); 
     
     
     
   });

//cookies sent by the client
app.get('/cookies', function(req, res) {
   console.log("Cookies: ", req.cookies);
});
console.log("/cookies ");


console.log("/");

// Default route: serve index.html

app.get('/', (req, res) => {
//  res.sendFile(path.join(__dirname, '../frontend/index.html'));
  //res.sendFile(path.join(__dirname, '../index.html'));
  res.sendFile(path.join(__dirname, '../../index.html'));
  
});

console.log("/login");
app.post('/login', upload.none(), function (req, res) {
     console.log("Got a POST request for /login");
   
    //var userData = req.body;
    const { userApp, userType, login, password } = req.body;
 //   console.log('userApp, userType, login, password ' + userApp + " " + userType + " " + login + " " + password );
    try {
    // Read existing file (or start empty if not found)
    let existingData = {};
    let records = {};
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      records = JSON.parse(fileContent); 
      //console.log("records x :", records);
      //existingData = JSON.parse(fileContent);
      //console.log("existingData :", existingData);
    };
    //records = existingData;

    if (records.length === 0) {
      return res.status(400).json({ error: 'No records provided' });
    }
    else if (records.length === 1) {
    //If it's a single object, wrap it in an array
      if (!Array.isArray(records)) {
          records = [records];
          existingData = records;
      }
    }
    else
    {
      // If it's not already an array, convert object into array of {identifier, ...fields}
      if (!Array.isArray(records)) {
        records = Object.entries(records).map(([key, value]) => ({
        user: key,   // preserve "user1", "user2", "user3"
        name: value.name,
        login: value.login,
        password: value.password,
        userId: value.userId,
        userApp: value.userApp,
        userType: value.userType,
        email: value.email,
        firstName: value.firstName,
        middleName: value.middleName,
        lastName: value.lastName,
        idPic: value.files.fileImg
        
        //...value           // include the actual user fields
        }));
        existingData = records;
      }
   }
      
//                    const userData = {
//                        userApp: existingData.userApp, 
//                        userType: existingData.userType,
//                        login: login, 
//                        password: password,
//                        name: existingData.name,
//                        id: existingData.id,
//                        email: existingData.email,
//                        firstName: existingData.firstName,
//                        middleName: existingData.middleName,
//                        lastName: existingData.lastNameName
//                };



//    //var user = existingData["user" + id];
    const matchLoginPwd = 
          existingData.find(
                u => u.login === login &&
                    u.password === password &&
                    u.userApp === userApp
               );


    if (!matchLoginPwd)  {
     //  console.log( ' user1 not found error ');
      return res.status(404).json({success: false, message: `${login} - User login attempt failed. Try again.`});
    }
    
 //   console.log("user 1 : " + login + " has successfully logged in." );
   
  // console.log("userData ", userData);
    res.json({
      message: 'Login successfully',
      success: true,
      userData: matchLoginPwd
      });
  //    console.log("bye bye");
    //res.send('<p>' + 'Record added successfully' + '</p>');

    } catch (err) {
    res.status(500).json({ sucess: false, 
        error: 'File/database error', 
        details: err.message });

  }

});

console.log("/dedupLogin");
app.post('/dedupLogin', upload.none(), function (req, res) {
     console.log("Got a POST request for /login");
   
    //var userData = req.body;
    const { userApp, userType, login, password, userId } = req.body;
  //  console.log('userApp, userType, login, password ' + userApp + " " + userType + " " + login + " " + password);
    try {
    // Read existing file (or start empty if not found)
    let existingData = {};
    let records = {};
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      records = JSON.parse(fileContent); 
    };

    if (records.length === 0) {
      return res.status(400).json({ error: 'No records provided' });
    }
    else if (records.length === 1) {
    //If it's a single object, wrap it in an array
      if (!Array.isArray(records)) {
          records = [records];
          existingData = records;
      }
    }
    else
    {
      // If it's not already an array, convert object into array of {identifier, ...fields}
      if (!Array.isArray(records)) {
        records = Object.entries(records).map(([key, value]) => ({
        user: key,   // preserve "user1", "user2", "user3"
        name: value.name,
        login: value.login,
        password: value.password,
        id: value.id,
        userApp: value.userApp,
        userType: value.userType,
        email: value.email,
        firstName: value.firstName,
        middleName: value.middleName,
        lastName: value.lastName
        //...value           // include the actual user fields
        }));
        existingData = records;
      }
   }
      
//    //var user = existingData["user" + id];

    const dedupLoginPwd = 
          existingData.find(
                u => u.login === login &&
                    u.userApp === userApp //&&
                    //u.user !== userId
               ) || null;


//console.log("dedupLoginPwd hi:", dedupLoginPwd);
    if (dedupLoginPwd)  {
//       console.log( ' App user login/password already found error ');
      return res.status(404).json({success: false, message: `${login} - App User login has been used. Try another login name.`});
    }
     
    res.json({
      message: 'Login/pwd ok',
      success: true,
      userDup: dedupLoginPwd
      });
//      console.log("bye bye");
    //res.send('<p>' + 'Record added successfully' + '</p>');

    } catch (err) {
    res.status(500).json({ sucess: false, 
        error: 'File/database error', 
        details: err.message });

  }

});


// API route
app.post('/save-record', (req, res) => {
  console.log("req.body:", req.body);
  const { content } = req.body;
  console.log("Received content:", content);

  res.json({ message: `Data sent successfully! : ${content}` });
});

console.log('/save-users');
// backend route
app.post('/save-users', async (req, res) => {
  console.log("/save-users");
  var records = req.body; // should be an array
 // console.log("req.body:", req.body);



// If it's not already an array, convert object into array of {identifier, ...fields}
  if (!Array.isArray(records)) {
    records = Object.entries(records).map(([key, value]) => ({
      user: key,   // preserve "user1", "user2", "user3"
      name: value.name,
      password: value.password,
      profession: value.profession,
      id: value.id
      //...value           // include the actual user fields
    }));
  }

  //console.log("records:", records);

  if (records.length === 0) {
    return res.status(400).json({ error: 'No records provided' });
  }



// If it's a single object, wrap it in an array
//  if (!Array.isArray(records)) {
//    records = [records];
//  }

  try {

    // Get just the folder path from the full file path
    const folderPath = path.dirname(filePath);

    // Create the folder if it doesn't exist
    // { recursive: true } means it creates all missing parent folders automatically
    if (!fs.existsSync(folderPath)) {
        fs.mkdirSync(folderPath, { recursive: true });
    }

    // Read existing file (or start empty if not found)
    let existingData = {};
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      existingData = JSON.parse(fileContent);
    }


    //console.log("records.length:", records.length);
    // Append new records into existingData
    for (const record of records) {
      existingData[record.user] = record;
    }

    // Write back to file
    fs.writeFileSync(filePath, JSON.stringify(existingData, null, 2));

    
    // Send back the updated data to frontend
    res.json({
      message: 'Records uploaded and appended successfully',
      count: records.length,
      data: existingData
    });




  } catch (err) {
    res.status(500).json({ error: 'File/database error', details: err.message });

  }

});
//console.log("/upload");

console.log("/uploadFile");
app.post('/uploadFile', upload.single('file'), (req, res) => { 
  console.log('req.file:', req.file);
  
  res.json({ message: 'File uploaded successfully!', file: req.file });
});

console.log("/uploadFileImg");
app.post('/uploadFileImg', upload.single('fileImg'), (req, res) => { 
  console.log('req.file:', req.file);
  
  res.json({ message: 'File uploaded successfully!', file: req.file });
});

console.log("/uploadFileVideo");
app.post('/uploadFileVideo', upload.single('fileVideo'), (req, res) => { 
  console.log('req.file:', req.file);
  
  res.json({ message: 'File uploaded successfully!', file: req.file });
});


console.log("/addUser");
app.post('/addUser', upload.fields([{name: 'file', maxCount: 1},
                                    {name: 'fileImg', maxCount: 1},
                                    {name: 'fileVideo', maxCount: 1}]) , 
   function (req, res) {
    //upload.fields({name: 'file', name: 'fileImg', name: 'fileVideo'}) 
   console.log("Got a POST request for the homepage /addUser");
   
    var records = req.body; // should be an array
    var formData = req.body; // text + hidden fields
    var userData = req.body;
 //   console.log("req.body:", req.body);

    if (!Array.isArray(records)) {
        records = [records];
    }

   // console.log("records:", records);

    if (records.length === 0) {
        return res.status(400).json({ error: 'No records provided' });
    }

//    const fileUploadUserPath = path.join(__dirname, "uploads", + req.body.id + "/");
//    console.log('fileUploadUserPath ' + fileUploadUserPath);
//    const folderUploadUserPath = path.dirname(fileUploadUserPath);
//
//    // Create the folder if it doesn't exist
//    // { recursive: true } means it creates all missing parent folders automatically
//    if (!fs.existsSync(folderUploadUserPath)) {
//        fs.mkdirSync(folderUploadUserPath, { recursive: true });
//        console.log('mkdirSync ' + !fs.existsSync(folderUploadUserPath));
//    }

    // Configure multer
    //const upload = multer({ dest: path.join(__dirname, 'uploads/') });

    try {

    // Get just the folder path from the full file path
//    const folderPath = path.dirname(filePath);
//
//    // Create the folder if it doesn't exist
//    // { recursive: true } means it creates all missing parent folders automatically
//    if (!fs.existsSync(folderPath)) {
//        fs.mkdirSync(folderPath, { recursive: true });
//    }

    // Read existing file (or start empty if not found)
    let existingData = {};

    
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      existingData = JSON.parse(fileContent);
   // console.log("existingData :", existingData);
  //  console.log("records :", records);
}

    const file = req.files.file || null;
    const fileImg = req.files.fileImg || null;
    const fileVideo = req.files.fileVideo || null;
    
//    if (!file && !fileImg && !fileVideo) {
//        return;
//        res.status(400).send('No files uploaded.');
//    }
    

  //  console.log("records.length:", records.length);

    // Append new records into existingData
    for (const record of records) {
      //  console.log("record 0" + record.userId  );  
        existingData[record.userId] = record;
        const ts = Date.now();
        
        existingData[record.userId].timestamp =  ts;
        existingData[record.userId].dateCreated = new Date(ts).toISOString().replace('T',' ').substring(0,19); 
        
        
        existingData[record.userId].files = {
        file: file ? {originalname: file[0].originalname,
                      filename: file[0].filename,
                      path: `../uploads/${file[0].filename}`,
                      size: file[0].size,
                      type: file[0].mimetype} 
                      : null,
        fileImg: fileImg ? {originalname: fileImg[0].originalname,
                      filename: fileImg[0].filename,
                      path: `../uploads/${fileImg[0].filename}`,
                      size: fileImg[0].size,
                      type: fileImg[0].mimetype} 
                      : null,
        fileVideo: fileVideo ? {originalname: fileVideo[0].originalname,
                      filename: fileVideo[0].filename,
                      path: `../uploads/${fileVideo[0].filename}`,
                      size: fileVideo[0].size,
                      type: fileVideo[0].mimetype} 
                      : null
        };
      //const userData = record;
      
      //existingData.push(userData);
      }
    
   // console.log(' existingData ' + existingData);
    // Write back to file
    fs.writeFileSync(filePath,  JSON.stringify(existingData, null, 2));
   // console.log("after fs.writeFileSync " , req.files );  
    // Send back the updated data to frontend
    const newFiles = req.files; //new uploaded files
  //console.log("after fs.writeFileSync formData" , formData );
    const finalFiles = {
        file: newFiles.file || {
            originalname: formData.existing_file_original,
            filename: formData.existing_file_name,
            path: formData.existing_file_path,
            url: formData.existing_file_original
        },
        fileImg: newFiles.fileImg || {
            originalname: formData.existing_fileImg_original,
            filename: formData.existing_fileImg_name,
            path: formData.existing_fileImg_path,
            url: formData.existing_fileImg_original
        },
        fileVideo: newFiles.fileVideo || {
            originalname: formData.existing_fileVideo_original,
            filename: formData.existing_fileVideo_name,
            path: formData.existing_fileVideo_path,
            url: formData.existing_fileVideo_original
        }
    };
           
    res.json({
      message: 'Record added successfully',
      success: true,
      data: existingData,
      files: finalFiles
    });
//    console.log(' bye bye ');
//    console.log(' files ', finalFiles);
//    console.log(' bye ');
    //res.send('<p>' + 'Record added successfully' + '</p>');

    } catch (err) {
    res.status(500).json({ sucess: false, 
        error: 'File/database error', 
        details: err.message });

  }

});

console.log("/saveUser");
app.post('/saveUser', upload.fields([{name: 'file', maxCount: 1},
                                    {name: 'fileImg', maxCount: 1},
                                    {name: 'fileVideo', maxCount: 1}]) , 
   function (req, res) {
    //upload.fields({name: 'file', name: 'fileImg', name: 'fileVideo'}) 
   console.log("Got a POST request for the homepage - saveUser");
   
    var records = req.body; // should be an array
    var formData = req.body; // text + hidden fields

 
       
    if (!Array.isArray(records)) {
        records = [records];
    }

    //console.log("records:", records);

    if (records.length === 0) {
        return res.status(400).json({ error: 'No records provided' });
    }

//    const fileUploadUserPath = path.join(__dirname, "uploads", + req.body.id + "/");
//    console.log('fileUploadUserPath ' + fileUploadUserPath);
//    const folderUploadUserPath = path.dirname(fileUploadUserPath);
//
//    // Create the folder if it doesn't exist
//    // { recursive: true } means it creates all missing parent folders automatically
//    if (!fs.existsSync(folderUploadUserPath)) {
//        fs.mkdirSync(folderUploadUserPath, { recursive: true });
//        console.log('mkdirSync ' + !fs.existsSync(folderUploadUserPath));
//    }

    // Configure multer
    //const upload = multer({ dest: path.join(__dirname, 'uploads/') });

//    const storage = multer.diskStorage({
//        destination: (req, file, cb) => {
//        cb(null, fileUploadUserPath);
//        },
//        filename: (req, file, cb) => {
//       const timestamp = Date.now();
//       const safeName = file.originalname.replace(/\s+/g, '-');
//       cb(null, `${timestamp}-${safeName}`);
//        }
//    });

//    const upload = multer({ storage: storage ,
//                            fileFilter: (req, file,cb) => {
//                                const allowedTypes = ['image/jpeg', 'image/jpeg', 'application/pdf'];
//                                if (allowedTypes.includes(file.mimetype)) {
//                                    cb(null, true);
//                                }
//                                else
//                                {
//                                    cb(new Error('Only JPG, PNG, PDF allowed'), false);
//                                }
//                            }
//                            });


    try {



    // Read existing file (or start empty if not found)
    let existingData = {};
    let tempData = {};

    
    if (fs.existsSync(filePath)) {
      const fileContent = fs.readFileSync(filePath, 'utf-8');
      existingData = JSON.parse(fileContent);
      tempData = existingData;
    ///console.log("existingData :", existingData);
    //console.log("records :", records);
    //console.log(" after records :" , tempData);
}

    const file = req?.files?.file || null;
    const fileImg = req.files?.fileImg || null;
    const fileVideo = req.files?.fileVideo || null;
// console.log("file:2" + req.body.files.fileImg.filename );
// console.log("file:"    + file + " filename " + file.filename || null);  //req.files?.file[0]?.filename || null);
// console.log("fileImg:" + fileImg.originalname || null ); //+ " filename " + fileImg[0]?.filename || null); //req.files?.fileImg[0]?.filename || null);
// console.log("fileVideo:" + fileVideo.originalname || null); // + " filename " + fileVideo[0]?.filename || null); //req.files?.fileVideo[0]?.filename || null );
           
//    if (!file && !fileImg && !fileVideo) {
//        return;
//        res.status(400).send('No files uploaded.');
//    }
    

    //console.log("records.length:", records.length + ' ' + req.body.userId);

    const v_tempData = existingData[req.body.userId];
    const v_file = v_tempData?.files?.file || null;
    const v_fileImg = v_tempData?.files?.fileImg || null;
    const v_fileVideo = v_tempData?.files?.fileVideo || null;
//    console.log("v_fileImg:" + v_fileImg?.filename);
// console.log("v_file:" + (v_file?.filename || null));
//  console.log("v_fileVideo:" + (v_fileVideo?.filename || null) );
//    if (v_tempData) {
//    console.log("v_tempData.files.file ");
//    console.log("v_tempData.files.file ", v_tempData.files.file);
//        const v_file = v_tempData.files.file || null;
//        console.log("v_tempData.files.fileImg ");
//        console.log("v_tempData.files.fileImg ", v_tempData.files.fileImg);
//        const v_fileImg = v_tempData.files.fileImg || null;
//        console.log("v_tempData.files.fileVideo ");
//        console.log("v_tempData.files.fileVideo ", v_tempData.files.fileVideo);
//        
//        const v_fileVideo = v_tempData.files.fileVideo || null;
//console.log("v_file ", v_file.filename, v_file.originalname, v_file.size);
//console.log("v_fileImg ", v_fileImg.filename, v_fileImg.originalname, v_fileImg.size);
//console.log("v_fileVideo ", v_fileVideo);
//console.log("fileVideo ", fileVideo);
//    }
           
    // Append new records into existingData
    for (const record of records) {
//        console.log("record 0 " + record.userId  );  
        existingData[record.userId] = record;
//        console.log("record 10 " + record.userId  );
      
//        console.log("file[0]?.filename " + file[0]?.filename ? file[0]?.filename : null);
//        console.log("file[0]?.filename 1");
//        console.log("fileImg[0]?.filename " + fileImg[0]?.filename); // || null);
//        console.log("fileVideo[0]?.filename " + fileVideo.filename); // || null);

//        console.log("v_file.filename " + (v_file?.filename ? v_file?.filename : null));
//        console.log("v_fileImg.filename " + v_fileImg.filename); // || null);
//        console.log("v_fileVideo.filename " + (v_fileVideo?.filename ? v_fileVideo?.filename : null));
               
        existingData[record.userId].files = {
        file: file ?  {originalname: file[0]?.originalname ,
                      filename: file[0]?.filename ,
                      path: `../uploads/${file[0]?.filename}` ,
                      size: file[0]?.size ,
                      type: file[0]?.mimetype } :
                      {originalname: (v_file?.originalname ? v_file?.originalname : null) ,
                      filename: (v_file?.filename ? v_file?.filename : null) ,
                      path: `../uploads/${(v_file?.filename ? v_file?.filename : null)}`,
                      size: (v_file?.size ? v_file?.size : null) ,
                      type: (v_file?.mimetype ? v_file?.mimetype : null) },
        fileImg: fileImg ? {originalname: fileImg[0]?.originalname ,
                      filename: fileImg[0]?.filename ,
                      path: `../uploads/${fileImg[0]?.filename}` ,
                      size: fileImg[0]?.size ,
                      type: fileImg[0]?.mimetype } :
                      {originalname: v_fileImg.originalname,
                      filename: v_fileImg.filename,
                      path: `../uploads/${v_fileImg.filename}`,
                      size: v_fileImg.size ,
                      type: v_fileImg.mimetype} ,
        fileVideo: fileVideo ? {originalname: fileVideo[0]?.originalname,
                      filename: fileVideo[0]?.filename, 
                      path: `../uploads/${fileVideo[0]?.filename}`,
                      size: fileVideo[0]?.size,
                      type: fileVideo[0]?.mimetype} :
                      {originalname: (v_fileVideo?.originalname ? v_fileVideo?.originalname : null) ,
                      filename: (v_fileVideo?.filename ? v_fileVideo?.filename : null) ,
                      path: `../uploads/${(v_fileVideo?.filename ? v_fileVideo?.filename : null)}`,
                      size: (v_fileVideo?.size ? v_fileVideo?.size : null) ,
                      type: (v_fileVideo?.mimetype ? v_fileVideo?.mimetype : null) } 
                                               
        };
      //const userData = record;
      
      //existingData.push(userData);
      }
    //console.log("filePath 0 " + filePath );  
    
    // Write back to file
    fs.writeFileSync(filePath,  JSON.stringify(existingData, null, 2));
 //   console.log("after fs.writeFileSync existingData " ,existingData );  
    // Send back the updated data to frontend
    const newFiles = req.files; //new uploaded files
  
    const finalFiles = {
        file: newFiles.file || {
            originalname: formData.existing_file_original || null,
            filename: formData.existing_file_name || null,
            path: formData.existing_file_path || null,
            url: formData.existing_file_original || null
            } ,
        fileImg: newFiles.fileImg || {
            originalname: formData.existing_fileImg_original || null ,
            filename: formData.existing_fileImg_name || null,
            path: formData.existing_fileImg_path || null,
            url: formData.existing_fileImg_original || null
        } ,
        fileVideo: newFiles.fileVideo || {
            originalname: formData.existing_fileVideo_original || null,
            filename: formData.existing_fileVideo_name || null,
            path: formData.existing_fileVideo_path || null,
            url: formData.existing_fileVideo_original || null
        } 
    };
           
//console.log("after fs.writeFileSync final " , finalFiles );            
    res.json({
      message: 'Record saved successfully',
      success: true,
      data: existingData,
      files: finalFiles
    });
    console.log(' bye bye ');
//    console.log(' files ', finalFiles);
//    console.log(' bye ');
    //res.send('<p>' + 'Record added successfully' + '</p>');

    } catch (err) {
    res.status(500).json({ sucess: false, 
        error: 'File/database error', 
        details: err.message });

  }

});

console.log("/submit");
app.post('/submit', (req, res) => { 
  //console.log('req.file:', req.file);
  const { email, birtDate} = req.body;
  const errors = {};
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errors.email = "Invalid email";
      
  }
  if (isNaN(new Date(birthDate).getTime())){
      errors.birthDate = 'Invalid date';
  }
  if (Object.keys(errors).length)
      {
          return; res.status(400).json({errors});
      }
//res.json({ message: 'File uploaded successfully!', file: req.file });
 // console.log('errors ' + errors);
});


// This responds a GET request for abcd, abxcd, ab123cd, and so on
app.get('/ab*cd', function(req, res) {   
   console.log("Got a GET request for /ab*cd");
   res.send('Page Pattern Match');
});


console.log('app.listen');
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});