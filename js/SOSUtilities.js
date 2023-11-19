"use strict";
//import base58 from "./SOSMnemonics";

    /**
     * SOS function reference implementation.
     *
     * @namespace
     */
	var ChainPublicKey
	var ChainPrivareKey
    var pingStore = new Map()

var SOSUtilities ={

    sleep: function(ms) {
    return new Promise(resolve =>setTimeout(resolve, ms));
},

addToPingStore: function(key, value){
    if(pingStore.has(key))
        pingStore.delete(key)
    pingStore.set(key,value)
},

getFromPingStore: function(key){
    if(pingStore.has(key))
        return pingStore.get(key)
    else
        return null
},
removeFromPingStore: function(key){
    if(pingStore.has(key))
        pingStore.delete(key)
},

makeU5andK5: function (username, pass) {
    var mkey = setupCrypto
    var cm                 = AKTCM;
    var k5                 = cm.makeK5(username, pass);
    var aesAKT               = new AKTaes();
    aesAKT.setEDC(true);
    aesAKT.initialize(k5);
    var u5          = cm.makeU5(username);
    var up 			= new Array(2);
    up[0] 			= u5;
    up[1] 			= k5;
    console.log("180 u5l=" + u5.length + " k5l=" + k5.length);
    return up;
},




    testBench: function(){
    var ctx = new CTX("SECP256K1")
//
// *****  check various hashing functions
//        
    console.log("31 EGS=" + ctx.ECDH.EGS + " sha=" + ctx.ECP.HASH_TYPE)
    var bitArray    = sjcl.hash.sha256.hash(serPubKey); // ***** bitData is an object
    var pb5khex 	= sjcl.codec.hex.fromBits(bitArray);
    var key	  	    = AKT.fromHex(pb5khex);
    var hash 		= AKT.getBytesFromString(key);
    var hashit = new ctx.HASH256();
    hashit.init();
    var ser = AKT.getBytesFromString(serPubKey)
    hashit.process_array(ser);
    var hash256 = hashit.hash();
    var hash256hex = AKT.HEXFormat(hash256);
    console.log("43 hashsjcl=" + pb5khex);
    console.log("15 hash256 =" + hash256hex);
    var hash256xx		= SOSHash256(serPubKey);
    console.log("46 hash256 =" + hash256xx);

    var garbage = getGarbage(); // *****  returns a 20 byte random string
    var garHex  = AKT.HEXFormat(garbage);
    var uGar = getRandomKey(32); // ***** returns a 32 byte random string
    var uGarHex  = AKT.HEXFormat(uGar);
    console.log("51 garbage=" + garHex);
    console.log("52 random=" + uGarHex);

    var pri         = "abcdefghijklmnopqrstuvwxyz123456";
     //   var tempKey     = "091C4B7E3F9878EDAC54230BF12DB060112FBC0C978727A4E7CC68C225053168";
     //   var priHex      = AKT.HEXFormat(pri);
    var tempKey     = makePrivateKey();
    var pub         = makePublicKey(tempKey);
    console.log("59 pubKey= " + pub);
       
//        signMessage(rng, tempKey, pri, CS, DS);
//
// *****  elliptic curve signing
//
    var CS = [];
    var DS = [];
    signMessage( tempKey, pri, CS, DS);
    var CSHex = AKT.HEXFormat(CS);
    var DSHex = AKT.HEXFormat(DS);
    console.log("78 CS=" + CSHex);
    console.log("79 DS=" + DSHex);
//
// ***** verify the signature with one good and one bad
//
    var ver = verifySign(pub, pri, CS, DS);
    console.log("84 should succeed (0): verify=" + ver);
    ver = verifySign(pub, tempKey, CS, DS); // *****  pub and tempkey are hex strings
    console.log("86 should fail verify=" + ver);
//
// ***** verify using alternate method
    var pubBytes = AKT.fromHex(pub);
    var pubchek = AKT.getBytesFromString(pubBytes);
    var sha = ctx.ECP.HASH_TYPE;
    var M=[];
    M = AKT.getBytesFromString(pri)
	var res = ECCVerifySOS(sha,pubchek,M,CS,DS);
    if (res !=0 )
        console.log("73 ***ECDSA Signature Failed");
    else 
        console.log("75 ECDSA Signature/Verification succeeded "+  "<br>");

    var W0=[];
    var rng=new ctx.RAND();
    var RAW=[];
    var i = 0;
    for (i=0;i<100;i++) 
        RAW[i]=i;
    rng.clean();
    rng.seed(100,RAW);
    var S0Str = AKT.fromHex(tempKey);
    var S0    = AKT.getBytesFromString(S0Str)
    var S0Hex = AKT.HEXFormat(S0);
    console.log("114 private key=" + S0Hex);
    let W0Hex         = makePublicKey(tempKey); // *****  will return 130 hex bytes for public key
    var W0Str = AKT.getStringFromBytes(W0Hex);
    var W0Bytes = AKT.fromHex(W0Str);
    var W0 = AKT.getBytesFromString(W0Bytes); 
    console.log("122 public key for signatures= " + W0Hex);
    rng.clean();
    rng.seed(100,RAW);
    var xx = ECCSignSOS(sha,rng,S0,M,CS,DS); // *****  alternate signing methodology will give same result
    if(xx != 0)
        console.log("125 ***ECDSA Signature Failed");
    else{        
        res = ECCVerifySOS(sha,W0,M,CS,DS); // *****  alternate verification methodology
        CSHex = AKT.HEXFormat(CS);
        DSHex = AKT.HEXFormat(DS);
        console.log("130  CS=" + CSHex);
        console.log("131 DS=" + DSHex);
        if(res != 0)
            console.log("133 ***ECDSA Verification Failed=" + res);
        else 
            console.log("135 ECDSA Signature/Verification succeeded "+  "<br>");
        var ver = verifySign(pub, pri, CS, DS);  // ***** check with simple verify
        console.log("145 verify=" + ver);
        }
        let test58 = "abcdefghijklmnopqrstuvwxyz123456";
    //let test10 = "00abcdefbbbb";
    //let test10 = "453368";
    let test10 = "00000000018446744073709551616";
    let x = this.b58Encode(test10);
    console.log("226 enc=" + x);

//    let x6 = b58.encodeRaw(test10);
//    console.log("229 xRaw=" + x6);

    let x7 = this.b58Decode(x);
    console.log("229 dec=" + x7);   
    },

//    var base58 = {
        ALPHABET: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
        BASE:  new ctx.BIG(58),
        printBinaryBIG: function(B){
            var w = [];
            B.toBytes(w);
            var z = AKT.getStringFromBytes(w);
            var x = AKT.HEXFormat(z);
            console.log(x);
        },        
            b58Encode: function( Input) {
                let ALPHABET_MAP = {};
                this.printBinaryBIG(this.BASE);
                let zeros = 0, i=0;
                let l = Input.length;
                let s = "";
                let k = 0;
                i = 0;
        //        for(var m=0; m<l; m++){
        //            console.log("713 c=" + Input.charCodeAt(m));
        //        }
                while((i < l-1) && (Input.charCodeAt(i) == 0x30)){
    //                console.log("716 i=" + i + " c=" + Input[i]);
                    i++;
                    zeros++;
                }
                let input = AKT.HEXFormat(Input);
    //            console.log( "716 zeros=" + zeros + " input=" + input + " len=" + input.length);
                let j = 0;
        // ***** we need to append zeros so the big number is correct.
                if(l <32){
                    j = 32 -l;
                    for(i=0; i<j; i++){
                        input = "00" + input; // ***** prepend leading zeros
                    }
                }
                
                console.log( "722 l=" + l + " j=" + j + " input=" + input + " len=" + input.length);
                let inHex = AKT.fromHex(input);
                let inBytes = AKT.getBytesFromString(inHex);
                let bi = ctx.BIG.fromBytes( inBytes);
                globalThis.printBinaryBIG(bi);
                let rem = new ctx.BIG(0);
                j = ctx.BIG.comp(bi, this.BASE);
                console.log("737 j=" + j);
                let sx =[];
                while ( bi >= this.BASE)  {
                    rem.copy(bi);
                    this.printBinaryBIG(bi);
                    rem.mod(this.BASE);
                    this.printBinaryBIG(rem);
                    rem.toBytes(sx);
                    //let tx = AKT.getStringFromBytes(sx)
                    let tx = rem.toString();
                 //   console.log("744 tx=" + tx);
                    let ix = parseInt(tx,16);
                    console.log("745 ix=" + ix);
                    let ii = this.ALPHABET.charAt(ix);
                    s += ii;
                    k++;
                    bi.sub(rem).div(this.BASE);
                }
        
        //        i = this.ALPHABET.charAt(bi.intValue());
        //        s += i;
               // bi.toBytes(sx);
               // tx = AKT.getStringFromBytes(sx);
               let tx = bi.toString();
                console.log("721 tx=" + tx);
                let ix = parseInt(tx,16);
                console.log("733 ix=" + ix);
                let ii = this.ALPHABET.charAt(ix);
                s += ii;
        /*
                while (k < 32) {
                        s += this.ALPHABET.charAt(0);
                        k++;
                }
        */        
        //
        // *****  we need to reverse
                j = 0;
                let t = "";
                for(i=0; i<=k; i++){
                    t += s.charAt(k-i);
                }        
                return t.toString();
           
            },
            decodeToBigInteger: function(input){
        
            },
    
        b58Decode: function( input) {

            var k = 0;
            var fromBase = {};
            for(var i=0; i<58; i++){
                fromBase[this.ALPHABET.charAt(i)] = i;
            }
            /*
            console.log("862 fromBase=" + fromBase);
            for (const key in fromBase) {
                if (fromBase.hasOwnProperty(key)) {
                  console.log(`${key}: ${fromBase[key]}`);
                }
              }
    */
    // *****  check for leading zeros
            var l = input.length;
            var zeros = 0;
            var t = "";
            var zeroStop = false;
            var x = new Array();
            var m = 0;
            for(var i = 0; i<l; i++){
                if((input.charAt(i)=="1") && !zeroStop){
                    zeros++;
                
                }else{
                    zeroStop = true;
                    var a = input.charAt(i);
                    x[m] = fromBase[a];
                    t += input.charAt(i);
                    m++;
                }
            }  
            console.log("806 x=" + x);   
            console.log("803 t=" + t);  
            let n = t.length;
            console.log("904 n=" + n + " m=" + m);
            var ix = 0;
            ix = x[0];
          
            let hexString = ix.toString(16);
            let r0 = AKT.getBytesFromString(hexString);
            l = r0.length;
    //        let bi = ctx.BIG.fromBytes( r0);
    
            let bi = new ctx.BIG(ix);
            let b0 = new ctx.BIG(0);
            //       bi.shr(256-l*8);
            console.log("913 l=" + l + " ix=" + ix + " r0=" + r0 + " hex=" + hexString + " x=" + x[0]);
            this.printBinaryBIG(bi);
            for(var i=1; i<n; i++){
                ix = x[i];
                
                hexString = ix.toString(16);
    //            console.log("913 i=" + i + " ix=" + ix + " x=" + x[i]+ " hex=" + hexString);
                let rem = AKT.getBytesFromString(hexString);
                l = rem.length;
    //            let BN = ctx.BIG.fromBytes( rem);
    
                let BN = new ctx.BIG( ix);
     //           BN.shr(256-l*8);
     //           this.printBinaryBIG(BN);
                let b0 = new ctx.BIG(0);
                let M0 = ctx.BIG.smul(bi,this.BASE);
                b0.copy(M0);
             //   b0.imul(58)
                b0.add(BN);
                bi.copy(b0);
//                if(i < n-2){
//                    this.printBinaryBIG(bi);
 //               }
            } 
            this.printBinaryBIG(bi);
            var bx = []
            bi.toBytes(bx);
            var tx = AKT.getStringFromBytes(bx);
            console.log("920 tx=" + tx);

         //   let sx = AKT.fromHex(tx);
            return tx;
        }
    }    


/*
export {
    sleep,
    makeU5andK5,
    signMessage,
    signMessage,
    testBench
}
*/