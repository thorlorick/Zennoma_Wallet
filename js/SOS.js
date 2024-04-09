	var ctx = new CTX('SECP256K1');
    var serPubKey  = "04e0e0ca37d6bf7d18309501b44805027707d25dd11d4f408b9319f40a11d516711b4a6a51b67a2a3691224343fb364c76ce37255dcbef1eeed8771778fd5a95c5";
	//var serPubKey  = "0409489c789a2328cac38be22c803a0c7fa994064e4b19002b651c500b53292fa0adcadfca69e625ad299181078774f26d27b229cc08063617ac3faab3d12958dd";
	var localPrivateKey = "";
	var toSend 			= "";
	var ppp = CryptoKey;
	ppp.initialize
	var pingStore = new Map();
	window.onload = function(){
/*		
		var thisVariable = "Hello World!!!";
		console.log("8 SOS " + thisVariable);
		addToPingStore("one", 1);
		addToPingStore("two", 2);
		addToPingStore("one", 3);
		addToPingStore("one", 5);
		console.log("14 one="+getFromPingStore("one")); // ***** should give 5
		console.log("16 two="+getFromPingStore("two")); // ***** should give 2
		var key = "abcdefghijklmnopqrstuvwxyz123456"
		var test1 = AKTBase64.encode(key)
		var test2 = AKTBase64.decode(test1)
		console.log("20 test1=" + test1, " test2=" + test2);
		var PB5KB64 = "py1yNauX04NSLUAey9M[v.UtnFl.wVzJO.QRPi52tnk]"
//		let PB5KB64 = "py1yNauX04NSLUAey9M[v.UtnFl.wVzJO.QRPi52tnk]"

		var test3 = AKTBase64.decode(PB5KB64)
		var testhex = AKT.HEXFormat(test3)
		console.log("24 test3=" + testhex)
		var test4 = AKTBase64.encode(test3)
		console.log("26 test4=" + test4)
		var test5 = AKT.HEXFormat(key);
		console.log("28 test5=" + test5)
		var wordNow = "abandon"
		var i = binarySearch(wordNow)
		var j = binarySearch("zoo")
		var k = binarySearch("zone")
		var l = binarySearch("about")
		console.log("33 i="+i + " j=" + j + " k=" + k, " l=" + l)
		*/
		var username  ="username", password="Password1#";
		var minedpb	  ="3baa1f4ee976ead3b5aa9a16ab4f18a6b8f80a2d1b68b63649fd4858824d231f";
		var mnemonic2 = "desert|extend|squirrel|spray|huge|hawk|stove|fashion|birth|foil|shiver|estate|moon|agree|refuse|home|renew|rather|leg|mouse|market|charge|midnight|volume";
		var regen = getPBFromMnemonic( mnemonic2);
		console.log("41 regen=" + regen);
		var pb					= AKTSha256.fromHex(regen);
		var pbu5   				= AKTSha1.GetHash(pb);		// *****  pbu5 is sha1 to be consistent with u5
		var pbu5B64 			= AKTBase64.encode(pbu5);
		var KA = makeKA(pb, username, password);
		console.log("45 pbu5B64=" + pbu5B64);
		console.log("47 KA=" + KA);
		var pbHex = mineCredentialsPB(username,password);
		console.log("51 phHex=" + pbHex);
		var userSFM  ="SOSRestart", passSFM="S8653@jnm*K!";
		var SFMHex = mineCredentialsPB(userSFM,passSFM);
		console.log("54 SFMHex=" + SFMHex);

		var enc = "3ELMSb7GiD1XItsXwsHlvEwMEcOWTZOa2[IKGLVwZ8q68PjK.c0Owqdu9C2Iui5R"; // *****  mKey encrypted with SFM credentials
		var encB =stringToByteArray(enc);
		var key = getBytesFromHexString(SFMHex);
		var aesAKT               = new AKTaes();
		aesAKT.setEDC(false);
		aesAKT.initialize(key);

		var decrypted = aesAKT.decryptText(encB);
		var decstr 	= AKT.getStringFromBytes(decrypted)
		var decHex = AKT.HEXFormat(decstr);
		console.log("914 AUTH questions=" + decHex);

		var tempKey="091C4B7E3F9878EDAC54230BF12DB060112FBC0C978727A4E7CC68C225053168";
		var temp = getBytesFromHexString(tempKey);
		var mKey            = aesAKT.encryptText(temp);
		console.log("68 mKey=" + mKey);
		var dec = aesAKT.decryptText(mKey);
		var decStr = AKT.getStringFromBytes(dec);
		var decHex = AKT.HEXFormat(decStr);
		console.log(("75 tempkey=" + decHex));
		
	}

function addToPingStore(key,value){
	
	 if(pingStore.has(key)) // true or false
	 	pingStore.delete[key] ;
		pingStore.set(key, value);
}

function getFromPingStore(key){
	return pingStore.get(key);
}

function iceBerg(privHex, pubHex){  // *****  input as hex, public key will be 04xxx...yyyy
	console.log("42 privHex=" + privHex + "<br>");
	var priv = AKT.fromHex(privHex);
	var privBytes = AKT.getBytesFromString(priv);
	var xHex = pubHex.substring(2,66);
	var yHex = pubHex.substring(66, pubHex.lenght);
	var x    = AKT.fromHex(xHex);
	var y	 = AKT.fromHex(yHex);
	var xBytes = AKT.getBytesFromString(x);
	var yBytes = AKT.getBytesFromString(y);
//	console.log("13 xHex=" + xHex + " l=" + xHex.length + "<br>" + typeof(x));
//	console.log("14 yHex=" + yHex + " l=" + yHex.length + "<br>");
	
	var xB = ctx.BIG.fromBytes(xBytes);
	var yB = ctx.BIG.fromBytes(yBytes);
	var xBO = [];
	var yBO = [];
	xB.toBytes(xBO);
	yB.toBytes(yBO);
//	console.log("23 xBO= 0x"+ctx.ECDH.bytestostring(xBO)+ "<br>");
//	console.log("24 yBO= 0x"+ctx.ECDH.bytestostring(yBO)+ "<br>");
	
	var xss = [];
	xB.toBytes(xss);
	var P = new ctx.ECP();
	P.setxy(xB,yB);
	var Ps= [];
	P.toBytes(Ps, false);
//	console.log("32 ice public key= 0x"+ctx.ECDH.bytestostring(Ps)+ "<br>");
	var pBig = ctx.BIG.fromBytes(privBytes);
    var WP = P.mul(pBig);
    var W = [];
    WP.toBytes(W,false); 
    var P = AKT.getStringFromBytes(W);
    var publicKey = AKT.HEXFormat(P);
//	console.log("38 gar public key= 0x" + ctx.ECDH.bytestostring(W)+ "<br>");
	
	var seed = publicKey.substring(2, publicKey.length);
//	console.log("39 gar public key= 0x" + seed+ "<br>");
//	var bitArray = sjcl.hash.sha256.hash(seed); // ***** bitData is an object
//    var keyHex	 = sjcl.codec.hex.fromBits(bitArray);

    var keyHex	 = SOSHash256(seed);
    var keyBytes = AKTSha256.fromHex(keyHex);
    var keyB64	 = AKTBase64.encode(keyBytes);
	return keyHex;
}

function iceBergEncryptText(keyHex, data){
//	var data = AKT.fromHex(dataHex);
	var key = AKT.fromHex(keyHex);
    var aesAKT          = new AKTaes();
    aesAKT.setEDC(true);
    aesAKT.initialize(key);
    var enc = aesAKT.encryptText(data);
    return enc;
}

function iceBergDecryptText(keyHex, data){
	var key = AKT.fromHex(keyHex);
    var aesAKT          = new AKTaes();
    aesAKT.setEDC(true);
    aesAKT.initialize(key);
    var dec = aesAKT.decryptText(data);
//    var decHex = AKT.HEXFormat(dec);
    return dec;
}

function makePrivateKey(){
	var r  = new ctx.BIG(0);
    r.rcopy(ctx.ROM_CURVE.CURVE_Order);
	var priv = getRandomKey(32);
	var privBytes = AKT.getBytesFromString(priv);
	var Xf = ctx.BIG.fromBytes(privBytes);
    var sx = [];
    Xf.mod(r);	// *****  this will make sure public key is valid
    Xf.toBytes(sx);
    var P = AKT.getStringFromBytes(sx);
    var privateKey = AKT.HEXFormat(P);
	return privateKey;
	
}

function makePublicKey(privateKey){		// *****  private key is hex String
	var ctx = new CTX('SECP256K1');
	var G = ctx.ECP.generator();
	var r  = new ctx.BIG(0);
    r.rcopy(ctx.ROM_CURVE.CURVE_Order);
	var X = AKT.fromHex(privateKey);
	var privBytes = AKT.getBytesFromString(X);
	var Xf = ctx.BIG.fromBytes(privBytes);
    var sx = [];
    Xf.mod(r);
    Xf.toBytes(sx);
//	console.log("128 sx= 0x"+ctx.ECDH.bytestostring(sx)+ "<br>");
    var Kf = G.mul(Xf);
    var W = [];
    Kf.toBytes(W,false); 
    var WStr = AKT.getStringFromBytes(W);
    var publicKey = AKT.HEXFormat(WStr);
	return publicKey;
}

function compressPublicKey(pubHex){			// ***** pubHex of the form 04hex
	var xHex = pubHex.substring(2,66);
	var yHex = pubHex.substring(66, pubHex.lenght);
	var x    = AKT.fromHex(xHex);
	var y	 = AKT.fromHex(yHex);
	var xBytes = AKT.getBytesFromString(x);
	var yBytes = AKT.getBytesFromString(y);
	var ctx = new CTX('SECP256K1');
	var xB = ctx.BIG.fromBytes(xBytes);
	var yB = ctx.BIG.fromBytes(yBytes);
	var xBO = [];
	var yBO = [];
	xB.toBytes(xBO);
	yB.toBytes(yBO);
//	console.log("66 xBO= 0x"+ctx.ECDH.bytestostring(xBO)+ "<br>");
//	console.log("67 yBO= 0x"+ctx.ECDH.bytestostring(yBO)+ "<br>");
	
	var xss = [];
	xB.toBytes(xss);
	var P = new ctx.ECP();
	P.setxy(xB,yB);
	var Ps= [];
	P.toBytes(Ps, true);  // *****  this will output the public key in compressed format
	var str = AKT.getStringFromBytes(Ps);
	var hexstr = AKT.HEXFormat(str);
	return hexstr;
}

function makeAnonEmail(email){
	var emaill = email.toLowerCase();
//	var bitArray = sjcl.hash.sha256.hash(emaill); // ***** bitData is an object
//    var keyHex	 = sjcl.codec.hex.fromBits(bitArray);
	var keyHex	 = SOSHash256(emaill);
    var keyBytes = AKTSha256.fromHex(keyHex);
    var keyB64	 = AKTBase64.encode(keyBytes);
    var anonEmail = keyB64 + "@akt.com";
    return anonEmail;
}

function mineCredentialsPB( u,  p){
	var pbHex = "";
	var cm                 = AKTCM;
	var k5                 = cm.makeK5(u, p);
	var u5                 = cm.makeU5(u);
	var u5B64              = AKTBase64.encode(u5);
	var k5B64              = AKTBase64.encode(k5); 
//	var testing 			 = "abcdefghijklmnopqrstuvwxyz123456";
//	var testHex			 = "aaabacbd05ffba5632af";
	console.log("152 u=" + u + " p=" + p + " U5=" + u5B64 + " K5=" + k5B64);
	var seed = [];
	for(let i=0; i<40; i++)
		seed.push(0x00);
//	console.log("154 types u, u5, seed=" + typeof(u) + " " + typeof(u5) + " " + typeof(seed) + " ");
	for(let i=0; i<20; i++){
        seed[i] 	= u5.charCodeAt(i);
        seed[i+20] 	= k5.charCodeAt(i);
    }
	  console.log("222 length=" + seed.length);

	  var SEED = AKT.getStringFromBytes(seed);
	  var SEEDHex = AKT.HEXFormat(SEED);
	  console.log("224 length=" + SEEDHex.length + " seedHex=" + SEEDHex);


	  let test3 = u5 +k5;
//
// *****  sjcl hash failed on one 32 byte random string on Nov. 25, 2023
//			switched to the Miracl hash256.js
//
/*
	  var t3Array  = sjcl.hash.sha256.hash(test3); // ***** bitData is an object
	  var t3hex 	= sjcl.codec.hex.fromBits(t3Array);
      var t3Hex = AKT.getStringFromBytes(t3hex);
      console.log("227 test hash=" + t3Hex);

	  var seedStr = AKT.getStringFromBytes(seed);
	  var sosHash = SOSHash256(seedStr);
	  console.log("241 sosHash=" + sosHash);

	  var sosHash = SOSHash256(seed);
	  console.log("244 sosHash=" + sosHash);
	  var hash = AKT.fromHex(sosHash);
*/

//        BIG x = BIG.fromBytes(hash);

	var hashHex = SOSHash256(seed);		// ***** hex string
	var hashxx = AKT.fromHex(hashHex);  // **** returned as string
    hash 		= AKT.getBytesFromString(hashxx);
	var x = ctx.BIG.fromBytes(hash);
    var count = 0;
    var start = [];
    x.toBytes(start);
	var stStr = AKT.getStringFromBytes(start);
	var stHex = AKT.HEXFormat(stStr);
	console.log("307 start=" + stHex);
  
	var done = false;
	var startHex = "";
	var hashHex  = "";
	var hashed	 = "";
	while(!done){
//            if(hash[0] == -82){
	var hashStart = hashHex.substring(0,2);
	//			if(count < 10) console.log(" 200 hashStart=" + hashStart);
			  if(	(hashStart.localeCompare("AE") == 0) || (hashStart.localeCompare("ae") == 0)) {
				  done = true;
				  pbHex = startHex;
			  } else{
				  if(count++ > 1000)
					  done = true;
				  else {
					  x.inc(1);
					  x.toBytes(start);
					  var START 		= AKT.getStringFromBytes(start);
					  startHex 		= AKT.HEXFormat(START);
					  hashHex 		= SOSHash256(start);
					  hashed	  		= AKT.fromHex(hashHex);
					  hash 			= AKT.getBytesFromString(hashed);
							 
					//  console.log("328 hash=" + hashHex);
					//  console.log("329 start=" + startHex);
				  }
			  }
		  }  // ***** while !done
		console.log("269 startHex=", startHex);
        console.log("270 count=" + count);
        if(count >=1000)
            return null;
        return pbHex;
    }

	function SOSHash256(toHash){ 
		var ctx = new CTX("SECP256K1")
        var hashit = new ctx.HASH256();
 //       hashit.init();
		var ser;
		if(typeof(toHash) == "string"){
//			console.log("356 processing string");
           ser = AKT.getBytesFromString(toHash)
		}
		else{
			var temp = AKT.getStringFromBytes(toHash)
			ser = AKT.getBytesFromString(temp);
//			console.log("356 processing bytes");
 		}
        hashit.process_array(ser);
        var hash256 = hashit.hash();
        var hash256hex = AKT.HEXFormat(hash256)
		return hash256hex
	}

/* IEEE ECDSA Signature, C and D are signature on F using private key S */
function signMessage (privateKey, message, C, D) {
			var ctx = new CTX("SECP256K1")
			var egs = ctx.ECDH.EGS;
			var efs = ctx.ECDH.EFS;
			var sha = ctx.ECP.HASH_TYPE;
			console.log("395 efs=" + efs + " egs=" + egs)
			var T = [],
				i, r, s, f, c, d, u, vx, w,
				G, V, B, S;
				var F =[];
				F = AKT.getBytesFromString(message)
			//B = ctx.HMAC.GPhashit(ctx.HMAC.MC_SHA2, sha, this.EGS, 0, F, -1, null);
			console.log("276 message=" + message + "||")
			BS = SOSHash256(message); // *****  this will come back as a hex string
			BB = AKT.fromHex(BS)
			B = AKT.getBytesFromString(BB);
			G = ctx.ECP.generator();
		//	BHex =  AKT.HEXFormat(BS);
			console.log("282 BHex      =" + BS);
			r = new ctx.BIG(0);
			r.rcopy(ctx.ROM_CURVE.CURVE_Order);
			console.log("285 privateKey=" + privateKey)
			var S = AKT.fromHex(privateKey);
			var SB = [];
			SB = AKT.getBytesFromString(S);
			console.log("289 S type=" + typeof(S) + " SB type=" + typeof(SB)  + " B type=" + typeof(B));
			var SHex = AKT.HEXFormat(S);
			console.log("291 sHex      =" + SHex);
			s = ctx.BIG.fromBytes(SB); // *****  private key
			f = ctx.BIG.fromBytes(B); // *****  hash of message
			var X =[];
			s.toBytes(X);
			var H =[];
			f.toBytes(H);
			XHex = AKT.HEXFormat(X);
			HHex = AKT.HEXFormat(H);
			console.log("300 XHex=" + XHex)
			console.log("301 HHex=" + HHex)
			c = new ctx.BIG(0);
			d = new ctx.BIG(0);
			V = new ctx.ECP();
			var count = 0;
			do {
				count++;
				//u = ctx.BIG.randomnum(r, RNG);
				//w = ctx.BIG.randomnum(r, RNG); /* IMPORTANT - side channel masking to protect invmodp() */
				var uGar = getRandomKey(32);
				u = ctx.BIG.fromBytes(AKT.getBytesFromString(uGar))
				printBinaryBIG(u);
				//var wGar = getGarbage();
				var wGar = getRandomKey(32);
				w = ctx.BIG.fromBytes(AKT.getBytesFromString(wGar))
				printBinaryBIG(w);
				V.copy(G);
				V = V.clmul(u,r);
				vx = V.getX();
				c.copy(vx);
				c.mod(r);
				if (c.iszilch()) {
					continue;
				}
				u = ctx.BIG.modmul(u, w, r);
				u.invmodp(r);
				d = ctx.BIG.modmul(s, c, r);
//				printBinaryBIG(u);
//				printBinaryBIG(d);
//				d = ctx.BIG.modadd(d, f, r);
                d.add(f);
//				printBinaryBIG(f);
				d = ctx.BIG.modmul(d, w, r);
//				printBinaryBIG(d);
				d = ctx.BIG.modmul(u, d, r);
//				printBinaryBIG(d);
			} while (d.iszilch());
			console.log("283 EGS=" + egs + " count=" + count)
			c.toBytes(T);
			for (i = 0; i < egs; i++) {
				C[i] = T[i];
			}
			d.toBytes(T);
			for (i = 0; i < egs; i++) {
				D[i] = T[i];
			}
			console.log("284 C=" + C)
	
			return 0;
		}
	
/* IEEE1363 ECDSA Signature Verification. Signature C and D on message is verified using publicKey */
function verifySign ( publicKey, message, C, D) {
		var ctx = new CTX("SECP256K1")
		var sha = ctx.ECP.HASH_TYPE;
		var res = 0;
		
		var B = [],
				r, f, c, d, h2,
				G, WP, P, W;
	
		var F =[];
		F = AKT.getBytesFromString(message)
//			B = ctx.HMAC.GPhashit(ctx.HMAC.MC_SHA2, sha, this.EGS, 0, F, -1, null);
			BS = SOSHash256(message); // *****  this will come back as a hex string
			console.log("365 hash=" + BS);
			BB = AKT.fromHex(BS)
			B = AKT.getBytesFromString(BB);
			pub = publicKey.substring( 2, publicKey.length);
			console.log("310 pub=" + pub);
			pubB = AKT.getBytesFromString(publicKey)
//			pubB = AKT.getBytesFromString(pub)

			W = AKT.fromHex(pubB);
			G = ctx.ECP.generator();
			r = new ctx.BIG(0);
			r.rcopy(ctx.ROM_CURVE.CURVE_Order);
			c = ctx.BIG.fromBytes(C);
			
			printBinaryBIG(c);
			d = ctx.BIG.fromBytes(D);
			printBinaryBIG(d);
			f = ctx.BIG.fromBytes(B);
			printBinaryBIG(f);
	
			if (c.iszilch() || ctx.BIG.comp(c, r) >= 0 || d.iszilch() || ctx.BIG.comp(d, r) >= 0) {
				res = -1;
			}
	
			if (res === 0) {
				d.invmodp(r);
				f = ctx.BIG.modmul(f, d, r);
				h2 = ctx.BIG.modmul(c, d, r);

				var xHex = publicKey.substring(2,66);
				var yHex = publicKey.substring(66, publicKey.length);
				var x    = AKT.fromHex(xHex);
				var y	 = AKT.fromHex(yHex);
				var xBytes = AKT.getBytesFromString(x);
				var yBytes = AKT.getBytesFromString(y);
				
				var xB = ctx.BIG.fromBytes(xBytes);
				var yB = ctx.BIG.fromBytes(yBytes);
				var xBO = [];
				var yBO = [];
				xB.toBytes(xBO);
				yB.toBytes(yBO);
				
				var xss = [];
				xB.toBytes(xss);
				var WP = new ctx.ECP();
				WP.setxy(xB,yB);

				var Ps= [];
				WP.toBytes(Ps, false);
				var psHex = AKT.HEXFormat(Ps);
				console.log("333 wp=" + psHex + " ---------------------------------");

				if (WP.is_infinity()) {
					res = -2;
				} else {
					P = new ctx.ECP();

					P.copy(WP);
					P = P.mul2(h2, G, f);
	
					if (P.is_infinity()) {
						res = -3;
					} else {
						d = P.getX();
						d.mod(r);
						if (ctx.BIG.comp(d, c) !== 0) {
							res = -4;
						}
					}
				}
			}
	
			return res;
		}
	
function ECCSignSOS(sha, RNG, S, F, C, D) {
			var ctx = new CTX("SECP256K1")
			var egs = ctx.ECDH.EGS;
			var efs = ctx.ECDH.EFS;
			console.log("425 efs=" + efs)
			console.log("3426 F=" + F)
            var T = [],
                i, r, s, f, c, d, u, vx, w,
                G, V, B;

            B = ctx.HMAC.GPhashit(ctx.HMAC.MC_SHA2, sha, ctx.BIG.MODBYTES, 0, F, -1, null);

            G = ctx.ECP.generator();

            r = new ctx.BIG(0);
            r.rcopy(ctx.ROM_CURVE.CURVE_Order);

            s = ctx.BIG.fromBytes(S);
            f = ctx.BIG.fromBytes(B);
			var X =[];
			s.toBytes(X);
			var H =[];
			f.toBytes(H);
			XHex = AKT.HEXFormat(X);
			HHex = AKT.HEXFormat(H);
			console.log("420 XHex=" + XHex)
			console.log("421 HHex=" + HHex)

            c = new ctx.BIG(0);
            d = new ctx.BIG(0);
            V = new ctx.ECP();

            do {
                u = ctx.BIG.randomnum(r, RNG);
                w = ctx.BIG.randomnum(r, RNG); /* side channel masking */
//				printBinaryBIG(u);
//				printBinaryBIG(w);
                V.copy(G);
                V = V.mul(u);
                vx = V.getX();
                c.copy(vx);
                c.mod(r);
                if (c.iszilch()) {
                    continue;
                }
                u = ctx.BIG.modmul(u, w, r);
                u.invmodp(r);
                d = ctx.BIG.modmul(s, c, r);
//				printBinaryBIG(u);
//				printBinaryBIG(d);
                d.add(f);
//				printBinaryBIG(f);
                d = ctx.BIG.modmul(d, w, r);
//				printBinaryBIG(d);
                d = ctx.BIG.modmul(u, d, r);
//				printBinaryBIG(d);
            } while (d.iszilch());

            c.toBytes(T);
            for (i = 0; i < efs; i++) {
                C[i] = T[i];
            }
            d.toBytes(T);
            for (i = 0; i < efs; i++) {
                D[i] = T[i];
            }

            return 0;
        }

function  ECCVerifySOS (sha, W, F, C, D) {
			var ctx = new CTX("SECP256K1")
            var B = [],
                res = 0,
                r, f, c, d, h2,
                G, WP, P;

            B = ctx.HMAC.GPhashit(ctx.HMAC.MC_SHA2, sha, ctx.BIG.MODBYTES, 0, F, -1, null);

            G = ctx.ECP.generator();

            r = new ctx.BIG(0);
            r.rcopy(ctx.ROM_CURVE.CURVE_Order);

            c = ctx.BIG.fromBytes(C);
            d = ctx.BIG.fromBytes(D);
            f = ctx.BIG.fromBytes(B);

            if (c.iszilch() || ctx.BIG.comp(c, r) >= 0 || d.iszilch() || ctx.BIG.comp(d, r) >= 0) {
                res = -1;
            }

            if (res === 0) {
                d.invmodp(r);
                f = ctx.BIG.modmul(f, d, r);
                h2 = ctx.BIG.modmul(c, d, r);

                WP = ctx.ECP.fromBytes(W);
                if (WP.is_infinity()) {
                    res = -2;
                } else {
                    P = new ctx.ECP();

                    P.copy(WP);
                    P = P.mul2(h2, G, f);

                    if (P.is_infinity()) {
                        res = -3;
                    } else {
                        d = P.getX();
                        d.mod(r);
                        if (ctx.BIG.comp(d, c) !== 0) {
                            res = -4;
                        }
                    }
                }
            }

            return res;
        }

function getGarbage(){
	var ctx = new CTX("SECP256K1")
	var prng = AKTPRNG;
	var R = [];
	var i = Date.now();
	console.log("554 time=" + i);
	var s = new ctx.BIG(i);
	var bUserSeed = [];
	s.toBytes(bUserSeed);
	printBinaryBIG(s);
	prng.initialize();

	prng.SetGeneratorSeedBytes(bUserSeed);
	R = prng.GetRandomString();
	var toSend = AKT.getStringFromBytes(R);
	return toSend;
}
function getBytesFromHexString(hexStrIn){
	var ret = [];
	var str = AKT.fromHex(hexStrIn);
	ret 	= AKT.getBytesFromString(str);
	return ret;
}
function getKeccak256(message) {
	var hash = keccak256.create();
	var hashHex = AKT.HEXFormat(hash)
	console.log("590 toHash=" + hashHex)
	hash.update(message);
	var hashed = hash.hex();
	console.log("594 hashed=" + hashed)
	return hashed;
  }
  //
  // *****  send public key uncompressed as 04+x+y (130 hex bytes)
  function getEthereumAddress(publicKey){  
	var public = publicKey.substring(2,130)  // *****  strip off the leading 0x04
	var pub = getBytesFromHexString(public)  // *****  convert to ascii
	var hashed = getKeccak256(pub)			 // *****  hash returned as hex
//	console.log("598 hashed="+hashed)
	var address =  hashed.substring( 24, 64) // *****  address is last 40 hex bytes
	return address
  }
  function printBinaryBIG(B){
	var w = [];
	B.toBytes(w);
	var z = AKT.getStringFromBytes(w);
	var x = AKT.HEXFormat(z);
	console.log(x);
  }       
