//	var wsUri = "ws://www.uiscan.com:8080/websocket/endpoint";
//  var wsUri = "ws://www.uiscan.com:8080/Activate/auth";
//	var proxy = AKTProxy(wsUri);
/*	
async function sleepHere(ms) {
	return new Promise(resolve => setTimeout(resolve, ms));
}
 */	  

var k5B64Store 	= "";
var uk5B64Store 	= "";
var uStore  	= "";
var pStore 		= "";

function sleep(ms) {
  return new Promise(resolve =>setTimeout(resolve, ms));
}
function test1(){
	reset();
	setDOMStyle('recoverVerify', "table-row");
}
function test2(){
	var k = document.getElementById("K").value;
	if(k == 0) {
		reset();
		setDOMStyle('recoverVerify', "table-row");
	}else{
		reset();
		setDOMStyle('recover', "table-row");
	}
}

function setupServer(server, socket){
//addToPingStore("server", server, 8);
//addToPingStore("socket", socket, 8);
addToPingStore("server",server);
addToPingStore("socket",socket);
console.log("8 server=" + server);

var i = binarySearch(wordNow)
var j = binarySearch("zoo")
var k = binarySearch("zone")
console.log("33 i="+i + " j=" + j + " k=" + k)


}

function setupServerAndPort(server){
	var sp = servers[server].split(",");
	console.log("23 sp=" + sp);
	if(sp.length >1){
		addToPingStore("server", sp[0], 8);
		addToPingStore("socket", sp[1], 8);
		addToPingStore("server",server);
		addToPingStore("socket",socket);
		document.getElementById('server03').value 	= getFromPingStore("server");
		document.getElementById('port03').value 	= getFromPingStore("socket");
	}
}
function setupRegisterServer(server, socket){
//addToPingStore("regserver", server, 8);
//addToPingStore("regsocket", socket, 8);
addToPingStore("regserver",server);
addToPingStore("regsocket",socket);
//AKTPPP01("register");
var pbTest 	= "abcdefghijklmnopqrstuvwxyz123456";
var ks 		= makeKSWeb(pbTest,"aaaa", "bbbb");
var pbWeb	= getPBFromKS(ks, "aaaa", "bbbb");
console.log("43 pbweb=" + pbWeb);

var ksSOS 	= makeKS(pbTest, "aaaa", "bbbb");
var pb		= getPBFromKS(ksSOS, "aaaa", "bbbb");
console.log("47 pb=" + pb);
}

function registerStart(){
var aktapiid = "register";
AKTPPP01(aktapiid);
//	document.getElementById("register").style.display='table-row';
//	document.getElementById("demopart").style.display='none';
reset();
setDOMStyle("main", 'none');
setDOMStyle("user", 'table-row');
setDOMStyle("register", 'table-row');
setDOMStyle("demopart", 'none');
setDOMStyle("actions", 'none');
}

function deleteUsersForm(){
reset();
setDOMStyle("main", 'none');
setDOMStyle("admin", 'table-row');
setDOMStyle("deleteUser", 'table-row');
}

function changeSecurityForm(){
reset();
setDOMStyle("main", 'none');
setDOMStyle("admin", 'table-row');
setDOMStyle("changeSecurity", 'table-row');
}

function cancel()
{
reset();
}	
//
//*****  outgoing or setup routines
//

function AKTPPP01(aktapiid){
var variables = [], values = [];
variables[0] 	= "AKTRequestID";
variables[1] 	= "PING";
variables[2] 	= "AKTAPIID";
values[0] 		= "GR8PPP01"
var pingTo      = ppp.pingData();
values[1] 		= pingTo;
values[2] 		= aktapiid;
var server;
var port;
if(aktapiid.localeCompare("register") == 0){
	//server 	= getFromPingStore("regserver");
	//port	= getFromPingStore("regsocket");
	server 	= getFromPingStore("regserver");
	port 	= getFromPingStore("regsocket");
}else{
	//server 	= getFromPingStore("server");
	//port	= getFromPingStore("socket");
	server 	= getFromPingStore("server");
	port 	= getFromPingStore("socket");
}
sendToWebSocket(variables, values, server, port);

//-->|AKTRequestID=GR8PPP02|PONG=pongTo|AKTAPIID=apiaktid|	
}


function AKTPPP03(aktapiid) {
var variables = [], values = [];
variables[0] 	= "AKTRequestID";
variables[1] 	= "PING";
variables[2] 	= "EMAIL";
variables[3] 	= "PHONE";
variables[4] 	= "TODECRYPT";
variables[5] 	= "AKTAPIID";
//		 
// *****  first, set up the return variables	    
//
var pong            	  = getFromPingStore("pong");    // *****  Pong is actually the return data
//   console.log("45 pong=" + pong);
var pingTo             = ppp.secondPing(pong);  // *****  compute the final ping
//   document.getElementById('server03').value = getFromPingStore("local");
//   document.getElementById('socket03').value = getFromPingStore("localsocket");
var emailRaw           = document.getElementById("email03").value;
var email              = emailRaw.toLowerCase();
var phone              = document.getElementById("phone03").value;
var pppdec             = document.getElementById("pppcheck03").value;
var pppeMail           = ppp.pingUserData(email);
var pppPhone           = ppp.pingUserData(phone);
var pppCheck           = ppp.pingUserData(pppdec);
document.getElementById("email03").value     = pppeMail;
//   document.getElementById("phone03").value     = pppPhone;
console.log("72 email=" + email );
addToPingStore("email", email, 8);                  // *****  save email for later
addToPingStore("email", email);
//   addToPingStore("phone", phone, 8);                  // *****  save phone for later
//   document.getElementById("emailg").value      = email;  
//   document.getElementById("phoneg").value      = phone;  
//   document.getElementById("ping03").value      = pingTo;
//   document.getElementById("pppcheck03").value  = pppCheck;
//   document.getElementById("SecLevel") = parent.document.getElementById("SecLevel").value;
//	console.log("742 server=" + getFromPingStore("local") + " port=" + getFromPingStore("localsocket"));
console.log("80 pong=" + pong);
if(x=validateEmail(email)){
   values[0]    	= "GR8PPP03";
   values[1]    = pingTo;
   values[2]    = pppeMail;
   values[3]    = pppPhone;
   values[4]    = pppCheck;
   values[5] 	= aktapiid;
	var server 	= getFromPingStore("regserver");
	var port	= getFromPingStore("regsocket");
   sendToWebSocket(variables,values, server, port);
//-->|AKTRequestID=GR8PPP04|PONG=Q|KPPP=Kppp|AKTAPIID=aktapiid|
} 
}

function AKTSFMICE03(aktapiid) {
console.log("170----AKTSFMICE03------------------------");
var variables = [], values = [];
variables[0] 	= "AKTRequestID";
variables[1] 	= "EMAIL";
variables[2] 	= "PUBKEY";
variables[3] 	= "LANG";
variables[4] 	= "AKTAPIID";
//		 
// *****  first, set up the return variables	    
//
var privateKey 	= makePrivateKey();
var publicKey  	= makePublicKey(privateKey);
var compressed 	= compressPublicKey(publicKey);
var iceKey		= iceBerg(privateKey, serPubKey);
	
//   console.log("45 pong=" + pong);
//var pingTo             = ppp.secondPing(pong);  // *****  compute the final ping
//   document.getElementById('server03').value = getFromPingStore("local");
//   document.getElementById('socket03').value = getFromPingStore("localsocket");
var emailRaw    	= document.getElementById("email03").value;
var email        = emailRaw.toLowerCase();
//   var anonEmail 	= makeAnonEmail(email);  // *****  don't do this on register checkemail
var pppeMail     = iceBergEncryptText(iceKey,email);
//    document.getElementById("email03").value     = pppeMail;
console.log("214 email=" + email );
//addToPingStore("email", email, 8);                  // *****  save email for later
addToPingStore("email", email);
console.log("217 validate Email==", validateEmail(email))

//document.getElementById("emailx").value = email;
if(x=validateEmail(email)){
	console.log("x=====",x);
   values[0]   	= "AKTSFMICE03";
   values[1]    = pppeMail;
   values[2]	= compressed
   values[3]    = "en";
   values[4] 	= aktapiid;
	var server 	= getFromPingStore("regserver");
	var port	= getFromPingStore("regsocket");
	console.log("229 validate email");
	//
	// *****  code for stress testing the server sending emails.
	//
	
	var kount = 0;
	console.log("235 server="+server+" port="+port);
	var myInterval = setInterval(function () {
		kount +=1;
  		 sendToWebSocket(variables,values, server, port);
		 if(kount > 0)
		 	clearInterval(myInterval);
    }, 2000);
	
//	sendToWebSocket(variables,values, server, port);

//-->|AKTRequestID=AKTSFMICE03|EMAIL=E|PUBKEY=pub|LANG=en|AKTAPIID=aktapiid|
} else {
	setDOMStyle("register_status", 'table_row');
	document.getElementById("register_status").innerHTML = "Please enter a valid email address.";
}
}

var myInput = document.getElementById("pass1");
var specialLetter = document.getElementById("special");
var capital = document.getElementById("capital");
var number = document.getElementById("number");
var length = document.getElementById("length");

// When the user clicks on the password field, show the message box
myInput.onfocus = function() {
  document.getElementById("message").style.display = "block";
}

// When the user clicks outside of the password field, hide the message box
myInput.onblur = function() {
  document.getElementById("message").style.display = "block";
}

// When the user starts to type something inside the password field
myInput.onkeyup = function() {
  // Validate special letters
  var specialCaseLetters = /[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]/g;
  if(myInput.value.match(specialCaseLetters)) {  
    specialLetter.classList.remove("invalid");
    specialLetter.classList.add("valid");
  } else {
    specialLetter.classList.remove("valid");
    specialLetter.classList.add("invalid");
  }
  
  // Validate capital letters
  var upperCaseLetters = /[A-Z]/g;
  if(myInput.value.match(upperCaseLetters)) {  
    capital.classList.remove("invalid");
    capital.classList.add("valid");
  } else {
    capital.classList.remove("valid");
    capital.classList.add("invalid");
  }

  // Validate numbers
  var numbers = /[0-9]/g;
  if(myInput.value.match(numbers)) {  
    number.classList.remove("invalid");
    number.classList.add("valid");
  } else {
    number.classList.remove("valid");
    number.classList.add("invalid");
  }
  
  // Validate length
  if(myInput.value.length >= 8) {
    length.classList.remove("invalid");
    length.classList.add("valid");
  } else {
    length.classList.remove("valid");
    length.classList.add("invalid");
  }
}


function validateInput(username, password, answer1, answer2) {
	if (!username) {
		setDOMStyle("validate_status", 'table_row');
		document.getElementById("validate_status").innerHTML = "Username is empty";
		return false;
	}
	if (!answer1) {
		setDOMStyle("validate_status", 'table_row');
		document.getElementById("validate_status").innerHTML = "Answer 1 is empty";
		return false;
	}
	if (!answer2) {
		setDOMStyle("validate_status", 'table_row');
		document.getElementById("validate_status").innerHTML = "Answer 2 is empty";
		return false;
	}

	const pattern = /^(?=.*[0-9])(?=.*[A-Z])(?=.*[`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~])[a-zA-Z0-9`!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?~]{8,}$/;
	if (!pattern.test(password)) {
		setDOMStyle("validate_status", 'table_row');
		document.getElementById("validate_status").innerHTML = 'password is invalid';
		setDOMStyle("message", "block");
		return false;
	}

	return true;
	
}
function registerFinal07(){
  console.log("registerFinal07----------------=");

  var username           = document.getElementById("username").value;
  var pass               = document.getElementById("pass1").value;
  var an1 = document.getElementById("Q1Answer").value;  // *****  exclude the first question selected
  var an2 = document.getElementById("Q2Answer").value;  // *****  exclude the first question selected
	const validate_status =	validateInput(username, pass, an1, an2);
	setDOMStyle("validate_status", 'table_row');
	console.log("validate_status==", validate_status);
	if (!validate_status) return;

  var kfn                = "ZecureIT.uky";
//   var emailRaw           = getFromPingStore("email");
var emailRaw = getFromPingStore("email");
  console.log("emailRaw=", emailRaw)
  var phone              = getFromPingStore("phone");
  console.log("phone=",phone)
  var email              = emailRaw.toLowerCase();
  var cm                 = AKTCM;
//console.log("cm==", cm)
  var k5                 = cm.makeK5(username, pass);
  var u5                 = cm.makeU5(username);
  var u5B64              = AKTBase64.encode(u5);
  var k5B64              = AKTBase64.encode(k5); 
  console.log("32 u=" + username + " p=" + pass + " U5=" + u5B64);
  
	//addToPingStore("u5", u5, 8);  // *****  hold the U5 for 8 hours
	//addToPingStore("k5", k5, 8);  // *****  hold the K5 for 8 hours
	addToPingStore("U5", u5);
	addToPingStore("K5", k5);
	var variables=[]; values =[];
	variables[0] = "AKTRequestID";
	variables[1] = "EMAIL";
	variables[2] = "KA";
	variables[3] = "SECURITYLEVEL";
	variables[4] = "KS";
	variables[5] = "U5";
	variables[6] = "PBU5";
	variables[7] = "PB5K";
	variables[8] = "UPKEY";
	variables[9] = "UPKEYH";
	variables[10] = "AKTAPIID";
	variables[11] = "FN";
	variables[12] = "QN1";
	variables[13] = "QN2";
	variables[14] = "PSK";        // *****  may not be needed with new version
	variables[15] = "K5";         //  *****  these are not necessary but for now it is a good idea
	variables[16] = "AN1";
	variables[17] = "AN2";
	variables[18] = "Q1";
	variables[19] = "Q2";
	variables[20] = "U";
	variables[21] = "P";	
//
// *****  here we have a problem if we are replicating
// 
  if(document.getElementById("replicate").value == "true"){
	  var pb = getFromPingStore("pb");  // *****  how did this get to pingstore
	  console.log("347 pb replicate=", pb)
  }else {
	  var pbHex 		= mineCredentialsPB(username, pass);
	  console.log("240 pbHex=" + pbHex);
	  
//		  var pbraw     = getRandomKey(32);  // *****  old method of generating pb
//		  var hexnorm 	= AKT.HEXFormat(pbraw);
		var pb 			= AKTSha256.fromHex(pbHex);	
		var bitArray  	= sjcl.hash.sha256.hash(pb); // ***** bitData is an object
		var hashHex 	= sjcl.codec.hex.fromBits(bitArray);
	  	console.log("357 hashHex=" + hashHex);
  
  }
  
  var Xqn1 = document.getElementById("Q1").value;  // *****  exclude the first question selected
  if (Xqn1 === "0=Create my own question 1") {
	Xqn1 = "36=" + document.getElementById("customQ1Input").value;
  }
  console.log("234 AUTH Xqn1=" + Xqn1);
  var tmp      	= Xqn1.split("=");
  var qn1      	= tmp[0];
  var Q1 		= tmp[1].trim();

  
//	  var qn2 = document.getElementById("Q2").value;  // *****  exclude the first question selected
  var Xqn2 = document.getElementById("Q2").value;  // *****  exclude the first question selected
  if (Xqn2 === "0=Create my own question 2") {
	Xqn2 = "37=" + document.getElementById("customQ2Input").value;
  }
  console.log("243 AUTH Xqn2=" + Xqn2);
  var tmp      	= Xqn2.split("=");
  var qn2      	= tmp[0];
  var Q2 		= tmp[1].trim();
 
  
  var sec = 1;
  console.log("383 qn1=" + qn1 + " Q1=" + Q1);
  console.log("384 qn1=" + qn2 + " Q2=" + Q2);
  console.log("385 pb===", pb);
  console.log("386 an1====", an1);
  console.log("387 an2====", an2);
//  var ks     = makeKSWeb(pb, an1, an2);  // *****  This is early version 
  var ks     = makeKS(pb, an1, an2);  		 // *****  ks is text encrypted
  console.log("401 ks=" + ks );
  if(document.getElementById("qact").value =="1"){
	  	(ks, qn1, an1, qn2, an2, "local");
  } else {
		var pbrev 	= reverse(pb);
		console.log("57732 pbrev==", pbrev);
		var pbB64     = AKTBase64.encode(pb); 
		var hexu5 	= AKT.HEXFormat(u5);
		var hexk5 	= AKT.HEXFormat(k5);
		var hexnorm 	= AKT.HEXFormat(pb);
		var hexrev 	= AKT.HEXFormat(pbrev);
		sha256     	= AKTSha256;
		var pbu5   	= AKTSha1.GetHash(pb);		// *****  pbu5 is sha1 to be consistent with u5
		var pbu5B64 	= AKTBase64.encode(pbu5);
		var revWord = "";
		revWord += pbrev;
		var bitArray   	= sjcl.hash.sha256.hash(revWord);
		var pb5kHex    	= sjcl.codec.hex.fromBits(bitArray); 
		var pb5k		= AKTSha256.fromHex(pb5kHex);
		var pb5kB64 	= AKTBase64.encode(pb5k);
		var hexpb5k 	= AKT.HEXFormat(pb5k);
		console.log("263 pb5k=" + pb5kHex );
		var ka     		= makeKA(pb, username, pass);  // *****  pb --> uK5
        var up 			= username + " " + pass;
		var error 		= false;
		 var upkey  	= getRandomKey(32);
		 var aesAKT     = new AKTaes();
		 aesAKT.setEDC(true);
		 aesAKT.initialize(pb);
		 upkeyword 		= aesAKT.encryptText(up);  
		 var bitArray  	= sjcl.hash.sha256.hash(upkeyword); // ***** bitData is an object
		 var hashHex 	= sjcl.codec.hex.fromBits(bitArray);
		 var upkeyhash 	= AKTSha256.fromHex(hashHex);
		 var psk		= makePSK(pb);

		 //addToPingStore("username",username, 8); 
		 //addToPingStore("email",email, 8); 
		 //addToPingStore("password",pass, 8);
		 addToPingStore("username",username);
		 addToPingStore("email",email);
		 addToPingStore("password",pass);
		 var sec = "1";
//		 var anonEmail 		= makeAnonEmail(email);  // ***** do not do this except for safemoon
		 var anonEmail 		= email;  				 // ***** do this for other systems
	   	 localPrivateKey 	= makePrivateKey();
	   	 var publicKey  	= makePublicKey(localPrivateKey);
	   	 var iceKey			= iceBerg(localPrivateKey, serPubKey);
	   	 var compressed		= compressPublicKey(publicKey);
	   	 console.log("487 pubKey=" + compressed);
		 var EMAILppp    	= iceBergEncryptText(iceKey,anonEmail);
		 var phoneppp    	= iceBergEncryptText(iceKey," ");
		 var U5ppp       	= iceBergEncryptText(iceKey,u5B64);
		 var K5ppp       	= iceBergEncryptText(iceKey,k5);
		 var pbU5ppp     	= iceBergEncryptText(iceKey,pbu5);
		 var pb5Kppp    	= iceBergEncryptText(iceKey,pb5k);
		 var upKeyppp    	= iceBergEncryptText(iceKey,upkey);
		 var upKeyHashppp 	= iceBergEncryptText(iceKey,upkeyhash);
		 var KAppp        	= iceBergEncryptText(iceKey,ka);
		 var KSppp        	= iceBergEncryptText(iceKey,ks);
		 var KFNppp       	= iceBergEncryptText(iceKey,kfn);
		 var secppp       	= iceBergEncryptText(iceKey,sec);
		 var pppPsk       	= iceBergEncryptText(iceKey,psk);
		 var QN1ppp       	= iceBergEncryptText(iceKey,qn1);
		 var QN2ppp         = iceBergEncryptText(iceKey,qn2);
	     var Q1ppp       	= iceBergEncryptText(iceKey,Q1);
	     var Q2ppp        	= iceBergEncryptText(iceKey,Q2);
		 var an1ppp         = iceBergEncryptText(iceKey,an1);
	  	 var an2ppp         = iceBergEncryptText(iceKey,an2);
	  	 var Uppp           = iceBergEncryptText(iceKey,username);
	  	 var Pppp           = iceBergEncryptText(iceKey,pass);
	  
//	  	var kppp               = getFromPingStore("kppp");
	  	 values[0] 			= "AKTSFMReg01";
		 values[1] 			= EMAILppp;
		 values[2] 			= KAppp;
		 values[3] 			= secppp;
		 values[4] 			= KSppp;
		 values[5] 			= U5ppp;
		 values[6] 			= pbU5ppp;
		 values[7] 			= pb5Kppp;
		 values[8] 			= upKeyppp;
		 values[9] 			= upKeyHashppp;
		 values[10]			= "SFMReg01";
		 values[11] 		= KFNppp;
		 values[12] 		= QN1ppp;
		 values[13] 		= QN2ppp;
		 values[14] 		= pppPsk;
		 values[15] 		= K5ppp;
		 values[16] 		= an1ppp;
		 values[17] 		= an2ppp;
		 values[18] 		= Q1ppp;
		 values[19] 		= Q2ppp;
		 values[20] 		= Uppp;
		 values[21] 		= Pppp;
		 
		 var server 		= getFromPingStore("regserver");
		 var port			= getFromPingStore("regsocket");
		 makeForWebSocket(variables,values, server, port);
	 
		 var i 				= toSend.indexOf("|");
		 var left  			= toSend.substring(0, i);
		 var right 			= toSend.substring(i, toSend.length);
		 toSend 			= left + "," + compressed + right;
		 console.log("542 toSend=" + toSend);
		 sendOnOpen();
		 //|AKTRequestID=AKTReg02|PONG=NAK| AKTAPIID="GR8Reg01"|
  	}
}

function makePSK(pb){
	var left  		= pb.substring(1, 16);
	var right 		= pb.substring(17);
	var toSha 		= right + left;
//		 var psk    	= getRandomKey(32);
	var bitArray  	= sjcl.hash.sha256.hash(toSha); // ***** bitData is an object
	var hashHex 	= sjcl.codec.hex.fromBits(bitArray);
	var psk 		= AKTSha256.fromHex(hashHex);
	return psk;
}

function AKTAuthUser(aktapiid){
var variables = [], values = [];
var user			= document.getElementById("username").value; 
var p 				= document.getElementById("password").value; 
var token			= document.getElementById("phantomcode").value;
var cm             	= AKTCM;
var k5             	= cm.makeK5(user, p);
var u5             	= cm.makeU5(user);
var u5B64          	= AKTBase64.encode(u5);
var k5B64          	= AKTBase64.encode(k5);
//addToPingStore("u5", u5, 8);
//addToPingStore("k5", k5, 8);
addToPingStore("U5", u5);
addToPingStore("K5", k5);
variables[0]  			= "AKTRequestID";
variables[1]  			= "U5";
variables[2] 			= "AKTAPIID";
values[0]    			= "AKTAUTHUSER";
values[1]   			= u5B64;
values[2]   			= aktapiid;
console.log("24 u5=" + u5B64);
document.getElementById("u5auth").value       		= u5B64;
document.getElementById("serverauth").value  		= (getFromPingStore("local"));
document.getElementById("socketauth").value  		= (getFromPingStore("localsocket"));
var server 	= getFromPingStore("server");
var port	= getFromPingStore("socket");
sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
//-->|AKTRequestID=AKTAUTHUSER|PSK=psk|EMAIL=email|CONTACTSHASH=hashB64|SVSQUOTABYTES=x|SVSQUOTABYTESUSED=y|
}

function login() {  // *****  will come here only if credentials is NOT set
	var user = document.getElementById("username").value;  // *****  these come from the input form
	var pass = document.getElementById("password").value;
	var server = document.getElementById("server03").value;
	var socket = document.getElementById("port03").value;
	addToPingStore("server", server);
	addToPingStore("socket", socket);
	console.log("542 user=", user, " pass=", pass);
	var cm          = AKTCM;
	var k5          = cm.makeK5(user, pass);
	var u5          = cm.makeU5(user);
	var u5B64       = AKTBase64.encode(u5);
	var k5B64       = AKTBase64.encode(k5); 
	console.log("528 U5B64=" + u5B64 + " \n   k5b64=" + k5B64);
	var k5uniB64	= makeK5Uni(user, pass);		// *****  returned B64
	console.log("592 AKTA uK5=" + k5uniB64) ;
	//addToPingStore("user", user, 8);
	//addToPingStore("pass", pass, 8);
	//addToPingStore("u5", u5B64, 8);
	//addToPingStore("k5", k5B64, 8);
	//addToPingStore("k5unib64", k5uniB64, 8);
	addToPingStore("user", user);
	addToPingStore("pass", pass);
	addToPingStore("U5", u5B64);
	addToPingStore("K5", k5B64);
	addToPingStore("K5Uni", k5uniB64);
	/*
	document.getElementById("user").value = user;
	document.getElementById("pass").value = pass;
	document.getElementById("U5").value = u5B64;
	document.getElementById("K5").value = k5B64;
	document.getElementById("K5Uni").value = k5uniB64;
	*/
	uk5B64Store 	= k5uniB64;
	k5B64Store 		= k5B64;
	uStore			= user;
	pStore			= pass;
	console.log("407 k5uniB64=" + k5uniB64);
	var variables 	= [], values = [];
	variables[0]	= "AKTRequestID";
	variables[1] 	= "U5";
	variables[2] 	= "AKTAPIID";
	values[0]    	= "AKTSFMUSER";
	values[1]		= u5B64;
	values[2]		= "Login02"
	//if(!ppp.ifExistsAKTLocal("KA")) 
	//	values[2]		= "GetKA"		// ***** need to put KA in cookie if not there
	//var server 	= getFromPingStore("server");
	//var port		= getFromPingStore("socket");
	var server 		= document.getElementById("server03").value;
	var port 		= document.getElementById("port03").value;
	var server 		= getFromPingStore("server");
	var port 		= getFromPingStore("socket");
	addToPingStore("U5",u5B64)
	addToPingStore("K5",u5B64)
	addToPingStore("user",user)
	addToPingStore("pass",pass)
	/*
	document.getElementById("U5").value = u5B64;
	document.getElementById("K5").value = k5B64;
	document.getElementById("user").value = user;
	document.getElementById("pass").value = pass;
	*/
//	for(let i=0; i<10; i++){

	sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
	console.log("644 i=" + i);
//	}
//-->|AKTRequestID=AKTAUTHUSER|PSK=psk|EMAIL=email|CONTACTSHASH=hashB64|SVSQUOTABYTES=x|SVSQUOTABYTESUSED=y|
	
}

function deleteUser(){  // *****  First step to permanently delete user from db
	var email = document.getElementById("email").value;
	addToPingStore("EMAIL", email);
	var cm          = AKTCM;
	//var pbu5B64     = getFromPingStore("PBU5");
	//var pb5kB64     = getFromPingStore("PB5K");
	var pbu5B64     = getFromPingStore("PBU5");
	var pb5kB64     = getFromPingStore("PB5K");
	var pb5k 		= AKTBase64.decode(pb5kB64);
	console.log("561 PBU5B64=" + pbu5B64 + " PBk5b64=" + pb5kB64);
	var variables 	= [], values = [];
	variables[0]	= "AKTRequestID";
	variables[1] 	= "PBU5";
	variables[2] 	= "EMAIL";  // *****  this will be encrypted with the pb5k
	variables[3] 	= "AKTAPIID";
	values[0]    	= "CHECKEMAIL";
	values[1]		= pbu5B64;
	values[2]		= encryptText(email, pb5k);
	values[3]		= "DeleteU"
	//var server 		= getFromPingStore("server");
	//var port		= getFromPingStore("socket");
	var server     	= getFromPingStore("server");
	var port     	= getFromPingStore("socket");
	var pb5kHex		= AKT.HEXFormat(pb5k);
	console.log("624 pb5kHex=" + pb5kHex);
	var aesAKT               = new AKTaes();
	aesAKT.setEDC(true);
	aesAKT.initialize(pb5k);
	var emailEDC            = aesAKT.encryptText(email);
	console.log("628 emailEDC=" + emailEDC);
	aesAKT.setEDC(false);
	var emailNoEDC            = aesAKT.encryptText(email);
	console.log("631 emailnoEDC=" + emailNoEDC);
	aesAKT.setEDC(true);
	var emailDecEDC            = aesAKT.decryptText(emailNoEDC);
	console.log("633 emailecEDC=" + emailDecEDC);



	sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
	//-->|AKTRequestID=DELETE|SESSION=session|KPPP=kppp|AKTAPIID=DeleteU|
		
	}

	function deleteUserFinal(){  // *****  Final step to permanently delete user from db
		var email = document.getElementById("emailf").value;
		var cm          = AKTCM;
		var pbu5B64     = getFromPingStore("PBU5");
		var kppp     	= getFromPingStore("KPPP");
		var sessionB64     = getFromPingStore("SESSION");
		var session 	= AKTBase64.decode(sessionB64);
		var sessionHex  = AKT.HEXFormat(session);
		console.log("653 sessionHex=" + sessionHex);
		console.log("654 KPPP      =" + kppp);
		var PBU5Enc		= encryptText(pbu5B64, session);
		console.log("601 PBU5Enc=" + PBU5Enc );
		var variables 	= [], values = [];
		variables[0]	= "AKTRequestID";
		variables[1] 	= "PBU5";
		variables[2] 	= "KPPP";  // *****  this will be encrypted with the pb5k
		variables[3] 	= "AKTAPIID";
		values[0]    	= "DELETEUSER";
		values[1]		= PBU5Enc;
		values[2]		= kppp;
		values[3]		= "DeleteKS"
		//var server 		= getFromPingStore("server");
		//var port		= getFromPingStore("socket");
		var server     	= getFromPingStore("server");
		var port     	= getFromPingStore("socket");
		sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
		//-->|AKTRequestID=DELETE|SESSION=session|KPPP=kppp|AKTAPIID=DeleteU|
			
		}
	function getSecurityQuestions(){
		var pbu5B64     = getFromPingStore("PBU5");
		var email = document.getElementById("emailSQ").value;
		var lang = document.getElementById("lang").value;
		console.log("621 PBU5=" + pbu5B64 );
		var variables 	= [], values = [];
		variables[0]	= "AKTRequestID";
		variables[1] 	= "PBU5";
		variables[2] 	= "AKTAPIID";
		variables[3]	= "EMAIL"
		variables[4]	= "LANG"
		values[0]    	= "GETQUESTIONS";
		values[1]		= pbu5B64;
		values[2]		= "UpdateU"
		var pb5kB64     = getFromPingStore("PB5K");
		var pb5k 		= AKTBase64.decode(pb5kB64);
		values[3]		= encryptText(email, pb5k);
		values[4]		= lang
		var server     	= getFromPingStore("server");
		var port     	= getFromPingStore("port");
		sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
	}	

	function updateSecurityQuestions(){
		var pbu5B64     = getFromPingStore("PBU5");
		console.log("621 PBU5=" + PBU5 );
		var variables 	= [], values = [];
		variables[0]	= "AKTRequestID";
		variables[1] 	= "PBU5";
		variables[2] 	= "QN1";
		variables[3] 	= "QN2";
		variables[4] 	= "Q1";
		variables[5] 	= "Q2";
		variables[6] 	= "A1";
		variables[7] 	= "A2";
		variables[8] 	= "KS";
		variables[9] 	= "AKTAPIID";
		values[0]    	= "UPDATESECURITYQUESTIONS";
		values[1]		= PBU5;
		values[2]		= "Questions"
		var server     	= getFromPingStore("server");
		var port     	= getFromPingStore("socket");
		sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js

	}	

	function GetKC(){
		var u5			= getFromPingStore("u5");
		var U5B64 		= AKTBase64.encode(u5);
		var K5B64 		= AKTBase64.encode(getFromPingStore("k5"));
		var emailRaw 	= getFromPingStore("email");
		var pong       	= getFromPingStore("pong");   // ***** expects B64      
		var pingTo     	= ppp.secondPing(pong);  // *****  compute the final ping
		var email      	= emailRaw.toLowerCase();
		var pppU5     	= ppp.pingUserData(u5);
		var pppeMail   	= ppp.pingUserData(email);
		var pppFN      	= ppp.pingUserData("ZecureIT.uky");
		var pppCheck    = ppp.pingUserData("pppDecrypt");
		var variables 	= [], values = [];
		variables[0] 	= "AKTRequestID";
		variables[1] 	= "U5";
		variables[2] 	= "PING";
		variables[3] 	= "TODECRYPT";
		variables[4] 	= "EMAIL";
		variables[5] 	= "FN";
		variables[6] 	= "AKTAPIID";
		values[0]    	= "GETKC";
		values[1]		= pppU5;
		values[2]		= pingTo;
		values[3]		= pppCheck;
		values[4]		= pppeMail;
		values[5]		= pppFN;
		values[6]		= "GetKC";
		var server 	= getFromPingStore("server");
		var port	= getFromPingStore("socket");
		sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
		}

	function getemailhash(aktapiid){
		var variables 	= [], values = [];
		variables[0] 	= "AKTRequestID";
		variables[1] 	= "PBU5";
		variables[2] 	= "EMAIL";
		variables[3] 	= "AKTAPIID";
		values[0] 		= "GETEMAILHASH"
		var pingTo      = ppp.pingData();
		values[1] 		= "Just Testing";
		values[2] 		= "notvalidemail";
		values[3] 		= aktapiid;
		var server 	= getFromPingStore("server");
		var port	= getFromPingStore("socket");
		sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
		//-->|AKTRequestID=GR8PPP02|PONG=pongTo|	
}

	function setupCryptoLogin(){
		var isCrypto = ppp.ifExistsAKTLocal("compositekey");
		var ishere   =document.cookie.indexOf("compositekey".trim() + "=") >=0;
		console.log("177 ishere=" + ishere);
		console.log("178 isCrypto=" + isCrypto);
		if(isCrypto){
			setDOMStyle("demopart", 'table-row');
			setDOMStyle("cryptoLogin", 'none');
			setDOMStyle("actions", 'table-row');
			setDOMStyle("user", 'table-row');
		//		document.getElementById("cryptoLogin").style.display='none';
		//		document.getElementById("demopart").style.display='table-row';
		//		document.getElementById("actions").style.display='table-row';
		//		document.getElementById("user").style.display='table-row';
	
	} else {
		setDOMStyle("demopart", 'none');
		setDOMStyle("cryptoLogin", 'table-row');
		setDOMStyle("actions", 'none');
		setDOMStyle("functions", 'none');
	//		document.getElementById("cryptoLogin").style.display='table-row';
	//		document.getElementById("functions").style.display='none';
	//		document.getElementById("actions").style.display='none';
	//		document.getElementById("user").style.display='none';
	}
}

function cryptoLogin(){
	var server = document.getElementById("server").value;
	setupServerAndPort(server);
	var user = document.getElementById("cryptouser").value.trim();
	var pass = document.getElementById("cryptopass").value.trim();
	console.log("418 user=" + user + "| pass=" + pass + "|" + user.length);
	var cm          = AKTCM;
	var k5          = cm.makeK5(user, pass);
	var u5          = cm.makeU5(user);
	var k5uniB64    = makeK5Uni(user, pass);
	var u5B64       = AKTBase64.encode(u5);
	var k5B64       = AKTBase64.encode(k5); 
	console.log("433 U5B64=" + u5B64 + " \n   k5b64=" + k5B64);
	addToPingStore("u5", u5, 8);
	addToPingStore("k5", u5, 8);
	addToPingStore("k5unib64", k5uniB64, 8);
	var variables 	= [], values = [];
	variables[0] 	= "AKTRequestID";
	variables[1] 	= "U5";
	variables[2] 	= "AKTAPIID";
	values[0] 		= "AKTAUTHCO"
	values[1] 		= u5B64;
	values[2] 		= "AKTAuthCo";
	var server 	= getFromPingStore("server");
	var port	= getFromPingStore("socket");
	console.log("437 server=" + server + " port=" + port);
	sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
	console.log("439 now send to escrow server");
/*	
// *****  will become usable in QT 5.13 forward async await
(async function() {
	await sleep(2000);
	sendToWebSocket(variables,values, server, port);    })();	
})();	

(async ()=> {
	sleep(2000);
	sendToWebSocket(variables,values, server, port);    })();	

// *****  Anonymous function to run now	
( function() {
	
})();

server = "192.168.2.17";
port = 12314;
console.log("443 server=" + server + " port=" + port);
setTimeout(() => { sendToWebSocket(variables,values, server, port); }, 2000);
*/

//	sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js

//-->|AKTRequestID=AKTAUTHCO|SESSIONKEY=A|KA=B|AKTAPIID=AKTAuthCo|	
}

function getUserList(){
	var table 		= document.getElementById('userTable');
	var rowCount = table.rows.length;
	if(rowCount > 1){
		reset();
		setDOMStyle("main", 'none');
		setDOMStyle("userlist", 'table-row');
		setDOMStyle("users", 'table-row');
		
	} else{
//	|AKTRequestID=LISTALLUSERS|PBU5=A|COMPRESS=B|AKTAPIID=ListAllUsers|	
		var pbu5B64		=  AKTBase64.encode(getFromPingStore("PBU5"));
		var variables 	= [], values = [];
		variables[0] 	= "AKTRequestID";
		variables[1] 	= "PBU5";
		variables[2]	= "COMPRESS";
		variables[3] 	= "AKTAPIID";
		values[0] 		= "LISTALLUSERS"
		values[1] 		= pbu5B64;
		values[2] 		= "1";
		values[3] 		= "ListAllUsers";
		var server 	= getFromPingStore("server");
		var port	= getFromPingStore("socket");
		sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
}
//|AKTRequestID=LISTALLUSERS|SESSIONKEY=A|USERLIST=B| AKTAPIID=ListAllUsers|	
}

function checkGetKC(){  		// *****  will come here only if credentials is NOT set
	var user = document.getElementById("usertest").value;
	var pass = document.getElementById("passtest").value;
	var cm          = AKTCM;
	var k5          = cm.makeK5(user, pass);
	var u5          = cm.makeU5(user);
	var u5B64       = AKTBase64.encode(u5);
	var k5B64       = AKTBase64.encode(k5); 
	addToPingStore("u5", u5, 8);
	addToPingStore("k5", u5, 8);
	var variables 	= [], values = [];
	variables[0]	= "AKTRequestID";
	variables[1] 	= "U5";
	variables[2] 	= "AKTAPIID";
	values[0]    	= "AKTAUTHUSER";
	values[1]		= u5B64;
	values[2]		= "GetKA"
	var server 	= getFromPingStore("server");
	var port	= getFromPingStore("socket");
	sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
}

function coDeleteUser(uid){
	//	var email 	= document.getElementById("uemail").value;
	//	var uid		= document.getElementById("uid").value;
	var pbu5	= getFromPingStore("PBU5");
	var pbu5B64 = AKTBase64.encode(pbu5);
	var key		= getFromPingStore("compositekey");
	console.log("528 Auth compositeKey=" + AKTBase64.encode(key));
	var variables 	= [], values = [];
	variables[0]	= "AKTRequestID";
	variables[1] 	= "PBU5";
	variables[2] 	= "UID";
	if(uid == null)
		variables[2] 	= "EMAIL";
	variables[3] 	= "AKTAPIID";
	values[0]    	= "AKTDELETEUSER";
	values[1]		= pbu5B64;
	var val2;
//	if(uid == null){
//		values[2]	= encryptText(email, key);
//	} else {
	values[2]	= encryptText(uid, key);
	
//	}
	var enc			= encryptText(uid, getFromPingStore("pb5k"));
	values[3]		= "coDelete!" + enc;
	var server 	= getFromPingStore("server");
	var port	= getFromPingStore("socket");
	sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
//|AKTRequestID=AKTDELETEUSER|SESSIONKEY=A|AKTAPIID="coDelete"|	
}


function deleteOneUser(){
var email 	= document.getElementById("email01").value;
var uid		= document.getElementById("uid01").value;
var pbu5	= getFromPingStore("PBU5");
var pbu5B64 = AKTBase64.encode(pbu5);
var key		= getFromPingStore("compositekey");

var variables 	= [], values = [];
variables[0]	= "AKTRequestID";
variables[1] 	= "PBU5";
variables[2] 	= "UID";
if(uid == null)
	variables[2] 	= "EMAIL";
variables[3] 	= "AKTAPIID";
values[0]    	= "AKTDELETEUSER";
values[1]		= pbu5B64;
var val2;
if(uid == null){
	values[2]	= encryptText(email, key);
	val2		= email;
} else {
	values[2]	= encryptText(uid, key);
	val2		= uid;
}
var enc			= encryptText(val2, getFromPingStore("pb5k"));
values[3]		= "coDelete!" + enc;
var server 	= getFromPingStore("server");
var port	= getFromPingStore("socket");
sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
//|AKTRequestID=AKTDELETEUSER|SESSIONKEY=A|AKTAPIID="coDelete"|	
}

function backToListUsers(){
reset();
 setDOMStyle("listUsersForm()", 'table-row');
}

function updateSecurity(){
var uid		= document.getElementById("showUID").innerHTML;
var sec		= document.getElementById("secLevel").value;
console.log("596 uid=" + uid + " sec=" + sec);
var pbu5	= getFromPingStore("PBU5");
var pb5k	= getFromPingStore("pb5k");
var pbu5B64 = AKTBase64.encode(pbu5);
var key		= getFromPingStore("compositekey");
console.log("601 key=" + key);
var variables 	= [], values = [];
variables[0]	= "AKTRequestID";
variables[1] 	= "PBU5";
variables[2] 	= "UID";
if(uid == null)
	variables[2] 	= "EMAIL";
variables[3] 	= "SECURITYLEVEL";
variables[4] 	= "AKTAPIID";
values[0]    	= "UPDATEUSERSECURITYLEVEL";
values[1]		= pbu5B64;
values[2]		= encryptText(uid, key);
values[3]		= encryptText(sec, key);
var toEnc		= uid + "!" + sec;
var toRet		= encryptText(toEnc, pb5k);
values[4]		= "coSec!" + toRet;
console.log("617 uid=" + uid + " sec=" + sec + " values[4]=" + 	values[4]);
var server 	= getFromPingStore("server");
var port	= getFromPingStore("socket");
sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
}

function recoverFinal(){
	// *****  assemble the words here from the form
	var username 			= document.getElementById("userrec").value;  // *****  Get username
	var pass 				= document.getElementById("passrec").value;  // *****  Get password
	var mnemonic2 = "desert|extend|squirrel|spray|huge|hawk|stove|fashion|birth|foil|shiver|estate|moon|agree|refuse|home|renew|rather|leg|mouse|market|charge|midnight|volume";
	var pbHex = getPBFromMnemonic( mnemonic2);
	var pb		= AKTSha256.fromHex(pbHex);
	console.log("2125 pbHex=" + pbHex);
	var cm = AKTCM;
// ***** we need pbU5 then a new username and password to get u5, KA
	var k5                 = cm.makeK5(username, pass);
	var u5                 = cm.makeU5(username);
	var u5B64              = AKTBase64.encode(u5);
	var k5B64              = AKTBase64.encode(k5); 
	console.log("32 u=" + username + " p=" + pass + " U5=" + u5B64);
	var KA					= makeKA(pb,username, pass);
	var pbu5   				= AKTSha1.GetHash(pb);		// *****  pbu5 is sha1 to be consistent with u5
/*
	var bp 					= [];
	for(i=0; i<pb.length; i++)
		bp[i] = pb[i];
	bp.reverse();
	var pb5kHex				= SOSHash256(bp); // *****  pb5k comes back as hex string
	var pb5k				= AKT.fromHex(pb5kHex);
 */	
	var pb5k				= makepb5k(pb);
	var pbu5Enc				= getFromPingStore("PBU5ENC");
	console.log("1070 pbu5Enc=" + pbu5Enc);
	var pbu5Email			= decryptText(pbu5Enc, pb5k);
	var pbu5AreEqual		= true;
	var pbu5B64             = AKTBase64.encode(pbu5);
	var pbu5B64Email        = AKTBase64.encode(pbu5Email);
	console.log("1071 pbu5=" + pbu5B64 + " pbu5Email=" + pbu5B64Email);
	for(i=0; i<20; i++){
		if(pbu5Email[i] != pbu5[i]){
			pbu5AreEqual = false;
			break;
		}
	}
	if(pbu5AreEqual){
	var pbu5B64 			= AKTBase64.encode(pbu5);
	var variables 	= [], values = [];
	variables[0]	= "AKTRequestID";
	variables[1] 	= "PBU5";
	variables[2] 	= "KA";
	variables[3] 	= "U";
	variables[4] 	= "P";
	variables[5] 	= "AKTAPIID";
	variables[6] 	= "U5";
	values[0]    	= "UPDATEKA";
	values[1]		= pbu5B64;
	values[2]		= KA;
	values[3]		= username;
	values[4]		= pass;
	values[5]		= "RecoverF";
	values[5]		= u5B64;
	console.log("1073 pbU5=" + pbu5B64 );
	var server 		= getFromPingStore("server");
	var port		= getFromPingStore("socket");
	setDOMStyle("verify_status", 'none');
	sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
	} else {
		setDOMStyle("verify_status", 'table_row');
		document.getElementById("verify_status").innerHTML = "email address does not match mnemonics";

	}
}

function updateOneSecurity(){
var email 	= document.getElementById("email01").value;
var uid		= document.getElementById("uid01").value;
var sec		= document.getElementById("sec01").value;
console.log("627 uid=" + uid + " email=" + email + " seclevel=" + sec);
var pbu5	= getFromPingStore("PBU5");
var pbu5B64 = AKTBase64.encode(pbu5);
var key		= getFromPingStore("compositekey");
var keyHex  = 	 AKT.HEXFormat(key);

console.log("631 key=" + keyHex);
var variables 	= [], values = [];
variables[0]	= "AKTRequestID";
variables[1] 	= "PBU5";
variables[2] 	= "UID";
if(uid == null)
	variables[2] 	= "EMAIL";
variables[3] 	= "SECURITYLEVEL";
variables[4] 	= "AKTAPIID";
values[0]    	= "UPDATEUSERSECURITYLEVEL";
values[1]		= pbu5B64;
var val2;
if(uid == null){
	values[2]	= encryptText(email, key);
	var enc 	= encryptText(email, getFromPingStore("pb5k"));
} else {
	values[2]	= encryptText(uid, key);
	var enc 	= encryptText(uid, getFromPingStore("pb5k"));
}
values[3]		= encryptText(sec, key);
values[4]		= "oneSec!" + enc;
var server 	= getFromPingStore("server");
var port	= getFromPingStore("socket");
if(server.length <3){
	server = document.getElementById("server03").value;
	port   = document.getElementById("port03").value;
}
console.log("658 port=" + port + " server=" + server );
sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js

//|AKTRequestID=UPDATEUSERSECURITYLEVEL|SESSIONKEY=A|AKTAPIID="coSecLevel"|	
}

function updateUserSVS(){ //***** to be implemented in the future
var email 	= document.getElementById("email01").value;
var uid		= document.getElementById("uid01").value;
var svs		= document.getElementById("svs07").value;
var pbu5	= getFromPingStore("PBU5");
var pbu5B64 = AKTBase64.encode(pbu5);
var key		= getFromPingStore("compositekey");
var variables 	= [], values = [];
variables[0]	= "AKTRequestID";
variables[1] 	= "PBU5";
variables[2] 	= "UID";
if(uid == null)
	variables[2] 	= "EMAIL";
variables[3] 	= "SECURITYLEVEL";
variables[4] 	= "AKTAPIID";
values[0]    	= "UPDATESVSLEVEL";
values[1]		= pbu5B64;
var val2;
if(uid == null){
	values[2]	= encryptText(email, key);
	var enc 	= encryptText(email, getFromPingStore("pb5k"));
} else {
	values[2]	= encryptText(uid, key);
	var enc 	= encryptText(uid, getFromPingStore("pb5k"));
}
values[3]		= encryptText(sec, key);
values[4]		= "onSVS!" + enc;
var server 	= getFromPingStore("server");
var port	= getFromPingStore("socket");
sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js

//|AKTRequestID=UPDATESVS|SESSIONKEY=A|AKTAPIID="coSecLevel"|	

}
function getContacts(){ 
// 	|AKTRequestID=GETCONTACTS|PBU5=pbU5B64|AKTAPIID=xxx| 
var pbu5	= getFromPingStore("PBU5");
var pbu5B64 = AKTBase64.encode(pbu5);
var key		= getFromPingStore("compositekey");
var variables 	= [], values = [];
variables[0]	= "AKTRequestID";
variables[1] 	= "PBU5";
variables[2] 	= "AKTAPIID";
values[0]    	= "GETCONTACTS";
values[1]		= pbu5B64;
values[2]		= "contacts";
var server 	= getFromPingStore("server");
var port	= getFromPingStore("socket");
sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
//  |AKTRequestID=GETCONTACTS|CONTACTS=c|AKTAPIID=xxx| 
}

function putUserBlob(){
	var blob 	= document.getElementById("put").value;
	var pbu5B64	= getFromPingStore("PBU5");
	var variables 	= [], values = [];
	variables[0]	= "AKTRequestID";
	variables[1] 	= "PBU5";
	variables[2] 	= "AKTAPIID";
	variables[3]	= "BLOB";
	values[0]    	= "PUTUSERBLOB";
	values[1]		= pbu5B64;
	values[2]		= "UBlobU";
	values[3]		= blob;
	var server 	= getFromPingStore("server");
	var port	= getFromPingStore("socket");
	sendToWebSocket(variables,values, server, port);
}

function getUserBlob(){
	var pbu5B64	= getFromPingStore("PBU5");
	var variables 	= [], values = [];
	variables[0]	= "AKTRequestID";
	variables[1] 	= "PBU5";
	variables[2] 	= "AKTAPIID";
	values[0]    	= "GETUSERBLOB";
	values[1]		= pbu5B64;
	values[2]		= "UBlobD";
	var server 	= getFromPingStore("server");
	var port	= getFromPingStore("socket");
	sendToWebSocket(variables,values, server, port);
}

function checkUserBlob(){
	var pbu5B64		= getFromPingStore("PBU5");
	var variables 	= [], values = [];
	variables[0]	= "AKTRequestID";
	variables[1] 	= "PBU5";
	variables[2] 	= "AKTAPIID";
	values[0]    	= "CHECKUSERBLOB";
	values[1]		= pbu5B64;
	values[2]		= "UBlobC";
	var server 	= getFromPingStore("server");
	var port	= getFromPingStore("socket");
	sendToWebSocket(variables,values, server, port);
}

function StopSocket(){
	var variables 	= [], values = [];
	variables[0]	= "AKTRequestID";
	variables[1] 	= "AKTAPIID";
	values[0]    	= "STOPSOCKET";
	values[1]		= "StopSocket";
	server = getFromPingStore("server");
	port   = getFromPingStore("socket");
	sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
	
}

function getContactHash(){ 
// 	|AKTRequestID=GETCONTACTHASH|PBU5=pbU5B64|AKTAPIID=xxx| 


//  |AKTRequestID=GETCONTACTHASH|CONTACTS=c|AKTAPIID=xxx| 

}
//
//*****  process ALL incoming messages here
//
function processRequestID(msg){		// ****  0#iii#|AKTRequestID=xxx|.... 
//	proxy.logout();
//	if(msg.length < 256)
//		console.log("586 msg=" + msg);		
console.log("586 msg=" + msg);		
var i = msg.indexOf("|");
var left = msg.slice(0, i);
var msg  = msg.slice(i+1).trim();
//	console.log("778 msg=" + msg);	
var l = msg.length;
var j = msg.lastIndexOf("|");    	// ***** js does not like trailing target symbol
if(i == j) msg = msg.slice(0,j);  	// ****  slice is similar to substring
//	console.log("594 j=" + j + " length=" + msg.length);
var i=0;
var actions = msg.split("|");    	// ****  split into key=value components
var requestID = actions[0].split("=");
//		if(requestID[1].localeCompare("AKTServerError") == 0){
console.log("666 action==", actions)
console.log("requestID[1]==", requestID[1])
switch(requestID[1]){
	case "AKTSERVERERROR":
		processError(actions);
	break;
	case "GR8PPP02":
		processPong(actions);
	break;
	case "GR8PPP04":
		processFinalPong(actions);
	break;
	case "GR8Reg02":
		processRegister(actions);
	break;
	case "GETSECURITYQUESTIONS":
		processQuestions(actions);
	break;
	case "UPDATEUSERPERSONALINFO":
		processQuestions(actions);
	break;
	case "AKTAUTHUSER":
		processAKTAuthUser(actions);
		break;
	case "AKTAUTHCO":
		processAKTAuthCO(actions);
		break;
	case "UPDATEUSERSECURITYLEVEL":
		processUpdateUserSecurityLevel(actions);
		break;
	case "GETEMAILHASH":
		processGetEmailHash(actions);
		break;
	case "GETKEY02":
		processGetKC(actions);
		break;
	case "AKTDELETEUSER": 				// ***** this is CO Officer delete user
		processDeleteUser(actions);
		break;
	case "DELETE02":					// *****  this is to delete user permanently
		processDeleteUserFinal(actions)
		//closeSocket(); // ***** we should be safe closing the socket here
		break;
	case "DELETEUSER02":					// *****  this is to delete user permanently
		processDeleteUserFinished(actions)
		//closeSocket(); // ***** we should be safe closing the socket here
		break;
	case "LISTALLUSERS":
		processListAllUsers(actions);
		break;
	case "UPDATEUSERSECURITYLEVEL":
		processUpdateSVS(actions);
		break;
	case "GETCONTACTS":
		processContacts(actions);
		break;
	case "AKTSFMICE04":
		processAKTSFMICE04(actions);
		break;
	case "AKTSFMReg02":
		processAKTSFMReg02(actions);
		closeSocket(); // ***** we should be safe closing the socket here
		break;
	case "AKTSFMUSER":
		processAKTSFMUSER(actions);
		//closeSocket(); // ***** we should be safe closing the socket here
		break;
	case "GETQUESTIONS02":
		processGetQuestionsForUpdate(actions);
		break;
	case "UPDATEQUESTIONS02":
		processUpdateQuestionsFinal(actions);
		break;
	case "PUTUSERBLOB02":
		processPutUserBlobFinal(actions);
		break;
	case "GETUSERBLOB02":
		processGetUserBlobFinal(actions);
		break;
		case "CHECKUSERBLOB02":
			processCheckUserBlobFinal(actions);
			break;
	case "RECOVER02":
		processRECOVER02(actions);
		break;
	case "UPDATEKA02":
		processUPDATEKA02(actions);
		break;
	default:
		console.log("759 unknown action=" + requestID[1]);	
	break;	
	}

}


function processRegister(actions){
console.log("257 action=" + actions[1]);
reset();
//	document.getElementById("complete").style.display='table-row';
//	document.getElementById("initial").style.display='none';
setDOMStyle("complete", 'table-row');
setDOMStyle("initial", 'none');
}

function processPong(actions){
//-->|AKTRequestID=GR8PPP02|PONG=pongTo|AKTAPIID=api	
//	console.log("175 action[1]=" + actions[1]);
var pong = actions[1].split("=");
//	console.log("176 pong=" + pong[1]);
addToPingStore("pong", pong[1], 8)
//	document.getElementById("setupSite").style.display='none';
//	document.getElementById("initial").style.display='table-row';
if(actions.length >2){
	var act = actions[2].split("=");
	if(act[0].localeCompare( "AKTAPIID") == 0){
		console.log("264 AKTAPIID=" + act[1]);
		switch(act[1]){
		case "GetEmail":
			break;
		case "SetupKA": // *****  going to have to do the GETKC here
			GetKC(actions);
			break;
		}
	}
}
}

function processFinalPong(actions){
//-->|AKTRequestID=GR8PPP04|PONG=Q|KPPP=Kppp|AKTAPIID=ii
var decrypted = null;
console.log("187 length=" + actions.length);
for(var i = 1; i<actions.length; i++){
	act = actions[i].split("=");
//		console.log("190 act=" + act[0]);
	switch(act[0]){
	case "PONG":
		var pong = act[1];
		var decrypted          = ppp.decryptUserData(pong);
		break;
	case "KPPP":
		addToPingStore("kppp", act[1], 8);
		break;
	case "AKTAPIID":
		var from = act[1];
		break;
	default:
		console.log("201 should not be here");
		break;
	}
}
document.getElementById("decrypted").value  = decrypted;
document.getElementById("qact").value  = "0";
getQuestions(1, decrypted );
}

function processAKTSFMICE04(actions){
//-->|AKTRequestID=AKTSFMICE04|QUESTIONS=Q|VERIFYCODE=V|AKTAPIID=ii
var decrypted = null;
console.log("187 length=" + actions.length);
console.log("123290 actions==", actions);
for(var i = 1; i<actions.length; i++){
	act = actions[i].split("=");
//		console.log("190 act=" + act[0]);
	switch(act[0]){
	case "QUESTIONS":
		var pong = act[1];
		var iceKey		= iceBerg(localPrivateKey, serPubKey);
		var decrypted = iceBergDecryptText(iceKey, pong);
		console.log("914 AUTH questions=" + decrypted);
		addToPingStore("decrypted", decrypted);
//	        var decrypted          = ppp.decryptUserData(pong);
		break;
	case "VERIFYCODE":
		//addToPingStore("kppp", act[1], 8);
		addToPingStore("kppp", act[1]);
		console.log("1299 AUTH verify code ========================" + act[1]);
//		document.getElementById("VERIFYCODE").value =  act[1];
		addToPingStore("VERIFYCODE", act[1]);
		break;
	case "AKTAPIID":
		var from = act[1];
		console.log("923 AUTH AKTAPIID =" + act[1]);
		break;
	default:
		console.log("201 should not be here");
		break;
	}
}
document.getElementById("decrypted").value  = decrypted;
document.getElementById("qact").value  = "0";
console.log("12345 get questionsss");

setDOMStyle("initial", 'none');
setDOMStyle("verifyCodeSection", 'flex');
document.getElementById("verifyCode").focus();

// getQuestions(1, decrypted );
}

function processGetQuestionsForUpdate(actions){
	console.log("1245 actions.length=" + actions.length);
	var pb5k = "", action = "", session = "", verifyCode="", decrypted = "";
	var QEnc = "", sessionEnc = "", verifyEnc="";
	var kount = 0;
	for(var i = 1; i<actions.length; i++){
		act = actions[i].split("=");
		console.log("1248 act=" + act[0]);
		switch(act[0]){
			case "KPPP":
				addToPingStore("KPPP", act[1]);
				kount += 1;
				break;
			case "SESSION":
				sessionEnc 		= act[1];
				kount += 1;
				break;
			case "VERIFYCODE":
				kount += 1;
				verifyEnc		= act[1];
				break;
			case "AKTAPIID":
				addToPingStore("AKTAPIID", act[1]);
				kount += 1;
				break;
			case "Q":
				QEnc				= act[1];
				kount += 1;
				break;
		}
	}	
	// ***** here we should decrypt
	console.log("1355 kount=" + kount);
	if(kount == 5){
		var pb5kB64 = getFromPingStore("PB5K");
		var pb5k			= AKTBase64.decode(pb5kB64);
		var session 		= decryptText(sessionEnc, pb5k);
		var verifyCode 		= decryptText(act[1], pb5k);
		var decrypted 		= decryptText(QEnc, pb5k);
		console.log("1379 AUTH questions=" + decrypted);
		addToPingStore("VERIFYCODE", verifyCode);
		addToPingStore("decrypted", decrypted);
		var sessionB64		= AKTBase64.encode(session);
		addToPingStore("SESSION", sessionB64);
		console.log("1384 session=" + sessionB64);
		console.log("1384 verifyCode=" + verifyCode);
		getQuestions(1, decrypted);
		getQuestions(2, decrypted); // *****  do this for now until get fill working

	}else{
		console.log("1395 problem with server return")
		setDOMStyle("verify_status", 'table_row');
		document.getElementById("verify_status").innerHTML = "1395 problem with server return";
	}
}

function UpdateQuestionsFinal(actions){
	var Xqn1 = document.getElementById("Q1").value;  // *****  exclude the first question selected
	if (Xqn1 === "0=Create my own question 1") {
	  Xqn1 = "36=" + document.getElementById("customQ1Input").value;
	}
	console.log("234 AUTH Xqn1=" + Xqn1);
	var tmp      = Xqn1.split("=");
	var qn1      = tmp[0];
	var Q1 	= tmp[1].trim();
	var Xqn2 = document.getElementById("Q2").value;  // *****  exclude the first question selected
	if (Xqn2 === "0=Create my own question 2") {
	  Xqn2 = "37=" + document.getElementById("customQ2Input").value;
	}
	console.log("243 AUTH Xqn2=" + Xqn2);
	var tmp      = Xqn2.split("=");
	var qn2      = tmp[0];
	var Q2 	= tmp[1].trim();
	var sec = 1;
	var pbB64 = getFromPingStore("PB");  // ***** 
	var pb = AKTBase64.decode(pbB64);
	var an1 = document.getElementById("Q1Answer").value;  // *****   first question selected
	var an2 = document.getElementById("Q2Answer").value;  // *****  second question selected
	console.log("1351 qn1=" + qn1 + " Q1=" + Q1);
	console.log("1352 qn2=" + qn2 + " Q2=" + Q2);
	console.log("1353 pb===", pb);
	console.log("1354 an1====", an1);
	console.log("1355 an2====", an2);
	var ks     = makeKS(pb, an1, an2);  		 // *****  ks is text encrypted
	console.log("1357 ks=" + ks );
	var pbu5B64	= getFromPingStore("PBU5");
	console.log("1359 pbu5=" + pbu5B64);
	var sessionB64	= getFromPingStore("SESSION");
	var kppp		= getFromPingStore("KPPP");
	session 		= AKTBase64.decode(sessionB64);
	var encpbu5 	= encryptText(pbu5B64, session);
	var variables	=[]; values =[];
	variables[0] 	= "AKTRequestID";
	variables[1] 	= "PBU5";
	variables[2] 	= "KPPP";
	variables[3] 	= "KS";
	variables[4] 	= "QN1";
	variables[5] 	= "QN2";
	variables[6] 	= "Q1";
	variables[7] 	= "Q2";
	variables[8] 	= "A1";
	variables[9] 	= "A2";
	variables[10]	= "AKTAPIID";
	var an1 		= document.getElementById("Q1Answer").value;  // *****  Get first answer
	var an2 		= document.getElementById("Q2Answer").value;  // *****  get second answer
	values[0] 			= "UPDATESECURITYQUESTIONS";
	values[1] 			= encpbu5;
	values[2] 			= kppp;
	values[3] 			= encryptText(ks,  session);
	values[4] 			= encryptText(qn1, session);
	values[5] 			= encryptText(qn2, session);
	values[6] 			= encryptText(Q1,  session);
	values[7] 			= encryptText(Q2,  session);
	values[8] 			= encryptText(an1, session);
	values[9] 			= encryptText(an2, session);
	values[10] 			= "UpdateFinal";
	var server     		= getFromPingStore("server");
	var port     		= getFromPingStore("socket");
	sendToWebSocket(variables,values, server, port);  		// ***** AKTProxy.js
  
}



function processQuestions() {
	const codeVal = document.getElementById("verifyCode").value;
	console.log("1407 codeVal=" + codeVal);
	if (getFromPingStore("VERIFYCODE").toLowerCase() === codeVal.toLowerCase()) {
		const decrypted = getFromPingStore("decrypted");
		getQuestions(1, decrypted);
		setDOMStyle("verifyCodeSection", 'none');
	} else {
		setDOMStyle("verify_status", 'table_row');
		document.getElementById("verify_status").innerHTML = "Verification Code is not correct.";
	}

}


function createQueston1() {
	const q1Val = document.getElementById("Q1").value;
	console.log("1599 q1Val=" + q1Val);
	if (q1Val == "0=Create my own question 1") {
		setDOMStyle("customQ1Input", 'block');
		document.getElementById("customQ1Input").focus();
	} else {
		setDOMStyle("customQ1Input", 'none');
	}
}

function createQueston2() {
	const q2Val = document.getElementById("Q2").value;
	if (q2Val == "0=Create my own question 2") {
		setDOMStyle("customQ2Input", 'block');
		document.getElementById("customQ2Input").focus();
	} else {
		setDOMStyle("customQ2Input", 'none');
	}
}

function processAKTSFMReg02(actions){
	//-->|AKTRequestID=AKTSFMReg02|UID=Q|AKTAPIID=ii
	var decrypted = null;
	console.log("187 length=" + actions.length);
	for(var i = 1; i<actions.length; i++){
		act = actions[i].split("=");
	//		console.log("190 act=" + act[0]);
		switch(act[0]){
		case "UID":
			var UID = act[1];
			//closeSocket();		// *****  we are done with registration
			break;
		case "AKTAPIID":
			var from = act[1];
			console.log("923 AUTH AKTAPIID =" + act[1]);
			break;
		default:
			console.log("201 should not be here");
			break;
		}
	}
	console.log("1095 UID=" + UID );
	// document.getElementById("status").value = "user " + UID ;
	setDOMStyle("result_status", 'table_row');
	document.getElementById("result_status").innerHTML = "Registered User: user " + UID ;
	//    document.getElementById("decrypted").value  = decrypted;
	//    document.getElementById("qact").value  = "0";
	//    getQuestions(1, decrypted );
	
	//	location.href = "https://www.safemoon.com/SOSLogin.html";
}


function processAKTSFMUSER(actions){
console.log("1013 actions=" + actions.length);
var uidEnc = "", KAEnc = "", KSEnc = "", QEnc1 = "", Q2Enc = "", aktapiid = "", emailEnc ="";
for(var i = 1; i<actions.length; i++){
	act = actions[i].split("=");
	console.log("1016 act=" + act[0]);
	switch(act[0]){
	case "UID":
		uidEnc = act[1];
		break;
	case "EMAIL":
		emailEnc = act[1];
		break;
	case "KA":
		KAEnc = act[1];
		console.log("1699 KA=" + KAEnc);
		break;
	case "KS":
		KSEnc = act[1];
		break;
	case "Q1":
		Q1Enc = act[1];
		break;
	case "Q2":
		Q2Enc = act[1];
		break;
	case "AKTAPIID":
		aktapiid = act[1];
		break;
	default:
		console.log("1714 Login return error");
		break;
	}
}

	//var k5B64 		= getFromPingStore("k5");
	//var user 		= getFromPingStore("user");
	var k5B64     = getFromPingStore("K5");
	var user     = getFromPingStore("user");
	
	console.log("1724 k5B64=" + k5B64 + " user=" + user);
	console.log("1725 uK5B64=" + uk5B64Store);
	console.log("1726 K5B64=" + k5B64Store);
	var pb1B64			=  getPBUsingK5Uni(KAEnc, uk5B64Store); // *****  returns B64
	console.log("1728 upbB64=" + pb1B64 );
	if(pb1B64.length != 44){
		  pb1B64			=  getPBUsingK5Uni(KAEnc, k5B64Store); // *****  returns B64
		  console.log("1731 pbB64=" + pb1B64 );
	}
	var pb1				= AKTBase64.decode(pb1B64);
	var pb2 			= AKTBase64.encode(pb1);
	console.log("1735 pb2=" + pb2);
	var pb1Hex			= AKT.HEXFormat(pb1);
	console.log("1735 pbHex=" + pb1Hex);''
	var pb5k1x			= makepb5k(pb1);
	var uid 			= decryptText(uidEnc, pb5k1x);
	var Q1 				= decryptText(Q1Enc,  pb5k1x);
	var Q2 				= decryptText(Q2Enc,  pb5k1x);
	var KS 				= decryptText(KSEnc,  pb5k1x);
	var email			= decryptText(emailEnc,  pb5k1x);
	console.log("1742 UID=" + uid + " Q1=" + Q1 + " Q2=" + Q2);
	var pbcred			= makePBU5andPB5K(pb1);
	console.log("1744 pbcred=" + pbcred);
	var creds= pbcred.split(";");
	var pbu5B64			= creds[0].split("=")[1];
	var pb5kB64			= creds[1].split("=")[1];
	var pbu5				= AKTBase64.decode(pbu5B64);
	var pb5k				= AKTBase64.decode(pb5kB64);
	console.log("1750 pbu5=" + pbu5B64 + " pb5k=" + pb5kB64);
   var bitArray   	= sjcl.hash.sha256.hash(pbu5);
   var svs    			= sjcl.codec.hex.fromBits(bitArray); 
	console.log("1753 svs=" + svs);
	addToPingStore("PBU5", pbu5B64);
	addToPingStore("PB5K", pb5kB64); 
	addToPingStore("PB", pb1B64); 
	document.getElementById("status").value = "user " + uid +" is logged in." ;

	setDOMStyle("login", 'none');
	setDOMStyle("myactions", 'table-row');
	setDOMStyle("loggedIn", 'table-row');
//	document.getElementById("actions").style.display='table-row';
//	document.getElementById("demopart").style.display='none';
//	setDOMStyle("customQ2Input", 'none');
	//document.getElementById("PBU5").value 	= pbu5B64 ;
	//document.getElementById("PB5K").value 	= pb5kB64 ;
	//document.getElementById("PB").value 	= pb1B64 ;

	 //location.href = "https://safemoon.com/";
	//location.href = "https://www.uiscan.com/welcome.html";
}

function processAKTAuthUser(actions){
console.log("1774 action=" + actions[1]);
for(var i = 1; i<actions.length; i++){
	act = actions[i].split("=");
	console.log("1777 act=" + act[0]);
	switch(act[0]){
	case "EMAIL":
		var aesAKT               = new AKTaes();
		aesAKT.setEDC(true);
		var k5 = getFromPingStore("k5");
		aesAKT.initialize(k5);
		var email            = aesAKT.decryptText(act[1]);
		console.log("253 email=" + email);
		addToPingStore("email", email, 8);   // *****  we will need this for later
		break;
	case "AKTAPIID":
		console.log("331 AKTAPIID=" + act[1]);
		switch(act[1]){
		case "GetEmail":
			processGetEmail();
			break;
		case "GetKA": // *****  going to have to do a ping here first
			console.log("336 AKTAPIID=" + act[1]);
			AKTPPP01("SetupKA");
			break;
		case "ACTIVATE":
			console.log("341 AKTAPIID=" + act[1]);
			activate();
			break;
		}
		break;
	}	
}
}

function processGetKC(actions) {
	console.log("347 action=" + actions[1]);
	for(a of actions)
	{
		var act = a.split("=");
		switch(act[0])
		{
		case "KA":
			var ka = ppp.decryptUserData(act[1]); // ***** this is ppp decryption
			addToPingStore("KA", ka, 10000);
			getPBCredentialsUsingKA();
			break;
		case "UPKEY":
			break;
		}
	}
	setDOMStyle("login", 'none');
	setDOMStyle("actions", 'table-row');
	setDOMStyle("demopart", 'table-row');
}

function processGetEmail(){
removeLoginForm();
}

function processAKTAuthCO(actions){
var Session;
for(a of actions){
	var act = a.split("=");
	console.log("890 " + act[0] + "=" + act[1]);
	switch(act[0]){
	case "KA":
		var KA = act[1];
		addToPingStore("KA", KA, 10000);
		console.log("895 KA=" + KA);
		var k5UniB64 	= getFromPingStore("k5unib64");
		var pbB64 		= getPBUsingK5Uni(KA, k5UniB64);
		var pb			= AKTBase64.decode(pbB64);
		var pbcred		= makePBU5andPB5K(pb);
		console.log("900 pbcred=" + pbcred);
		var creds= pbcred.split(";");
		var pbu5B64		= creds[0].split("=")[1];
		var pb5kB64		= creds[1].split("=")[1];
		var pbu5		= AKTBase64.decode(pbu5B64);
		var pb5k		= AKTBase64.decode(pb5kB64);
		addToPingStore("pb5k", pb5k, 8);
		addToPingStore("pbu5", pbu5, 8);
		addToPingStore("pb", pb, 8);
		var k5 		= getFromPingStore("k5");
			setDOMStyle("cryptologin", 'none');
			setDOMStyle("main", 'table-row');
		break;
	case "SESSIONKEY":
		Session = act[1];
		break;
	}
}
var pb5k = getFromPingStore("pb5k");
console.log("919 session=" + Session + " pb5k=" + AKTBase64.encode(pb5k));   
setCompositeSession(Session, pb5k);
setDOMStyle("functions", 'none');
setDOMStyle("cryptoLogin", 'none');
setDOMStyle("actions", 'table-row');
setDOMStyle("demopart", 'table-row');
}

function processUpdateUserSecurityLevel(actions){
for(a of actions){
	var act = a.split("=");
	console.log("847 " + act[0] + "=" + act[1]);
	var key		= getFromPingStore("compositekey");
	switch(act[0]){
	case "SESSIONKEY":
		setCompositeSession(act[1], key);
		break;
	case "AKTAPIID":
		var id		= act[1].split("!");
		if(act[1].includes("coSec!") ){ 	// *****  from list delete
			var parts = act[1].split("!");
			var pb5k 	= getFromPingStore("pb5k");
			var ret = decryptText(parts[1], pb5k);
			console.log("852 parts[1]=" + parts[1] + " ret=" + ret);
			var uidsec = ret.split("!");
			var uid  = parseInt(uidsec[0]);
			var sec  = parseInt(uidsec[1]);
			console.log("856 finalize security uid=" + uid + " sec=" + sec);
			finishSecurityLevel(uid, sec);
		} else {								// ***** from direct delete
			document.getElementById("status").value = "user " + id[1] + " updated";
		}
		break;
	}
}
}

function processDeleteUserFinal(actions){
	var UID = "";
	for(a of actions){
		var act = a.split("=");
		console.log("1440 " + act[0] + "=" + act[1]);
		switch(act[0]){
			case "SESSION":
				var pb5kB64		= getFromPingStore("PB5K");
				var pb5k		= AKTBase64.decode(pb5kB64);
				var session 	= decryptText(act[1], pb5k);
				var sessionB64	= AKTBase64.encode(session);
				addToPingStore("SESSION", sessionB64);
				console.log("1651 session=" + sessionB64);
				console.log("1679 PBU5=" + getFromPingStore("PBU5"));
			break;
			case "KPPP":
				addToPingStore("KPPP", act[1]);
				break;
			case "AKTAPIID":
				addToPingStore("AKTAPIID", act[1]);
				break;
			case "UID":
				UID = act[1];
				break;
				}
		}
		console.log("1771 UID=" + UID);
		document.getElementById("status").value = "user " + UID + " is ready to delete." ;
		document.getElementById("emailf").value = getFromPingStore("EMAIL") ;
		reset();
		setDOMStyle('delete', "table-row");

	}

function processDeleteUserFinished(actions){
	var UID = "";
	for(a of actions){
			var act = a.split("=");
			console.log("1440 " + act[0] + "=" + act[1]);
			switch(act[0]){
				case "AKTAPIID":
					addToPingStore("AKTAPIID", act[1]);
					break;
				case "UID":
					UID = act[1];
					break;
					}
			}
			document.getElementById("status").value = "user " + UID + " is permanently deleted." ;
			reset();
			setDOMStyle('myactions', "table-row");
		
}

function startActions(){
			reset();
			setDOMStyle('myactions', "table-row");
}

function processUpdateQuestionsFinal(actions){
	for(a of actions){
		var act = a.split("=");
		var UID = "";
		console.log("1440 " + act[0] + "=" + act[1]);
		switch(act[0]){
			case "AKTAPIID":
				addToPingStore("AKTAPIID", act[1]);
				break;
			case "UID":
				UID = act[1];
				break;
				}
		}
		document.getElementById("status").value = "user " + UID + " Questions changed." ;
}


function processDeleteUser(actions){
		for(a of actions){
	var act = a.split("=");
	console.log("1440 " + act[0] + "=" + act[1]);
	switch(act[0]){
	case "SESSIONKEY":
		var key		= getFromPingStore("compositekey");
		setCompositeSession(act[1], key);
		break;
	case "AKTAPIID":
		var id		= act[1].split("!");
		if(act[1].indexOf("coDelete!") == 0){ 	// *****  from list delete
			var dec = decryptText(id[1], getFromPingStore("pb5k"));
			var uid  = parseInt(dec);
			console.log("992 finalize delete uid=" + uid);
			finishDeleteUser(uid);
		} else {								// ***** from direct delete
			document.getElementById("status").value = "user " + id[1] + " deleted";
		}
		break;
	}
}
}

function processListAllUsers(actions){
var newSession;
var usersB64;
var key		= getFromPingStore("compositekey");
for(a of actions){
	var act = a.split("=");
//		console.log("709 " + act[0] + "=" + act[1]);
	switch(act[0]){
	case "SESSIONKEY":
		console.log("1013 key=" + AKTBase64.encode(key));
		setCompositeSession(act[1], key);
		console.log("1015 " + act[1] + " newSession=" + getFromPingStore("session"));
		var keyn		= getFromPingStore("compositekey");
		console.log("1017 compositeKey=" + AKTBase64.encode(keyn));
		break;
	case "USERLIST":
		usersB64 	= AKTZip.AKTdecryptAndUnzip(act[1],key);
		var users 		= AKTBase64.decode(usersB64);
		break;
		default:
			break;
	}
}
var users 		= AKTBase64.decode(usersB64);
var obj			= JSON.parse(users);
k = 0;
var keys = Object.keys(obj.userList[0]);
//    console.log("383 keys=" + keys.join(","));
var BreakException = {};
var listul	 	= document.getElementById("userlistul");
reset();
try{
	setupList();
	obj.userList.forEach(function(user){
		var elements = createUserFromJSON(user);
		addRow(elements, 1);  // *****  user
		addRow(elements, 2);  // *****  personal
		addRow(elements, 3);  // *****  credentials
		addRow(elements, 4);  // *****  delete
	});
	setDOMStyle("userlist", 'table-row');
	setDOMStyle("users", 'table-row');
	setDOMStyle("main", 'none');
}catch (e){
	if(e !== BreakException) throw e;
	setDOMStyle("main", 'table-row');
}
}

function processUpdateSVS(actions){
	var newSession;
	var usersB64;
	var key		= getFromPingStore("compositekey");
	for(a of actions){
		var act = a.split("=");
//		console.log("709 " + act[0] + "=" + act[1]);
		switch(act[0]){
			case "SESSIONKEY":
				console.log("777 key=" + AKTBase64.encode(key));
				setCompositeSession(act[1], key);
				console.log("783 " + act[1] + " newSession=" + getFromPingStore("session"));
				break;
		}
	}
}

function processPutUserBlobFinal(actions){
	var UID="", aktapiid = "";
	for(a of actions){
		var act = a.split("=");
		console.log("1955 " + act[0] + "=" + act[1]);
		switch(act[0]){
			case "UID":
					UID = act[1]
				break;
			case "AKTAPIID":
					aktapiid = act[1];
				break;
		}
	}
	document.getElementById("status").value = "1991 UID= " + UID + " blob stored" ;

}

function processGetUserBlobFinal(actions){
	var UID = "", blob = "", aktapiid = "";
	for(a of actions){
		var act = a.split("=");
		console.log("1967 " + act[0] + "=" + act[1]);
		switch(act[0]){
			case "BLOB":
				blob = act[1];
				break;
			case "UID":
				UID = act[1];
				break;
				case "AKTAPIID":
				aktapiid = act[1];
				break;
		}
	}
	document.getElementById("status").value = "2012 UID= " + UID + " blob retrieved" ;

}

function processCheckUserBlobFinal(actions){
	var UID = "", blobHash = "", aktapiid = "";
	for(a of actions){
		var act = a.split("=");
		console.log("1967 " + act[0] + "=" + act[1]);
		switch(act[0]){
			case "HASHBLOB":
				blobHash = act[1];
				break;
			case "UID":
				UID = act[1];
				break;
				case "AKTAPIID":
				aktapiid = act[1];
				break;
		}
	}
	document.getElementById("status").value = "1978 UID= " + UID + " blob Hash=" + blobHash ;

}

function recoverVerify() { 
	const codeVal = document.getElementById("verifyCode").value;
	console.log("2052 codeVal=" + codeVal);
	console.log("2053 code=" + getFromPingStore("VERIFYCODE"));
	if (getFromPingStore("VERIFYCODE").toLowerCase() === codeVal.toLowerCase()) {
		console.log("2055 code verified");
		//setDOMStyle('recoverVerify', "none");
		setFormOff("verify_status");
		setFormOff("recoverVerify");
		setFormOn("recoverFinal");
		//setDOMStyle("recoverFinal", 'table-row');
	} else {
		console.log("2059 code not verified");
		setDOMStyle("verify_status", 'table-row');
		document.getElementById("verifystatus").value = "Verification Code is not correct.";
	}

}

function setFormOn(formName){
	setDOMStyle(formName, 'table-row');
}
function setFormOff(formName){
	setDOMStyle(formName, 'none');
}

function processRECOVER02(actions) {
	var state = 0;
	console.log("2037 actions.length=" + actions.length);
	var pb5k = "", action = "", session = "", verifyCode="", decrypted = "";
	var QEnc = "", sessionEnc = "", verifyEnc="", pbu5Enc = "";
	var kount = 0;
	for(var i = 1; i<actions.length; i++){
		act = actions[i].split("=");
		console.log("1248 act=" + act[0]);
		switch(act[0]){
			case "PBU5ENC":
				addToPingStore("PBU5ENC", act[1]);
				break;
			case "VERIFYCODE":
				kount += 1;
				addToPingStore("VERIFYCODE", act[1]);
				break;
			case "AKTAPIID":
				addToPingStore("AKTAPIID", act[1]);
				kount += 1;
				break;
		}
	}	
	console.log("2063 kount=" + kount);
	if(kount == 2){
		state = 1;
		var verifyCode = getFromPingStore("VERIFYCODE");
		reset();
		console.log("2097 verifyCode=" + verifyCode);
		setDOMStyle('recoverVerify', "table-row");
//		setFormOn("recoverVerify");
	}else{
		state = 2;
		console.log("2081 problem with server return")
		setDOMStyle("verify_status", 'table_row');
		document.getElementById("verify_status").innerHTML = "2083 problem with server return";
	}
	if( state == 1)
		setDOMStyle('recoverVerify', "table-row");
	if(state == 2){
		setDOMStyle("verify_status", 'table_row');

	}
//	setFormOn("recoverVerify");
}

function processUPDATEKA02(actions) {
	for(var i = 1; i<actions.length; i++){
		act = actions[i].split("=");
		console.log("1248 act=" + act[0]);
		var UID = "";
		switch(act[0]){
			case "UIDREC":
				UID = act[1];
				setDOMStyle("verify_status", 'table_row');
				document.getElementById("verify_status").innerHTML = UID + " recovered";
				break;
			case "AKTAPIID":
				addToPingStore("AKTAPIID", act[1]);
				kount += 1;
				break;
			}
	}		
}

function processContacts(actions){
for(a of actions){
	var act = a.split("=");
	console.log("1032 " + act[0] + "=" + act[1]);
	switch(act[0]){
	case "CONTACTS":
		var cB64 	= AKTZip.AKTdecryptAndUnzip(act[1], getFromPingStore("pb"));
		var contacts 	= AKTBase64.decode(cB64); // ***** contacts is a json object
		var jcontact	= JSON.parse(contacts);
		console.log("1037 contacts=" + contacts);
		Object.keys(jcontact).forEach(function(e){
			console.log("1041 keys=" + e + " =" + jcontact[e]);
			Object.keys(e).forEach(function(f){
				console.log("1041 keys=" + f + " =" + e[f]);
				
			});
			
			
		});
		
		break;
	}
}

}
//
// ***** other routines
//
function showSubmit() {
	document.getElementById("submitIt").style.display='block';
}

function getQuestions(action, decrypted) {
	console.log("2200 action=" + action + " decrypted=" + decrypted)
	if(action == 1)
	{
//     var decrypted          = "1=A|2=B|3=C|4=D|5=E|6=F|7=G|";
  		if(decrypted.indexOf("|") == 0)
	  		decrypted = decrypted.substring(1);
  		if(decrypted.lastIndexOf("|") == decrypted.length-1)
	  		decrypted = decrypted.substring(0, decrypted.length - 1);
  		console.log("667 questions=" + decrypted);
  		var qanda = decrypted.split("|");  // ***** split into qn=q
		var qNum = [];                     // *****  question numbers
		var questions = [];                // *****  questions
		for(i=0; i<qanda.length; i++)
		{
			var tmp      = qanda[i].split("=");
			qNum[i]      = qanda[i];
			questions[i] = tmp[1].trim();
		}
		var val   = qNum;
		var txt   = questions;
//		var email = getFromPingStore("email");
  		document.getElementById("customQ1").text = "Create my own question 1";
  		document.getElementById("customQ1").value = "0=Create my own question 1";
//      document.getElementById("ShowCell").innerHTML  = phone;        
//   document.getElementById("ShowEmail").innerHTML = email;           
//      document.getElementById("Cellx").value = phone;
//   document.getElementById("emailx").value = email;           
		setDOMStyle("initial", 'none');
		setDOMStyle("complete", 'none');
//   setDOMStyle("credentials", 'table-row');
//   setDOMStyle("credentialPart", 'table-row');
//   setDOMStyle("questionPart", 'table-row');
		setDOMStyle("credentials", 'block');
		setDOMStyle("credentialPart", 'block');
		setDOMStyle("questionPart", 'block');
  		for (i = 0; i < 7; i++)
  		{ 
	  		document.getElementById("Q1a" + (i + 1)).text  = txt[i];
	  		document.getElementById("Q1a" + (i + 1)).value = val[i];
  		}
	} else {  // *****  we do this to show the second security questions
  		txt = new Array(7);
  		val = new Array(7);
  		for (i = 0; i < 7; i++)
  		{ 
		  	txt[i] = document.getElementById("Q1a" + (i + 1)).text;
		  	val[i] = document.getElementById("Q1a" + (i + 1)).value;
  		}
	//    var sel = document.getElementById("Q1").value;  // *****  exclude the first question selected
//           document.getElementById("Q2Q").style.display='table-row';
//           document.getElementById("Q2A").style.display='table-row';
		setDOMStyle("Q2Q", 'flex');
	   	setDOMStyle("Q2A", 'flex');
	   	document.getElementById("customQ2").text = "Create my own question 2";
	   	document.getElementById("customQ2").value = "0=Create my own question 2";
	   	for (i = 0; i < 7; i++)
	   	{
			   document.getElementById("Q2a" + (i + 1)).text  = txt[i];
			   document.getElementById("Q2a" + (i + 1)).value = val[i];
	   	}
   
}
}

function parseReturnVars(akt) {
var l = akt.length;
var retvar =new Array(2);
retvar[0] = new Array();
retvar[1] = new Array();
console.log("6 AKTRequestID=" + akt[0]);
for(j=0; j<l; j++){
	if(akt[j] !=null){
		var i     = akt[j].indexOf("=");
		var left  = akt[j].substring(0, i);
		var right = akt[j].substring(i+1);
		retvar[0].push(left);
		retvar[1].push(right);
		console.log("16 left=" + left + " right=" + right);
	}
}
return retvar;
}




function checkLogin(){
var credentials = ppp.ifExistsAKTLocal("u5");

console.log("1348 credentials=" + credentials + " type=" + typeof(credentials));
setDOMStyle("complete", 'none');
if((document.getElementById("credentials")) != undefined)
	document.getElementById("credentials").style.display='none';
console.log("1352 credentials=" + credentials);
if(credentials >= 0){   // *****  KA has been stored today
	 setDOMStyle("login", 'none');
	setDOMStyle("actions", 'table-row');
	setDOMStyle("demopart", 'table-row');
} else {
//		document.getElementById("initial").style.display='none';
//		document.getElementById("login").style.display='table-row';
	 setDOMStyle("login", 'table-row');
//		document.getElementById("actions").style.display='none';
}	
}

function removeLoginForm(){
//	document.getElementById("initial").style.display='none';
//	document.getElementById("login").style.display='none';
//	document.getElementById("actions").style.display='table-row';
 setDOMStyle("login", 'none');
}

function processError(actions){		
	var error = null;
	console.log("actions==", actions)
	for(i=1; i<actions.length; i++){					// ****  iterate over all key=value pairs
		var keyvalue = actions[i].split("="); 
		console.log("2269 keyvalue==", keyvalue)
		switch(keyvalue[0]){
		case "ERROR":
			console.log("870 ERROR=" + keyvalue[1]);			
			// document.getElementById("status").value = "ERROR= " + keyvalue[1] ;
			addToPingStore("servererror", keyvalue[1], 1);
			break;
			case "ERRORMSG":
				var error = keyvalue[1];
	/*		
			var res = "";
			if (enc == "email exists")
				res = "This email is already registered."
			document.getElementById("register_status").innerHTML = res;
			var error = decryptText(enc, getFromPingStore("pb5k"));
	 */		
			console.log("1088 error=" + error);
			addToPingStore("errorMsg", error);
			break;
		case "AKTAPIID":
			console.log("734 AKTAPIID=" + keyvalue[1]);
			addToPingStore("aktapiid", keyvalue[1], 1);
			var toSwitch=keyvalue[1];
			if(keyvalue[1].includes("!")){
				var i = keyvalue[1].indexOf("!");
				toSwitch = keyvalue[1].substring(0, i);
			}
			console.log("1780 toSwitch=" + toSwitch);
			switch(toSwitch){
			case "GR8PPP01":
				pingError(actions);
				break;
			case "reg03":
				regEmailError(actions);
				break;
			case "reg07":
				regError(actions);
				break;
			case "GetEmail":
				getEmailError(actions);
				break;
			case "GetKA":
				getKAError(actions);
				break;
			case "GetKC":
				getKCError(actions);
				break;
			case "AuthCo":
				getAuthCoError(actions);
				break;
			case "coSec":
				getCoSecLevelError(actions);
				break;
			case "coDelete":
				getCoDeleteError(actions);
				break;
			case "oneSec":
				getOneSecLevelError(actions);
				break;
			case "Login02":
				document.getElementById("status").value = "Username or passowrd is invalid";
				break;
			case "ChangeSQ":
				document.getElementById("status").value = "Unknown error in security questions";
				break;
			case "DeleteU":
				document.getElementById("status").value = "Email or Anonymous user not found";
				break;
			case "DeleteKS":
				document.getElementById("status").value = "Delete User Failed. Unknown reason.";
				break;
			case "CheckR":
				document.getElementById("status").value = "Recover Failed. Email not found";
				break;
											
			}
			break;
		}
	}	
	return error;
}

function makepb5k(pb){
var pbrev		= reverse(pb);
  var revWord 	= "";
  revWord 		+= pbrev;
  var bitArray   	= sjcl.hash.sha256.hash(revWord);
  var pb5kHex    	= sjcl.codec.hex.fromBits(bitArray); 
  var pb5k		= AKTSha256.fromHex(pb5kHex);
  var pb5kB64 	= AKTBase64.encode(pb5k);
  console.log("1513 pb5k=" + pb5kB64);
  return pb5k;
}

//
// *****  Error functions |AKTRequestID=AKTServerError|ERROR=N|AKTAPIID=xxx
//
function pingError(actions){	

}

function regEmailError(actions){	
var error = getFromPingStore("servererror");
document.getElementById("email03").value = getFromPingStore("email");
document.getElementById("phone03").value = getFromPingStore("phone");
console.log("920 error="+ error + " =" + errorCodes[error]);
 setDOMStyle("regerror", 'table-row');
}

function regError(actions){		
}

function recoverEmailError(actions){		
	document.getElementById("status").value = errorCodes[error];
}
function getEmailError(actions){		
var error = getFromPingStore("servererror");
document.getElementById("username").value = getFromPingStore("user");
document.getElementById("password").value = getFromPingStore("pass");
console.log("934 error="+ error + " =" + errorCodes[error]);
document.getElementById("status").value = errorCodes[error];
// 	setDOMStyle("regerror", 'table-row');
}

function getKAError(actions){		
var error = getFromPingStore("servererror");
document.getElementById("username").value = getFromPingStore("user");
document.getElementById("password").value = getFromPingStore("pass");
console.log("1278 error="+ error + " =" + errorCodes[error]);
document.getElementById("status").value = errorCodes[error];
ppp.deleteAKTLocal("u5");
}

function getAuthCoError(actions){	
var error = getFromPingStore("servererror");
console.log("1221 error="+ error + " =" + errorCodes[error]);
document.getElementById("status").value = "Error=" + errorCodes[error];
 setDOMStyle("displayArea", 'table-row');
}

function getKCError(actions){

}

function getCoSecLevelError(actions){		
var error = getFromPingStore("servererror");
console.log("1211 error="+ error + " =" + errorCodes[error]);
document.getElementById("status").value = "Error=" + errorCodes[error];
 setDOMStyle("displayArea", 'table-row');
}

function getOneSecLevelError(actions){		
var error = getFromPingStore("servererror");
console.log("1216 error="+ error + " =" + errorCodes[error]);
document.getElementById("status").value = "Error=" + errorCodes[error];
 setDOMStyle("displayArea", 'table-row');
}

function getCoDeleteError(actions){	
var error = getFromPingStore("servererror");
console.log("1310 error="+ error + " =" + errorCodes[error]);
document.getElementById("status").value = "Error=" + errorCodes[error];
 setDOMStyle("displayArea", 'table-row');

}

function deleteAllAKTLocal()
{		
  var decodedCookie = decodeURIComponent(document.cookie);
  console.log("904 cookie=" + decodedCookie);
  var ca = decodedCookie.split(';');
//	  var i  = 0;
//	  for(var c of ca){
 for (var i = 0; i < ca.length; i ++){
	 var c = ca[i];
	   var parts = c.split("=");
	   console.log("95 " + i++ + ": " + parts[0] + "=" + parts[1]);
	   document.cookie =  parts[0] + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/";
	   document.cookie =  parts[0] + "=; expires=Thu, 01 Jan 1970 00:00:00 UTC";
  }
}
function setDOMStyle(name, value){
//	console.log("928 setting name=" + name + " style=" + value);
if((document.getElementById(name)) != undefined)
	document.getElementById(name).style.display=value;
}

function resetRegister(){
 setDOMStyle("actions", 'table-row');
 setDOMStyle("complete", 'none');
}

function reset(){
//	console.log("968 completed");
 setDOMStyle("main", 'table-row');
 setDOMStyle("admin", 'none');
 setDOMStyle("Initial", 'none');
 setDOMStyle("regerror", 'none');
 setDOMStyle("Error", 'none');
 setDOMStyle("complete", 'none');
 setDOMStyle("questionPart", 'none');
 setDOMStyle("submitIt", 'none');
 setDOMStyle("Q2Q", 'none');
 setDOMStyle("Q2A", 'none');
 setDOMStyle("users", 'none');
 setDOMStyle("credentials", 'none');
 setDOMStyle("personal", 'none');
 setDOMStyle("delete", 'none');
 setDOMStyle("listUsers", 'none');
 setDOMStyle("deleteUser", 'none');
 setDOMStyle("changeSecurity", 'none');
 setDOMStyle("displayArea", 'none');
 setDOMStyle("userdisplay", 'none');
 setDOMStyle("userlist", 'none');
 setDOMStyle("recover", 'none');
 setDOMStyle("recoverFinal", 'none');
 setDOMStyle("recoverVerify", 'none');
 setDOMStyle("putuserblob", 'none');
 setDOMStyle("getuserblob", 'none');
 setDOMStyle("checkuserblob", 'none');
 setDOMStyle("myactions", 'none');
 setDOMStyle("startDeleteUser", 'none');
 setDOMStyle("starttrans", 'none');
 setDOMStyle("getSecQ", 'none');
 setDOMStyle("showID", 'none');
 setDOMStyle("transaction", 'none');
 setDOMStyle("result_status", 'none');
 setDOMStyle("verify_status", 'none');
 setDOMStyle("validate_status", 'none');
 setDOMStyle("register_status", 'none');
 
}
function buildiFrame(){
var htmlcode=`src= "http://www.uiscan.com:8080/websocket/cryptoOfficer.html"`;
/*
var htmlcode=`
			<button onClick="deleteUser();">delete user</button>
		<button onClick="updateSecurity();">change security level</button>
		<button onClick="ppp.deleteAllAKTLocal();">delete all stored data</button>
`;
var iframe = document.createElement('iframe');

// div tag in which iframe will be added should have id attribute with value myDIV
document.getElementById("iframediv").appendChild(iframe);

// provide height and width to it
iframe.setAttribute("style","height:600px;width:600px;top:100px;");
iframe.contentWindow.document.open();
iframe.contentWindow.document.write(htmlcode);
iframe.contentWindow.document.close();
*/	
ifrm = document.getElementById('iframe');
ifrm.src ="http://www.uiscan.com:8080/websocket/cryptoOfficer.html";
ifrm.style = "height:600px;width:100%;top:100px;";
reset();
setDOMStyle('iframediv', "table-row");
setDOMStyle('actions', "none");
setDOMStyle('displayArea', "none");
}
/*
Send: |AKTRequestID=AKTServerError|ERROR=N|   if an error occurred
Error codes:
*/
var errorCodes ={
		536870923: "username and or password are incorrect",
		536870924: "there was a database error",
		536870925: "Not a valid security level",
		536870933: "Security level is insufficient (Not CO eg)",
		536870934: "the user's account is disabled",
		536870935: "there was a problem decrypting the data",
		536870936: "the user U5 or PBU5 could not be found",
		536870940: "the server does not find all expected name-value pairs in the received data",
		536870942: "username and password are already in use",
		536870944: "Session key has timed out.",
		536870962: "Missing parameters (email or uid eg)",
		536870971: "KA or UPKEY could not be located for the given U5 or PBU5"
};

var servers ={
	Dev: "207.81.189.121,12312",
	Chicago: "67.212.168.34,12312",
	Devlocal: "192.168.2.26,12312",
	STC: "192.168.2.221,12312",
	phc: "69.175.62.83,12312"
};

function parseJSON(){
	var obj = JSON.parse(contacts);
	var keys = Object.keys(obj);
	console.log("1403 keys=" + keys);
	
}

function startForm(formNum){
	reset();
	setDOMStyle('iframediv', "table-row");
	switch(formNum){
		case 0:
			setDOMStyle('login', "table-row");
			break;
		case 1:
			setDOMStyle('starttrans', "table-row");
			break;
		case 2:
			setDOMStyle('startDeleteUser', "table-row");
			break;
		
		case 3:
			setDOMStyle('getSecQ', "table-row");
			break;
		case 4:
			setDOMStyle('recover', "table-row");
			break;
		case 5:
			setDOMStyle('putuserblob', "table-row");
			break;
		case 6:
			setDOMStyle('getuserblob', "table-row");
			break;
		case 7:
			setDOMStyle('checkuserblob', "table-row");
			break;
		case 8: // AKTPPP01
			setDOMStyle('future', "table-row");
			break;
		case 9: //AKTPPP03
			setDOMStyle('future', "table-row");
			break;
		case 10:
			setDOMStyle('future', "table-row");
			break;
		default:
			console.log("2348 Error action=" + requestID[1]);	
			break;	
	}		
}

var contacts=`{"contacts":[
   {"email":"jmartin@akcode.com","name":"jmartin","phoneNo":""},
   {"email":"1927olds@gmail.com","name":"1927olds","phoneNo":"","zingmeKey":"WIgRRhLckQjjRfrvCR1I80RX6SRw4nUz625UW7bOSCc]"},
   {"email":"rspraggs@aegissystems.com","name":"Robert","phoneNo":""},
   {"email":"blandreth@akcode.com","name":"Bill","phoneNo":""},
   {"email":"squeakytree@gmail.com","name":"tree","zingmeKey":"7b5gX5P5StCSar45AvPxkyKleJY.A4vV5rw54Vdbl3M]"},
   {"email":"steve@whoknowsmedia.com","name":"Steve Durham"},
   {"email":"petergspitzer@gmail.com","name":"Peter"},
   {"email":"lspraggs@anonomouskey.com","name":"LDS AKT"}
   ],
   "groups":[
   {"AegisTest":[
   {"email":"1927olds@gmail.com"},
   {"email":"squeakytree@gmail.com"}
   ]}
   ],
   "unknown":[
   ]}`;

   /*
for(var key in errorCodes){
	console.log("1026 key=" + key + " =" + errorCodes[key]);
}
for(var s in servers){
	var sp = servers[s].split(",");
	console.log("1026 key=" + s + " server=" + sp[0] + " port=" + sp[1]);
}

*/