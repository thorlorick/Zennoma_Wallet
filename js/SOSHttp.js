var useLocal = false
////var local = "172.23.37.74"
//var local = "172.24.112.103"
var local = "192.168.3.208"
var remote = "99.81.131.220"
var chain = 50
var getPubKey = true

function sendHttp(J) {
  var urlBlock = ""
  var urlTrans = ""
  if (useLocal) {
//    urlBlock = 'http://172.20.41.188:8669/blocks/0'
//    urlTrans = "http://172.20.41.188:8669/transactions"
//    urlBlock = 'http://172.26.111.43:8669/blocks/0'
//    urlTrans = "http://172.26.111.43:8669/transactions"
//    urlBlock = 'http://172.30.168.160:8669/blocks/0'
//    urlTrans = "http://172.30.168.160:8669/transactions"
    urlBlock = 'http://' + local + ':8669/blocks/0'
    urlTrans = 'http://' + local + ':8669/transactions'
} else {
//    urlBlock = 'http://207.81.189.31:8669/blocks/0'
//    urlTrans = "http://207.81.189.31:8669/transactions"
    //urlMac 	 = 'http://192.168.0.100:8669/blocks/0'
    //  urlBlock = 'http://vechain206.akcode.com:8669/blocks/0'
    //  urlTrans = "http://vechain206.akcode.com:8669/transactions"
    urlBlock = "http://" + remote + ":8669/blocks/0"
    urlTrans = "http://" + remote + ":8669/transactions"
  }
  
  console.log("22 url=" + urlBlock);
  var LSON;
/*  
  $.ajax({
    type: "GET",
    ContentType: 'application/json',
    url: urlBlock,
    success: function (data) {
       J['chainTag'] = parseInt(data.id.substr(64, 2), 16)
      console.log("29 data=" + data.id);
      console.log('30 ------------', parseInt(data.id.substr(64, 2), 16))
 */
      console.log("38 J=" + JSON.stringify(J));
      if(JSON.stringify(J).includes("GETPUBKEY")){
          LSON = J;
      } else{
          LSON = makeLSON(JSON.stringify(J));
      }

      console.log("40 url=" + urlTrans)
      $.ajax({
        type: "POST",
        url: urlTrans,
        dataType: "text",
        accept: 'application/json',
        ContentType: 'application/json',
        data: LSON,
/*
        //url: urlTrans,
        dataType: "text",
        accept: 'application/json',
        ContentType: 'application/json',
        data: LSON,
*/

//		***** we are going to get back the action, PONG (or ERROR),
//				KPPP (if not error)
//
        success: function (response) {
//			console.log("186 response= " + JSON.stringify(response));
          console.log("53 response= " + response);
          var parts = response.split("|");
          var n = parts.length;
          console.log("56 n=" + n);
          document.getElementById('status').value = parts[0];
//			var akt = response.akt;
//			var retVar = parseReturnVars(akt);
//			var error 			= response.error;
          if (parts[1] === "ERROR") {
            serverError = true;
            processError(error);
            console.log("64 error=" + error);
            document.getElementById("status").value = "65 PPP Error: " + error;
          } else {
            for (i = 0; i < n; i++) {
              var actions = parts[i].split("=")
              console.log("69 action=" + actions[0]);
              switch (actions[0]) {
                case "AKTRequestID":
                  break;
                case "ERROR":
                  break;
                case "PUBKEY":
                  var junk = actions[1].split("{");
                  ChainPublicKey = junk[0];
                  SOSUtilities.addToPingStore("CHAINPUBKEY", junk[0])
                  console.log("79 peer pubkey=" + junk[0]);
                  var pubKey = SOSUtilities.getFromPingStore("CHAINPUBKEY");
                  console.log("81 Node pubkey=" + pubKey);
                  reset();
                  document.getElementById("transaction").style.display = 'table-row';
                  break;
                case "ID":
                  var junk = actions[1].split(":");
                  console.log("186 ID=", junk[1]);
                  document.getElementById('txID').value = junk[1];
                  addToPingStore("txID", junk[1]);
                  reset();
                  document.getElementById("showID").style.display = 'table-row';
                  break;
      
              }
            }
          }
          //reset();
        }
      });
  //  }
 // });
  console.log("101 SOSHttps sending")
}

function sendHttpNew(LSON) {
  var urlBlock = ""
  var urlTrans = ""
  if (useLocal) {
    //   urlBlock = 'http://172.20.41.188:8669/blocks/0'
    //   urlTrans = "http://172.20.41.188:8669/transactions"
//    urlBlock = 'http://172.28.108.107:8669/blocks/0'  // home
//    urlTrans = "http://172.28.108.107:8669/transactions"
//    urlBlock  = 'http://172.26.111.43:8669/blocks/0'
//    urlTrans  = "http://172.26.111.43:8669/transactions"
//    urlBlock = 'http://172.23.37.74:8669/blocks/0'
//    urlTrans = "http://172.23.37.74:8669/transactions"
    urlBlock = 'http://' + local + ':8669/blocks/0'
    urlTrans = 'http://' + local + ':8669/transactions'

  } else {
    //urlBlock = 'http://vechain206.akcode.com:8669/blocks/0'
    //urlTrans = "http://vechain206.akcode.com:8669/transactions"
    urlBlock = "http://" + remote + ":8669/blocks/0"
    urlTrans = "http://" + remote + ":8669/transactions"
  }
  console.log("112 url=" + urlTrans)

//		url: "http://vechain206.akcode.com:8669/transactions",
//		url: "http://localhost:8669/transactions",
//		url: url206,
  $.ajax({
    type: "POST",
    url: urlTrans,
    dataType: "text",
    accept: 'application/json',
    ContentType: 'application/json',
    data: LSON,

//		***** we are going to get back the action, PONG (or ERROR),
//				KPPP (if not error)
//
    success: function (response) {
//			console.log("186 response= " + JSON.stringify(response));
      console.log("130 response= " + response);
      var parts = response.split("|");
      var n = parts.length;
      console.log("133 n=" + n);
      document.getElementById('status').value = parts[0];
//			var akt = response.akt;
//			var retVar = parseReturnVars(akt);
//			var error 			= response.error;
      if (parts[1].localeCompare("ERROR") == 0) {
        serverError = true;
        processError(error);
        console.log("141 error=" + error);
        document.getElementById("status").value = "142 PPP Error: " + error;
      } else {
        for (i = 0; i < n; i++) {
          var actions = parts[i].split("=")
          console.log("146 action=" + actions[0]);
          switch (actions[0]) {
            case "AKTRequestID":
              break;
            case "ERROR":
              break;
            case "PUBKEY":
              var junk = actions[1].split("{");
              console.log('ChainPublicKey: ', ChainPublicKey)
              ChainPublicKey = junk[0];
              SOSUtilities.addToPingStore("CHAINPUBKEY", junk[0])
              console.log("157 pubkey=" + junk[0]);
              var pubKey = SOSUtilities.getFromPingStore("CHAINPUBKEY");
              console.log("159 pubkey=" + pubKey);
              document.getElementById("initial").style.display = 'table-row';
              document.getElementById("start").style.display = 'hidden';
              break;
            case "TX":
              break;
            case "ID":
              var junk = actions[1].split(":");
              var part= junk[1].split('"');
              console.log("186 ID=", part[0]);
              break;

          }
        }
      }
      //reset();
      document.getElementById("initial").style.display = 'table-row';
    }
  });
}


function processErrorX(actions) {
  var error = null;
  for (i = 1; i < actions.length; i++) {					// ****  iterate over all key=value pairs
    var keyvalue = actions[i].split("=");
    switch (keyvalue[0]) {
      case "ERROR":
        console.log("870 ERROR=" + keyvalue[1]);
        addToPingStore("servererror", keyvalue[1], 1);
//		if(error == "536870942")
        if (keyvalue[1].localeCompare("536870942") == 0) {
          document.getElementById("regstatus").value = "email=" + getFromPingStore("email") + " already used";
        }
        break;
      case "ERRORMSG":
        var error = keyvalue[1];
//        var error = decryptText(enc, getFromPingStore("pb5k"));
        console.log("1088 error=" + error);
        break;
      case "AKTAPIID":
        console.log("734 AKTAPIID=" + keyvalue[1]);
        addToPingStore("aktapiid", keyvalue[1], 1);
        var toSwitch = keyvalue[1];
        if (keyvalue[1].includes("!")) {
          var i = keyvalue[1].indexOf("!");
          toSwitch = keyvalue[1].substring(0, i);
        }
        console.log("1128 toSwitch=" + toSwitch);
        switch (toSwitch) {
          case "GR8PPP01":
            pingError(actions);
            break;
          case "reg03":
            regEmailError(actions);
            break;
          case "reg07":
            regError(actions);
            break;
            case "CheckR":
              recError(actions);
              break;
          }
        break;
    }
  }
  return error;
}

function sendTransaction(aktappid) {
  var to = document.getElementById("to").value;
  var from = document.getElementById("from").value;
  var value = document.getElementById("value").value;

  var privateKey = "153dcdd09a9cfd45965f48968b5f66a0b2a5c1ba14f2c93e75bef19abfc4bf21"
  var publicKey = makePublicKey(privateKey);
  from = "0x" + getEthereumAddress(publicKey);
  //console.log('from: ', from)
  var compressed = compressPublicKey(publicKey);
  nowNonce = getNonce();
//    chainTag: 161,
  const Jbody = {
    chainTag: chain,
    expiration: 1000000000,
    gas: 200000,
    nonce: nowNonce,
    blockRef: 0,
    clauses: [{
      to: to,
      value: Number(value),
      data: "0x85a008212eed1282120c9d7ba0c2c26315a4c413ad80df10a07f6adc8ce1d985",
    }],
    // to: to,
    // value: Number(value),
    // data: "0x85a008212eed1282120c9d7ba0c2c26315a4c413ad80df10a07f6adc8ce1d985"
  }
  var body = JSON.stringify(Jbody)
  console.log("249 Jbody=" + Jbody)
  console.log("250 body=" + body)
//    var toHash = to + from + value;

  var hashed = SOSHash256(body); // *****  returned as hex
  console.log("254 hashed=" + hashed);
  console.log("255 publicKey=" + publicKey);
  console.log("256 address=" + from);
  var CS = [];
  var DS = [];
  var res = signMessage(privateKey, body, CS, DS);
  var CSHex = AKT.HEXFormat(CS);
  var DSHex = AKT.HEXFormat(DS);
  console.log("262 CSHex=" + CSHex)
  console.log("263 DSHex=" + DSHex)
  res = verifySign(publicKey, body, CS, DS);
  console.log("265 verify=" + res + " ************************************************");

//  chainTag: 248,

  const J = {
    chainTag: chain,
    expiration: 1000000000,
    gas: 200000,
    nonce: nowNonce,
    blockRef: 0,
    clauses: [{
      to: to,
      value: Number(value),
      data: "0x85a008212eed1282120c9d7ba0c2c26315a4c413ad80df10a07f6adc8ce1d985",
    }],
    compressed: compressed,
    From: from,
    cs: CSHex,
    ds: DSHex,
  }
  var time1 = Date.now();
 // for(var i=0; i<100; i++){
    sendHttp(J);
 // }
}

function makeForHttp(vars, vals, server, port) {
  var toSend = "";
  var msg = "";
  for (i = 0; i < vars.length; i++) {
    msg += "|" + vars[i] + "=" + vals[i];
  }
  var server = "port=" + port + ",server=" + server;
  console.log("159 server=makeForWebSocket");
  console.log("160 server=" + server);
  toSend = server + ",00#";
  toSend = toSend.concat(msg.length).concat("#").concat(msg).concat("|");
  return toSend;

}

function makeLSON(msg) {
  var usingWebSocket = true;
  var test = "test case 1";
  var testKey = "abcdefghijklmnopqrstuvwxyz123456";
  localPrivateKey = makePrivateKey();
  console.log("340 localPrivateKey=" + localPrivateKey);
  var publicKey = makePublicKey(localPrivateKey);
  console.log("342 publicKey=" + publicKey);
  var chainPubKey = SOSUtilities.getFromPingStore("CHAINPUBKEY")
  console.log("344 chainPubKey=" + ChainPublicKey);
  console.log("345 serpublicKey=" + serPubKey);
  var compressed = compressPublicKey(publicKey);
  var iceKey = iceBerg(localPrivateKey, ChainPublicKey);
  console.log("348 iceKey=" + iceKey);
  console.log("349 compressed=" + compressed);
//				console.log("141 msg=" + msg);
//    console.log("67 typeof msg=" + msg);
  var msgEnc = iceBergEncryptText(iceKey, msg);
//    console.log("69 typeof msgEnc=" + typeof(msgEnc));
//    console.log("70 msgEnc=" + msgEnc);
//				var msgDec 		= iceBergDecryptText(iceKey, msgEnc);
  console.log("356 msgDec=" + msg);
  var LSON = compressed + "|LSON=" + msgEnc + "|";
  console.log("358 LSON= " + LSON);
  return LSON;

}

function sendHttpNewX(LSON) {
  var url206 = ""
  var urlTrans = ""
  if (useLocal) {
//    url206   = 'http://172.20.41.188:8669/blocks/0'
//    urlTrans = "http://172.20.41.188:8669/transactions"
//  urlBlock = 'http://172.28.108.107:8669/blocks/0'  // home
 // urlTrans = "http://172.28.108.107:8669/transactions"
 //   url206   = 'http://172.26.111.43:8669/blocks/0'
 //   urlTrans = "http://172.26.111.43:8669/transactions"
//    urlBlock = 'http://172.23.37.74:8669/blocks/0'
//    urlTrans = "http://172.23.37.74:8669/transactions"
    urlBlock = 'http://' + local + ':8669/blocks/0'
    urlTrans = 'http://' + local + ':8669/transactions'

  } else {
    //url206   = 'http://207.81.189.31:8669/blocks/0'
    //urlTrans = "http://207.81.189.31:8669/transactions"
    urlBlock = "http://" + remote + ":8669/blocks/0"
    urlTrans = "http://" + remote + ":8669/transactions"
  }
  console.log("338 url=" + urlTrans)
  $.ajax({
    type: "POST",
//		url: "http://vechain206.akcode.com:8669/transactions",
//		url: "http://localhost:8669/transactions",
    url: urlTrans,
//		url: "http://192.168.2.206:8669/transactions",
//		url: "http://207.81.189.121:8669/transactions", // ***** 207
//     url: "http://localhost:8669/transactions", // ***** 207

    dataType: "text",
    accept: 'application/json',
    ContentType: 'application/json',
    data: LSON,

//		***** we are going to get back the action, PONG (or ERROR),
//				KPPP (if not error)
//
    success: function (response) {
//			console.log("186 response= " + JSON.stringify(response));
      console.log("186 response= " + response);
      var parts = response.split("|");
      var n = parts.length;
      console.log("18 n=" + n);
      document.getElementById('status').value = parts[0];
//			var akt = response.akt;
//			var retVar = parseReturnVars(akt);
//			var error 			= response.error;
      if (parts[1].localeCompare("ERROR") == 0) {
        serverError = true;
        processError(error);
        console.log("194 error=" + error);
        document.getElementById("status").value = "142 PPP Error: " + error;
      } else {
        for (i = 0; i < n; i++) {
          var actions = parts[i].split("=")
          console.log("36 action=" + actions[0]);
          switch (actions[0]) {
            case "AKTRequestID":
              break;
            case "ERROR":
              break;
            case "PUBKEY":
              var junk = actions[1].split("{");
              ChainPublicKey = junk[0];
              console.log('ChainPublicKey: ', ChainPublicKey)
              addToPingStore("CHAINPUBKEY", junk[0])
              console.log("45 pubkey=" + junk[0]);
              var pubKey = getFromPingStore("CHAINPUBKEY");
              console.log("46 pubkey=" + pubKey);
              break;

          }
        }
      }
      reset();
      document.getElementById("transaction").style.display = 'table-row';
    }
  });
}

function getChainPublicKey(aktappid) {
  /*
    var privateKey="153dcdd09a9cfd45965f48968b5f66a0b2a5c1ba14f2c93e75bef19abfc4bf21"
    var publicKey = makePublicKey(privateKey)
    console.log("400 publicKey=" + publicKey)
    var address = getEthereumAddress(publicKey)
  // 0x85b74d1285d97a291d400ea37b22bf74fa10cebd
  console.log("403 address=" + address)
  console.log("404 known  =0x85b74d1285d97a291d400ea37b22bf74fa10cebd")

    var hashed =  getKeccak256("The quick brown fox jumps over the lazy dog")
    console.log("404 hashed=" + hashed)
   */
//	var chainPubKey = getFromPingStore("CHAINPUBKEY");
//	console.log("273 chainPubKey=" + ChainPublicKey);
//	if (ChainPublicKey == "" || ChainPublicKey == null || ChainPublicKey == undefined) {
  console.log("418 nonce =" + getNonce());
  chain = Number(document.getElementById("chain").value);
  remote = document.getElementById("nodeIP").value;
  console.log("447 ip=" + remote + " chain tag=" + chain );
  var toSend = "AKTRequestID=GETPUBKEY";
  console.log("423 toSend=" + toSend);
  sendHttp(toSend);
//	}
//	SOSUtilities.testBench();
}

function getNonce() {
  const start = Date.now();
//  var nonce = start%1000000000;
  var nonce = start % 10000000;
  console.log("428 start=" + start + " nonce=" + nonce);
  //var test = "abcdefghijklmnopqrstuvwxyz123456";
  //var kec  = getKeccak256(test);
  //console.log("436 kec=" + kec);
  return nonce;
}

function loginNot() {
  var username = document.getElementById("username").value;
  var password = document.getElementById("password").value;
  var privateKey = mineCredentialsPB(username, password)
  var publicKey = makePublicKey(privateKey)
  console.log("400 publicKey=" + publicKey)
  var address = getEthereumAddress(publicKey)
  console.log("400 address=" + address)

}