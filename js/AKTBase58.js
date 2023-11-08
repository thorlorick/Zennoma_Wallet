// AKT Base58 encoder/decoder algorithm
'use strict';

//var AKTBase58 =  {
    var alphabet =  '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
    var base = alphabet.length;
//    return {

//	stringToBytes : function(s){
	function stringToBytes(s){
        var b = [], i;
        for (i = 0; i < s.length; i+=2) {
            b.push(parseInt(s.substr(i,2),16));
        }
		console.log("15 b=" + b);
		return b;
	}

//     bytestostring: function(b) {
	function bytestostring(b){
            var s = "", len = b.length, ch, i;
            for (i = 0; i < len; i++) {
                ch = b[i];
                s += ((ch >>> 4) & 15).toString(16);
                s += (ch & 15).toString(16);
            }
            return s;
        }


    function B58Encode(encIn) {
    var alphabetSt =  '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
    var alphabet = AKT.getBytesFromString(alphabetSt);
    var base = alphabet.length;
        var ctx = new CTX('SECP256K1');
		console.log("36 encIn=" + encIn);
		var encB = stringToBytes(encIn);
//        var enc = ctx.BIG(encB);
        var enc = ctx.BIG.fromBytes(encB);
//        var enc = ctx.BIG.fromString(encIn);
		console.log("41 enc=" + enc);
            var encoded = '';
            var l = 0;
            console.log("44 base=" + base);
            var BBase = new ctx.BIG(base);
//            BBase.rcopy(base);
            console.log("46 BBase=" + BBase);
            var div1 = ctx.BIG.ctdiv(enc,BBase);
            console.log("49 div1=" + div1);
            
            while(enc) {
                var remainder = enc % base;
   //             var remain = enc.mod(base);
                enc = Math.floor(enc / base);
                encoded = String.fromCharCode(alphabet[remainder]) + encoded;        
                console.log("50 " + enc + "|" + base + "|" + remainder + "|" + encoded);
            }
            return encoded;
        }
        
        function B58Decode(dec) {
     var alphabet =  '123456789abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
    var base = alphabet.length;
            if(typeof dec!=='string')
                throw '"decode" only accepts strings.';            
            var decoded = 0;
            while(dec) {
                var alphabetPosition = alphabet.indexOf(dec[0]);
                if (alphabetPosition < 0)
                    throw '"decode" can\'t find "' + dec[0] + '" in the alphabet: "' + alphabet + '"';
                var powerOf = dec.length - 1;
                decoded += alphabetPosition * (Math.pow(base, powerOf));
                dec = dec.substring(1);
            }
            return decoded;
    	}
//   } 


