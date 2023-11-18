"use strict";
 import AKT from "./AKT.js";
 import CTX from './ctx.js';
 import sjcl from './AKTsjcl.js'

 var ctx = new CTX('SECP256K1');
    var  SHA256 = 32;
    var  SHA384 = 48;
    var  SHA512 = 64;
    var EFS     = 32;
    var EGS     = 32;

 var SOSMne = {    
    getMnemonicWord:  function(index) {
        return(words[index]);
    },

    //
    // *****  mnemonic generation starts here
    generateMnemonicFromPB: function( pbHex){
                let ret = "";
                let bLen = 0, k=0,n, numWords = 0;
                let l = pbHex.length;
                let mnemonicSeed = pbHex;
                if(l != 64 && l != 66){
                    return null;
                }
                let isTaken = false;
                let seed = "";
                let seedLength=0;
                let chek = 0;
                for(let i=0; i<5; i++){  // *****  outer loop to determine number of words to return
                    n = 24-3*(4 -i);
                    numWords = n;
                    if(n < 24){
                        seedLength = 8*n/3 + 2;
                        seed = pbHex.substring(0, seedLength);
                        chek = pbHex.substring(seedLength  );
                        console.log("86 length=" + seedLength + " n=" + n + " seed=" + seed);
        //                BIG PB = new BIG(0);
                        var PB = new ctx.BIG(0);
                        //                byte[] seedpb      = LIB.GetBytesFromString(seed);
                        let seedpb      = AKT.fromHex(seed);
        //                System.out.println("1357 AKTS chek=" + chek);
        //                System.out.println("1358 AKTS seed=" + seed);
        
                        let hashPart = pbHex.substring(0, seedLength - 2 );  // ***** fixed May 31
         //               BIG chekB = fromBytesLen(hashPart);
                        let chekB = ctx.BIG.fromBytes(seedpb);
                        chekB.shl(256-32*n/3);
                        let toHash = [];
                        chekB.toBytes(toHash);
                        let toStr = AKT.getStringFromBytes(toHash);
        //                let toStr  =  LIB.GetStringFromBytes(toHash);
                        let toHex	= AKT.HEXFormat(toStr);
        //                System.out.println("1367 AKTS tohash=" + toHex);
        
        
                        //let seedHash        = SHA2.AKTsha256(toHash);
                        //let hashStr  = AKT.getStringFromBytes(seedHash);
                        //let hashHex	= AKT.HEXFormat(hashStr);
        
                        let hashed = sjcl.hash.sha256.hash(seedpb); // ***** bitData is an object
                        let hashHex	 = sjcl.codec.hex.fromBits(hashed);
                        let seedHash = AKT.fromHex(hashHex);
        
        
        
                        //                System.out.println("1373 AKTS hash=" + hashHex);
        
                        let pbStr	= AKT.getStringFromBytes(seedHash);
        
                        let fillLength  = 64-seedLength;
                        let pbFill    = pbHex.substring(seedLength);
                        let fill      = hashHex.substring(0,fillLength);
        
                        let x = (pbFill.localeCompare(fill) == 0);
                        let pbFillHex	= AKT.HEXFormat(pbFill);
         //               System.out.println("1376 AKTS pbFill=" + pbFill);
                        let fillHex	= AKT.HEXFormat(fill);
        //                System.out.println("1378 AKTS fill  =" + fill);
        
        //                System.out.println("1167 AKTS compare=" + x);
                        if(x ){
                            mnemonicSeed = pbHex.substring(0, seedLength);
                            isTaken = true;
                            i = 5;
                            break;
                        }
                    } else { // *****  24 words
                        if(pbHex.length < 66) {
                            //let seedpb      = AKT.hexStringToByteArray(pbHex);
                            let seedpb     = AKT.fromHex(pbHex)
                            //let seedHash  = SHA2.AKTsha256(seedpb); // **** hash for checksum
                            //let hexHash  = AKT.HEXFormat(LIB.GetStringFromBytes(seedHash));
        
                            let bitArray = sjcl.hash.sha256.hash(seedpb); // ***** bitData is an object
                            let hexHash	 = sjcl.codec.hex.fromBits(bitArray);
                            let seedHash = AKT.fromHex(hexHash);
                        
        
        //                    System.out.println("1391 hash="+hexHash);
                            let checkSum = hexHash.substring(0, 2) ; // ***** add 2 bytes then shift to fix
        //                    System.out.println("1394 checksum=" + checkSum);
                            mnemonicSeed = pbHex + checkSum ; // ***** add the checksum here
                        }
        
                    }
                } // end of for loop
        //        System.out.println("1179 AKTS mnemonicSeed=" + mnemonicSeed);
                let mnemonic = SOSMne.createSafeMoonMnemonicBIG(mnemonicSeed);
                l = mnemonic.length;
                for(let i=0; i<l; i++)
                    ret += mnemonic[i] + "|";
                console.log("152 mnemonic=" + ret);
                return ret;
    },    

    createSafeMoonMnemonicBIG: function( seed){
        let numCheck = 0, confirm =0;
        numCheck = (seed.length -2)/8;     // ***** incoming is hex bytes
        confirm  = ((seed.length -2)/8)*8; // ***** check for even multiple of 8
        const mnemonic = [];
        console.log("15 numCheck=" + numCheck + " confirm=" + confirm +" seed.length=" + seed.length);
        let k = 0;
        if(confirm != (seed.length-2)){
            return null;
        }else{
            k = ((seed.length-2)*4 +numCheck)/11; // *****  K goes to 0 not 1
            for(var i=0; i<k; i++){
                mnemonic.push("");
            }
        }
        
        console.log("25 k=" + k);
        if( k > 21) {       // ***** for 24 words, need to take 2 steps in BIG
            var left  = seed.substring(0, 44);  // *****  split seed into left and right
            var right = seed.substring(44);
            k = SOSMne.createBIGWordList(right,  k, mnemonic,  numCheck); // ***** process right first
            k = SOSMne.createBIGWordList(left,   k, mnemonic,  numCheck);  // ***** then add in left

        } else {            // ***** if seed is less than 24 words can do in 1 step
            createBIGWordList(seed,  k, mnemonic,  numCheck);
        }
        return mnemonic;
    },

    createBIGWordList: function( seed,  k, menomonic, numCheck){
        var j = (64 - seed.length)/2;
        var num = seed.length*8/22;
        console.log("46 k=" + k + " numchek=" + numCheck + " num=" + num + " seed=" + seed)
        if(j >0) {
            var sb = "";
            for (var i = 0; i < j; i++)
                sb +="00";
            seed = sb + seed;       // ***** we do this because BIG expects 32 bytes
        }
        console.log("53 seed=" + seed);
 //       var seedB = hexStringToByteArray(seed);
        var seedB = AKT.fromHex(seed);
//        mnemonicBIG = BIG.fromBytes(seedB);
        var seedBb = AKT.getBytesFromString(seedB);
        var mnemonicBIG = ctx.BIG.fromBytes(seedBb);
 //       SOSMne.printBinaryBIG(mnemonicBIG);
        mnemonicBIG.shr(8-numCheck);    // ***** drop off the extra bits we do not need
 //       SOSMne.printBinaryBIG(mnemonicBIG);
//        while(mnemonicBIG.nbits() > 11){
        for(var i=0; i<num; i++){
 //           let index = mnemonicBIG.lastbits(11);
 //           console.log("64 index=" + index);
            menomonic[--k] = SOSMne.getMnemonicWord(mnemonicBIG.lastbits(11));
            mnemonicBIG.shr(11);
 //           SOSMne.printBinaryBIG(mnemonicBIG);
            
//            System.out.print(k+":" + menomonic[k] + " ");
        }
//        menomonic[--k] = SOSMne.getMnemonicWord(mnemonicBIG.lastbits(11));
//        System.out.println(k+":" + menomonic[k] + " ");
        return k;
    },


    printBinaryBIG: function(B){
        var w = [];
        B.toBytes(w);
        var z = AKT.getStringFromBytes(w);
        var x = AKT.HEXFormat(z);
        console.log(x);
    },

    getPBFromMnemonic: function(mnemonic){
//      System.out.println("\n1203 AKTS getPBFromMnemonicx");
//        System.out.println("\n1240 AKTS Mnemonic=" + mnemonic);
        //       String[] mne = mnemonic.split("|");
        mnemonic = mnemonic.replace(" ", "|");
        const mne = mnemonic.split("|");
// let text = "How are you doing today?";
//const myArray = text.split(" ");
//let word = myArray[1];      
        let l = mne.length -1;
        let isValid = false;
//      DBIG pbD = new DBIG(0);
        let pb = new ctx.BIG(0);
        let end24 = new ctx.BIG(0);
        let pbNow    = [];
//      console.log("201 l=" + l + " mne=");
        let finalHex= "";
        for(let i=0; i<l; i++){
            let index = this.binarySearch(mne[i]) ;  // ***** get the word index
 //         console.log(mne[i] + "=" + index + " ");
           // let mStr = Integer.toHexString(index);
            var mStr = Number(index).toString(16);

            let M = new ctx.BIG(index);     // *****  make a big integer
            if(i <23){ // *****  cannot store last on for 24 words{
                pb =  pb.plus(new ctx.BIG(M.lastbits(11))); // ****
 //               SOSMne.printBinaryBIG(pb);

            }else{
                end24 = end24.plus(new ctx.BIG(M.lastbits(11))); // ****
 //               SOSMne.printBinaryBIG(end24);
            }
            pb.toBytes(pbNow);
            if(i <l-1) {
                if(i != 22)
                    pb.shl(11);
            }
        }

        if(l > 21){
            let regen = [];
            let checkSum = [];
            let po = [];
            pb.shl(3);
            pb.toBytes(regen);
            let final24 = [];
            let last = new ctx.BIG(0);
            let hold = new ctx.BIG(0);
            hold.add(end24);
            hold.shr(8);
            let holdBytes = [];
            hold.toBytes(holdBytes);
            let yyyB = AKT.getStringFromBytes(holdBytes);
            let yyy  = AKT.HEXFormat(yyyB)
 //           console.log("1243 hold=" + yyy);
            pb.add(hold);  // *****  pb should now be complete
            pb.toBytes(holdBytes);
            yyyB = AKT.getStringFromBytes(holdBytes);
            yyy  = AKT.HEXFormat(yyyB)
 //           console.log("1246 hold=" + yyy);
            last =  last.plus(new ctx.BIG(end24.lastbits(8))); // ****
            last.shl(248);
            last.toBytes(checkSum);
            let checkStr = AKT.getStringFromBytes(checkSum);
            let checkHex = AKT.HEXFormat(checkStr);
 //           console.log("1296 chek=" + checkHex);
            let sumChek  = checkHex.substring(0,2);
            let i = 0;
            pb.toBytes(regen);  // ***** must update to add last bits
            final24 = regen;
//                let regenS = AKT.getStringFromBytes(final24);
//                let regenHex = AKT.HEXFormat(regenS);
 //               console.log("1299 final24=" + regenHex);

            let atest = AKT.getStringFromBytes(final24);
//            let bitArray = sjcl.hash.sha256.hash( AKT.getStringFromBytes(final24)); // ***** bitData is an object
            let bitArray = sjcl.hash.sha256.hash( atest); // ***** bitData is an object
            let hexHash	 = sjcl.codec.hex.fromBits(bitArray);
            let seedHash = AKT.fromHex(hexHash);
            console.log("1303 hash="+hexHash);

//            let aHex  = AKT.HEXFormat(atest);
            bitArray = sjcl.hash.sha256.hash( atest); // ***** bitData is an object
            hexHash	 = sjcl.codec.hex.fromBits(bitArray);
            console.log("276 hash="+hexHash);
            console.log("277 atest="+atest + " l=" + atest.length);
            console.log("278 final="+final24);

            let b = AKT.getBytesFromString(atest);
            console.log("1304 b=" + b);
            let testBytes  = this.hashit(32, atest, 0, null, 0);
            let testStr   = AKT.getStringFromBytes(testBytes)
            let testHex     =AKT.HEXFormat(testStr);
            console.log("280 testHex=" + testHex)

            let sumBytes  = [];
            let hashChek = hexHash.substring(0, 2) ; // ***** add 2 bytes then shift to fix
            console.log("270 checksum=" + sumChek + " hashChek=" + hashChek );
            isValid = sumChek.localeCompare(hashChek) == 0;
             if(isValid){
//          final24[i] = checkSum[31];  // ***** should not need this May 29
//*****  we can check the validity of the words here
            let finalStr = AKT.getStringFromBytes(final24);
            finalHex = AKT.HEXFormat(finalStr);
//          String check = byteArrayToHexString(checkSum);
//          System.out.println("1256 AKTS checksum=" + check);
            }else {
                console.log("281 AKTS invalid mnemonic=" + mnemonic);
                finalHex = "0000000000000000000000000000000000000000000000000000000000000000";
            }
        }else {
//          System.out.println("");
            let checkint = pb.lastbits(l / 3);
            let checksum = new ctx.BIG(checkint);
            let sum = [];
            checksum.shl(248);
            checksum.toBytes(sum);
            let checkStr  = AKT.getStringFromBytes(sum);
            let checkHash = AKT.HEXFormat(checkStr)
//            System.out.println("\n1329 AKTS checkHash=" + checkHash);

            let chek = new ctx.BIG(0);
            chek.add(pb);           // ***** chek should be a copy of pb
            chek.shr( l / 3);            // *****  remomves the checksum from the BIG Integer
            chek.shl(256-32*l/3);			// ***** puts pb where it should be at postition 0
            let regen = [];
            chek.toBytes(regen);                  // we can now hash this for checking
            let hashing = 4*l/3;
            let toHash = [];
            for(let i=0; i<hashing; i++)
                toHash.push = regen[i];
            let regenB = AKT.getStringFromBytes(toHash);
            let regenS = AKT.HEXFormat(regenB);
//            System.out.println("\n736 AKTS toHash=" + regenS);
            //let pbHash = SHA2.AKTsha256(toHash);
           //let hashS = byteArrayToHexString(pbHash);

           bitArray = sjcl.hash.sha256.hash(AKT.getStringFromBytes(toHash)); // ***** bitData is an object
           let hashS	 = sjcl.codec.hex.fromBits(bitArray);
           //let seedHash = AKT.fromHex(hexHash);


           //            System.out.println("\n738 AKTS hashS=" + hashS);
            let hashHexBytes  = AKT.getBytesFromString(hashS);
            let checkSumBytes = AKT.getBytesFromString(checkHash);



            let hashStr = AKT.getStringFromBytes(hashHexBytes);
            let chekStr = AKT.getStringFromBytes(checkSumBytes);
//            System.out.println("\n739 AKTS hashS=" + hashStr);
//            System.out.println("\n740 AKTS check=" + chekStr);
            isValid = true; // *****  do this to allow non valid 12 words
            if(l == 12){
                if(hashHexBytes[0] == checkSumBytes[1])
                    isValid = true;
            }
//            System.out.println("1223 isValid=" + isValid);
//            System.out.println(("1224 AKTS l=" + l + " shl=" + ((64 - 8 * l / 3) * 4 -8)));
            let pbFinal = [];
            if(isValid) {
                pb.shl(l/3); // ***** make BIG into correct byte length
                pb.shl((64 - 8 * l / 3) * 4 - 8); // ***** now shift left to make room for fill
                //byte[] fillHash = SHA2.AKTsha256(regen);

                bitArray = sjcl.hash.sha256.hash(regen); // ***** bitData is an object
                let hashS	 = sjcl.codec.hex.fromBits(bitArray);
                let fillHash  = AKT.fromHex(hashS);
                pb.toBytes(regen);
                let fillHashB = AKT.getStringFromBytes(fillHash);
                let fillHashS = AKT.HEXFormat(fillHashB)
//          regenS = byteArrayToHexString(regen);
//          System.out.println("1232 AKTS fillHash=" + fillHashS);
                let n = 0, j = 0, k = 0;
                k = (32 - 4 * (8 - l / 3)) + 1;    // ***** number of pb bytes
                n = 32 - k;            // ***** number of fill bytes
//          System.out.println("AKTSU 663 k=" + k + " n=" + n);
                for (let i = 0; i < k; i++)
                    pbFinal.push( regen[i]);
                for (let i = 0; i < n; i++)
                    pbFinal.push( fillHash[i]);
            }else{
                console.log("1362 AKTS invalid mnemonic=" + mnemonic);
                finalHex = "0000000000000000000000000000000000000000000000000000000000000000";

            }
            finalStr = AKT.getStringFromBytes(pbFinal);
            finalHex = AKT.HEXFormat(finalStr);
          console.log("363 l=" + j + " finalPB=" + finalHex);
        }
        return finalHex;
    },
            /* Convert Integer to n-byte array */
            inttobytes: function(n, len) {
                var b = [],
                    i;
    
                for (i = 0; i < len; i++) {
                    b[i] = 0;
                }
    
                i = len;
                while (n > 0 && i > 0) {
                    i--;
                    b[i] = (n & 0xff);
                    n = Math.floor(n / 256);
                }
    
                return b;
            },
    
    setToNumber: function(nIn){
        let n = 0;
        if(typeof(shaIn) != Number)
            n = Number(nIn);
        else
            n = nIn;
        return n;
    },

    setToByteArray: function(BIn){
        let B = [];
//        console.log("409 BIn=" + typeof(BIn));
        if (BIn && BIn.byteLength !== undefined) {
 
            B = AKT.getBytesFromString(BIn);
 //           console.log("409 B=" + B);
        } else
            B = BIn;
        return B;
    },

    binarySearch: function( wordIn){
 //       console.log("369 wordin=" + wordIn)
        let top = 0, bottom = 0, index=0, current = 0;
        let match = false;
        bottom = 0;
        top = words.length ;  // ***** changed 20230310
        while(!match){
            current = (top + bottom)/2;
            let toCheck = words[current-1];
            let l = toCheck.localeCompare(String(wordIn));
            if(l == 0){
                match = true;
                return current-1;
            }else if(l > 0){
                if((top - bottom)<2){
                    match = true;
                    return current -1;
                }
                top = current;
            }else{
                if((top - bottom)<2){
                    match = true;
//                    return current + 1;
                    return current ;   // ***** changed 20230310
                }
                bottom = current;
            }
        }
        current = (top + bottom)/2;
        return index;
    },

    PBKDF2: function(shaIn, PassIn, SaltIn, rep, olen) {
        let sha = 0;
        if(typeof(shaIn) != Number)
            sha = Number(shaIn);
        else
            sha = shaIn;
//        let PassX = this.setToByteArray(PassIn)
//        let SaltX = this.setToByteArray(SaltIn)
 //       console.log("460 S=" + SaltX + " Pass=" + PassX);
        let Pass = AKT.getBytesFromString(PassIn)
        let Salt = AKT.getBytesFromString(SaltIn)
//        console.log("454 lengths=" + Salt.length + " " + Pass.length);
//        console.log("460 S=" + Salt + " Pass=" + Pass);
        var F = new Array(sha),
            U = [],
            S = [],
            K = [],
            opt = 0,
            i, j, k, d, N, key;

        d = Math.floor(olen / sha);

        if (olen % sha !== 0) {
            d++;
        }

        opt = 0;

        for (i = 1; i <= d; i++) {
            for (j = 0; j < Salt.length; j++) {
                S[j] = SaltIn.charCodeAt(j);
            }

            N = this.inttobytes(i, 4);

            for (j = 0; j < 4; j++) {
                S[Salt.length + j] = N[j];
            }
//            console.log("480 S=" + S + " Pass=" + Pass);
            let Str = AKT.getStringFromBytes(S);
            let Passtr = AKT.getStringFromBytes(Pass);
            this.HMAC(sha, Str, Passtr, F);
//            console.log("482 F=" + F);
            for (j = 0; j < sha; j++) {
                U[j] = F[j];
            }

            for (j = 2; j <= rep; j++) {
                this.HMAC(sha, U, PassIn, U);
                for (k = 0; k < sha; k++) {
                    F[k] ^= U[k];
                }
            }

            for (j = 0; j < sha; j++) {
                K[opt++] = F[j];
            }
        }

        key = [];
        for (i = 0; i < olen; i++) {
            key[i] = K[i];
        }

        return key;
    },


    HMAC: function(shaIn, K, M, tag) {
//        let K = this.setToByteArray(KIn);
 //       let M = this.setToByteArray(MIn);
 //       let K = AKT.getBytesFromString(KIn);
 //       let M = AKT.getBytesFromString(MIn);
       let sha = Number(shaIn);
//        console.log("511 KIn=" + KIn);
//        console.log("512 M  =" + M );
        /* Input is from an octet m        *
         * olen is requested output length in bytes. k is the key  *
         * The output is the calculated tag */
        var olen = tag.length,
            B = [],
            b = 64;
             

        if (sha > 32) {
            b = 128;
        }

        var K0S = "";

        if (olen < 4) {
            return 0;
        }
/*
        for (i = 0; i < b; i++) {
            K0.push(0x0);
        }
*/        
//        console.log("533 K=" + K);
        let Kstr = [];
        let i = 0, j = 0;
        if (K.length > b) {
            Kstr = AKT.getStringFromBytes(K);
            B = this.hashit(sha, Kstr, 0, null, 0);
            for (i = 0; i < sha; i++) {
//                K0.push(B[i]); ;
                K0S += B[i];
            }
        } else {
            Kstr = AKT.getStringFromBytes(K);
//            console.log("563 Kstr=" + Kstr);
            for (i = 0; i < K.length; i++) {
//                K0[i] = Kstr[i];
                K0S += Kstr[i]; 
//                console.log("566 i=" + i + " k0=" + K0[i] + " Kstr=" + Kstr[i]);
            }
        }
        for (j = i; j < b; j++) {
            K0S += "\x00";
        }
        let BHex = AKT.HEXFormat(K0S);
//        console.log("293 K0=" + BHex);
        let K0 = AKT.getBytesFromString(K0S);
        for (i = 0; i < b; i++) {
            K0[i] ^= 0x36;
        }
        let BStr = AKT.getStringFromBytes(K0);
        BHex = AKT.HEXFormat(BStr);
//        console.log("300 K0=" + BHex);

        let K0str = AKT.getStringFromBytes(K0);
        let Mstr  = AKT.getStringFromBytes(M);
//        console.log("588 M=" + Mstr);

        B = this.hashit(sha, K0str, 0, Mstr, 0);
        BStr = AKT.getStringFromBytes(B);
        BHex = AKT.HEXFormat(BStr);
 //       console.log("298 B=" + BHex);
        for (i = 0; i < b; i++) {
            K0[i] ^= 0x6a;
        }
        K0str = AKT.getStringFromBytes(K0);
        let A = this.hashit(sha,K0str, 0, null, 0);
        BStr = AKT.getStringFromBytes(A);
        BHex = AKT.HEXFormat(BStr);
//        console.log("311 A=" + BHex);


        let Bstr  = AKT.getStringFromBytes(B);
        A = this.hashit(sha,Mstr, 0, null, 0);
        BStr = AKT.getStringFromBytes(A);
        BHex = AKT.HEXFormat(BStr);
 //       console.log("314 A=" + BHex);


        B = this.hashit(sha, K0str, 0, Bstr, olen);

        for (i = 0; i < olen; i++) {
            tag[i] = B[i];
        }

        return 1;
    },

    hashit: function(shaIn, A, nIn, B, pad) {
            let sha = 0;

            if(typeof(shaIn) != Number)
                sha = Number(shaIn);
            else
                sha = shaIn;
            let n   = Number(nIn);
//            console.log("475 Ain=" + AIn);
 //           let A = AKT.getBytesFromString(AIn);
 //           let B = AKT.getBytesFromString(BIn);
//            console.log("551 typeof B=" + typeof(B));
            var R = [],
                H, W, i;
 //           console.log("573 sha=" + sha + " sha512=" + SHA512);
 //           console.log("574 A=" + A);
            if ((sha-SHA256) == 0) {
                H = new ctx.HASH256();
 //               console.log("519 H=" + H.test);
            } else if ((sha-SHA384) == 0) {
                H = new ctx.HASH384();
            } else if ((sha-SHA512) == 0) {
                H = new ctx.HASH512();
            }
 //           console.log("583 H=" + H.test);
             H.init();
            if (n > 0) {
                H.process_num(n);
            }
//            console.log("530 B=" + B);
            let toHash = [];


            if (A != null) {
                toHash = AKT.getStringFromBytes(A);
                for(let i=0; i<toHash.length; i++){
                    H.process(toHash.charCodeAt(i));
                }
            }

            if (B != null) {
                toHash = AKT.getStringFromBytes(B);
                for(let i=0; i<toHash.length; i++){
                    H.process(toHash.charCodeAt(i));
                }
            }
            R = H.hash();

            if (R.length == 0) {
                return null;
            }

            if (pad == 0) {
                return R;
            }

            W = [];

            if (sha >= pad) {
                for (i = 0; i < pad; i++) {
                    W[i] = R[i];
                }
            } else {
                for (i = 0; i < sha; i++) {
                    W[i + pad - sha] = R[i];
                }

                for (i = 0; i < pad - sha; i++) {
                    W[i] = 0;
                }
            }

            return W;
        }

 /*
 
 */
    };

var base58 = {
    ALPHABET: "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
    BASE:  new ctx.BIG(58),
    
        encode: function( Input) {
            let ALPHABET_MAP = {};
            SOSMne.printBinaryBIG(this.BASE);
            let zeros = 0, i=0;
            let l = Input.length;
            let s = "";
            let k = 0;
            i = 0;
    //        for(var m=0; m<l; m++){
    //            console.log("713 c=" + Input.charCodeAt(m));
    //        }
            while((i < l-1) && (Input.charCodeAt(i) == 0x30)){
    //            console.log("716 i=" + i + " c=" + Input[i]);
                i++;
                zeros++;
            }
            let input = AKT.HEXFormat(Input);
            console.log( "716 zeros=" + zeros + " input=" + input + " len=" + input.length);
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
            SOSMne.printBinaryBIG(bi);
            let rem = new ctx.BIG(0);
            j = ctx.BIG.comp(bi, this.BASE);
     //       console.log("737 j=" + j);
            while ( bi >= this.BASE)  {
                rem.copy(bi);
                SOSMne.printBinaryBIG(bi);
                rem.mod(this.BASE);
                SOSMne.printBinaryBIG(rem);
                let sx = rem.toString();
    //            console.log("744 sx=" + sx);
                let ix = parseInt(sx,16);
    //            console.log("745 ix=" + ix);
                let ii = this.ALPHABET.charAt(ix);
                s += ii;
                k++;
                bi.sub(rem).div(this.BASE);
    //        if(k >64) exit(-9);
            }
    
    //        i = this.ALPHABET.charAt(bi.intValue());
    //        s += i;
            let sx = bi.toString();
            console.log("721 sx=" + sx);
            let ix = parseInt(sx,16);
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

    decode: function( input) {
const person = {
  firstName: "John",
  lastName: "Doe",
  age: 30
};

for (const key in person) {
    if (person.hasOwnProperty(key)) {
      console.log(`${key}: ${person[key]}`);
    }
  }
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
 //       console.log("913 l=" + l + " ix=" + ix + " r0=" + r0 + " hex=" + hexString + " x=" + x[0]);
        SOSMne.printBinaryBIG(bi);
        for(var i=1; i<n; i++){
            ix = x[i];
            
            hexString = ix.toString(16);
//            console.log("913 i=" + i + " ix=" + ix + " x=" + x[i]+ " hex=" + hexString);
            let rem = AKT.getBytesFromString(hexString);
            l = rem.length;
//            let BN = ctx.BIG.fromBytes( rem);

            let BN = new ctx.BIG( ix);
 //           BN.shr(256-l*8);
 //           SOSMne.printBinaryBIG(BN);
            b0.copy(bi);
            b0.imul(58).add(BN);
            bi.copy(b0);
            if(i < n-2){
                SOSMne.printBinaryBIG(bi);
            }
        } 
        SOSMne.printBinaryBIG(bi);
        let tx = bi.toString();
        console.log("920 tx=" + tx);
        let sx = AKT.fromHex(tx);
        return sx;
    },

    decodeToBigInteger: function(input){

    },

    encodeRaw: function(buffer){
        var  ALPHABET, ALPHABET_MAP, Base58, i;
        ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
        //        Base58 = (typeof module !== "undefined" && module !== null ? module.exports : void 0) || (window.Base58 = {});
        ALPHABET_MAP = {};
        i = 0;
        while (i < this.ALPHABET.length) {
          ALPHABET_MAP[this.ALPHABET.charAt(i)] = i;
          i++;
        }
        var carry, digits, j;
        if (buffer.length === 0) {
          return "";
        }
        i = void 0;
        j = void 0;
        digits = [0];
        i = 0;
        while (i < buffer.length) {
          j = 0;
          while (j < digits.length) {
            digits[j] <<= 8;
            j++;
          }
          digits[0] += buffer[i];
          carry = 0;
          j = 0;
          while (j < digits.length) {
            digits[j] += carry;
            carry = (digits[j] / 58) | 0;
            digits[j] %= 58;
            ++j;
          }
          while (carry) {
            digits.push(carry % 58);
            carry = (carry / 58) | 0;
          }
          i++;
        }
        i = 0;
        while (buffer[i] === 0 && i < buffer.length - 1) {
          digits.push(0);
          i++;
        }
        return digits.reverse().map(function(digit) {
          return ALPHABET[digit];
        }).join("");
          
    },
    
    decodeRaw: function(string){
        var  ALPHABET, ALPHABET_MAP, Base58, i;
        ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz",
        ALPHABET_MAP = {};
        i = 0;
        while (i < this.ALPHABET.length) {
          ALPHABET_MAP[this.ALPHABET.charAt(i)] = i;
          i++;
        }
        var bytes, c, carry, j;
        if (string.length === 0) {
          return new (typeof Uint8Array !== "undefined" && Uint8Array !== null ? Uint8Array : Buffer)(0);
        }
        i = void 0;
        j = void 0;
        bytes = [0];
        i = 0;
        while (i < string.length) {
          c = string[i];
          if (!(c in ALPHABET_MAP)) {
            throw "Base58.decode received unacceptable input. Character '" + c + "' is not in the Base58 alphabet.";
          }
          j = 0;
          while (j < bytes.length) {
            bytes[j] *= 58;
            j++;
          }
          bytes[0] += ALPHABET_MAP[c];
          carry = 0;
          j = 0;
          while (j < bytes.length) {
            bytes[j] += carry;
            carry = bytes[j] >> 8;
            bytes[j] &= 0xff;
            ++j;
          }
          while (carry) {
            bytes.push(carry & 0xff);
            carry >>= 8;
          }
          i++;
        }
        i = 0;
        while (string[i] === "1" && i < string.length - 1) {
          bytes.push(0);
          i++;
        }
        return new (typeof Uint8Array !== "undefined" && Uint8Array !== null ? Uint8Array : Buffer)(bytes.reverse());
    
    }


    /*
(function() {
  var ALPHABET, ALPHABET_MAP, Base58, i;

  Base58 = (typeof module !== "undefined" && module !== null ? module.exports : void 0) || (window.Base58 = {});

  ALPHABET = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

  ALPHABET_MAP = {};

  i = 0;

  while (i < ALPHABET.length) {
    ALPHABET_MAP[ALPHABET.charAt(i)] = i;
    i++;
  }

  Base58.encode = function(buffer) {
    var carry, digits, j;
    if (buffer.length === 0) {
      return "";
    }
    i = void 0;
    j = void 0;
    digits = [0];
    i = 0;
    while (i < buffer.length) {
      j = 0;
      while (j < digits.length) {
        digits[j] <<= 8;
        j++;
      }
      digits[0] += buffer[i];
      carry = 0;
      j = 0;
      while (j < digits.length) {
        digits[j] += carry;
        carry = (digits[j] / 58) | 0;
        digits[j] %= 58;
        ++j;
      }
      while (carry) {
        digits.push(carry % 58);
        carry = (carry / 58) | 0;
      }
      i++;
    }
    i = 0;
    while (buffer[i] === 0 && i < buffer.length - 1) {
      digits.push(0);
      i++;
    }
    return digits.reverse().map(function(digit) {
      return ALPHABET[digit];
    }).join("");
  };

  Base58.decode = function(string) {
    var bytes, c, carry, j;
    if (string.length === 0) {
      return new (typeof Uint8Array !== "undefined" && Uint8Array !== null ? Uint8Array : Buffer)(0);
    }
    i = void 0;
    j = void 0;
    bytes = [0];
    i = 0;
    while (i < string.length) {
      c = string[i];
      if (!(c in ALPHABET_MAP)) {
        throw "Base58.decode received unacceptable input. Character '" + c + "' is not in the Base58 alphabet.";
      }
      j = 0;
      while (j < bytes.length) {
        bytes[j] *= 58;
        j++;
      }
      bytes[0] += ALPHABET_MAP[c];
      carry = 0;
      j = 0;
      while (j < bytes.length) {
        bytes[j] += carry;
        carry = bytes[j] >> 8;
        bytes[j] &= 0xff;
        ++j;
      }
      while (carry) {
        bytes.push(carry & 0xff);
        carry >>= 8;
      }
      i++;
    }
    i = 0;
    while (string[i] === "1" && i < string.length - 1) {
      bytes.push(0);
      i++;
    }
    return new (typeof Uint8Array !== "undefined" && Uint8Array !== null ? Uint8Array : Buffer)(bytes.reverse());
  };

}).call(this);
    */
} ;  

        let words = ["abandon","ability","able","about","above","absent","absorb","abstract","absurd","abuse"
         ,"access","accident","account","accuse","achieve","acid","acoustic","acquire","across","act"
         ,"action","actor","actress","actual","adapt","add","addict","address","adjust","admit"
         ,"adult","advance","advice","aerobic","affair","afford","afraid","again","age","agent"
         ,"agree","ahead","aim","air","airport","aisle","alarm","album","alcohol","alert"
         ,"alien","all","alley","allow","almost","alone","alpha","already","also","alter"
         ,"always","amateur","amazing","among","amount","amused","analyst","anchor","ancient","anger"
         ,"angle","angry","animal","ankle","announce","annual","another","answer","antenna","antique"
         ,"anxiety","any","apart","apology","appear","apple","approve","april","arch","arctic"
         ,"area","arena","argue","arm","armed","armor","army","around","arrange","arrest"
         ,"arrive","arrow","art","artefact","artist","artwork","ask","aspect","assault","asset"
         ,"assist","assume","asthma","athlete","atom","attack","attend","attitude","attract","auction"
         ,"audit","august","aunt","author","auto","autumn","average","avocado","avoid","awake"
         ,"aware","away","awesome","awful","awkward","axis","baby","bachelor","bacon","badge"
         ,"bag","balance","balcony","ball","bamboo","banana","banner","bar","barely","bargain"
         ,"barrel","base","basic","basket","battle","beach","bean","beauty","because","become"
         ,"beef","before","begin","behave","behind","believe","below","belt","bench","benefit"
         ,"best","betray","better","between","beyond","bicycle","bid","bike","bind","biology"
         ,"bird","birth","bitter","black","blade","blame","blanket","blast","bleak","bless"
         ,"blind","blood","blossom","blouse","blue","blur","blush","board","boat","body"
         ,"boil","bomb","bone","bonus","book","boost","border","boring","borrow","boss"
         ,"bottom","bounce","box","boy","bracket","brain","brand","brass","brave","bread"
         ,"breeze","brick","bridge","brief","bright","bring","brisk","broccoli","broken","bronze"
         ,"broom","brother","brown","brush","bubble","buddy","budget","buffalo","build","bulb"
         ,"bulk","bullet","bundle","bunker","burden","burger","burst","bus","business","busy"
         ,"butter","buyer","buzz","cabbage","cabin","cable","cactus","cage","cake","call"
         ,"calm","camera","camp","can","canal","cancel","candy","cannon","canoe","canvas"
         ,"canyon","capable","capital","captain","car","carbon","card","cargo","carpet","carry"
         ,"cart","case","cash","casino","castle","casual","cat","catalog","catch","category"
         ,"cattle","caught","cause","caution","cave","ceiling","celery","cement","census","century"
         ,"cereal","certain","chair","chalk","champion","change","chaos","chapter","charge","chase"
         ,"chat","cheap","check","cheese","chef","cherry","chest","chicken","chief","child"
         ,"chimney","choice","choose","chronic","chuckle","chunk","churn","cigar","cinnamon","circle"
         ,"citizen","city","civil","claim","clap","clarify","claw","clay","clean","clerk"
         ,"clever","click","client","cliff","climb","clinic","clip","clock","clog","close"
         ,"cloth","cloud","clown","club","clump","cluster","clutch","coach","coast","coconut"
         ,"code","coffee","coil","coin","collect","color","column","combine","come","comfort"
         ,"comic","common","company","concert","conduct","confirm","congress","connect","consider","control"
         ,"convince","cook","cool","copper","copy","coral","core","corn","correct","cost"
         ,"cotton","couch","country","couple","course","cousin","cover","coyote","crack","cradle"
         ,"craft","cram","crane","crash","crater","crawl","crazy","cream","credit","creek"
         ,"crew","cricket","crime","crisp","critic","crop","cross","crouch","crowd","crucial"
         ,"cruel","cruise","crumble","crunch","crush","cry","crystal","cube","culture","cup"
         ,"cupboard","curious","current","curtain","curve","cushion","custom","cute","cycle","dad"
         ,"damage","damp","dance","danger","daring","dash","daughter","dawn","day","deal"
         ,"debate","debris","decade","december","decide","decline","decorate","decrease","deer","defense"
         ,"define","defy","degree","delay","deliver","demand","demise","denial","dentist","deny"
         ,"depart","depend","deposit","depth","deputy","derive","describe","desert","design","desk"
         ,"despair","destroy","detail","detect","develop","device","devote","diagram","dial","diamond"
         ,"diary","dice","diesel","diet","differ","digital","dignity","dilemma","dinner","dinosaur"
         ,"direct","dirt","disagree","discover","disease","dish","dismiss","disorder","display","distance"
         ,"divert","divide","divorce","dizzy","doctor","document","dog","doll","dolphin","domain"
         ,"donate","donkey","donor","door","dose","double","dove","draft","dragon","drama"
         ,"drastic","draw","dream","dress","drift","drill","drink","drip","drive","drop"
         ,"drum","dry","duck","dumb","dune","during","dust","dutch","duty","dwarf"
         ,"dynamic","eager","eagle","early","earn","earth","easily","east","easy","echo"
         ,"ecology","economy","edge","edit","educate","effort","egg","eight","either","elbow"
         ,"elder","electric","elegant","element","elephant","elevator","elite","else","embark","embody"
         ,"embrace","emerge","emotion","employ","empower","empty","enable","enact","end","endless"
         ,"endorse","enemy","energy","enforce","engage","engine","enhance","enjoy","enlist","enough"
         ,"enrich","enroll","ensure","enter","entire","entry","envelope","episode","equal","equip"
         ,"era","erase","erode","erosion","error","erupt","escape","essay","essence","estate"
         ,"eternal","ethics","evidence","evil","evoke","evolve","exact","example","excess","exchange"
         ,"excite","exclude","excuse","execute","exercise","exhaust","exhibit","exile","exist","exit"
         ,"exotic","expand","expect","expire","explain","expose","express","extend","extra","eye"
         ,"eyebrow","fabric","face","faculty","fade","faint","faith","fall","false","fame"
         ,"family","famous","fan","fancy","fantasy","farm","fashion","fat","fatal","father"
         ,"fatigue","fault","favorite","feature","february","federal","fee","feed","feel","female"
         ,"fence","festival","fetch","fever","few","fiber","fiction","field","figure","file"
         ,"film","filter","final","find","fine","finger","finish","fire","firm","first"
         ,"fiscal","fish","fit","fitness","fix","flag","flame","flash","flat","flavor"
         ,"flee","flight","flip","float","flock","floor","flower","fluid","flush","fly"
         ,"foam","focus","fog","foil","fold","follow","food","foot","force","forest"
         ,"forget","fork","fortune","forum","forward","fossil","foster","found","fox","fragile"
         ,"frame","frequent","fresh","friend","fringe","frog","front","frost","frown","frozen"
         ,"fruit","fuel","fun","funny","furnace","fury","future","gadget","gain","galaxy"
         ,"gallery","game","gap","garage","garbage","garden","garlic","garment","gas","gasp"
         ,"gate","gather","gauge","gaze","general","genius","genre","gentle","genuine","gesture"
         ,"ghost","giant","gift","giggle","ginger","giraffe","girl","give","glad","glance"
         ,"glare","glass","glide","glimpse","globe","gloom","glory","glove","glow","glue"
         ,"goat","goddess","gold","good","goose","gorilla","gospel","gossip","govern","gown"
         ,"grab","grace","grain","grant","grape","grass","gravity","great","green","grid"
         ,"grief","grit","grocery","group","grow","grunt","guard","guess","guide","guilt"
         ,"guitar","gun","gym","habit","hair","half","hammer","hamster","hand","happy"
         ,"harbor","hard","harsh","harvest","hat","have","hawk","hazard","head","health"
         ,"heart","heavy","hedgehog","height","hello","helmet","help","hen","hero","hidden"
         ,"high","hill","hint","hip","hire","history","hobby","hockey","hold","hole"
         ,"holiday","hollow","home","honey","hood","hope","horn","horror","horse","hospital"
         ,"host","hotel","hour","hover","hub","huge","human","humble","humor","hundred"
         ,"hungry","hunt","hurdle","hurry","hurt","husband","hybrid","ice","icon","idea"
         ,"identify","idle","ignore","ill","illegal","illness","image","imitate","immense","immune"
         ,"impact","impose","improve","impulse","inch","include","income","increase","index","indicate"
         ,"indoor","industry","infant","inflict","inform","inhale","inherit","initial","inject","injury"
         ,"inmate","inner","innocent","input","inquiry","insane","insect","inside","inspire","install"
         ,"intact","interest","into","invest","invite","involve","iron","island","isolate","issue"
         ,"item","ivory","jacket","jaguar","jar","jazz","jealous","jeans","jelly","jewel"
         ,"job","join","joke","journey","joy","judge","juice","jump","jungle","junior"
         ,"junk","just","kangaroo","keen","keep","ketchup","key","kick","kid","kidney"
         ,"kind","kingdom","kiss","kit","kitchen","kite","kitten","kiwi","knee","knife"
         ,"knock","know","lab","label","labor","ladder","lady","lake","lamp","language"
         ,"laptop","large","later","latin","laugh","laundry","lava","law","lawn","lawsuit"
         ,"layer","lazy","leader","leaf","learn","leave","lecture","left","leg","legal"
         ,"legend","leisure","lemon","lend","length","lens","leopard","lesson","letter","level"
         ,"liar","liberty","library","license","life","lift","light","like","limb","limit"
         ,"link","lion","liquid","list","little","live","lizard","load","loan","lobster"
         ,"local","lock","logic","lonely","long","loop","lottery","loud","lounge","love"
         ,"loyal","lucky","luggage","lumber","lunar","lunch","luxury","lyrics","machine","mad"
         ,"magic","magnet","maid","mail","main","major","make","mammal","man","manage"
         ,"mandate","mango","mansion","manual","maple","marble","march","margin","marine","market"
         ,"marriage","mask","mass","master","match","material","math","matrix","matter","maximum"
         ,"maze","meadow","mean","measure","meat","mechanic","medal","media","melody","melt"
         ,"member","memory","mention","menu","mercy","merge","merit","merry","mesh","message"
         ,"metal","method","middle","midnight","milk","million","mimic","mind","minimum","minor"
         ,"minute","miracle","mirror","misery","miss","mistake","mix","mixed","mixture","mobile"
         ,"model","modify","mom","moment","monitor","monkey","monster","month","moon","moral"
         ,"more","morning","mosquito","mother","motion","motor","mountain","mouse","move","movie"
         ,"much","muffin","mule","multiply","muscle","museum","mushroom","music","must","mutual"
         ,"myself","mystery","myth","naive","name","napkin","narrow","nasty","nation","nature"
         ,"near","neck","need","negative","neglect","neither","nephew","nerve","nest","net"
         ,"network","neutral","never","news","next","nice","night","noble","noise","nominee"
         ,"noodle","normal","north","nose","notable","note","nothing","notice","novel","now"
         ,"nuclear","number","nurse","nut","oak","obey","object","oblige","obscure","observe"
         ,"obtain","obvious","occur","ocean","october","odor","off","offer","office","often"
         ,"oil","okay","old","olive","olympic","omit","once","one","onion","online"
         ,"only","open","opera","opinion","oppose","option","orange","orbit","orchard","order"
         ,"ordinary","organ","orient","original","orphan","ostrich","other","outdoor","outer","output"
         ,"outside","oval","oven","over","own","owner","oxygen","oyster","ozone","pact"
         ,"paddle","page","pair","palace","palm","panda","panel","panic","panther","paper"
         ,"parade","parent","park","parrot","party","pass","patch","path","patient","patrol"
         ,"pattern","pause","pave","payment","peace","peanut","pear","peasant","pelican","pen"
         ,"penalty","pencil","people","pepper","perfect","permit","person","pet","phone","photo"
         ,"phrase","physical","piano","picnic","picture","piece","pig","pigeon","pill","pilot"
         ,"pink","pioneer","pipe","pistol","pitch","pizza","place","planet","plastic","plate"
         ,"play","please","pledge","pluck","plug","plunge","poem","poet","point","polar"
         ,"pole","police","pond","pony","pool","popular","portion","position","possible","post"
         ,"potato","pottery","poverty","powder","power","practice","praise","predict","prefer","prepare"
         ,"present","pretty","prevent","price","pride","primary","print","priority","prison","private"
         ,"prize","problem","process","produce","profit","program","project","promote","proof","property"
         ,"prosper","protect","proud","provide","public","pudding","pull","pulp","pulse","pumpkin"
         ,"punch","pupil","puppy","purchase","purity","purpose","purse","push","put","puzzle"
         ,"pyramid","quality","quantum","quarter","question","quick","quit","quiz","quote","rabbit"
         ,"raccoon","race","rack","radar","radio","rail","rain","raise","rally","ramp"
         ,"ranch","random","range","rapid","rare","rate","rather","raven","raw","razor"
         ,"ready","real","reason","rebel","rebuild","recall","receive","recipe","record","recycle"
         ,"reduce","reflect","reform","refuse","region","regret","regular","reject","relax","release"
         ,"relief","rely","remain","remember","remind","remove","render","renew","rent","reopen"
         ,"repair","repeat","replace","report","require","rescue","resemble","resist","resource","response"
         ,"result","retire","retreat","return","reunion","reveal","review","reward","rhythm","rib"
         ,"ribbon","rice","rich","ride","ridge","rifle","right","rigid","ring","riot"
         ,"ripple","risk","ritual","rival","river","road","roast","robot","robust","rocket"
         ,"romance","roof","rookie","room","rose","rotate","rough","round","route","royal"
         ,"rubber","rude","rug","rule","run","runway","rural","sad","saddle","sadness"
         ,"safe","sail","salad","salmon","salon","salt","salute","same","sample","sand"
         ,"satisfy","satoshi","sauce","sausage","save","say","scale","scan","scare","scatter"
         ,"scene","scheme","school","science","scissors","scorpion","scout","scrap","screen","script"
         ,"scrub","sea","search","season","seat","second","secret","section","security","seed"
         ,"seek","segment","select","sell","seminar","senior","sense","sentence","series","service"
         ,"session","settle","setup","seven","shadow","shaft","shallow","share","shed","shell"
         ,"sheriff","shield","shift","shine","ship","shiver","shock","shoe","shoot","shop"
         ,"short","shoulder","shove","shrimp","shrug","shuffle","shy","sibling","sick","side"
         ,"siege","sight","sign","silent","silk","silly","silver","similar","simple","since"
         ,"sing","siren","sister","situate","six","size","skate","sketch","ski","skill"
         ,"skin","skirt","skull","slab","slam","sleep","slender","slice","slide","slight"
         ,"slim","slogan","slot","slow","slush","small","smart","smile","smoke","smooth"
         ,"snack","snake","snap","sniff","snow","soap","soccer","social","sock","soda"
         ,"soft","solar","soldier","solid","solution","solve","someone","song","soon","sorry"
         ,"sort","soul","sound","soup","source","south","space","spare","spatial","spawn"
         ,"speak","special","speed","spell","spend","sphere","spice","spider","spike","spin"
         ,"spirit","split","spoil","sponsor","spoon","sport","spot","spray","spread","spring"
         ,"spy","square","squeeze","squirrel","stable","stadium","staff","stage","stairs","stamp"
         ,"stand","start","state","stay","steak","steel","stem","step","stereo","stick"
         ,"still","sting","stock","stomach","stone","stool","story","stove","strategy","street"
         ,"strike","strong","struggle","student","stuff","stumble","style","subject","submit","subway"
         ,"success","such","sudden","suffer","sugar","suggest","suit","summer","sun","sunny"
         ,"sunset","super","supply","supreme","sure","surface","surge","surprise","surround","survey"
         ,"suspect","sustain","swallow","swamp","swap","swarm","swear","sweet","swift","swim"
         ,"swing","switch","sword","symbol","symptom","syrup","system","table","tackle","tag"
         ,"tail","talent","talk","tank","tape","target","task","taste","tattoo","taxi"
         ,"teach","team","tell","ten","tenant","tennis","tent","term","test","text"
         ,"thank","that","theme","then","theory","there","they","thing","this","thought"
         ,"three","thrive","throw","thumb","thunder","ticket","tide","tiger","tilt","timber"
         ,"time","tiny","tip","tired","tissue","title","toast","tobacco","today","toddler"
         ,"toe","together","toilet","token","tomato","tomorrow","tone","tongue","tonight","tool"
         ,"tooth","top","topic","topple","torch","tornado","tortoise","toss","total","tourist"
         ,"toward","tower","town","toy","track","trade","traffic","tragic","train","transfer"
         ,"trap","trash","travel","tray","treat","tree","trend","trial","tribe","trick"
         ,"trigger","trim","trip","trophy","trouble","truck","true","truly","trumpet","trust"
         ,"truth","try","tube","tuition","tumble","tuna","tunnel","turkey","turn","turtle"
         ,"twelve","twenty","twice","twin","twist","two","type","typical","ugly","umbrella"
         ,"unable","unaware","uncle","uncover","under","undo","unfair","unfold","unhappy","uniform"
         ,"unique","unit","universe","unknown","unlock","until","unusual","unveil","update","upgrade"
         ,"uphold","upon","upper","upset","urban","urge","usage","use","used","useful"
         ,"useless","usual","utility","vacant","vacuum","vague","valid","valley","valve","van"
         ,"vanish","vapor","various","vast","vault","vehicle","velvet","vendor","venture","venue"
         ,"verb","verify","version","very","vessel","veteran","viable","vibrant","vicious","victory"
         ,"video","view","village","vintage","violin","virtual","virus","visa","visit","visual"
         ,"vital","vivid","vocal","voice","void","volcano","volume","vote","voyage","wage"
         ,"wagon","wait","walk","wall","walnut","want","warfare","warm","warrior","wash"
         ,"wasp","waste","water","wave","way","wealth","weapon","wear","weasel","weather"
         ,"web","wedding","weekend","weird","welcome","west","wet","whale","what","wheat"
         ,"wheel","when","where","whip","whisper","wide","width","wife","wild","will"
         ,"win","window","wine","wing","wink","winner","winter","wire","wisdom","wise"
         ,"wish","witness","wolf","woman","wonder","wood","wool","word","work","world"
         ,"worry","worth","wrap","wreck","wrestle","wrist","write","wrong","yard","year"
         ,"yellow","you","young","youth","zebra","zero","zone","zoo" ];




export default SOSMne;
export const Base58 = base58;
