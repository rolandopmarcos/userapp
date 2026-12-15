            
    	   //replace eoth your render backend url 
           //const BACKEND_URL = "http://localhost:3000/";
            const BACKEND_URL = "https://usetheapp.onrender.com";
//            const BACKEND_URL_PERSON = "http://192.168.1.148:3200";
//            const BACKEND_URL_PERSON = "http://192.168.1.148:3200"; https://personapp-zd4n.onrender.com 
            const BACKEND_URL_PERSON = "https://personapp-zd4n.onrender.com"; 

            
//          const BACKEND_URL = "https://your-backend-name.onrender.com";
			//const user = document.getElementById("user").value;
            //user detail
            const urlParams = new URLSearchParams(window.location.search);
            
            const userJSON = urlParams.get('userData');
            const user = JSON.parse(decodeURIComponent(userJSON));
           
            let appUser =  'rolando';
            
                const origin = window.location.origin;
                // Hostname (domain/IP) → "localhost" or "example.com"
                const hostname = window.location.hostname;
                // Port → "3000" (string); empty string if using default 80/443
                const port = window.location.port;
                // Host = hostname + port (includes colon if port is present)
                const host = window.location.host;
                // Protocol → "http:" or "https:"
                const protocol = window.location.protocol;
            
                const src_port_passed = urlParams.get('src_port');
            

            const appField = document.getElementById("userApp");

            const userIdField = document.getElementById("userId");				
            //const userField = document.getElementById("user");
            const typeField = document.getElementById("userType");
            const nameField = document.getElementById("name");
            const loginField = document.getElementById("login");
            const passwordField = document.getElementById("password");
            const emailField = document.getElementById("email");
            
            const firstNameField = document.getElementById("firstName");
            const middleNameField = document.getElementById("middleName");
            const lastNameField = document.getElementById("lastName");
            const suffixNameField = document.getElementById("suffixName");
            const ageField = document.getElementById("age");
            const genderField = document.getElementById("gender");
            const birthDateField = document.getElementById("birthDate");
            const placeOfBirthField = document.getElementById("placeOfBirth");
            const personalWebSiteField = document.getElementById("personalWebSite");

            //contact detail
            const phoneNumberField = document.getElementById("phoneNumber");
            const homePhoneNumberField = document.getElementById("homePhoneNumber");
            
            //address detail
            const houseNumberField = document.getElementById("houseNumber");
            const bldgNumberField = document.getElementById("bldgNumber");
            const brgyNumberField = document.getElementById("brgyNumber");
            const streetNumberField = document.getElementById("streetNumber");
            const streetNameField = document.getElementById("streetName");
            const regionField = document.getElementById("region");
            const cityField = document.getElementById("city");
            const countryField = document.getElementById("country");
            
            
            //company detail
            const professionField = document.getElementById("profession");
            const companyField = document.getElementById("company");
            const companyPhoneField = document.getElementById("companyPhone");
            const companyPlaceField = document.getElementById("companyPlace");
            const churchRelField = document.getElementById("churchRel");
            const companyWebSiteField = document.getElementById("companyWebSite");
            
            
            const outputUserFoundField = document.getElementById("outputUserFound");
            const btnfetchUserField = document.getElementById("btnFetchUser");
            const btnDeleteUserField = document.getElementById("btnDeleteUser");
            const btnAddUserField = document.getElementById("btnAddUser");
            const btnEditUserField = document.getElementById("btnEditUser");
            const btnSaveUserField = document.getElementById("btnSaveUser");
            
      //      const requestField = document.getElementById("s_request");
            const fileField = document.getElementById("file");
            const fileNameField = document.getElementById("fileName");
            const fileImgField = document.getElementById("fileImg");
            const fileImgNameField = document.getElementById("fileImgName");
            const fileVideoField = document.getElementById("fileVideo");
            const fileVideoNameField = document.getElementById("fileVideoName");

            const idpicField = document.getElementById("idpic");
            const idVideoField = document.getElementById("idVideo");
            
            //data creation
            const createdByField = document.getElementById("createdBy");
            const dateCreatedField = document.getElementById("dateCreated");
            const timestampField = document.getElementById("timestamp");
            
            const existing_file_originalField = document.getElementById("existing_file_original");
            const existing_file_nameField = document.getElementById("existing_file_name");
            const existing_file_pathField = document.getElementById("existing_file_path");
            const existing_file_sizeField = document.getElementById("existing_file_size");
            const existing_file_typeField = document.getElementById("existing_file_type");

            const existing_fileImg_originalField = document.getElementById("existing_fileVideo_original");
            const existing_fileImg_nameField = document.getElementById("existing_fileImg_name");
            const existing_fileImg_pathField = document.getElementById("existing_fileImg_path");
            const existing_fileImg_sizeField = document.getElementById("existing_fileImg_size");
            const existing_fileImg_typeField = document.getElementById("existing_fileImg_type");

            const existing_fileVideo_originalField = document.getElementById("existing_fileVideo_original");
            const existing_fileVideo_nameField = document.getElementById("existing_fileVideo_name");
            const existing_fileVideo_pathField = document.getElementById("existing_fileVideo_path");
            const existing_fileVideo_sizeField = document.getElementById("existing_fileVideo_size");
            const existing_fileVideo_typeField = document.getElementById("existing_fileVideo_type");

            //btnaddUserField.value = 'Save';
            
//            btnAddUserField.addEventListener('click', function(e) {
//                e.preventDefault();
//                var actionSelect = actionSel('initFormFields',e); //initiliaze form fields
//                    actionSelect = actionSel('addData',e); //initiliaze form fields
//                
//            });
            
//            btnEditUserField.addEventListener('click', function(e) {
//                e.preventDefault();
//                var actionSelect = editData(e); //set to readonly
//                console.log('nameField ' + nameField.readonly );
//            });

            async function actionSel(actionSelected,e) {
                //alert('actionSelected ' + actionSelected);
                if (actionSelected === 'initFormFields') {
                    
                 //   const resetFormRecord = await resetFormRec();
                    btnAddUserField.value = 'Save';
                    btnSaveUserField.disabled = true;
                    btnEditUserField.disabled = true;
                    btnDeleteUserField.disabled = true;
                    
                } else if (actionSelected === 'addData') {
                    //alert('btnAddUserField.value ' + btnAddUserField.value + ' ' + btnAddUserField.textContent + ' ' + btnAddUserField.innerHTML + ' ' + btnAddUserField.innerHTML );
                    
//                    const resetFormRecord = await resetFormRec();
//                    const btndeleteUserField = document.getElementById("btnDeleteUser");
                    
                    await actionSel("addData2",e);        
                    //addData(e);
                    //alert('btnaddUserField.value ' + btnaddUserField.value);
                                       
                    btnAddUserField.value = 'New User';
                    btnSaveUserField.disabled = false;
                    btnEditUserField.disabled = false;
                    btnDeleteUserField.disabled = false;
                    
                }
                else if (actionSelected === 'addData2') {
                     // const resetFormRecord = await resetFormRec();
                  //alert('btnaddUserField.value actionSelected === addData2' + btnaddUserField.value);
//                    btnAddUserField.value = 'Save';
//                    
//                    
//                    btnSaveUserField.disabled = true;
//                    btnEditUserField.disabled = true;
//                    btnDeleteUserField.disabled = true;
                  
                    //alert('btnAddUserField.value ' + btnAddUserField.value + ' ' + btnAddUserField.textContent + ' ' + btnAddUserField.innerHTML + ' ' + btnAddUserField.innerHTML );
                  
                    addData(e);
                    
                }
                else if (actionSelected === 'saveData') {
                    
                    saveData(e);
                }
            }

            
            //change event file field
            fileField.addEventListener('change', function() {
               if (this.files.length > 0) {
                  fileNameField.value = this.files[0].name; 
               } 
               else {
                  fileNameField.value = ''; 
               }
            });
            //change event fileImg field
            fileImgField.addEventListener('change', function() {
//alert('this.files.length ', this.files.length);
               if (this.files.length > 0) {
                  //alert('this.files[0].name ');
                  //alert('this.files[0].name ', this.files[0].fieldname);  
                  fileImgNameField.value = this.files[0].name; 
                  //fileImgField = this.files[0].fileImg;
               } 
               else {
                  fileImgNameField.value = ''; 
               }
            });
            //change event fileVideo field
            fileVideoField.addEventListener('change', function() {
               if (this.files.length > 0) {

//                                fileImgNameField.value = data.files.fileImg.originalname;
//                    idpicField.src = data.files.fileImg.path;//fileImgNameField.value; //data.files.fileImg.path;

           //       alert('fileVideoNameField.value this.files[0].name ' + this.files[0].name );
           // alert('this.files.fileVideo[0].path ' + this.files[0].fileVideo.path);                  
           
           
                  fileVideoNameField.value = this.files[0].name; 
                  
//                  alert('fileVideoNameField.value ' + fileVideoNameField.value );
//                  alert('this.files[0].name ' + this.files[0].name); 

//                  idVideoField.src = document.getElementById("existing_fileVideo_path").value; //data.files.fileImg.path;
//                  alert('idVideoField.src ' + idVideoField.src );
//                  alert('existing_fileVideo_path ' + document.getElementById("existing_fileVideo_path").value); 
//
//            
//                  idVideoField.load;
//                  idVideoField.onload = () => alert('video loaded.');
//                  idVideoField.onerror = () => alert('err. ' + idVideoField.src);

                  //idVideoFile.
               } 
               else {
                  fileVideoNameField.value = ''; 
               }
            });
            
//            document.getElementById("userForm").addEventListener('submit', async (e) => {
//                e.preventDefault();
//                const formData = new FormData(e.targert);
//                try{
//                    const res = await fetch ('/addUSer', {
//                        method: 'POST',
//                        body: formData //
//                    });
//                    const result = await res.json();
//                    comsole.log("Saved: ", result);
//                    
//                }
//                catch (err)
//                {
//                    console.error("Error:", err);
//                }
//            });
 
            window.onload = function(){
                idVideoField.src = fileVideoNameField.value;
                idpicField.src = fileImgNameField.value;
            };

            async function backToMainPage(e) {
                e.preventDefault();
              //  alert('frontend/resource');

//                window.open(`http://localhost:3001/index.html`,`_self`);
                //window.open(`http://192.168.1.148:3003/index_PostItApp.html`,`_self`);
                //window.open(`http://localhost:3002/index_PersonMasterApp.html`,`_self`);
                
                
//                if (port === '3300')
//                    window.open(`${protocol}//${hostname}:3003/index_PostItApp.html`,`_self`);
//                else if (port === '3200')
//                    window.open(`${protocol}//${hostname}:3002/index_PersonMasterApp.html`,`_self`);
                if (host === 'usetheapp.onrender.com' && src_port_passed === '3001') //https://usetheapp.onrender.com 3100
                    window.open(`https://rolandopmarcos.github.io/userapp/index.html`,`_self`);
//                    window.open(`${protocol}//${hostname}:${src_port_passed}/index.html`,`_self`);
                else if (host === 'usetheapp.onrender.com' && src_port_passed === '3003') //https://usetheapp.onrender.com
                //else if (port === '3100' && src_port_passed === '3003') //https://usetheapp.onrender.com
                    window.open(`https://rolandopmarcos.github.io/post-It/index.html`,`_self`);
//                    window.open(`${protocol}//${hostname}:${src_port_passed}/index.html`,`_self`);
                else if (host === 'usetheapp.onrender.com' && ((src_port_passed === '3002') || (src_port_passed === '3202')))
//                    window.open(`${protocol}//${hostname}:${src_port_passed}/index.html`,`_self`);
                    window.open(`https://rolandopmarcos.github.io/personApp/index.html`,`_self`);
                else if (port === '3300' && ((src_port_passed === '3003') || (src_port_passed === '3303')))
//                    window.open(`${protocol}//${hostname}:${src_port_passed}/index.html`,`_self`);                
                    window.open(`https://rolandopmarcos.github.io/post-It/index.html`,`_self`);                

                else                     
//                    window.open(`${protocol}//${hostname}:3000/index.html`,`_self`);
                    window.open(`https://rolandopmarcos.github.io/userapp/index.html`,`_self`);
                
                
            }

            async function sendData() {
		const value = document.getElementById("item").value;
		try {
                    const res = await fetch(`${BACKEND_URL}/save-record`, 
                    {
                        method: "POST",
			headers: {"Content-Type": "application/json"}, 
			body: JSON.stringify({content: value}) 
                    });

                    const data = await res.json(); // now safe
                    document.getElementById("result").textContent = data.message;
		}	
		catch (err) {
                    document.getElementById("result").textContent = "Error: " + err + " " + JSON.stringify({content: value});
		}
	   }



            async function findData(e) {
		try {
   //                 alert('x');
                e.preventDefault();  
                //alert(`res${BACKEND_URL}/${userIdField.value.trim()}  1`);
                userId = userIdField.value.trim();
            //    console.log(`userId  ${BACKEND_URL}/${userId}`);
                const res = await fetch(`${BACKEND_URL}/${userId}`);
                
//                    if (!res.ok) 
//                   
//                    {     throw new Error(`Server error: ${res.status} `);}
//                        else
//                         console.log('res.ok ' +  res.ok);
							//{alert('res.ok');}
            	
                const data =  await res.json();
               // console.log('data.success ' +  data.success);
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
                if (data.success) {
                    //console.log('success = ' +  data.success + ' ' + userId);
//			userField.value = data.user;
//			nameField.value = data.name;
//			passwordField.value = data.password;
//			professionField.value = data.profession;
			//idField.value = data.id;
                  //   alert('data.success ', data.success);
               //      alert('data.message',  data.message);
                    // alert('data.files.fileImg.path x', data.files.fileImg.filename);
                       // console.log('data.files.fileImg.path' , data.files.fileImg.path);
                        const loadRec = await loadRecordToForm(data); //savedRecord from sent back;
                        const setReadOnlyRec = await setReadOnlyToForm(data);
                        
					}
                    else {
                        //check if in person file
//                        console.log('findFromPerson(userId) ' +  userId);
//                        findFromPerson(userId);
//                        console.log('findFromPerson(userId) 2 ' + userId);
                        
                        const resetFormRecord = await resetFormRec(); 
                    //console.log('success = ' +  data.success + ' ' + userId);
                        //console.log('findFromPerson(userId) ' +  userId);
                        const findPerson = await findFromPerson(userId);
                        
                       // console.log('findFromPerson(userId) 2 ' + userId + ' ' + findPerson);
                        
                        if (findPerson) { 
                            document.getElementById("result").textContent = "Used id entered found in Person file. ";
                            return;
                        }
                        throw new Error(`Data : ${data.message} `);
                        //check if in person file
			}
                
					//}
                } //try	
                catch (err) {
                    document.getElementById("result").textContent = err  ;
    //                alert('outerror' + "Error: " + err + " ");
				}
                }

            async function findFromPerson(userId) {
		try {
                //    alert('x');
//                e.preventDefault();  
                //alert(`${BACKEND_URL_PERSON}/${personId}`);
//                userId = userIdField.value.trim();
            //    console.log(`userId  ${BACKEND_URL}/${userId}`);
           //   console.log(`${BACKEND_URL_PERSON}/${userId}` );
                const personId = userId;
                const res = await fetch(`${BACKEND_URL_PERSON}/${personId}`);
                
//                    if (!res.ok) 
//                   
//                    {     throw new Error(`Server error: ${res.status} `);}
//                        else
//                         console.log('res.ok ' +  res.ok);
							//{alert('res.ok');}
            	
                const data =  await res.json();
              //  console.log('data.success x ' +  data.success);
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
                if (data.success) {
                    //console.log('success = ' +  data.success + ' ' + userId);
//			userField.value = data.user;
//			nameField.value = data.name;
//			passwordField.value = data.password;
//			professionField.value = data.profession;
			//idField.value = data.id;
                  //   alert('data.success ', data.success);
               //      alert('data.message',  data.message);
                    // alert('data.files.fileImg.path x', data.files.fileImg.filename);
                       // console.log('data.files.fileImg.path' , data.files.fileImg.path);
//                       console.log('loadPersonRecordToForm(data) ');
//                       console.log('loadPersonRecordToForm(data) ' , data);
                       
                        const loadRec = await loadPersonRecordToForm(data); //savedRecord from sent back;
                        const setReadOnlyRec = await setPersonReadOnlyToForm(data);
//                        console.log('loadPersonRecordToForm(data) ' + data);
                        return true;
					}
                    else {
                        //check if in person file
                        const resetFormRecord = await resetFormRec(); 
                    //console.log('success = ' +  data.success + ' ' + userId);
                        
                        throw new Error(`Data : ${data.message} `);
			}
                
					//}
                } //try	
                catch (err) {
                    document.getElementById("result").textContent = err  ;
    //                alert('outerror' + "Error: " + err + " ");
				}
                }
            
            async function loadPersonRecordToForm(data) {
        //       alert(' data.personData.personId 1' + data.personData.personId);
                //appField.value = data.personData.userApp;
                //userField.value = data.personData.user;
                //typeField.value = data.personData.userType;
		        nameField.value = data.personData.firstName;
                loginField.value = data.personData.email;
		        passwordField.value = ""; //data.personData.password;
		        emailField.value = data.personData.email;
		        firstNameField.value = data.personData.firstName;
		        middleNameField.value = data.personData.middleName;
                lastNameField.value = data.personData.lastName;
                suffixNameField.value = data.personData.suffixName;
                ageField.value = data.personData.age;
                genderField.value = data.personData.gender;
                birthDateField.value = data.personData.birthDate;
                churchRelField.value = data.personData.churchRel;
                personalWebSiteField.value = data.personData.personalWebSite;
                //contact
                phoneNumberField.value = data.personData.phoneNumber;
                homePhoneNumberField.value = data.personData.homePhoneNumber;
                
                //address
                houseNumberField.value = data.personData.houseNumber;
                bldgNumberField.value = data.personData.bldgNumber;
                brgyNumberField.value = data.personData.brgyNumber;
                streetNumberField.value = data.personData.streetNumber;
                streetNameField.value = data.personData.streetName;
                regionField.value = data.personData.region;
                cityField.value = data.personData.city;
                countryField.value = data.personData.country;

                //company detail
                professionField.value = data.personData.profession;
                companyField.value = data.personData.company;
                companyPhoneField.value = data.personData.companyPhone;
                companyPlaceField.value = data.personData.companyPlace;
                companyWebSiteField.value = data.personData.companyWebSite;
                
                //data creation
                createdByField.value = data.personData.createdBy;
                dateCreatedField.value = data.personData.dateCreated;
                timestampField.value = data.personData.timestamp;
     //   alert(' data.personData.person 2 ' + data.personData.personId);
//        console.log('data.files.file.filename ' + data.files.file.filename);
//        console.log('data.files.file.path ' + data.files.file.path);
//        console.log('data.files.file.originalname ' + data.files.file.originalname);
//        console.log('data.files.file.url ' + data.files.file.url);
        
    //    alert('data.files.file ' );
    //     console.log('data.files.file ' );
         //onsole.log('data.files["file"] ' , data.files["file"]);
//         console.log('data.files[0].file ' , data.files[0]?.file);
//         console.log('data.files.file ' , data.files?.file);
         
        
                if (data.files[0]?.file){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("file-display").innerHTML = 
//                            `<a href=${data.files.file.url} target="_blank"> ${data.files.file.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_file_name").value =  data.files[0]?.file.filename;
                    document.getElementById("existing_file_path").value =  data.files[0]?.file.path;
                    document.getElementById("existing_file_original").value =  data.files[0]?.file.originalname;
                    document.getElementById("existing_file_size").value =  data.files[0]?.file.size;
                    document.getElementById("existing_file_type").value =  data.files[0]?.file.type;
                    
//                    document.getElementById("existing_file_url").value =  data.files.file.url;
                    fileNameField.value = data.files[0]?.file.originalname;
                }
                else {
//                    document.getElementById("file-display").textContent =  ""; //clear if no file
                    fileNameField.value = "";
                    
                }
            //    alert (document.getElementById("existing_file_name").value) ;
                
            
       // console.log('data.files.fileImg ' +   + data.files[0]?.fileImg);
            
                if (data.files["fileImg"]){

                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileImg-display").innerHTML = 
//                            `<a href=${data.files.fileImg.url} target="_blank"> ${data.files.fileImg.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_fileImg_name").value =  data.files["fileImg"].filename;
                    document.getElementById("existing_fileImg_path").value =  data.files["fileImg"].path;
                    document.getElementById("existing_fileImg_original").value =  data.files["fileImg"].originalname;
                    document.getElementById("existing_fileImg_size").value =  data.files["fileImg"].size;
                    document.getElementById("existing_fileImg_type").value =  data.files["fileImg"].type;
                     
                    fileImgNameField.value = data.files["fileImg"].originalname;
                //  console.log(  ' load ' , document.getElementById("existing_fileImg_name").value) ;
                    idpicField.src = `${BACKEND_URL_PERSON}/${data.files["fileImg"].path}`; //fileImgNameField.value; //data.files.fileImg.path;
                            //          console.log('idpicField.src ' + idpicField.src); 

              //      idpicField.load;
              //      idpicField.onload = () => alert('loaded.');
              //      idpicField.onerror = () => alert('err. 1 ' + idpicField.src);
                    //alert('idpicField.load() ' + idpicField.load);
                }
                else {
//                    document.getElementById("fileImg-display").textContent =  ""; //clear if no file;
                    fileImgNameField.value = "";
                    idpicField.src = "";
                }
              //  alert (document.getElementById("existing_fileImg_name").value) ;
                
//        console.log('data.files.fileVideo.filename ' + data.files.fileVideo.filename);
//        console.log('data.files.fileVideo.path ' + data.files.fileVideo.path);
//        console.log('data.files.fileVideo.originalname ' + data.files.fileVideo.originalname);
//        console.log('data.files.fileVideo.url ' + data.files.fileVideo.url);
                
                    //    alert('data.files.fileVideo ' , data.files[0]?.fileVideo);

                if (data.files[0]?.fileVideo){
                    
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileVideo-display").innerHTML = 
//                            `<a href=${data.files.fileVideo.url} target="_blank"> ${data.files.fileVideo.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_fileVideo_name").value =  data.files[0]?.fileVideo.filename;
                    document.getElementById("existing_fileVideo_path").value =  data.files[0]?.fileVideo.path;
                    document.getElementById("existing_fileVideo_original").value =  data.files[0]?.fileVideo.originalname;
                    document.getElementById("existing_fileVideo_size").value =  data.files[0]?.fileVideo.size;
                    document.getElementById("existing_fileVideo_type").value =  data.files[0]?.fileVideo.type;
                      
                    //document.getElementById("existing_file_url").value =  data.files.file.url;

                    fileVideoNameField.value = data.files[0]?.fileVideo.originalname;


                    idVideoField.src = document.getElementById("existing_fileVideo_path").value; //data.files.fileVideo.path;//fileImgNameField.value; //data.files.fileImg.path;
                    //alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
           
                    idVideoField.src = `${BACKEND_URL_PERSON}/${data.files[0]?.fileVideo.path}`;
//console.log('idVideoField.src ' + idVideoField.src + ' ' + data.files[0]?.fileVideo.path);
//                    idVideoField.load;
//                    idVideoField.onload = () => alert('video loaded.');
//                    idVideoField.onerror = () => alert('err 2. ' + idVideoField.src);
            
                }
                else {
//                    document.getElementById("fileVideo-display").textContent =  ""; //clear if no file
                    fileVideoNameField.value = "";
                    idVideoField.src = "";
                    
                }
                
                
//          console.log('xxfileVideoNameField.value ' + fileVideoNameField.value); 

            }

            async function setPersonReadOnlyToForm(data) {
             //   alert(' data.personData.user ' + data.personData.userId);
                appField.readonly = true; 
              //  userField.value = data.personData.user;
                typeField.readonly = true;
		        nameField.readonly = true;
                loginField.readonly = true;
		        passwordField.readonly = true;
		        emailField.readonly = true;
		        firstNameField.readonly = true;
		        middleNameField.readonly = true;
                lastNameField.readonly = true;
                suffixNameField.readonly = true;
                ageField.readonly = true;
                genderField.readonly = true;
                birthDateField.readonly = true;
                churchRelField.readonly = true;
                personalWebSiteField.readonly = true;
                //contact
                phoneNumberField.readonly = true;
                homePhoneNumberField.readonly = true;
                
                //address
                houseNumberField.readonly = true;
                bldgNumberField.readonly = true;
                brgyNumberField.readonly = true;
                streetNumberField.readonly = true;
                streetNameField.readonly = true;
                regionField.readonly = true;
                cityField.readonly = true;
                countryField.readonly = true;

                //company detail
                professionField.readonly = true;
                companyField.readonly = true;
                companyPhoneField.readonly = true;
                companyPlaceField.readonly = true;
                companyWebSiteField.readonly = true;
                
                //data creation
                createdByField.readonly = true;
                dateCreatedField.readonly = true;
//                timestampField.readonly = true;
        
//        console.log('data.files.file.filename ' + data.files.file.filename);
//        console.log('data.files.file.path ' + data.files.file.path);
//        console.log('data.files.file.originalname ' + data.files.file.originalname);
//        console.log('data.files.file.url ' + data.files.file.url);
        
        
        
                if (data?.files?.file){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("file-display").innerHTML = 
//                            `<a href=${data.files.file.url} target="_blank"> ${data.files.file.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_file_name").value =  data.files.file.filename;
                    document.getElementById("existing_file_path").value =  data.files.file.path;
                    document.getElementById("existing_file_original").value =  data.files.file.originalname;
                    document.getElementById("existing_file_url").value =  data.files.file.url;
                    
                    document.getElementById("existing_file_size").value =  data.files.file.size;
                    document.getElementById("existing_file_type").value =  data.files.file.type;
                    
                    fileNameField.value = data.files.file.originalname;
                }
                else {
//                    document.getElementById("file-display").textContent =  ""; //clear if no file
                    fileNameField.value = "";
                }
            
             //   console.log(' setPersonReadOnlyToForm fileNameField.value ' + fileNameField.value);

                if (data?.files?.fileImg){
                    //show the filename (looks exactly like selected file)
                    document.getElementById("fileImg-display").innerHTML = 
                            `<a href=${data.files.fileImg.url} target="_blank"> ${data.files.fileImg.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_fileImg_name").value =  data?.files?.fileImg.filename;
                    document.getElementById("existing_fileImg_path").value =  data?.files?.fileImg.path;
                    document.getElementById("existing_fileImg_original").value =  data?.files?.fileImg.originalname;
                    document.getElementById("existing_fileImg_size").value =  data?.files?.fileImg.size;
                    document.getElementById("existing_fileImg_type").value =  data?.files?.fileImg.type;

                    fileImgNameField.value = data?.files?.fileImg.originalname;
                    idpicField.src = data?.files?.fileImg.path;//fileImgNameField.value; //data.files.fileImg.path;
                  //alert('idpicField.src ');
//                    alert('idpicField.src ', idpicField.src );
//                    alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idpicField.load;
                    idpicField.onload = () => alert('loaded.');
                    //idpicField.onerror = () => alert('err. 1 ' + idpicField.src);
                    //alert(' idpicField.value ' + idpicField.value + ' ' + idpicField.src);
                }
                else {
//                    document.getElementById("fileImg-display").textContent =  ""; //clear if no file;
                    fileImgNameField.value = "";
                    idpicField.src = "";
                }
                console.log(' setPersonReadOnlyToForm fileImgName.value ' + fileImgNameField.value);
                
//                
//                
//                
                if (data?.files?.fileVideo){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileVideo-display").innerHTML = 
//                            `<a href=${data.files.fileVideo.url} target="_blank"> ${data.files.fileVideo.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_fileVideo_name").value =  data?.files?.fileVideo.filename;
                    document.getElementById("existing_fileVideo_path").value =  data?.files?.fileVideo.path;
                    document.getElementById("existing_fileVideo_original").value =  data?.files?.fileVideo.originalname;
                    document.getElementById("existing_fileVideo_size").value =  data?.files?.fileVideo.size;
                    document.getElementById("existing_fileVideo_type").value =  data?.files?.fileVideo.type;
                    
                    fileVideoNameField.value = data?.files?.fileVideo.originalname;

                    idVideoField.src = document.getElementById("existing_fileVideo_path").value; //data.files.fileVideo.path;//fileImgNameField.value; //data.files.fileImg.path;
                    //alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idVideoField.load;
                    idVideoField.onload = () => alert('video loaded.');
                    //idVideoField.onerror = () => alert('err 2. ' + idVideoField.src);
            
                }
                else {
//                    document.getElementById("fileVideo-display").textContent =  ""; //clear if no file
                    fileVideoNameField.value = "";
                    idVideoField.src = "";
                    
                }
                
            //    console.log(' setPersonReadOnlyToForm fileVideoNameField ' + fileVideoNameField.value);

            }

            
            async function resetFormRec() {
                        idpicField.src = '';
                        idVideoField.src = '';
                        appField.value = '';
                       // userField.value = '';
			            nameField.value = '';
                        loginField.value = '';
			            passwordField.value = '';
			//idField.value = data.id;
			//alert(data.success || 'no data found.');
        		emailField.value = '';
        		firstNameField.value = '';
        		middleNameField.value = '';
                        lastNameField.value = '';
                        suffixNameField.value = '';
                        ageField.value = '';
                        genderField.value = '';
                        birthDateField.value = '';
                        personalWebSiteField.value = '';
                        churchRelField.value = '';

                        //contact
                        phoneNumberField.value = '';
                        homePhoneNumberField.value = '';
                
                        //address
                        houseNumberField.value = '';
                        bldgNumberField.value = '';
                        brgyNumberField.value = '';
                        streetNumberField.value = '';
                        streetNameField.value = '';
                        regionField.value = '';
                        cityField.value = '';
                        countryField.value = '';

                        //company detail
                        professionField.value = '';
                        companyField.value = '';
                        companyPhoneField.value = '';
                        companyPlaceField.value = '';
                        companyWebSiteField.value = '';
                        
                        //createdByField.value = '';
                       // dateCreatedField.value = '';
                        
                        
                        //loadRecordToForm(data);
                        document.getElementById("file-display").innerHTML = "";
                        document.getElementById("existing_file_name").value =  "";
                        document.getElementById("existing_file_path").value =  "";
                        document.getElementById("existing_file_original").value =  "";
                        document.getElementById("existing_file_url").value =  "";
                        fileNameField.value = "";
                        
                        document.getElementById("fileImg-display").innerHTML = "";
                        document.getElementById("existing_fileImg_name").value =  "";
                        document.getElementById("existing_fileImg_path").value =  "";
                        document.getElementById("existing_fileImg_original").value =  "";
                        document.getElementById("existing_fileImg_url").value =  "";
                        fileImgNameField.value = "";
                        
                        document.getElementById("fileVideo-display").innerHTML = "";
                        document.getElementById("existing_fileVideo_name").value =  "";
                        document.getElementById("existing_fileVideo_path").value =  "";
                        document.getElementById("existing_fileVideo_original").value =  "";
                        document.getElementById("existing_fileVideo_url").value =  "";
                        fileVideoNameField.value = "";
                
            }
            async function editData(e) {
                //const typeField = document.getElementById("userType");
                e.preventDefault();
                nameField.readonly = false; 
                loginField.readonly = false; 
                passwordField.readonly = false; 
                emailField.readonly = false; 
            
                firstNameField.readonly = false; 
                middleNameField.readonly = false; 
                lastNameField.readonly = false; 
                suffixNameField.readonly = false; 
                ageField.readonly = false; 
                genderField.readonly = false; 
                birthDateField.readonly = false; 
                placeOfBirthField.readonly = false; 
                personalWebSiteField.readonly = false; 
                //contact detail
                phoneNumberField.readonly = false; 
                homePhoneNumberField.readonly = false; 
            
                //address detail
                houseNumberField.readonly = false; 
                bldgNumberField.readonly = false; 
                brgyNumberField.readonly = false; 
                streetNumberField.readonly = false; 
                streetNameField.readonly = false; 
                regionField.readonly = false; 
                cityField.readonly = false; 
                countryField.readonly = false; 
            
                //company detail
                professionField.readonly = false; 
                companyField.readonly = false; 
                companyPhoneField.readonly = false; 
                companyPlaceField.readonly = false; 
                churchRelField.readonly = false; 
                companyWebSiteField.readonly = false; 
            
//                outputUserFoundField = document.getElementById("outputUserFound");
//                btnfetchUserField = document.getElementById("btnFetchUser");
//                btndeleteUserField = document.getElementById("btnDeleteUser");
//                btnaddUserField = document.getElementById("btnAddUser");
//                requestField.readonly = false; 
                fileField.readonly = false; 
                fileNameField.readonly = false; 
                fileImgField.readonly = false; 
                fileImgNameField.readonly = false; 
                fileVideoField.readonly = false; 
                fileVideoNameField.readonly = false; 
                idpicField.readonly = false; 
                idVideoField.readonly = false; 
            
                //data creation
                createdByField.readonly = false; 
                dateCreatedField.readonly = false; 
                timestampField.readonly = false; 
                console.log('timestampField.readonly ' + timestampField.readonly);
             //   location.reload(true);
                //window.location.href = window.location.href;
                
                
            }
            async function loadRecordToForm(data) {
            //    alert(' data.userData.user 1' + data.userData.userId);
                appField.value = data.userData.userApp;
              //  userField.value = data.userData.user;
                typeField.value = data.userData.userType;
		        nameField.value = data.userData.name;
                loginField.value = data.userData.login;
		        passwordField.value = data.userData.password;
		        emailField.value = data.userData.email;
		        firstNameField.value = data.userData.firstName;
		        middleNameField.value = data.userData.middleName;
                lastNameField.value = data.userData.lastName;
                suffixNameField.value = data.userData.suffixName;
                ageField.value = data.userData.age;
                genderField.value = data.userData.gender;
                birthDateField.value = data.userData.birthDate;
                churchRelField.value = data.userData.churchRel;
                personalWebSiteField.value = data.userData.personalWebSite;
                //contact
                phoneNumberField.value = data.userData.phoneNumber;
                homePhoneNumberField.value = data.userData.homePhoneNumber;
                
                //address
                houseNumberField.value = data.userData.houseNumber;
                bldgNumberField.value = data.userData.bldgNumber;
                brgyNumberField.value = data.userData.brgyNumber;
                streetNumberField.value = data.userData.streetNumber;
                streetNameField.value = data.userData.streetName;
                regionField.value = data.userData.region;
                cityField.value = data.userData.city;
                countryField.value = data.userData.country;

                //company detail
                professionField.value = data.userData.profession;
                companyField.value = data.userData.company;
                companyPhoneField.value = data.userData.companyPhone;
                companyPlaceField.value = data.userData.companyPlace;
                companyWebSiteField.value = data.userData.companyWebSite;
                
                //data creation
                createdByField.value = data.userData.createdBy;
                dateCreatedField.value = data.userData.dateCreated;
                timestampField.value = data.userData.timestamp;
        
//        console.log('data.files.file.filename ' + data.files.file.filename);
//        console.log('data.files.file.path ' + data.files.file.path);
//        console.log('data.files.file.originalname ' + data.files.file.originalname);
//        console.log('data.files.file.url ' + data.files.file.url);
        
        
        
                if (data.files.file){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("file-display").innerHTML = 
//                            `<a href=${data.files.file.url} target="_blank"> ${data.files.file.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_file_name").value =  data.files.file.filename;
                    document.getElementById("existing_file_path").value =  data.files.file.path;
                    document.getElementById("existing_file_original").value =  data.files.file.originalname;

                    document.getElementById("existing_file_size").value =  data.files.file.size;
                    document.getElementById("existing_file_type").value =  data.files.file.type;
                    
                    document.getElementById("existing_file_url").value =  data.files.file.url;
                    
                        
                    
                    fileNameField.value = data.files.file.originalname;
                }
                else {
//                    document.getElementById("file-display").textContent =  ""; //clear if no file
                    fileNameField.value = "";
                }
            
//        console.log('data.files.fileImg.filename ' + data.files.file.filename);
//        console.log('data.files.fileImg.path ' + data.files.file.path);
//        console.log('data.files.fileImg.originalname ' + data.files.file.originalname);
//        console.log('data.files.fileImg.url ' + data.files.file.url);
            
            
                if (data.files.fileImg){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileImg-display").innerHTML = 
//                            `<a href=${data.files.fileImg.url} target="_blank"> ${data.files.fileImg.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_fileImg_name").value =  data.files.fileImg.filename;
                    document.getElementById("existing_fileImg_path").value =  data.files.fileImg.path;
                    document.getElementById("existing_fileImg_original").value =  data.files.fileImg.originalname;
                     //alert('1fileImgNameField.value ', fileImgNameField.value);
                     //alert('1data.files.fileImg.path ');
                     //alert('1data.files.fileImg.path 2 ', data.files.fileImg.path);
                    fileImgNameField.value = data.files.fileImg.originalname;
                        document.getElementById("existing_fileImg_size").value =  data.files.fileImg.size;
                        document.getElementById("existing_fileImg_type").value =  data.files.fileImg.type;
                    
                    idpicField.src = data.files.fileImg.path;//fileImgNameField.value; //data.files.fileImg.path;
                    //alert('idpicField.src ');
//                    alert('idpicField.src ', idpicField.src );
//                    alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idpicField.load;
                    idpicField.onload = () => alert('loaded.');
                    //idpicField.onerror = () => alert('err. 1 ' + idpicField.src);
                    //alert('idpicField.load() ' + idpicField.load);
                    



            
                    //alert(' idpicField.value ' + idpicField.value + ' ' + idpicField.src);
                }
                else {
//                    document.getElementById("fileImg-display").textContent =  ""; //clear if no file;
                    fileImgNameField.value = "";
                    idpicField.src = "";
                }
                
//        console.log('data.files.fileVideo.filename ' + data.files.fileVideo.filename);
//        console.log('data.files.fileVideo.path ' + data.files.fileVideo.path);
//        console.log('data.files.fileVideo.originalname ' + data.files.fileVideo.originalname);
//        console.log('data.files.fileVideo.url ' + data.files.fileVideo.url);
                
                
                if (data.files.fileVideo){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileVideo-display").innerHTML = 
//                            `<a href=${data.files.fileVideo.url} target="_blank"> ${data.files.fileVideo.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_fileVideo_name").value =  data.files.fileVideo.filename;
                    document.getElementById("existing_fileVideo_path").value =  data.files.fileVideo.path;
                    document.getElementById("existing_fileVideo_original").value =  data.files.fileVideo.originalname;
                        document.getElementById("existing_fileVideo_size").value =  data.files.fileVideo.size;
                        document.getElementById("existing_fileVideo_type").value =  data.files.fileVideo.type;
                    
                    fileVideoNameField.value = data.files.fileVideo.originalname;

                    idVideoField.src = document.getElementById("existing_fileVideo_path").value; //data.files.fileVideo.path;//fileImgNameField.value; //data.files.fileImg.path;
                    //alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idVideoField.load;
                    idVideoField.onload = () => alert('video loaded.');
                    //idVideoField.onerror = () => alert('err 2. ' + idVideoField.src);
            
                }
                else {
//                    document.getElementById("fileVideo-display").textContent =  ""; //clear if no file
                    fileVideoNameField.value = "";
                    idVideoField.src = "";
                    
                }
                

            }
            async function setReadOnlyToForm(data) {
             //   alert(' data.userData.user ' + data.userData.userId);
                appField.readonly = true; 
              //  userField.value = data.userData.user;
                typeField.readonly = true;
		        nameField.readonly = true;
                loginField.readonly = true;
		        passwordField.readonly = true;
		        emailField.readonly = true;
		        firstNameField.readonly = true;
		        middleNameField.readonly = true;
                lastNameField.readonly = true;
                suffixNameField.readonly = true;
                ageField.readonly = true;
                genderField.readonly = true;
                birthDateField.readonly = true;
                churchRelField.readonly = true;
                personalWebSiteField.readonly = true;
                //contact
                phoneNumberField.readonly = true;
                homePhoneNumberField.readonly = true;
                
                //address
                houseNumberField.readonly = true;
                bldgNumberField.readonly = true;
                brgyNumberField.readonly = true;
                streetNumberField.readonly = true;
                streetNameField.readonly = true;
                regionField.readonly = true;
                cityField.readonly = true;
                countryField.readonly = true;

                //company detail
                professionField.readonly = true;
                companyField.readonly = true;
                companyPhoneField.readonly = true;
                companyPlaceField.readonly = true;
                companyWebSiteField.readonly = true;
                
                //data creation
                createdByField.readonly = true;
                dateCreatedField.readonly = true;
//                timestampField.readonly = true;
        
//        console.log('data.files.file.filename ' + data.files.file.filename);
//        console.log('data.files.file.path ' + data.files.file.path);
//        console.log('data.files.file.originalname ' + data.files.file.originalname);
//        console.log('data.files.file.url ' + data.files.file.url);
        
        
//        alert("data.files['file'] " + data.files[0].file.filename);
//        alert("data.files['file'] " + data.files[0].file.filename);
//        
                if (data.files["file"]){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("file-display").innerHTML = 
//                            `<a href=${data.files.file.url} target="_blank"> ${data.files.file.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_file_name").value =  data.files["file"].filename;
                    document.getElementById("existing_file_path").value =  data.files["file"].path;
                    document.getElementById("existing_file_original").value =  data.files["file"].originalname;
                        document.getElementById("existing_file_size").value =  data.files.file.size;
                        document.getElementById("existing_file_type").value =  data.files.file.type;
                    
                    
                   //document.getElementById("existing_file_url").value =  data.files["file"].url;
                    fileNameField.value = data.files["file"].originalname;
                    
                }
                else {
//                    document.getElementById("file-display").textContent =  ""; //clear if no file
                    fileNameField.value = "";
                }
            
//        console.log('data.files.fileImg.filename ' + data.files.file.filename);
//        console.log('data.files.fileImg.path ' + data.files.file.path);
//        console.log('data.files.fileImg.originalname ' + data.files.file.originalname);
//        console.log('data.files.fileImg.url ' + data.files.file.url);
            
        //alert("data.files['fileImg'] " + data.files["fileImg"].filename);
            
                if (data.files["fileImg"]){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileImg-display").innerHTML = 
//                            `<a href=${data.files.fileImg.url} target="_blank"> ${data.files.fileImg.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_fileImg_name").value =  data.files["fileImg"].filename;
                    document.getElementById("existing_fileImg_path").value =  data.files["fileImg"].path;
                    document.getElementById("existing_fileImg_original").value =  data.files["fileImg"].originalname;
                        document.getElementById("existing_fileImg_size").value =  data.files.fileImg.size;
                        document.getElementById("existing_fileImg_type").value =  data.files.fileImg.type;
                    
                    //document.getElementById("existing_fileImg_url").value =  data.files["fileImg"].url;
                     //alert('1fileImgNameField.value ', fileImgNameField.value);
                     //alert('1data.files.fileImg.path ');
                     //alert('1data.files.fileImg.path 2 ', data.files.fileImg.path);
                    fileImgNameField.value = data.files["fileImg"].originalname;
                    idpicField.src = data.files["fileImg"].path;//fileImgNameField.value; //data.files.fileImg.path;
                    //alert('idpicField.src ');
//                    alert('idpicField.src ', idpicField.src );
//                    alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idpicField.load;
                    idpicField.onload = () => alert('loaded.');
                    //idpicField.onerror = () => alert('err. 1 ' + idpicField.src);
                    //alert('idpicField.load() ' + idpicField.load);
                    



            
                    //alert(' idpicField.value ' + idpicField.value + ' ' + idpicField.src);
                }
                else {
//                    document.getElementById("fileImg-display").textContent =  ""; //clear if no file;
                    fileImgNameField.value = "";
                    idpicField.src = "";
                }
                
//        console.log('data.files.fileVideo.filename ' + data.files.fileVideo.filename);
//        console.log('data.files.fileVideo.path ' + data.files.fileVideo.path);
//        console.log('data.files.fileVideo.originalname ' + data.files.fileVideo.originalname);
//        console.log('data.files.fileVideo.url ' + data.files.fileVideo.url);
                
            //   alert("data.files['fileVideo'] " + data.files["fileVideo"].filename);

               if (data.files["fileVideo"]){
                    //show the filename (looks exactly like selected file)
//                    document.getElementById("fileVideo-display").innerHTML = 
//                            `<a href=${data.files.fileVideo.url} target="_blank"> ${data.files.fileVideo.originalname}</a>`;
                    //save all the file details to hidden fields (sent suthomtically)
                    document.getElementById("existing_fileVideo_name").value =  data.files["fileVideo"].filename;
                    document.getElementById("existing_fileVideo_path").value =  data.files["fileVideo"].path;
                    document.getElementById("existing_fileVideo_original").value =  data.files["fileVideo"].originalname;
                        document.getElementById("existing_fileVideo_size").value =  data.files["fileVideo"].size;
                        document.getElementById("existing_fileVideo_type").value =  data.files["fileVideo"].type;
                    
                    //document.getElementById("existing_fileVideo_url").value =  data.files["fileVideo"].url;

                    fileVideoNameField.value = data.files["fileVideo"].originalname;

                    idVideoField.src = document.getElementById("existing_fileVideo_path").value; //data.files.fileVideo.path;//fileImgNameField.value; //data.files.fileImg.path;
                    //alert('idpicField ' + idpicField.id + ' ' + idpicField.src + ' x ' + idpicField.name + ' x ' + fileImgNameField.value);
                    idVideoField.load;
                    idVideoField.onload = () => alert('video loaded.');
                    //idVideoField.onerror = () => alert('err 2. ' + idVideoField.src);
            
                }
                else {
//                    document.getElementById("fileVideo-display").textContent =  ""; //clear if no file
                    fileVideoNameField.value = "";
                    idVideoField.src = "";
                    
                }
                

            }
            async function addData(e) {
	
                e.preventDefault();
             //   alert('adddata');
                //const resetFormRecord = await resetFormRec();
                
                //location.reload();
               // nameField.value = '';
               // alert('nameField.value ' + nameField.value);
                    btnAddUserField.value = 'Save';
                    
                    
                    btnSaveUserField.disabled = true;
                    btnEditUserField.disabled = true;
                    btnDeleteUserField.disabled = true;
               
               
                const formData = new FormData();
                formData.append("userApp", appField.value);
                formData.append("userType", typeField.value);
                
                //formData.append("user", userField.value);
                
                formData.append("name", nameField.value);
              //  alert('nameField.value ' + validators.required(nameField.value ));
                if (validators.required(nameField.value) !== true ) {
                    alert('validators.required(nameField.value) ' + validators.required(nameField.value));
                    return false;
                }
                
                formData.append("login", loginField.value);
                if (validators.required(loginField.value) !== true ) {
                    alert('validators.required(loginField.value) ' + validators.required(loginField.value));
                    return false;
                }
                
                formData.append("password", passwordField.value);
                if (validators.required(passwordField.value) !== true ) {
                    alert('validators.required(passwordField.value) ' + validators.required(passwordField.value));
                    return false;
                }
                
                formData.append("email", emailField.value);
                if (validators.required(passwordField.value) !== true ) {
                    alert('validators.required(passwordField.value) ' + validators.required(passwordField.value));
                    return false;
                }
                
                formData.append("userId", userIdField.value);
                if (validators.required(userIdField.value) !== true ) {
                    alert('UserIdField ' + validators.required(userIdField.value));
                    return false;
                }
                
                //perssonal
                formData.append("firstName", firstNameField.value);
                if (validators.required(firstNameField.value) !== true ) {
                    alert('FirstNameField ' + validators.required(firstNameField.value));
                    return false;
                }
                
                formData.append("middleName", middleNameField.value);
                if (validators.required(middleNameField.value) !== true ) {
                    alert('MiddleNameField ' + validators.required(middleNameField.value));
                    return false;
                }
                
                formData.append("lastName", lastNameField.value);
                if (validators.required(lastNameField.value) !== true ) {
                    alert('LastNameField ' + validators.required(lastNameField.value));
                    return false;
                }
                
                formData.append("suffixName", suffixNameField.value);
                formData.append("age", ageField.value);
                formData.append("gender", genderField.value);
                if (validators.required(genderField.value) !== true ) {
                    alert('genderField ' + validators.required(genderField.value));
                    return false;
                }
                
                formData.append("birthDate", birthDateField.value);
                if (validators.required(birthDateField.value) !== true ) {
                    alert('BirthDateField ' + validators.required(birthDateField.value));
                    return false;
                }
                
                formData.append("churchRel", churchRelField.value);

                formData.append("personalWebSite", personalWebSiteField.value);

                //contact
                formData.append("phoneNumber", phoneNumberField.value);
                formData.append("homePhoneNumber", homePhoneNumberField.value);
                
                //address
                formData.append("houseNumber", houseNumberField.value);
                formData.append("bldgNumber", bldgNumberField.value);
                formData.append("brgyNumber", brgyNumberField.value);
                formData.append("streetNumber", streetNumberField.value);
                formData.append("streetName", streetNameField.value);
                formData.append("region", regionField.value);
                formData.append("city", cityField.value);
                formData.append("country", countryField.value);
                
                //company detail
                formData.append("profession", professionField.value);
                formData.append("company", companyField.value);
                formData.append("companyPhone", companyPhoneField.value);
                formData.append("companyPlace", companyPlaceField.value);
                formData.append("companyWebSite", companyWebSiteField.value);

                
                formData.append("file", fileField.files[0]);
                formData.append("fileImg", fileImgField.files[0]);
                formData.append("fileVideo", fileVideoField.files[0]);

                createdByField.value = appUser;
                //dateCreatedField.value = `${Date.Now()}`;
                //data creation
                formData.append("createdBy", createdByField.value);
                formData.append("dateCreated", dateCreatedField.value);
                formData.append("timestamp", timestampField.value);
                
                try
                {    
                    alert('addData ' );
                    const res = await fetch(`${BACKEND_URL}/addUser`, {
                        method: 'POST',
  //                      headers: { 'Content-Type': 'application/json' },
                        body: formData //if sending text/data + files
                       
                        //body: JSON.stringify(userData) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                
                    const resultData =  await res.json(); 
				//if (err) throw err; //new Error(`Server error: ${res.status}`);	
                    console.log('resultData.success ' + resultData.success + ' '  + resultData.message);
                    if (resultData.success) {
			document.getElementById("result").textContent = resultData.message; //+   
                                //' data.file.filename ' + data.file.filename +
                                //' data.file.originalfilename ' + data.file.originalname +
                               // ' data.file.path ' + data.file.path ;
                    }			
                    else {
			//idField.value = data.id;
			//alert(data.success || 'no data found.');
                        throw new Error(`Data error: ${resultData.message} `);
			}
	
		} //try	
                catch (err) {
                    document.getElementById("result").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }
            async function saveData(e) {
	
                e.preventDefault();
                                                
                const formData = new FormData;
 //alert("formData.append ");
                formData.append("userApp", appField.value);
                formData.append("userType", typeField.value);
 
                //formData.append("user", userField.value);
                formData.append("name", nameField.value);   //validate required
                if (validators.required(nameField.value) !== true ) {
                    alert('NameField) ' + validators.required(nameField.value));
                    return false;
                }
                
                formData.append("login", loginField.value); //validate required minlenght
                if (validators.required(loginField.value) !== true ) {
                    alert('LoginField ' + validators.required(loginField.value));
                    return false;
                }
                
                formData.append("password", passwordField.value); //validate required
                if (validators.required(passwordField.value) !== true ) {
                    alert('PasswordField ' + validators.required(passwordField.value));
                    return false;
                }
                
                formData.append("email", emailField.value); //validate required email format 
  //              val = validators.required(emailField.value);
//                (val) => {alert validators.required(emailField.value); return false;}  
//                if (validators.required(emailField.value) !== true ) {
//                        alert('EmailField ' + validators.required(emailField.value));
//                        return false;
//                }   
                
                if (validators.required(emailField.value) !== true ) {
                    alert('EemailField ' + validators.required(emailField.value));
                    return false;
                }
                else if (validators.email(emailField.value) !== true)
                    {
                        alert `Entered emailField.value is not valid` ; //${validators.required(emailField.value)}`;
                        return false;
                    }
                
                //validateFields(emailField.value);                   
                /*
                if (validators.required(emailField.value)  !== '' )
                {
                    alert (emailField.value + ' ' + validators.required(emailField.value));
                    return false;
                } 
                */
//                else if (validators.email(emailField.value)  !== '' )
//                {
//                    alert (emailField.value );
//                    
//                    alert (emailField.value + ' ' + validators.email(emailField.value));
//                    return false;
//                }   
                
//                

//                alert (emailField.value + ' ok ' );
            
                    
                formData.append("userId", userIdField.value); //validate required
                if (validators.required(userIdField.value) !== true ) {
                    alert('UserIdField ' + validators.required(userIdField.value));
                    return false;
                }
                
                //validateFields(userIdField.value);                
//                alert(userIdField.value);
                //console.log('userIdField.value ' + userIdField.value);
                
                //perssonal
                formData.append("firstName", firstNameField.value); //validate required
                if (validators.required(firstNameField.value) !== true ) {
                    alert('FirstNameField ' + validators.required(firstNameField.value));
                    return false;
                }
                
                //validateFields(firstNameField.value);                
//                alert(firstNameField.value);
                //console.log('firstNameField.value ' + firstNameField.value);
                
                formData.append("middleName", middleNameField.value);
                if (validators.required(middleNameField.value) !== true ) {
                    alert('MiddleNameField ' + validators.required(middleNameField.value));
                    return false;
                }
                
                //validateFields(middleNameField.value);                                
                //console.log('middleNameField.value ' + middleNameField.value);
                
                formData.append("lastName", lastNameField.value);
                if (validators.required(lastNameField.value) !== true ) {
                    alert('LastNameField ' + validators.required(lastNameField.value));
                    return false;
                }
                
                //validateFields(lastNameField.value);         
                //console.log('lastNameField.value ' + lastNameField.value);
                
                formData.append("suffixName", suffixNameField.value);
                formData.append("age", ageField.value);
                formData.append("gender", genderField.value);
                if (validators.required(genderField.value) !== true ) {
                    alert('genderField ' + validators.required(genderField.value));
                    return false;
                }
                
                formData.append("birthDate", birthDateField.value);
                if (validators.required(birthDateField.value) !== true ) {
                    alert('BirthDateField ' + validators.required(birthDateField.value));
                    return false;
                }

                formData.append("placeOfBirth", placeOfBirthField.value);
                if (validators.required(placeOfBirthField.value) !== true ) {
                    alert('placeOfBirth ' + validators.required(placeOfBirthField.value));
                    return false;
                }
                
                formData.append("churchRel", churchRelField.value);
                formData.append("personalWebSite", personalWebSiteField.value);

                //contact
                formData.append("phoneNumber", phoneNumberField.value);
                if (validators.required(phoneNumberField.value) !== true ) {
                    alert('PhoneNumberField ' + validators.required(phoneNumberField.value));
                    return false;
                }
                
                formData.append("homePhoneNumber", homePhoneNumberField.value);
                
                //address
                formData.append("houseNumber", houseNumberField.value);
                formData.append("bldgNumber", bldgNumberField.value);
                formData.append("brgyNumber", brgyNumberField.value);
                formData.append("streetNumber", streetNumberField.value);
                formData.append("streetName", streetNameField.value);
                formData.append("region", regionField.value);
                formData.append("city", cityField.value);
                formData.append("country", countryField.value);
                
                //company detail
                formData.append("profession", professionField.value);
                formData.append("company", companyField.value);
                formData.append("companyPhone", companyPhoneField.value);
                formData.append("companyPlace", companyPlaceField.value);
                formData.append("companyWebSite", companyWebSiteField.value);

        
                formData.append("file", fileField.files[0]);
               // alert('fileField.files["file"] ', fileField.files[0]);
            
                
                formData.append("fileImg", fileImgField.files[0]);
//                if (validators.required(fileImgField.value) !== true ) {
//                    alert('FileImgField ' + validators.required(fileImgField.value));
//                    return false;
//                }
                formData.append("fileImgName", fileImgNameField.value);
                if (validators.required(fileImgNameField.value) !== true ) {
                    alert('FileImgNameField ' + validators.required(fileImgNameField.value));
                    return false;
                }

                
                formData.append("fileVideo", fileVideoField.files[0]);
                
                
                //data creation
                formData.append("createdBy", createdByField.value);
                formData.append("dateCreated", dateCreatedField.value);
                formData.append("timestamp", timestampField.value);

                formData.append("existing_file_original", existing_file_originalField.value);
                formData.append("existing_file_name", existing_file_nameField.value);
                formData.append("existing_file_path", existing_file_pathField.value);
                formData.append("existing_file_size", existing_file_sizeField.value);
                formData.append("existing_file_type", existing_file_typeField.value);
                
                formData.append("existing_fileImg_original", existing_fileImg_originalField.value);
                formData.append("existing_fileImg_name", existing_fileImg_nameField.value);
                formData.append("existing_fileImg_path", existing_fileImg_pathField.value);
                formData.append("existing_fileImg_size", existing_fileImg_sizeField.value);
                formData.append("existing_fileImg_type", existing_fileImg_typeField.value);

                formData.append("existing_fileVideo_original", existing_fileVideo_originalField.value);
                formData.append("existing_fileVideo_name", existing_fileVideo_nameField.value);
                formData.append("existing_fileVideo_path", existing_fileVideo_pathField.value);
                formData.append("existing_fileVideo_size", existing_fileVideo_sizeField.value);
                formData.append("existing_fileVideo_type", existing_fileVideo_typeField.value);

                
//                if (validators.login() !== 'login_ok' ) {
//                    alert('Login/password ' + validators.login());
//                    return false;
//                }
                const dedup = await dedupLogin();
                //alert('dedup ' );
                //alert( dedup);
                if (dedup !== 'login_ok') {
                    alert('Login/password ' + dedup);
                    return false;
                }
                
                    
                    
                try
                {    
                    
//                    alert("res ");
                    const res = await fetch(`${BACKEND_URL}/saveUser`, {
                        method: 'POST',
  //                      headers: { 'Content-Type': 'application/json' },
                        body: formData //if sending text/data + files
                       
                        //body: JSON.stringify(userData) //if sending only text/data no files
                    });
                    /*
                    .then(res.json())
                    .then(result => console.log(' Saved: '),result)
                    .catch(err => console.error('Error: '), err);                
            */
                    //alert("fetch(`${BACKEND_URL}/addUser`,  ");              
                    const resultData = await res.json(); 
                    if (!resultData) throw new Error(`Server error: ${resultData.status}`);	
                                
                    //alert('fetch(resultData.success x ' + resultData.success +  ' message: ' 
//                            + resultData.message );
                    if (resultData.success) {
                      //  console.log('resultData.success ' + resultData.success);
//                         alert(`300 + ${resultData?.files?.fileImg?.filename}`);
//                         alert(`301 + ${resultData?.files?.fileImg[0]?.filename}`);
//                           alert(`302 + ${resultData?.data.files?.fileImg?.filename}`);
//                        alert(`303 + ${resultData?.data.files?.fileImg[0]?.filename}`);
                        
//                        if (!(resultData?.files?.fileImg === null))
                        if (resultData?.files?.fileImg)                        
                        {
                        //console.log('resultData.success ' + resultData.success);
                            
//                             alert('100');
      //console.log(`${resultData?.files?.fileImg?.filename || null} ${resultData?.files?.fileImg?.filename || null}`);                      
                            idpicField.src = `../uploads/${resultData?.files?.fileImg?.filename || null}`;
  //                            alert('101');
                            idpicField.load;
    //                          alert('102');
                            //idpicField.onload = () => alert('id picture loaded.');
                            idpicField.onerror = () => alert('err. 12 ' + idpicField.src);
//                                + ' ' + resultData.files.fileImg[0].path
//                                + ' ' + resultData.files.fileImg[0].filename
//                                + ' ' + resultData.files.fileImg[0].orginalname);
      //                  alert('101');
                            
                        }
                        
                        //fileVideoNameField.value = data.files.fileVideo.originalname;
//                        if (!(resultData?.files?.fileVideo === null)) 
//                        if (!resultData?.files?.fileVideo === null) 
                        if (resultData?.files?.fileVideo) 

                        {
//                            console.log(`200 + ${resultData?.data.files?.fileVideo}`);
//                            console.log(`201 + ${resultData?.data.files?.fileVideo[0].filename}`);
//                            console.log(`202 + ${resultData?.data.files?.fileVideo.filename}`);
        //                    console.log(`203 + ${resultData?.files?.fileVideo}`);
//                            console.log(`204 + ${resultData?.files?.fileVideo.filename} || null`);
//                            console.log(`205 + ${resultData?.files?.fileVideo[0].filename} || null`);
                            
                          //  console.log(`205 + ${resultData?.files?.fileVideo.filename || null}`);
                            idVideoField.src = `../uploads/${resultData?.files?.fileVideo?.filename || null}`; //data.files.fileImg.path;
                          //  console.log(`204 + ${resultData?.files?.fileVideo[0].filename || null}`);
                            
                            idVideoField.load;
                            idVideoField.onload = () => alert('video loaded.');
                            //idVideoField.onerror = () => alert('err. ' + idVideoField.src); //
          //                  alert('310');
//                                + ' ' + resultData.files.fileVideo[0].path
//                                + ' ' + resultData.files.fileVideo[0].filename
//                                + ' ' + resultData.files.fileVideo[0].orginalname);
                        }
                        console.log('setReadOnlyToForm() ' + userIdField.value );
                        setReadOnlyToForm(resultData);
                    alert (`User : ${userIdField.value} saved successfully.`);
                    
                    }

            
                    else {
                        throw new Error(`Data : ${resultData.message} `);
                    }
                    document.getElementById("result").textContent = resultData.message; // +   
//                                ' resultData.file.filename ' + resultData.files.file.filename +
//                                ' resultData.file.originalme ' + resultData.files.file.originalname +
//                               ' data.file.path ' + resultData.files.file.path ;

                    
		} //try	
                catch (err) {
                    document.getElementById("result").textContent = "Error12: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }


            async function deleteData(e) {
			try {
                e.preventDefault();
                //alert(`res${BACKEND_URL}/deleteUser/${idField.value.trim()}`);
                userId = userIdField.value.trim();
                const res = await fetch(`${BACKEND_URL}/deleteUser/${userId}`);		
                /*
                    if (!res.ok) 
                        { alert('!res.ok');
                        throw new Error(`Server error: ${res.status}`);}
                    else
                		{
                */
                const data =  await res.json(); 
					//if (err) throw err; //new Error(`Server error: ${res.status}`);	
               // alert('data.success ' + data.success);
                if (data.success) {

                        idpicField.src = '';
                        idVideoField.src = '';
                        appField.value = '';
                        //userField.value = '';
			nameField.value = '';
                        loginField.value = '';
			passwordField.value = '';
			//idField.value = data.id;
			//alert(data.success || 'no data found.');
        		emailField.value = '';
        		firstNameField.value = '';
        		middleNameField.value = '';
                        lastNameField.value = '';
                        suffixNameField.value = '';
                        ageField.value = '';
                        genderField.value = '';
                        birthDateField.value = '';
                        personalWebSiteField.value = '';
                        churchRelField.value = '';

                        //contact
                        phoneNumberField.value = '';
                        homePhoneNumberField.value = '';
                
                        //address
                        houseNumberField.value = '';
                        bldgNumberField.value = '';
                        brgyNumberField.value = '';
                        streetNumberField.value = '';
                        streetNameField.value = '';
                        regionField.value = '';
                        cityField.value = '';
                        countryField.value = '';

                        //company detail
                        professionField.value = '';
                        companyField.value = '';
                        companyPhoneField.value = '';
                        companyPlaceField.value = '';
                        companyWebSiteField.value = '';
                        
                        createdByField.value = '';
                        dateCreatedField.value = '';
                        
//                        document.getElementById("file-display").innerHTML = "";
                        document.getElementById("existing_file_name").value =  "";
                        document.getElementById("existing_file_path").value =  "";
                        document.getElementById("existing_file_original").value =  "";
                        document.getElementById("existing_file_url").value =  "";
                        fileNameField.value = "";
                        
//                        document.getElementById("fileImg-display").innerHTML = "";
                        document.getElementById("existing_fileImg_name").value =  "";
                        document.getElementById("existing_fileImg_path").value =  "";
                        document.getElementById("existing_fileImg_original").value =  "";
                        document.getElementById("existing_fileImg_url").value =  "";
                        fileImgNameField.value = "";
                        
//                        document.getElementById("fileVideo-display").innerHTML = "";
                        document.getElementById("existing_fileVideo_name").value =  "";
                        document.getElementById("existing_fileVideo_path").value =  "";
                        document.getElementById("existing_fileVideo_original").value =  "";
                        document.getElementById("existing_fileVideo_url").value =  "";
                        fileVideoNameField.value = "";
                        //alert(' data.success ' + data.success);
					}
                else {
					//userField.value = '';
					nameField.value = '';
                    loginField.value = '';
					passwordField.value = '';
					professionField.value = '';
					//idField.value = data.id;
					//alert(data.success || 'no data found.');
                    throw new Error(`Data error: ${data.message} `);
					}
	
				//}
                        } //try	
			catch (err) {
                            document.getElementById("result").textContent = "Error: " + err + " " ;
//                          alert('outerror' + "Error: " + err + " ");
				}
            }

            async function removeFileUpl(e, fileType) {
		try {
                e.preventDefault();
                //alert(`res${BACKEND_URL}/deleteUser/${idField.value.trim()}`);
                userId = userIdField.value.trim();
                //const res = await fetch(`${BACKEND_URL}/removeUserFileUpl/${userId}`);	
//                const res = await fetch(`${BACKEND_URL}/removeUserFileUpl/${userId}`, 
//                    {
//                        method: "POST",
//			headers: {"Content-Type": "application/json"}, 
//			body: JSON.stringify({fileType: fileType}) 
//                    });
//                /*
//                    if (!res.ok) 
//                        { alert('!res.ok');
//                        throw new Error(`Server error: ${res.status}`);}
//                    else
//                		{
//                */
//                const data =  await res.json(); 
//					//if (err) throw err; //new Error(`Server error: ${res.status}`);	
//               // alert('data.success ' + data.success);
//                if (!data.success) {
//                    throw new Error(`Data error: ${data.message} `);
//		}
//                else
//                {
                    if (fileType === 'File')
                        {
//                        document.getElementById("file-display").innerHTML = "";
                        document.getElementById("existing_file_name").value =  "";
                        document.getElementById("existing_file_path").value =  "";
                        document.getElementById("existing_file_original").value =  "";
                        document.getElementById("existing_file_url").value =  "";
                        
                        document.getElementById("existing_file_size").value =  "";
                        document.getElementById("existing_file_type").value =  "";

                        
                        fileNameField.value = "";
                    }
                    else if (fileType === 'FileImg')
                    {
//                        document.getElementById("fileImg-display").innerHTML = "";
                        document.getElementById("existing_fileImg_name").value =  "";
                        document.getElementById("existing_fileImg_path").value =  "";
                        document.getElementById("existing_fileImg_original").value =  "";
                        document.getElementById("existing_fileImg_url").value =  "";
                        
                        document.getElementById("existing_fileImg_size").value =  "";
                        document.getElementById("existing_fileImg_type").value =  "";
                        
                        fileImgNameField.value = "";
                        idpicField.src = '';
                        
                    }   
                   else if (fileType === 'FileVideo')
                   {
//                   {     document.getElementById("fileVideo-display").innerHTML = "";
                        document.getElementById("existing_fileVideo_name").value =  "";
                        document.getElementById("existing_fileVideo_path").value =  "";
                        document.getElementById("existing_fileVideo_original").value =  "";
                        document.getElementById("existing_fileVideo_url").value =  "";

                        document.getElementById("existing_fileVideo_size").value =  "";
                        document.getElementById("existing_fileVideo_type").value =  "";
                        
                        fileVideoNameField.value = "";
                        //alert(' data.success ' + data.success);
                        idVideoField.src = '';
                     
                    }
//                }
                } //try	
			catch (err) {
                            document.getElementById("result").textContent = "Error: " + err + " " ;
				}
                                
            }

            async function handleUpload() {
  				const file = document.getElementById('fileInput').files[0];
  				if (!file) {
                   alert("Please select a file first.");
                   return;
  				}

  				try {
                    const text = await file.text();          // read file content
                    const records = JSON.parse(text);        // parse JSON

					//alert("records  " + records.count);

                    const response = await fetch(`${BACKEND_URL}/save-users`, {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify(records)
                    });

                    const result = await response.json();
                    console.log("Server response:", result);
/*
			alert(result.count 
  ? `Uploaded ${result.count} records successfully`
  : `Error: ${result.error || "Unexpected response"}`);
*/


                    console.log(result);
                    // Render updated data in a table
                    const outputDiv = document.getElementById('output');
                    let html = `<h3>${result.message} ${result.count}</h3>`;
                    html += `<table border=".5" cellpadding="3">
                    	    <tr><th>User</th><th>Name</th><th>Password</th><th>Profession</th><th>ID</th></tr>`;
                    		for (const key in result.data) {
                        		const user = result.data[key];
                        		html += `<tr>
                            		<td>${key}</td>
                            		<td>${user.name}</td>
                            		<td>${user.password}</td>
                                        <td>${user.login}</td>
                                        <td>${user.profession}</td>
                            		<td>${user.id}</td>
                            		</tr>`;
                        		}
                    html += `</table>`;
                    outputDiv.innerHTML = html;
                    alert(`Uploaded ${result.count} records successfully`);
                } catch (err) {
                    console.error("Upload error:", err);
                    alert("Error uploading file: " + err.message);
                }
            }

            async function getUsers() {                        
  			try {
                const response = await fetch(`${BACKEND_URL}/listUsers`, {
                    method: 'GET',
                    headers: { 'Content-Type': 'application/json' }
    			});

                const result = await response.json();
                console.log("Server response:", result);
				console.log(' result ' + result);
                // Render updated data in a table
                const outputDiv = document.getElementById('outputUsers');
                let html = `<h3>${result.message} ${result.count}</h3>`;
                html += `<table border=".5" cellpadding="3">
                    <tr><th>User</th><th>Name</th><th>Password</th><th>Profession</th><th>ID</th></tr>`;
                    for (const key in result.data) {
                        const user = result.data[key];
                        html += `<tr>
                		 	<td>${key}</td>
                 			<td>${user.name}</td>
                                        <td>${user.login}</td>
                 			<td>${user.password}</td>
                 			<td>${user.profession}</td>
                 			<td>${user.id}</td>
                                    </tr>`;	
                    }
                html += `</table>`;
                outputDiv.innerHTML = html;
				alert(`Retrieved ${result.count} records successfully`);
            } catch (err) {
                console.error("Load error:", err);
                alert("Error reading file: " + err.message);
  			}
		}
            
            
            async function uploadFile(e) {
            //const fileInput = document.querySelector('input[type="file"]');
                e.preventDefault();
		const idUser = userIdField.value.trim;

                alert("fileInput " + fileField.files[0] + " " + fileField.files[1] + " " + fileField.files[2]);        
                if (!fileField.files[0])  {
                    alert("Please a file first. uploadFile" );
                    return;
                }
                const formData = new FormData();
                formData.append('file', fileField.files[0]);

                
                try {
                    const res = await fetch(`${BACKEND_URL}/uploadFile`, 
			{
                            method: "POST",
                            body: formData
			});
                        const data = await res.json(); // now safe
                        document.getElementById("resultUpload").textContent = data.message; // +   
                        //        ' data.file.filename ' + data.file.filename +
                        //        ' data.file.originalfilename ' + data.file.originalname +
                        //        ' data.file.path ' + data.file.path ;
		}	
		catch (err) {
			document.getElementById("resultUpload").textContent = "Error: " + err ;
				}
	   		}
                
            async function uploadFileImg(e) {
                e.preventDefault();
		const idUser = userIdField.value.trim;
            //const fileImgInput = document.querySelector('input[type="file"]');
                
                //const fileImgInput = document.querySelector('input[type="file"]');
//                alert("fileImgInput " + fileImgField.files[0] + " " + fileImgField.files[1] + " " + fileImgField.files[2]);
                
                if (!fileImgField.files[0])  {
                    alert("Please a file first. upload Image");
                    return;
                }
                const formData = new FormData();
                formData.append('fileImg', fileImgField.files[0]);
  //              alert("fileImgInput " + fileImgField.files[0] + " " + fileImgField.files[1] + " " + fileImgField.files[2]);
                
                //alert("fileImgInput.files[0] " + fileImgInput.files[0]);
                
                try {
                    const res = await fetch(`${BACKEND_URL}/uploadFileImg`, 
			{
                            method: "POST",
                            body: formData
			});
                        const data = await res.json(); // now safe
                        document.getElementById("resultUpload").textContent = data.message; // +   
                        //        ' data.file.filename ' + data.file.filename +
                        //        ' data.file.originalfilename ' + data.file.originalname +
                        //        ' data.file.path ' + data.file.path ;
		}	
		catch (err) {
			document.getElementById("resultUpload").textContent = "Error: " + err ;
				}
	   		}

            async function uploadFileVideo(e) {
                e.preventDefault();
		const idUser = userIdField.value.trim;
                //const fileVideoInput = document.querySelector('input[type="file"]');

        //const fileVideoInput = document.querySelector('input[type="file"]');
    //            alert("fileVideoInput " + fileVideoField.files[0] + " " + fileVideoField.files[1] + " " + fileVideoField.files[2]);
                if (!fileVideoField.files[0])  {
                    alert("Please a file first. upload Video");
                    return;
                }
                const formData = new FormData();
                //alert("fileVideoInput " + fileVideoInput.files[2]);
                formData.append('fileVideo', fileVideoField.files[0]);
      //          alert("fileVideoInput " + fileVideoField.files[0] + " " + fileVideoField.files[1] + " " + fileVideoField.files[2]);
                
                try {
                    const res = await fetch(`${BACKEND_URL}/uploadFileVideo`, 
			{
                            method: "POST",
                            body: formData
			});
                        const data = await res.json(); // now safe
                        document.getElementById("resultUpload").textContent = data.message; // +   
                        //        ' data.file.filename ' + data.file.filename +
                        //        ' data.file.originalfilename ' + data.file.originalname +
                        //        ' data.file.path ' + data.file.path ;
		}	
		catch (err) {
			document.getElementById("resultUpload").textContent = "Error: " + err ;
				}
	   		}
    
		/***
			async function setFileName(input) {
  				try {
					if (input.files && input.files[0]) {
						const fileName = input.files[0].name;
					    document.getElementById('fileImgInput').value = fileName;
					}
				}
				catch (err) {
                	console.error("Load error:", err);
					document.getElementById("outputFile").textContent = "Error: " + err + " " ;
                	alert("Error reading file: " + err.message);
  				}
			}
			async function setVideoFileName(input) {
  				try {
					if (input.files && input.files[0]) {
						const fileName = input.files[0].name;
					    document.getElementById('fileImgInput').value = fileName;
					}
				}
				catch (err) {
                	console.error("Load error:", err);
					document.getElementById("outputFile").textContent = "Error: " + err + " " ;
                	alert("Error reading file: " + err.message);
  				}
			}
			async function setSoundFileName(input) {
  				try {
					if (input.files && input.files[0]) {
						const fileName = input.files[0].name;
					    document.getElementById('fileImgInput').value = fileName;
					}
				}
				catch (err) {
                	console.error("Load error:", err);
					document.getElementById("outputFile").textContent = "Error: " + err + " " ;
                	alert("Error reading file: " + err.message);
  				}
			}
		***/	

$(function() {
        $('#b_info').on('click', 
		function(){ 
                    document.location.href='http://192.168.1.148:3000/';
                    });
        });

//$(function() {
//        $('#b_danger').on('click', 
//		function(){ 
//            alert('button clicked 3100');
//                    document.location.href='http://localhost:3100/';
//                    });
 //       });


function registertoApp() {
    
    const to = document.getElementById('inputEmail').value; //"rolandopmarcos@outlook.com"; // fixed recipient
    window.location.href = 'http:\\localhost:3100';

        }    
        
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
    }        
    
function validateFields(field) {
    if (validators.required(field)  !== '' )
           {
            alert (field + ' ' + validators.required(field));
            return false;
        }    
//    else if (validators.email(field)  !== '' )
//    {
//        {
//            alert (field + ' ' + validators.email(field));
//            return 1;
//        }    
//    }
//    else if (validators.date(field)  !== '' )
//        {
//            alert (field + ' ' + validators.date(field));
//            return 3;
//        }        
//    else if (validators.minLength(field)  !== '' )
//        {
//            alert (field + ' ' + validators.minLength(field));
//            return 4;
//        }  
    else return;
    
}    

const validators = {
    required: (val => val.toString().trim() !== '' || "This field is required."),   
    email: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) || 'Invalid email format',
    date: (val) => {
        const date = new Date(val);
        return !isNaN(date.getTime()) || 'Invalid date';
    },
    minLength: (min) => (val) => val.length >= min || `Minimum ${min}characters`

    
};

function validate (data, rules) {
    const errors = {};
    for (const  [field, fieldRules] of Object.entries(rules)) {
            for (const rule of fieldRules) {
                if (rule !== true)
                //if result !== true
                {
                    errors[field] = rule;
                    break;
                }
            }
            return errors;
        }
    
}

async function dedupLogin() {
                    
              //  alert(appField.value + ' ' + typeField.value + ' ' + passwordField.value + ' ' + loginField.value);
                const formData = new FormData();
                formData.append("userApp", appField.value);
                formData.append("userType", typeField.value);
                
                formData.append("password", passwordField.value);
                formData.append("login", loginField.value);
                formData.append("userId", userIdField.value);
                
                
                try
                {    
//                    alert(`${BACKEND_URL}/login`);
                    const res = await fetch(`${BACKEND_URL}/dedupLogin`, {
                        method: 'POST',
                        body: formData //if sending text/data + files
                    });
                    const resultData = await res.json();
                    //alert(resultData.success + ' ' + resultData.message);
                    if (resultData.success) { //login matched
                            return 'login_ok';                                            
                        }
                        else 
                            return 'The app user login and password entered has already been used. ';  
                                 
                            
                    
                        
               } //try	
                catch (err) {
                    document.getElementById("result").textContent = "Error: " + err + " " ;
                    //alert('outerror' + "Error: " + err + " ");
				}
            }
