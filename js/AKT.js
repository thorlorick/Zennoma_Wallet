//'use strict';
// *****  version = 1.0.0
/** Extend String object with method to encode multi-byte string to utf8
 *  - monsur.hossa.in/2012/07/20/utf-8-in-javascript.html */
if (typeof String.prototype.utf8Encode == 'undefined') {
    String.prototype.utf8Encode = function() {
        return unescape( encodeURIComponent( this ) );
    };
}

/** Extend String object with method to decode utf8 string to multi-byte */
if (typeof String.prototype.utf8Decode == 'undefined') {
    String.prototype.utf8Decode = function() {
        try {
            return decodeURIComponent( escape( this ) );
        } catch (e) {
            return this; // invalid UTF-8? return as-is
        }
    };
}
var arrayCopy = function(src, srcPos, destPos, length) {
        var dest = [];

        if (arguments.length === 1) {
            // recall itself and copy src to dest from start index 0 to 0 of src.length
            src = arguments[0];
            length = src.length;
        } else if (arguments.length === 2) {
            // recall itself and copy src to dest from start index 0 to 0 of length
            src = arguments[0];
            length = arguments[2];
        } else if (arguments.length === 4) {
            src = arguments[0];
            srcPos = arguments[1];
            destPos = arguments[2];
            length = arguments[3];
        }

        // copy src to dest from index srcPos to index destPos of length recursivly on objects
        var j = destPos;
        for (var i = 0; i < length ; i++) 
                dest[j++] = src[i+srcPos];
        return dest;
    };




var AKT = {
		htonl : function (n)
		{
		    // Mask off 8 bytes at a time then shift them into place
            console.log("54 n=" + n);
		    return [
/*		            
		        ((n & 0xFF000000) >>> 24).toString(16),
		        ((n & 0x00FF0000) >>> 16).toString(16),
		        ((n & 0x0000FF00) >>>  8).toString(16),
		        ((n & 0x000000FF) >>>  0).toString(16),
 */		        
		        ((n & 0xFF000000) >>> 24),
		        ((n & 0x00FF0000) >>> 16),
		        ((n & 0x0000FF00) >>>  8),
		        ((n & 0x000000FF) >>>  0),
		    ];
		},	
		
		ntohl : function (x)
		{
			var res = 0;
	           console.log("71 x=" + x);
			for (var i=0; i<4; i++) {
			res <<= 8;
			var h = parseInt(x[i],16);
//			res |= x[i];
			res |= h;
			}
			return res;
		},	
		
		getStringFromBytes : function(inBytes)
		{
		   if (typeof inBytes == 'string') 
		            return( inBytes);
			var out_blk = [];
			for(var j=0; j<inBytes.length; j++)
			   out_blk[ j]     = String.fromCharCode(inBytes[j]);
		   var retText = out_blk.join(""); 
			return (retText);
		},

		getBytesFromString : function(inString)
		{
//			alert("70 type =" + inString.length + " inString=" + inString);
		   if (typeof inString != 'string') 
		            return( null);
		      var outBytes = [];
		      for(var i=0; i<inString.length; i++)
		         outBytes[i] = inString.charCodeAt(i);
		      return(outBytes);   
		},

/**
 * SHA-1 hash function reference implementation.
 *
 * @namespace
 */
//   public static String HEXFormat(String digestBits)
	HEXFormat : function(hexx) 
   {
//   alert("87 type=" + typeof hexx  )
        if (typeof hexx == 'string') 
            return( this.HEXFormat(AKT.getBytesFromString(hexx)));
      var sb = [];
      var k  = 0;
      var sbx = "";
//      StringBuffer sb = new StringBuffer();
      for (var i = 0; i < hexx.length; i++)
      {
         var c1, c2;

         c1 =  ((hexx[i] >>> 4) & 0xf) & 0xff;
         c2 =  ((hexx[i] & 0xf) & 0xff);
         c1 =  ((c1 > 9) ? 0x61 + (c1 - 10) : 0x30 + c1);
         c2 =  ((c2 > 9) ? 0x61 + (c2 - 10) : 0x30 + c2);
         sb[k++] = c1;
         sb[k++] = c2;
         sbx = sbx + String.fromCharCode(c1) + String.fromCharCode(c2);
      }
//      alert("1585 hex=" +sbx);
//      var retVal = AKT.getStringFromBytes(sb);
      return sbx;
   },
		fromHex : function(hexx) {
		    var hex = hexx.toString();//force conversion
		    var str = '';
		    for (var i = 0; i < hex.length; i += 2)
		        str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
		    return str;
		}
};

	/** AES constants and variables. */
var AKTaes = function(){
	
//	public static final int
   this.Nkey     = 8;
   this.Ncol    = 4;
   this.ROUNDS  = 14;                    // AES has 10-14 this.ROUNDS
   this.BLOCK_SIZE = 16;                    // AES uses 128-bit (16 byte) key
//	    KEY_LENGTH = 32,                    // AES uses 128/192/256-bit (16/24/32 byte) key
	/** Internal AES constants and variables. */
//	COL_SIZE : 4,                   // depth of each column in AES state variable
//	NUM_COLS : this.BLOCK_SIZE / COL_SIZE,    // number of columns in AES state variable
//	NUM_COLS : 4,            // number of columns in AES state variable
    this.ROOT = 0x11B;                   // generator polynomial used in GF(2^8)
    this.keySet = false;
    this.m_bAppendEDC = true;
	// Define key attributes for current AES instance
	/** number of this.ROUNDS used given AES key set on this instance. */
    this.numROUNDS = 14;
	/** encryption round keys derived from AES key set on this instance. */
	/** decryption round keys derived from AES key set on this instance. */
    this.e_key = [];
	/** AES encryption S-box.
	 *  <p>See FIPS-197 section 5.1.1 or Stallings section 5.2.
	 *  Note that hex values have been converted to decimal for easy table
	 *  specification in Java.
	 */
    this.S =  [
		99, 124, 119, 123, -14, 107, 111, -59, 48, 1, 103, 43, -2, -41, -85, 118,
		-54, -126, -55, 125, -6, 89, 71, -16, -83, -44, -94, -81, -100, -92, 114, -64,
		-73, -3, -109, 38, 54, 63, -9, -52, 52, -91, -27, -15, 113, -40, 49, 21,
		4, -57, 35, -61, 24, -106, 5, -102, 7, 18, -128, -30, -21, 39, -78, 117,
		9, -125, 44, 26, 27, 110, 90, -96, 82, 59, -42, -77, 41, -29, 47, -124,
		83, -47, 0, -19, 32, -4, -79, 91, 106, -53, -66, 57, 74, 76, 88, -49,
		-48, -17, -86, -5, 67, 77, 51, -123, 69, -7, 2, 127, 80, 60, -97, -88,
		81, -93, 64, -113, -110, -99, 56, -11, -68, -74, -38, 33, 16, -1, -13, -46,
		-51, 12, 19, -20, 95, -105, 68, 23, -60, -89, 126, 61, 100, 93, 25, 115,
		96, -127, 79, -36, 34, 42, -112, -120, 70, -18, -72, 20, -34, 94, 11, -37,
		-32, 50, 58, 10, 73, 6, 36, 92, -62, -45, -84, 98, -111, -107, -28, 121,
		-25, -56, 55, 109, -115, -43, 78, -87, 108, 86, -12, -22, 101, 122, -82, 8,
		-70, 120, 37, 46, 28, -90, -76, -58, -24, -35, 116, 31, 75, -67, -117, -118,
		112, 62, -75, 102, 72, 3, -10, 14, 97, 53, 87, -71, -122, -63, 29, -98,
		-31, -8, -104, 17, 105, -39, -114, -108, -101, 30, -121, -23, -50, 85, 40, -33,
		-116, -95, -119, 13, -65, -26, 66, 104, 65, -103, 45, 15, -80, 84, -69, 22 ];


	/** AES decryption S-box.
	 *  <p>See FIPS-197 section 5.1.1 or Stallings section 5.2.
	 *  Note that hex values have been converted to decimal for easy table
	 *  specification in Java.
	 */
    this.Si = [
		82, 9, 106, -43, 48, 54, -91, 56, -65, 64, -93, -98, -127, -13, -41, -5,
		124, -29, 57, -126, -101, 47, -1, -121, 52, -114, 67, 68, -60, -34, -23, -53,
		84, 123, -108, 50, -90, -62, 35, 61, -18, 76, -107, 11, 66, -6, -61, 78,
		8, 46, -95, 102, 40, -39, 36, -78, 118, 91, -94, 73, 109, -117, -47, 37,
		114, -8, -10, 100, -122, 104, -104, 22, -44, -92, 92, -52, 93, 101, -74, -110,
		108, 112, 72, 80, -3, -19, -71, -38, 94, 21, 70, 87, -89, -115, -99, -124,
		-112, -40, -85, 0, -116, -68, -45, 10, -9, -28, 88, 5, -72, -77, 69, 6,
		-48, 44, 30, -113, -54, 63, 15, 2, -63, -81, -67, 3, 1, 19, -118, 107,
		58, -111, 17, 65, 79, 103, -36, -22, -105, -14, -49, -50, -16, -76, -26, 115,
		-106, -84, 116, 34, -25, -83, 53, -123, -30, -7, 55, -24, 28, 117, -33, 110,
		71, -15, 26, 113, 29, 41, -59, -119, 111, -73, 98, 14, -86, 24, -66, 27,
		-4, 86, 62, 75, -58, -46, 121, 32, -102, -37, -64, -2, 120, -51, 90, -12,
		31, -35, -88, 51, -120, 7, -57, 49, -79, 18, 16, 89, 39, -128, -20, 95,
		96, 81, 127, -87, 25, -75, 74, 13, 45, -27, 122, -97, -109, -55, -100, -17,
		-96, -32, 59, 77, -82, 42, -11, -80, -56, -21, -69, 60, -125, 83, -103, 97,
		23, 43, 4, 126, -70, 119, -42, 38, -31, 105, 20, 99, 85, 33, 12, 125 ];

	/** AES key schedule round constant table.
	 *  <p>See FIPS-197 section 5.1.1 or Stallings section 5.2.
	 *  Note that hex values have been converted to decimal for easy table
	 *  specification in Java, and that indexes start at 1, hence initial 0 entry.
	 */
    this.rcon = [
		0,
		1, 2, 4, 8, 16, 32,
		64, -128, 27, 54, 108, -40,
		-85, 77, -102, 47, 94, -68,
		99, -58, -105, 53, 106, -44,
		-77, 125, -6, -17, -59, -111 ];

    this.rcon_tab =[ 
  
      0x00000001, 0x00000002, 0x00000004, 0x00000008,
      0x00000010, 0x00000020, 0x00000040, 0x00000080,
      0x0000001b, 0x00000036, 0x0000006c, 0x000000d8,
      0x000000ab, 0x0000004d, 0x0000009a, 0x0000002f,
      0x0000005e, 0x000000bc, 0x00000063, 0x000000c6,
      0x00000097, 0x00000035, 0x0000006a, 0x000000d4,
      0x000000b3, 0x0000007d, 0x000000fa, 0x000000ef,
   ];


	/** define ShiftRows transformation as shift amount for each row in state. */
//	var row_shift = [0, 1, 2, 3];


	/** Construct AES object. */
//	public AESX() {
//	}

	/** return number of this.ROUNDS for a given AES key size.
	 *
	 * @param keySize    size of the user key material in bytes.
	 * @return        number of this.ROUNDS for a given AES key size.
	 */
//	public static int getthis.ROUNDS (int keySize) {
//getROUNDS :function(keySize) {
//		return(14);
//	}

    }
    AKTaes.prototype.setEDC = function(EDC)
   {
       this.m_bAppendEDC = EDC;
   };
//   public s:function(w , loc) 
//   public static int get_word(byte x, byte y, byte w, byte z)
    AKTaes.prototype.get_word = function(x, y, w , z)
   {
      var iWord; // output word value

      iWord = 0x00000000 | (x & 0x000000FF) ;
      iWord = iWord | ((y & 0x000000FF) <<  8);
      iWord = iWord | ((w & 0x000000FF) << 16);
      iWord = iWord | ((z & 0x000000FF) << 24);

      return(iWord);
   };

//   public static void get_4bytes(byte z[], int loc, int x)
AKTaes.prototype.get_4bytes = function(z, loc, x)
  {
      z[loc]     = ( x        & 0x000000FF);
      z[loc + 1] = ((x >>  8) & 0x000000FF);
      z[loc + 2] = ((x >> 16) & 0x000000FF);
      z[loc + 3] = ((x >> 24) & 0x000000FF);
   };

AKTaes.prototype.get_4bytesR = function(x)
  {
  	   var z = [];
      z[ 0] = ( x        & 0x000000FF);
      z[ 1] = ((x >>  8) & 0x000000FF);
      z[ 2] = ((x >> 16) & 0x000000FF);
      z[ 3] = ((x >> 24) & 0x000000FF);
      return(z);
   };
//   public static int bytes2word(short b0, short b1, short b2, short b3)
AKTaes.prototype.bytes2word = function(b0, b1, b2, b3)
   {
      var iByte3; // Third byte
      var iByte2; // Second byte
      var iByte1; // First byte
      var iWord;  // output word

      iByte3 = (b3 & 0x000000FF) << 24;
      iByte2 = (b2 & 0x000000FF) << 16;
      iByte1 = (b1 & 0x000000FF) <<  8;
      iWord = iByte3 | iByte2 | iByte1 | (b0 & 0x000000FF);

      return(iWord);
   };

//   public static int get_byte(int i, int x)
AKTaes.prototype.get_byte = function(i, x)
   {
      var iOut = 0x00000000; // output integer
      iOut = ((x >> 8 * i) & 0x000000FF);
      return(iOut);
   };


//   private int sbx_row (int iIndex, int b0[])
AKTaes.prototype.Sbx_row = function(iIndex, b0)
   {
      var u, x, y, w, z;
      x = this.get_byte(0, b0[iIndex]);
      y = this.get_byte(1, b0[(iIndex + 1) % this.Ncol]);
      w = this.get_byte(2, b0[(iIndex + 2) % this.Ncol]);
      z = this.get_byte(3, b0[(iIndex + 3) % this.Ncol]);

      u = this.bytes2word(this.S[x],
                         this.S[y],
                         this.S[w],
                         this.S[z]);
      return(u);
   };

AKTaes.prototype.Sbx_rowPrt = function(iIndex, b0)
   {
      var u, x, y, w, z;
      x = this.get_byte(0, b0[iIndex]);
      y = this.get_byte(1, b0[(iIndex + 1) % this.Ncol]);
      w = this.get_byte(2, b0[(iIndex + 2) % this.Ncol]);
      z = this.get_byte(3, b0[(iIndex + 3) % this.Ncol]);

      u = this.bytes2word(this.S[x],
                         this.S[y],
                         this.S[w],
                         this.S[z]);
      return(u);
   };


//   private int inv_this.Sbx_row (int iIndex, int b0[])
AKTaes.prototype.inv_Sbx_row =function(iIndex, b0)
   {
      var u;

      u = this.bytes2word(this.Si[this.get_byte(0, b0[iIndex])],
                         this.Si[this.get_byte(1, b0[(iIndex + 3) % this.Ncol])],
                         this.Si[this.get_byte(2, b0[(iIndex + 2) % this.Ncol])],
                         this.Si[this.get_byte(3, b0[(iIndex + 1) % this.Ncol])]);

      return(u);
   };

    AKTaes.prototype.inv_Sbx_rowPrt = function(iIndex, b0)
   {
      var u,x,y,w,z;
      x = this.get_byte(0, b0[iIndex]);
      y = this.get_byte(1, b0[(iIndex + 3) % this.Ncol]);
      w = this.get_byte(2, b0[(iIndex + 2) % this.Ncol]);
      z = this.get_byte(3, b0[(iIndex + 1) % this.Ncol]);
      u = this.bytes2word(this.Si[x],
                         this.Si[y],
                         this.Si[w],
                         this.Si[z]);
//      alert("296 index=" + b0[iIndex] + " x=" + x + " y=" + y  + " w=" + w  + " z=" + z + " u=" + u);
//      if(iIndex >= 0) exit(0);
      return(u);
   };

//   private int mix_col (int x)
AKTaes.prototype.mix_col =function(x)
   {
      var f2 = 0x00000000;
      var f4 = 0x00000000;
      var f8 = 0x00000000;
      var f9 = 0x00000000;
      var u  = 0x00000000;

      f2 = this.FFmulX(x);
      f4 = this.shft(3, x ^ f2);
      f8 = this.shft(2, x);
      f9 = this.shft(1, x);
      u  = f2 ^ f4 ^ f8 ^ f9;

      return(u);
   },

    AKTaes.prototype.mix_colPrt = function(x)
   {
      var f2 = 0x00000000;
      var f4 = 0x00000000;
      var f8 = 0x00000000;
      var f9 = 0x00000000;
      var u  = 0x00000000;

      f2 = this.FFmulX(x);
      f4 = this.shft(3, x ^ f2);
      f8 = this.shft(2, x);
      f9 = this.shft(1, x);
      u  = f2 ^ f4 ^ f8 ^ f9;
//      alert("341 x=" + x + " f2=" + f2 + " f4=" + f4 + " f8=" + f8 + " f9=" + f9 );

      return(u);
   },


//   public static int shft(int i, int x)
    AKTaes.prototype.shft = function(i, x)
   {
      var iOut = 0x00000000; // output integer
      var v    = 0x00000000;

      if (i == 1)
         v = ((x >> 24)  & 0x000000FF);
      else if (i == 2)
         v = ((x >> 16)  & 0x0000FFFF);
      else
         v = ((x >>  8)  & 0x00FFFFFF);

      iOut = (x << 8 * i) | v;

      return(iOut);
   },

//   private int inv_this.mix_col (int x)
    AKTaes.prototype.inv_mix_col = function( x)
   {
      var f2 = 0x00000000;
      var f4 = 0x00000000;
      var f8 = 0x00000000;
      var f9 = 0x00000000;
      var u  = 0x00000000;

      f9 = x;
      f2 = this.FFmulX(f9);
      f4 = this.FFmulX(f2);
      f8 = this.FFmulX(f4);
      f9 ^= f8;
      u  = f2 ^ f4 ^ f8 ^ this.shft(3, f2 ^ f9) ^ this.shft(2, f4 ^ f9) ^ this.shft(1, f9);

      return(u);
   },


    AKTaes.prototype.inv_mix_colPrt = function( x)
   {
      var f2 = 0x00000000;
      var f4 = 0x00000000;
      var f8 = 0x00000000;
      var f9 = 0x00000000;
      var u  = 0x00000000;

      f9 = x;
      f2 = this.FFmulX(f9);
      f4 = this.FFmulX(f2);
      f8 = this.FFmulX(f4);
      f9 ^= f8;
      u  = f2 ^ f4 ^ f8 ^ this.shft(3, f2 ^ f9) ^ this.shft(2, f4 ^ f9) ^ this.shft(1, f9);
//      alert("363 x=" + x + " f2=" + f2 + " f4=" + f4 + " f8=" + f8 + " f9=" + f9 );
      return(u);
   },


//   private int this.ls_box (int x)
    AKTaes.prototype.ls_box = function( x)
   {
      var u = 0x00000000;

      u = this.bytes2word(this.S[this.get_byte(0, x)], this.S[this.get_byte(1, x)],
                         this.S[this.get_byte(2, x)], this.S[this.get_byte(3, x)]);

      return(u);
   },

   // multiply four bytes in GF(2^8) by 'x' {02} in parallel
//   private int this.FFmulX (int x)
    AKTaes.prototype.FFmulX = function( x)
   {
      var m1 = 0x80808080;
      var m2 = 0x7f7f7f7f;
      var m3 = 0x1b1b1b1b;
      var u  = 0x00000000;
      var v  = 0x00000000;

      u = x & m1;
      v = ((x & m2) << 1) ^ ((u - ((u >> 7) & 0x01FFFFFF)) & m3);

      return(v);
   };



	//......................................................................
	/**
	 * AES encrypt 128-bit plaintext using key previously set.
	 *
	 * <p>Follows cipher specification given in FIPS-197 section 5.1
	 * See pseudo code in Fig 5, and details in this section.
	 *
	 * @param plain the 128-bit plaintext value to encrypt.
	 * @return the encrypted 128-bit ciphertext value.
	 */
   // These next two routines are the basic AES native routines

    AKTaes.prototype.aesEncAKT = function(IN_blk)  // *****  come here with strings
   {
      var iCounter;
      var inP  = [];
      for(var i=0; i<16; i++)
      {
         inP[i]  = 0x00;
         var d  = IN_blk.charCodeAt(i);
 			if(d > 65000) d = d-65536;
			inP[i] = d;
      }
      return(this.aesEnc(inP));
   };
//      alert("713 b0=" + inP.join() + "\n" + b0.join());
//
// *****  this is the function that accepts and array in 
//
AKTaes.prototype.aesEnc = function(inP)
   {
        if (typeof inP == 'string') 
            return( this.aesEnc(AKT.getBytesFromString(inP)));
      var b0 = [];  // ***** need 4 ints
      var b1 = [];  // ***** need 4 ints
      var out_blk = [],
      iCounter = 0;
//      alert("393 aes inP=" + inP.join() + "\n e_key=" + this.e_key.join());
      for (var iLoop = 0; iLoop < 4; iLoop++)
      {
         b0[iLoop] = this.get_word(inP[iLoop * 4], inP[iLoop * 4 + 1],inP[iLoop * 4 + 2],inP[iLoop * 4 + 3]) ^ this.e_key[iCounter++];
      }

      for (var iLoop = 0; iLoop < this.Nkey + 5; ++iLoop)
      {
         for (var iLoop2 = 0; iLoop2 < 4; iLoop2++)
         {
            b1[iLoop2] = this.Sbx_row(iLoop2, b0);
         }

         for (var iLoop2 = 0; iLoop2 < 4; iLoop2++)
         {
            b0[iLoop2] = this.mix_col(b1[iLoop2]) ^ this.e_key[iCounter++];
         }
      }

      for (var iLoop = 0; iLoop < 4; iLoop++)
      {
//         this.get_4bytes(out_blk, 4 * iLoop, this.Sbx_rowPrt(iLoop, b0) ^ this.e_key[iCounter++]);
			var retVal = this.get_4bytesR( this.Sbx_row(iLoop, b0) ^ this.e_key[iCounter++]);
			for(var j=0; j<4; j++)
			   out_blk[iLoop*4 + j]     = retVal[j];
//			   out_blk[iLoop*4 + j]     = String.fromCharCode(retVal[j]);
      }
//      var retText =out_blk.join(""); 
//alert("421 AKTaes =" + out_blk.join());
		return (out_blk);
      
   };
AKTaes.prototype.aesDecAKT = function(IN_blk)
   {
      var in_blk  = [];
      for(var i=0; i<16; i++)
      {
         in_blk[i]  = 0x00;
         var d  = IN_blk.charCodeAt(i);
 			if(d > 65000) d = d-65536;
			in_blk[i] = d;
      }
      return(this.aesDec(in_blk));
   };
//   private void dec (byte in_blk[], byte out_blk[], int this.Nkey)
AKTaes.prototype.aesDec = function(in_blk)
   {
        if (typeof in_blk == 'string') 
            return( this.aesDec(AKT.getBytesFromString(in_blk)));
      var iCounter;
      var b0 = []  // *****  new int[4];
      var b1 = []  // *****  new int[4];
      var out_blk = [];


      iCounter = 4 * (this.Nkey + 7);
      for(var i=0; i<4; i++)
      {
         b0[i] = 0x00000000;
         b1[i] = 0x00000000;
      }   
      for (var iLoop = 3; iLoop >= 0; iLoop--)
         b0[iLoop] = this.get_word(in_blk[iLoop * 4], in_blk[iLoop * 4 + 1], 
                              in_blk[iLoop * 4 + 2], in_blk[iLoop * 4 + 3]) ^ this.e_key[--iCounter];
//      alert("696 b0=" + in_blk.join() + "\n" + b0.join());
      for(var iLoop = 0; iLoop < this.Nkey + 5; ++iLoop)
      {
         for (var iLoop2 = 3; iLoop2 >= 0; iLoop2--)
         {
            if(iLoop == 500)
               b1[iLoop2] = this.inv_Sbx_rowPrt(iLoop2, b0) ^ this.e_key[--iCounter];
            else
               b1[iLoop2] = this.inv_Sbx_row(iLoop2, b0) ^ this.e_key[--iCounter];
         } 
         for (var iLoop2 = 3; iLoop2 >= 0; iLoop2--)
         {
            if(iLoop == 500)
               b0[iLoop2] = this.inv_mix_colPrt(b1[iLoop2]);
            else
               b0[iLoop2] = this.inv_mix_col(b1[iLoop2]);
         }
      }
//      alert("708 b0=" +  b0.join());
      var sbx = [];
//      var eK  = [];
      for(var i=0; i<4; i++)
         sbx[i] = 0x00000000;
      for (var iLoop = 3; iLoop >= 0; iLoop--)
      {
//         this.get_4bytes(out_blk, 4 * iLoop, this.inv_Sbx_row(iLoop, b0) ^ this.e_key[--iCounter]);
         sbx[iLoop] = this.inv_Sbx_rowPrt(iLoop, b0) ^ this.e_key[--iCounter];
//         eK[iLoop] = this.e_key[iCounter];
//			var retVal = this.get_4bytesR( this.inv_Sbx_row(iLoop, b0) ^ this.e_key[--iCounter]);
			var retVal = this.get_4bytesR( sbx[iLoop]);
			for(var j=0; j<4; j++)
//			   out_blk[iLoop*4 + j]     = String.fromCharCode(retVal[j]);
			   out_blk[iLoop*4 + j]     = retVal[j];
       }  
//      var retText =out_blk.join(""); 
		return (out_blk);
   };

	//......................................................................
	/**
	 * Expand a user-supplied key material into a session key.
	 * <p>See FIPS-197 Section 5.3 Fig 11 for details of the key expansion.
	 * <p>Session keys will be saved in Ke and Kd instance variables,
	 * along with this.numROUNDS being the number of this.ROUNDS for this sized key.
	 *
	 * @param key        The 128/192/256-bit AES key to use.
	 */
//
// *****  initialize and set the aes arrays
//	 
//	public void initialize(byte[] key) {
AKTaes.prototype.initialize = function(keyIn) {
	
        if (typeof keyIn == 'string') 
            return( this.initialize(AKT.getBytesFromString(keyIn)));
      this.keySet = true;
		// assorted internal constants
		var BC = this.BLOCK_SIZE / 4;
		var Klen = keyIn.length;
		var Nk = Klen / 4;
		var i, j, r, iCounter, iCounter2;
		var Nkey = 8;

		// check for bad arguments
		if (keyIn == null)
			throw new IllegalArgumentException("Empty key");

		// set master number of this.ROUNDS given size of this key
		this.numROUNDS = 14;
		var ROUND_KEY_COUNT = (this.numROUNDS + 1) * BC;

		// allocate 4 arrays of bytes to hold the session key values
		// each array holds 1 of the 4 bytes [b0 b1 b2 b3] in each word w
		var w0 = Array(ROUND_KEY_COUNT);
		var w1 = Array(ROUND_KEY_COUNT);
		var w2 = Array(ROUND_KEY_COUNT);
		var w3 = Array(ROUND_KEY_COUNT);
//
// *****  zeroize
//
      for(var k=0; k<64; k++)
          this.e_key[k] = 0x00000000;
          
		// allocate arrays to hold en/decrypt session keys (by byte rather than word)
      var key = [];
      var kount = 0;
      var len = keyIn.length;
      j = 0;
      for(i=0; i<CONST.AES_KEY_SIZE; i++)
      {
//      	key[i] = keyIn.charCodeAt(kount++); 
      	key[i] = keyIn[kount++]; 
         if (kount >= len)
         {
            if (i < CONST.AES_KEY_SIZE -1)
               key[++i] = 0xCA;   // *****  should be (char)202
            kount = 0;
         }
         if(key[i] > 128) key[i] = key[i] - 256;
      }
      var keyhex = AKT.HEXFormat(key);
      
//      alert("666 key=" + keyhex);
      for (var iLoop = 0; iLoop < Nkey; iLoop++)
      {
//         this.e_key[iLoop] = LIB.get_word(replace_key, iLoop * 4);
         j = iLoop*4;
         this.e_key[iLoop] = this.get_word(key[j], key[j+1], key[j+2], key[j+3])
      }

      j = 0;
      iCounter2 = 0;
      var ebytes =[];  // ***** = new byte[4];
      while (j < (Nkey / 2 + 3) * 8)
      {
      	var x = this.e_key[j + Nkey - 1];
         t = this.shft(3, x);
         k = 0;
         for (var iLoop = 0; iLoop < Nkey; iLoop++)
         {
            if (iLoop == 0)
            {
            	var y = this.rcon_tab[iCounter2++];
            	var w = this.ls_box(t) ;
               u = w ^ y;
 //       	      if(this.kk < 4) alert(u + " ! " + y + " ! " + w + " ! "+ t + " ! ");
            }
            else if ((iLoop == 4) && (Nkey == 8))
               u = this.ls_box(this.e_key[j + 11]);
            else
            {
            	var y = j + iLoop + Nkey - 1;
            	var w = this.e_key[y] ;
               u = this.e_key[j + iLoop + Nkey - 1];
//        	      if(this.kk < 4) alert(u + " ? " + y + " ? " + w + " ? ");
            }
            this.e_key[j + iLoop + Nkey] = this.e_key[j + iLoop] ^ u;
            ebytes =this.get_4bytesR(this.e_key[j + iLoop + Nkey]);
        }
         j += Nkey;
      }
      m_bKeySet = true;

      m_nLastError = CONST.UIS_STATUS_OK;
//		alert("716 X" + this.e_key.length  + " e_key=" + this.e_key.join());
	
	
	};

//   
// *****  begin encryption and decryption routines
//	
AKTaes.prototype.encryptRaw = function(DataIn, inLength){
      var aesdata = [CONST.BLOCK_SIZE];
      this.m_bKeySet = this.keySet;
		if (inLength === undefined) {
			inLength = DataIn.length;
		} 

        if (typeof DataIn == 'string') {
            return( this.encryptRaw(AKT.getBytesFromString(DataIn)));
/*
		if (typeof DataIn == 'string') {
			if (this.m_bKeySet === false) {
				 this.m_nLastError = CONST.UIS_CIPHER_KEY_NOT_SET;
	         	 return '';
			}

			if ((inLength === 0) || ((inLength % CONST.BLOCK_SIZE) !== 0)) {
				this.m_nLastError = CONST.UIS_INVALID_INPUT_BUFFER;
	         	return '';
			}

			for (var iLoop = 0; iLoop < CONST.BLOCK_SIZE; iLoop++) {
				aesdata[iLoop] = DataIn.charCodeAt(iLoop);
			}

            var OutData = this.encryptRaw(aesdata),
                OutString = '';

			for (var iLoop = 0; iLoop < CONST.BLOCK_SIZE; iLoop++) {
				OutString = OutString + '' + OutData[iLoop];
			}

			this.m_nLastError = CONST.UIS_STATUS_OK;
      		return(OutString);
 */
		} else if (typeof DataIn == 'object') {

            if (this.m_bKeySet === false) {
				this.m_nLastError = CONST.UIS_CIPHER_KEY_NOT_SET;
	         	return 0;
			}

			if ((inLength === 0) || ((inLength % CONST.BLOCK_SIZE) !== 0)) {
				this.m_nLastError = CONST.UIS_INVALID_INPUT_BUFFER;
	         	return 0;
			}

			var dataout = [inLength],
				aesoutp = [CONST.BLOCK_SIZE];

			for (var iOffset = 0; iOffset < inLength; iOffset += CONST.BLOCK_SIZE) {
				for (var iLoop = 0; iLoop < CONST.BLOCK_SIZE; iLoop++) {
					aesdata[iLoop] = DataIn[iLoop + iOffset];
				}

                aesoutp = this.aesEnc(aesdata);

				for (var iLoop = 0; iLoop < CONST.BLOCK_SIZE; iLoop++) {
					dataout[iLoop + iOffset] = aesoutp[iLoop];
				}
			}
        var hexit = AKT.HEXFormat(dataout) ;      
//         alert("70 CM " + inLength + " " + dataout.length + " dataout=" + hexit);
			this.m_nLastError = CONST.UIS_STATUS_OK;
      		return (dataout);
		}
	};
	/**
	 * DecryptRaw
	 **/
    AKTaes.prototype.decryptRaw = function(DataIn, inLength){
//      var aesdata = [CONST.BLOCK_SIZE];
      var aesdata = [];
      this.m_bKeySet = this.keySet;

		if (inLength === undefined) {
			inLength = DataIn.length;
		} 

        if (typeof DataIn == 'string') {
            return( this.decryptRaw(AKT.getBytesFromString(DataIn)));
        } else if (typeof DataIn == 'object') {

			if ((inLength === 0) || ((inLength % CONST.BLOCK_SIZE) !== 0)) {
				this.m_nLastError = CONST.UIS_INVALID_INPUT_BUFFER;
	         	return("");
			}

			if (this.m_bKeySet === false) {
				this.m_nLastError = CONST.UIS_CIPHER_KEY_NOT_SET;
	         	return("");
			}

			var dataout = [],
				aesoutp = [];

			
			for (var iOffset = 0; iOffset < inLength; iOffset += CONST.BLOCK_SIZE)
			{
				for (var iLoop = 0; iLoop < CONST.BLOCK_SIZE; iLoop++) 
				{
					aesdata[iLoop] = DataIn[iLoop + iOffset];
				}

            aesoutp = this.aesDec(aesdata);

			 	for (var iLoop = 0; iLoop < CONST.BLOCK_SIZE; iLoop++) {
			 		dataout[iLoop + iOffset] = aesoutp[iLoop];
			 	}
			}
    		this.m_nLastError = CONST.UIS_STATUS_OK;
			return(dataout);
		}
	};

AKTaes.prototype.encryptData = function(DataIn) {
    this.m_bKeySet = this.keySet;
        if (typeof DataIn == 'string') {
            return( this.encryptData(AKT.getBytesFromString(DataIn)));
        } else if (typeof DataIn == 'object') {
//        	alert("159 CM keyset=" + this.m_bKeySet + "datain=" + DataIn.join());
            if (this.m_bKeySet === false)
            {
                this.m_nLastError = CONST.UIS_CIPHER_KEY_NOT_SET;
                return(null);
            }

            if (DataIn === null)
            {
                return(null);
            }

            var aesoutp = [CONST.BLOCK_SIZE];
            var aesdata = [CONST.BLOCK_SIZE],
                nDataInLength = DataIn.length,
                nRequiredBufferSize = nDataInLength + 4 + (this.m_bAppendEDC ? CONST.SHS_DIGEST_SIZE : 0) + 1,
                nBytesLeft = nRequiredBufferSize % CONST.BLOCK_SIZE,
                nRequiredPadBytes = (nBytesLeft == 0 ? 0 : (CONST.BLOCK_SIZE - nBytesLeft));

            nRequiredBufferSize     += nRequiredPadBytes;

            var nDataOutLength = nRequiredBufferSize,
                nOffset = 0,
                iCounter = 0,
                i, j, l, m, nTimes,
//                buffer = [nRequiredBufferSize];
                buffer = [];
//            alert("189 lreq=" + nRequiredBufferSize + " l=" + nDataInLength);
            m = 0;

            for (var i = 0; i < nDataInLength; i++) {
                buffer[m++] = DataIn[i];
            }

            for (var i = 0; i < nRequiredPadBytes; i++) {
                buffer[m++] = 32;
            }

            var z = this.get_4bytesR(nDataInLength);

            for (i = 0; i < 4; i++) {
                buffer[m+i] = z[3-i];
            }


            m += 4;
            if (this.m_bAppendEDC) {
                var baDataIn = [];
                for (j = 0; j < DataIn.length; j++) {
                    baDataIn[j] = DataIn[j];
                }

                var hasher = AKTSha1;
                hasher.init();
                hasher.update(baDataIn, 0, baDataIn.length);
                var hashed = hasher.finish(),
                    hashB = AKT.getBytesFromString(hashed);
//                alert("893 hash=" + hashB.join() + "\nIn=" 
//                    + baDataIn.length + " " + baDataIn.join());
                for (j = 0; j < CONST.SHS_DIGEST_SIZE; j++) {

                    // Todo digestBits function not yet available in the aegisSha1 object
                    buffer[m++] = hashB[j];
                }
             }
             buffer[m++] = (this.m_bAppendEDC ? 1 : 0);
//
// ***** buffer is complete, now, encrypt
//             
//             alert("237 " + nRequiredBufferSize + " = " + buffer.length 
//                          + " m=" + m + " \nbuffer=" + buffer.join());

             nTimes = (nRequiredBufferSize/CONST.BLOCK_SIZE);
             var baDataOut = [nRequiredBufferSize];

             m = 0;

             iCounter = 0;

                for (l = 0; l < nTimes; l++) {
                    i = 0;
                    while (i < CONST.BLOCK_SIZE) {
                        aesdata[i++] = buffer[iCounter++];
                    }

                    aesoutp = this.aesEnc(aesdata);

                    for (j = 0; j < CONST.BLOCK_SIZE; j++) {
                        baDataOut[m++] = aesoutp[j];
                    }
                }

                this.m_nLastError = CONST.UIS_STATUS_OK;
//                alert("259 CM m=" + m + " ret=" + baDataOut.join());
                var Ret = AKT.getStringFromBytes(baDataOut);
                return(Ret);
//                return(baDataOut);
            }
        
    },


    AKTaes.prototype.decryptData = function(DataIn){
        this.m_bKeySet = this.keySet;
        if (typeof DataIn == 'string') {
            return( this.decryptData(AKT.getBytesFromString(DataIn)));
        } else if (typeof DataIn == 'object') {
            if (this.m_bKeySet === false)
            {
                this.m_nLastError = CONST.UIS_CIPHER_KEY_NOT_SET;
                return(null);
            }

            if (DataIn === null)
            {
                return(null);
            }

            var aesdata = [CONST.BLOCK_SIZE],
                aesoutp = [CONST.BLOCK_SIZE],
                nDataInLength = DataIn.length,
                nDataOutLength,
                i, j, l, m, nTimes,
                iCounter;

            nTimes = (nDataInLength/CONST.BLOCK_SIZE);
            var baDataOut = [nDataInLength];

            var m = 0;

            iCounter = 0;
 //           alert("966 nTimes=" + nTimes);
            for (l = 0; l < nTimes; l++) {
                for (j = 0; j < CONST.BLOCK_SIZE; j++) {
                    aesdata[j] = DataIn[iCounter++];
                }

                aesoutp = this.aesDec(aesdata);

                for (j = 0; j < CONST.BLOCK_SIZE; j++) {
                    baDataOut[m++] = aesoutp[j];
                }
            }
            
//
// *****  all data should be decrypted and in the output buffer
//
//            var bEDCFlag = baDataOut[nDataOutLength - 1];
            var bEDCFlag = baDataOut[nDataInLength - 1];
            if (bEDCFlag === 1) {
                var baOriginalEDC = [],
                    nOriginalEDCOffset = nDataInLength - 1 - CONST.SHS_DIGEST_SIZE;
                baOriginalEDC = arrayCopy(baDataOut, nOriginalEDCOffset, 0, CONST.SHS_DIGEST_SIZE);
                nDataOutLength = this.getInt(baDataOut, nOriginalEDCOffset - 4);
//            alert("989 nDataInLength=" + nDataInLength + " " +  nDataOutLength);
               if (nDataOutLength > nDataInLength) {
                    this.m_nLastError = CONST.UIS_DECRYPT_FAILED;
                    return null;
                }
                var toHash =[];
                for(var i =0; i<nDataOutLength; i++)
                   toHash[i] = baDataOut[i];
                var hasher = AKTSha1;
                hasher.init();
//                hasher.update(baDataOut, 0, nDataOutLength);
                hasher.update(toHash, 0, toHash.length);
                var hashed = hasher.finish();
                var hashB  = AKT.getBytesFromString(hashed);
                if (!hasher.digestValid) {
                    this.m_nLastError = CONST;
                }
                
//                alert("1003 hashes=\n" + hasher.digestBits.join() + "\n" + baOriginalEDC.join()
//                   + "\n" + toHash.join());
                for (i = 0; i < CONST.SHS_DIGEST_SIZE; i++) {
//                    if (hasher.digestBits[i] !== baOriginalEDC[i]){
                    if (hashB[i] !== baOriginalEDC[i]){
                        this.m_nLastError = CONST.UIS_DECRYPT_FAILED;
                        return null;
                    }
                }
            } else {
                // Todo get_int is not available
                nDataOutLength = this.getInt(baDataOut, nDataInLength - 1 - 4);

 //               alert("350 nDataOutLength=" + nDataOutLength );
                if (nDataOutLength > nDataInLength) {
                    this.m_nLastError = CONST.UIS_DECRYPT_FAILED;
                    return null;
                }
            }

            var baDataOut2 = [nDataOutLength];
            // Todo arrayCopy need to be converted to javascript
            // this.arrayCopy(baDataOut, 0, baDataOut2, 0, nDataOutLength);

            baDataOut2 = arrayCopy(baDataOut, 0, 0, nDataOutLength);
//                alert("350 nDataOutLength=" + nDataOutLength + " out=" + baDataOut2.join());

            this.m_nLastError = CONST.UIS_STATUS_OK;
            var ret = AKT.getStringFromBytes(baDataOut2);
//            return(baDataOut2);
            return(ret);
        }
    };


AKTaes.prototype.encryptText = function(dataIn) {
        this.m_bKeySet = this.keySet;
        if (this.m_bKeySet == false)
        {
            this.m_nLastError = CONST.UIS_CIPHER_KEY_NOT_SET;
            return('');
        }

//        if (typeof dataIn == 'string') {
            if (dataIn === null) {
                this.m_nLastError = CONST.UIS_INVALID_INPUT_BUFFER;
                return('');
            }

            var cypherText = AKTBase64.encode(this.encryptData(dataIn));

            return (cypherText);
/*
        } else if (typeof dataIn == 'object') {
            if ((baDataIn === null) || (baDataIn.length === 0)) {
                this.m_nLastError = CONST.UIS_INVALID_INPUT_BUFFER;
                return('');
            }

            var baDataIn = [dataIn.length];

            for (var iLoop = 0; iLoop < dataIn.length; iLoop++) {
                baDataIn[iLoop] = dataIn.charCodeAt(iLoop);
            }

            return(this.encryptText(baDataIn));
        }
 */
    },


    AKTaes.prototype.decryptText = function(cipherText){
   this.m_bKeySet = this.keySet;
        if (this.m_bKeySet == false)
        {
            this.m_nLastError = CONST.UIS_CIPHER_KEY_NOT_SET;
            return('');
        }

        if ((cipherText === null) || (cipherText.length) === 0) {
            this.m_nLastError = CONST.UIS_INVALID_INPUT_BUFFER;
            return('');
        }

        var clearText = '';
        var baDataIn = AKTBase64.decode(cipherText);  // *****  returns a string
//        alert("1084 AKT len=" + baDataIn.length);
        var baDataOut = this.decryptData(baDataIn);   // *****  returns a string

        if (baDataOut === null) {
            return('');
        }
        return(baDataOut); 
/*         
        for (var iLoop = 0; iLoop < baDataOut.length; iLoop++) {
            sp.push(baDataOut[iLoop]);
        }

        this.m_nLastError = CONST.UIS_STATUS_OK;
        return(sp.join(""));
 */       
    };

    /* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */
    /*  Encrypt/decrypt files                                                                         */
    /* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

   	AKTaes.prototype.encryptFile = function (file) {
        // use FileReader.readAsArrayBuffer to handle binary files
        var reader = new FileReader();
        reader.readAsArrayBuffer(file);
        reader.onload = function(evt) {
            $('body').css({'cursor':'wait'});

            // AKT.Aes.cbc.encrypt expects a string, but converting binary file directly to string could
            // give invalid Unicode sequences, so convert bytestream ArrayBuffer to single-byte chars
            var contentBytes = new Uint8Array(reader.result); // ≡ evt.target.result
            var contentStr = '';
            for (var i=0; i<contentBytes.length; i++) {
                contentStr += String.fromCharCode(contentBytes[i]);
            }

            var password = $('#password-file').val();

            var t1 = new Date();
            var ciphertext = AKT.Aes.cbc.encrypt(contentStr, password, 256);
            var t2 = new Date();

            // use Blob to save encrypted file
            var blob = new Blob([ciphertext], { type: 'text/plain' });
            var filename = file.name+'.encrypted';
            saveAs(blob, filename);

            $('#encrypt-file-time').html(((t2 - t1)/1000)+'s'); // display time taken
            $('body').css({'cursor':'default'});
        }
    };

    	AKTaes.prototype.decryptFile = function (file) {
        // use FileReader.ReadAsText to read (base64-encoded) ciphertext file
        var reader = new FileReader();
        reader.readAsText(file);
        reader.onload = function(evt) {
            $('body').css({'cursor':'wait'});

            var content = reader.result; // ≡ evt.target.result
            var password = $('#password-file').val();

            var t1 = new Date();
            var plaintext = AKT.Aes.cbc.decrypt(content, password, 256);
            var t2 = new Date();

            // convert single-byte character stream to ArrayBuffer bytestream
            var contentBytes = new Uint8Array(plaintext.length);
            for (var i=0; i<plaintext.length; i++) {
                contentBytes[i] = plaintext.charCodeAt(i);
            }

            // use Blob to save decrypted file
            var blob = new Blob([contentBytes], { type: 'application/octet-stream' });
            var filename = file.name.replace(/\.encrypted$/,'')+'.decrypted';
            saveAs(blob, filename);

            $('#decrypt-file-time').html(((t2 - t1)/1000)+'s'); // display time taken
            $('body').css({'cursor':'default'});
        }
      };

    
    
AKTaes.prototype.getInt = function(baDataIn, iOffset) {

        if (iOffset === undefined) {
            return(this.getInt(baDataIn, 0));
        }

        var iWord; // output word value

        iWord = 0x00000000 |  (baDataIn[iOffset + 3] & 0x000000FF) ;
        iWord = iWord      | ((baDataIn[iOffset + 2] & 0x000000FF) <<  8);
        iWord = iWord      | ((baDataIn[iOffset + 1] & 0x000000FF) << 16);
        iWord = iWord      | ((baDataIn[iOffset]     & 0x000000FF) << 24);

        return(iWord);
    };

AKTaes.prototype.getString = function(x, iOffset) {
        if (iOffset === undefined) {
            return(this.getString(x, 0));
        }

        var a, b, c, d, y = [];

        a = (x & 0x000000FF);
        x >>= 8;
        b = (x & 0x000000FF);
        x >>= 8;
        c = (x & 0x000000FF);
        x >>= 8;
        d = (x & 0x000000FF);

        y[iOffset]     = d;
        y[iOffset + 1] = c;
        y[iOffset + 2] = b;
        y[iOffset + 3] = a;

        return y;
    };



//*********************************************************************
//* Base64 - a simple base64 encoder and decoder.
//
// Modifications by Aegis from standard Base64
//
// 1) Changed the "+" to a "[" in the table of encoded bytes.
//
// 2) Changed the "/" to a "." in the table of encoded bytes.
//
// 3) Changed the fill char from "=" to "]"
//
// Both changes were required to prevent the problems that occured when
// sending web queries.  The "+" sign is converted to a [SPACE] by most
// CGI parsers, the "/" is a unix directory delimiter, and the "=" is used
// to delimit key-value pairs in a query string.



//TS: Should check for null strings being passed in
var AKTBase64 = {
    fillchar : ']',           // *****  standard is =
            // 00000000001111111111222222
            // 01234567890123456789012345
    cvt :     "ABCDEFGHIJKLMNOPQRSTUVWXYZ"
            // 22223333333333444444444455
            // 67890123456789012345678901
            + "abcdefghijklmnopqrstuvwxyz"
            // 555555556666
            // 234567890123
            + "0123456789[.]",      // *****  standard is +/

encodeStr : function(data) {
        var prt = [];
        for(var i =0; i<len; i++)
        {
        	   prt[i] = data.charCodeAt(i); 
        	   if(prt[i] > 65000)  prt[i] = prt[i] - 65536;
//        	   if(prt[i] < 0)  prt[i] = prt[i] + 256;
        }
//        alert("1284 AD data=" + prt.join());
        var retVal = this.encode(prt);
},
//
// *****  array based encode
//
encode : function(data) {
        if (typeof data == 'string') 
            return( this.encode(AKT.getBytesFromString(data)));
        var c, d, x, y, u, w, v, z;
        var len = data.length;
        var ret = [];
        var prt = [];
        var j = 0, k=0, l=0;
        var hexit = AKT.HEXFormat(data) ;      
//        alert("1300 data=" + data.join() + "\nhex=" + hexit); 
        for (var i = 0; i < len; ++i)
        {
//        	   d = data.charCodeAt(i); 
//        	   d = data[i];   // <-- 1 = a
        	   d = data[l++];   // <-- 1 = a
            prt[k++] = d;
            prt[k++] = 0;
            x = (d & 0xfc);
            c = (d >> 2) & 0x3f;
            c = (x >> 2) & 0x3f;  // *****  this is correct
//            c = (d >> 2) & 63;
            prt[k++] = c;
//            ret[j++]=(this.cvt.charAt(c));  // ****  1
            ret[j++]=(this.cvt.charCodeAt(c));  // ****  1
            u = (d & 0x03) << 6;
            c = (d << 4) & 0x3f;
//            c = (d << 4) & 63;
            i++;
//            if (++i < len)
            if (i < len)
            {
//            	 d = data.charCodeAt(i); 
//        	       d = data[i]; // <--2 = b
        	       d = data[l++]; // <--2 = b
        	       w = (d & 0xf0 ) >>2;
                prt[k++] = d;
                prt[k++] = 0;
//                c |= (d >> 4) & 0x0f;
                x = c | (d >> 4) & 0x0f;
                c =  x;
                c = ((u | w) >> 2) & 0x3f;
            }
//            ret[j++]=(this.cvt.charAt(c));  // **** 2
            ret[j++]=(this.cvt.charCodeAt(c));  // **** 2
            prt[k++] = c;
            if (i < len)
            {
//       	       d = data.charCodeAt(i); 
//        	       d = data[i]; // <-- 3 = c
//        	       d = data[l++]; // <-- 3 = c
//                prt[k++] = d;
//                prt[k++] = 0;
//                v = (d & 0xc0)>>6;
        	       z = (d & 0x0f) <<2;
                x = (d << 2)
//                c = x & 0x3f;
                c = x & 0x3f;
                i++;
                if (i < len)
                {
//       	       d = data.charCodeAt(i); 
//        	       d = data[i]; // <-- 3 = c
        	          d = data[l++]; // <-- 3 = c
                   prt[k++] = d;
                   prt[k++] = 0;
                   v = (d & 0xc0)>>6;
 //               	  x = (d >> 6) & 0x03
                	  x = (d >> 6) & 0x03;
                	  y = c | x;
                    c = y;
                    c = ( z | v) & 0x3f;
                 }
//                    c |= (d >> 6) & 0x03;

                prt[k++] = c;
//                ret[j++]=(this.cvt.charAt(c)); // **** 3
                ret[j++]=(this.cvt.charCodeAt(c)); // **** 3
            }
            else
            {
                ++i;
//                ret[j++]=( fillchar);
                ret[j++]=( this.cvt.charCodeAt(64));
            }

            if (i < len)
            {
//        	      d = data.charCodeAt(i); 
//        	      d = data[i]; 
//               prt[k++] = d;
//               prt[k++] = 0;
//               c = d & 0x3f;
               c = d & 0x3f;
               prt[k++] = c;
//               ret[j++]=(this.cvt.charAt(c));  // **** 4
                ret[j++]=( this.cvt.charCodeAt(c));
            }
            else
            {
//                ret[j++]=( fillchar);
                ret[j++]=( this.cvt.charCodeAt(64));
            }
        }
        hexit = AKT.HEXFormat(ret) ;      
//        alert("1383 prt=" + prt.join() + "\nrandom=" + hexit);
        var retS = AKT.getStringFromBytes(ret);
//        return(ret.join(""));
        return(retS);
    },
    
    
decode : function(data) {
        if (typeof data == 'string') 
             return( this.decode(AKT.getBytesFromString(data)));
        var c, d, e, f;
        var c1, tStr = "";
        var j = 0;
        var len = data.length;
        var ret = [], prt = [], prtS = [];
        var l = 0, k =0, n=0;
//        alert("166 data=" + data.join());
        for (var i = 0; i < len; ++i)
        {
//            c = this.cvt.indexOf(data[l++]);
            f = String.fromCharCode(data[l++]);  // <-- 1
            prtS[n++] = f;
            c = this.cvt.indexOf(f);
            prt[k++] = c;
            ++i;
//            c1 = this.cvt.indexOf(data[l++]);
            f = String.fromCharCode(data[l++]);  // <-- 2
            prtS[n++] = f;
            c1 = this.cvt.indexOf(f);
            prt[k++] = c1;
//            c = ((c << 2) | ((c1 >> 4) & 0x3));
            e = ((c << 2) | ((c1 >> 4) & 0x3));
            d = String.fromCharCode(e);
            tStr +=d;
//            ret[j++] = d;
            ret[j++] = e;
            if (++i < len)
            {
//                c = data[l++];
                f = String.fromCharCode(data[l++]);  // <-- 3
                prtS[n++] = f;
                c = this.cvt.indexOf(f);
                prt[k++] = c;
//                if (fillchar == c)
//                if (this.cvt.indexOf(c) == 64)
                if (this.cvt.indexOf(f) == 64)
                    break;

                c = this.cvt.indexOf( f);
//                c1 = ((c1 << 4) & 0xf0) | ((c >> 2) & 0xf);
                e = ((c1 << 4) & 0xf0) | ((c >> 2) & 0xf);
                d = String.fromCharCode(e);
                tStr +=d;
//                ret[j++] = d;
                ret[j++] = e;
            }

            if (++i < len)
            {
//                c1 = data[l++];
            f = String.fromCharCode(data[l++]);  // <-- 4
            prtS[n++] = f;
            c1 = this.cvt.indexOf(f);
            prt[k++] = c1;
//                if (fillchar == c1)
//                if (this.cvt.indexOf(c1) == 64)
                if (this.cvt.indexOf(f) == 64)
                    break;

//                c1 = this.cvt.indexOf( c1);
                c1 = this.cvt.indexOf( f);
//                c = ((c << 6) & 0xc0) | c1;
                e = ((c << 6) & 0xc0) | c1;
                d = String.fromCharCode(e);
                tStr +=d;
//                ret[j++] = d;
                ret[j++] = e;
            }
        }
//        alert("198 B j=" + j + " data=" + ret.join() + "\nprt=" + prt.join()
//         + "\nprtS=" + prtS.join() + "\ntStr=" + tStr);
        var retStr = AKT.getStringFromBytes(ret);
        return(retStr);
//        return(ret.join(""));
    }
};
var AKTCM = {
	 m_bKeySet:true,
	 m_nLastError:0,
    m_bAppendEDC:true,
    aesCM : new AKTaes(),
    Uaaes : new AKTaes(),
    m_K5 : [],
//    aesCM :,
    /**
	 * EncryptRaw
	 **/
setEDC : function(EDC) 
	{
		this.m_bAppendEDC = EDC;
		if(this.m_bKeySet)
		   this.aesCM.setEDC(EDC);
	},
initializeCM : function(K5)
{
//	this.aesCM = AKTaesX;
	this.aesCM.initialize(K5);
},	

encryptTextCM : function( payload)
{
	return(this.aesCM.encryptText(payload));
},	

decryptTextCM : function(  payload)
{
	return(this.aesCM.decryptText(payload));
},	

encryptDataCM : function( payload)
{
	return(this.aesCM.encryptSata(payload));
},	

decryptDataCM : function(  payload)
{
	return(this.aesCM.decryptData(payload));
},	
encryptRawCM : function( payload)
{
	return(this.aesCM.encryptRaw(payload));
},	

decryptRawCM : function(  payload)
{
	return(this.aesCM.decryptRaw(payload));
},	


makeK5 : function(u,p)
{
	   var bMakeK5 = false;
      var bUserSeed = [];  // *****  will be 2 * SHS_DIGEST_SIZE
      var bUserHash = AKTSha1.GetHash(u);
      var uhex      = AKT.HEXFormat(bUserHash);
      var bU        = AKT.getBytesFromString(bUserHash);
      var bPassHash = AKTSha1.GetHash(p);
      var bP        = AKT.getBytesFromString(bPassHash);
      for(var i=0; i<CONST.SHS_DIGEST_SIZE; i++)
         bUserSeed[i] = bU[i];
      for(var i=0; i<CONST.SHS_DIGEST_SIZE; i++)
         bUserSeed[i + CONST.SHS_DIGEST_SIZE] = bP[i];
      var hexUP = AKT.HEXFormat(bUserSeed);
      var hexB  = AKTBase64.encode(bUserSeed);
      // Note: the SetGeneratorSeed() method will perform an internal
      //       SHA-1 hash on the input data prior to seeding.
      var prng = AKTPRNG;
      prng.initialize();
//      if ((prng.SetGeneratorSeedBytes(bUserSeed) == false))
//         return(null);
       
       prng.SetGeneratorSeedBytes(bUserSeed) ;
       this.bMakeK5 = true;  
       this.m_K5 = prng.GetRandomString();
//       alert("1492 K5=" + m_K5);
	    this.aesCM.initialize(this.m_K5);
		 this.aesCM.m_bAppendEDC = true;
       return(this.m_K5);

},
//   private boolean MakeU5()
makeU5 : function(u)
   {
//   	alert("1502 " + this.bMakeK5 + " u=" + u);
      if ((u == null) || !this.bMakeK5)
      {
         return("");
      }

      var encb    = AKT.getBytesFromString(this.m_K5);
      var ench    = AKT.HEXFormat(encb);
      if(ench == null) ench    = AKT.HEXFormat(m_K5);
      var encB64  = AKTBase64.encode(this.m_K5);
//      alert("1533 u=" + u + "\nm_khex=" + ench + "\nm_kB64=" + encB64);
      this.aesCM.setEDC(false);
//      if(u.length > CONST.SHS_DIGEST_SIZE)
//          u = AKTSha1.GetHash(u);
      var encUser = this.aesCM.encryptData(u);
      this.aesCM.setEDC(true);
      var encb    = AKT.getBytesFromString(encUser);
      var ench    = AKT.HEXFormat(encb);
      var encB64  = AKTBase64.encode(encUser);
//      alert("1487 encUser=" + encB64);
//      alert("1519 len=" + encUser.length + " encUser=" + encUser);
      if (encUser.length == 0)
      {
         return("");
      }

      var m_U5 = [],
      // Note: the SetGeneratorSeed() method will perform an internal
      //       SHA-1 hash on the input data prior to seeding.
      PRNG = AKTPRNG;
      PRNG.SetGeneratorSeed(encUser);
      var m_U5 = PRNG.GetRandomString();
//      alert("1519 len=" + m_U5.length + " U5=" + m_U5);
      if(m_U5.length != CONST.SHS_DIGEST_SIZE)
         return("");
      return(m_U5);
   },
   
   makeC_R : function()
   {
      var CKey = [];
      var PRNG = AKTPRNG;
      PRNG.initialize();
      var ranKey = PRNG.GetRandomString(),          // *****  gets 20 byte random String
      rand       = AKT.getBytesFromString(ranKey);  // *****  need to use bytes
      CKey       = arrayCopy(rand, 0,0, CONST.UA_SIZE);
      this.aesCM.m_bAppendEDC = true;                     // *****  force EDC
      var cvalue = this.aesCM.encryptText(CKey);
      return(cvalue);
    	
   },

	makeCValue : function()
	   {
	      var CKey = [];
	/*
	      var ranKey = PRNG.GetRandomString(),          // *****  gets 20 byte random String
	      rand       = AKT.getBytesFromString(ranKey);  // *****  need to use bytes
	      CKey       = arrayCopy(rand, 0,0, CONST.UA_SIZE);
	      this.aesCM.m_bAppendEDC = true;                     // *****  force EDC
	      var cvalue = this.aesCM.encryptText(CKey);
	      return(cvalue);
	 */
	      if (m_bUsername == null)
	      {
	         m_nLastError = CONST.UIS_USERNAME_ERROR;
	         return(false);
	      }
	      // Calculate the Ua value
	      var tmpUa = new Array(CONST.SHS_DIGEST_SIZE);
//	      uisPRNG PRNG = new uisPRNG();
	      var PRNG = AKTPRNG;
	      PRNG.initialize();
	      // Note: the SetGeneratorSeed() method will perform an internal
	      //       SHA-1 hash on the input data prior to seeding.
	      if ((PRNG.SetGeneratorSeed(m_bUsername) == false)
	       || (PRNG.GetRandomString(tmpUa) == false))
	      {
//	         long nResult = PRNG.GetLastError();
	         for (var iLoop = 0; iLoop < tmpUa.length; iLoop++)
	         {
	            tmpUa[iLoop] = 0;
	         }
	         m_U5 = null;
	         m_nLastError = CONST.UIS_INVALID_REQUEST;
	         return(false);
	      }
	      m_Ua = new Array(UA_SIZE);
	      System.arraycopy(tmpUa, 0, m_Ua, 0, UA_SIZE);
	      // Make the appropriate C value
	      var CKey = new Array(CONST.AES_KEY_SIZE);
	         // C = c->(K5 + Ua)
	         if (!MakeK5())
	         {
	            return(false);
	         }
//	         var arrayCopy = function(src, srcPos, destPos, length) {

	      CKey = AKT.arrayCopy(m_K5, 0, 0, CONST.SHS_DIGEST_SIZE);
	      // Add Ua to key and encrypt c value
	      CKey = AKT.arrayCopy(m_Ua, 0, CONST.SHS_DIGEST_SIZE, UA_SIZE);
//	      uisAES Uaaes = new uisAES(true);
		  this.Uaaes.initialize(this.m_K5);
		  this.Uaaes.m_bAppendEDC = true;
//	      String mCS = LIB.GetStringFromBytes(m_c);
	      var c = this.Uaaes.encryptData(m_c);  // *****  do not base64 here
	      m_C = AKT.GetStringFromBytes(c);
	      return(true);
	   },
   
encryptUsingK5 : function(K5,payLoad)   
{
},
decryptUsingK5 : function(K5,payLoad)   
{
},
makeK5SessionKey : function(K5,session)   
{
	var comp = "" + K5 + session;
	var hashit = AKTSha256;
	var retVal = hashit.hasher(comp);
	return(retVal);
}
};

//
//    COPYRIGHT 2002 BY Aegis Systems Inc., VERNON, BC, CANADA
//
// TITLE:       AKTPRNG.js
//
// DESCRIPTION: Interface of the UIS Pseudo Random Number Generator class.
//              This implementation is based on the PRNG detailed in FIPS 186-2
//              Appendix 3.1, using SHA-1 for the G function.
//
// NOTES:
//              - The module's implementation is re-entrant.  However, the
//                class interface is not.  Therefore each thread should use
//                its own instance of the class.  E.g. two threads may
//                concurrently call GetRandomString as long as they invoke the
//                call on seperate instances of the class.
//
// AUTHOR:      Lynn Spraggs(PhD) logic and analysis
//              Jonathan Martin (C++)
//              Lynn Spraggs (Java port)
//
/*
   public uisPRNG()
   public boolean GetRandomString(byte[] pRandomString)
   public boolean SetGeneratorSeed(byte[] pSeed)
   public boolean SetGeneratorSeed(byte[] pSeed, int nSeedLength)
   public long GetLastError()
   public long PerformSelfTest()
   public void Zeroize()
 */
/* 
package AKT.CryptoModule.PRNG;


import java.util.Date;
import java.util.Random;
import AKT.Common.CONST;
import AKT.CryptoModule.Hash.SHA1;
 */

/* jshint node:true *//* global define, escape, unescape */
'use strict';
var AKTPRNG = {
   m_nLastError : 0,
   m_Seed     : [],
   m_Previous : [],
   bufNotUsed : [],
   
   SetGeneratorSeedFinal : function(pSeed, nSeedLength)
   {
      if (this.CheckModuleStatus())
      {
         this.FIPS186_2_RNG_SetSeed(pSeed, nSeedLength);
      }

      return (this.m_nLastError == CONST.UIS_STATUS_OK);
   },


//   public void Zeroize()
   Zeroize : function()
   {
      this.m_nLastError = CONST.UIS_STATUS_OK;
      for (var iLoop = 0; iLoop < CONST.SHS_DIGEST_SIZE; iLoop++)
      {
         this.m_Seed[iLoop] = 0;
         this.m_Previous[iLoop] = 0;
      }
//      var DefaultSeed = GetDefaultSeed();
//      SetGeneratorSeed(DefaultSeed, DefaultSeed.length);
   },

   // Add two 160-bit numbers represented as arrays of SHS_DIGEST_SIZE bytes.
   // The numbers are big-endian, MSB first, so addition is done from the end
   // of the buffer to the beginning.
//   private void AddSHADigestWithCarry(byte[] dest, byte[] add1, byte[] add2, int cy)
   AddSHADigestWithCarry : function(dest,add1,add2,cy)
   {
      var carry = cy;

      for (var i = CONST.SHS_DIGEST_SIZE - 1; i >= 0; --i)
      {
         // add 256 to negative numbers to compensate for byte signing
         carry += (add1[i] >= 0 ? add1[i] : add1[i] + 256)
                + (add2[i] >= 0 ? add2[i] : add2[i] + 256);
         dest[i] = carry & 0xFF;
         carry >>= 8;
      }
   },

//   private void FIPS186_2_RNG_GetRandom(byte[] pRandomString)
   FIPS186_2_RNG_GetRandom : function( pRandomString)
   {
      AKTSha1.init();
      AKTSha1.update(this.m_Seed, 0, CONST.SHS_DIGEST_SIZE);

      // The PRNG specified in FIPS 186-2 Appendix 3.1 uses a function, G,
      // which has the same initialization and compression functions as
      // SHA1 180-1, but uses different padding.  FIPS 186-2 Appendix 3.3
      // specifies that the input seed be padded with 0's until the size
      // reaches 512 bits.
      var bufZeros    = [ 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                          0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                          0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0,
                          0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0 ];

      AKTSha1.update(bufZeros, 0, CONST.SHS_DATASIZE - CONST.SHS_DIGEST_SIZE);

      var hashed = AKTSha1.finish();
      
     if (hashed.length == CONST.SHS_DIGEST_SIZE)
      {
         var tmpArray = AKT.getBytesFromString(hashed);
      for(var i=0; i<tmpArray.length; i++)
         if(tmpArray[i] > 127 )  tmpArray[i] = tmpArray[i] -256;
 
         for (var iLoop = 0; iLoop < tmpArray.length; iLoop++)
         {
           pRandomString[iLoop] = tmpArray[iLoop];
         }
      }
      else
      {
         for (var iLoop = 0; iLoop < CONST.SHS_DIGEST_SIZE; iLoop++)
         {
            pRandomString[iLoop] = 0;
         }
      }

      var match = true;
      for (var iLoop = 0; iLoop < CONST.SHS_DIGEST_SIZE; iLoop++)
      {
         if (this.m_Previous[iLoop] != pRandomString[iLoop])
         {
            match = false;
            break;
         }
      }
      if (match == true)
      {
         this.m_nLastError = CONST.UIS_PRNG_CONTINUOUS_TEST_FAILED;
      }

      for (var iLoop = 0; iLoop < CONST.SHS_DIGEST_SIZE; iLoop++)
      {
         this.m_Previous[iLoop] = pRandomString[iLoop];
      }

      this.AddSHADigestWithCarry(this.m_Seed, this.m_Seed, pRandomString, 1);
      for(var i=0; i<this.m_Seed.length; i++)
         if(this.m_Seed[i] > 127 )  this.m_Seed[i] = this.m_Seed[i] -256;
   },

//   private byte [] GetDefaultSeed()
   GetDefaultSeed : function()
   {
      var bufOSSeed = [];
      // For now we are using the current system time to generate a
      // default seed.  Since this is very predictable, this method is
      // not being made public.  It is merely here to provide the class
      // to internally set itself with a seed for a baseline to the
      // continuous test.

//      tt = new Date();
//      timetest = tt.getTime();
//      Random rn = new Random(timetest);
      var rndom =[];
      var m = 0x80000000; // 2**31;
      // Get a random 64 bit long and convert it to 8 bytes.  Once all
      // 8 bytes are extracted from the long, get another random 64 bit
      // long and repeat until the seed is full.
      var  iShift  = 0;
//      tmpLong = rn.nextLong();
      var tmpLong = Math.floor((Math.random()) * (m-1));
//      alert("178 P time=" + tmpLong);
      for (var iLoop = 0; iLoop < CONST.SHS_DATASIZE; iLoop++)
      {
         // extract next 8 bits from long
         bufOSSeed[iLoop] = ((tmpLong >> iShift) & 0x000000FF);

         // increment shift counter and test if we've exhausted the long
         iShift += 8;
         if (iShift == (32 - 8))
         {
//            tmpLong = rn.nextLong();
            tmpLong = Math.floor((Math.random() -.0000333) * (m-1));
            iShift = 0;
         }
      }
      return(bufOSSeed);
   },

//   private void FIPS186_2_RNG_SetSeed(byte[] pSeed, int nSeedLength)
   FIPS186_2_RNG_SetSeed : function( pSeed, nSeedLength)
   {
      if ((pSeed == null) || (nSeedLength < 1))
      {
         return null;
      }

//      AKT.Sha1.init();
//      AKT.Sha1.update(pSeed, 0, nSeedLength);
//      AKT.Sha1.finish();
      var hashed = AKTSha1.GetHash(pSeed, 0, nSeedLength); // *****  send bytes
      var tmpArray = AKT.getBytesFromString(hashed);
      for(var i=0; i<tmpArray.length; i++)
         if(tmpArray[i] > 127 )  tmpArray[i] = tmpArray[i] -256;
      if (tmpArray != null)
      {

         for (var iLoop = 0; iLoop < tmpArray.length; iLoop++)
         {
            this.m_Seed[iLoop] = tmpArray[iLoop];
         }
      }
      else
      {
         for (var iLoop = 0; iLoop < CONST.SHS_DIGEST_SIZE; iLoop++)
         {
            this.m_Seed[iLoop] = 0;
         }
      }
   },
   
initialize : function()
{
   this.m_nLastError = CONST.UIS_STATUS_OK;


      this.Zeroize();

      // FIPS 140-2 required continuous self test.
      // If each call to a RNG produces blocks of n bits (where n > 15), the
      // first n-bit block generated after power-up, initialization, or reset
      // shall not be used, but shall be saved for comparison with the next
      // n-bit block to be generated. Each subsequent generation of an n-bit
      // block shall be compared with the previously generated block. The test
      // shall fail if any two compared n-bit blocks are equal.
      var DefaultSeed = this.GetDefaultSeed();

      // Note: the SetGeneratorSeedFinal() method will perform an internal
      //       SHA-1 hash on the input data prior to seeding.
      this.SetGeneratorSeedFinal(DefaultSeed, DefaultSeed.length);
   },

//   protected void finalize()
finalize : function()
   {
      this.Zeroize();
   },

//   private boolean CheckModuleStatus()
CheckModuleStatus : function()
{
      return(this.m_nLastError == CONST.UIS_STATUS_OK);
   },

//   public boolean GetRandomString(byte[] pRandomString)
//uisPRNG.GetRandomString : function(pRandomString)
GetRandomString : function()
   {
      // Public interface is disabled during self tests and if the continuous
      // self test fails.
//      	alert("276 P " + uisPRNG.CheckModuleStatus() + " " + CONST.UIS_STATUS_OK);
      var pRandomString = [];
      if (this.CheckModuleStatus())
      {
//      	alert("279 P calling FIPS186_2_RNG_GetRandom(pRandomString)");
         this.FIPS186_2_RNG_GetRandom(pRandomString);
      }
//      alert("299 P return=" + pRandomString.join());
      var pRandRet = AKT.getStringFromBytes(pRandomString);
//      return ( pRandomString);
      return ( pRandRet);
   },

   // Note: the SetGeneratorSeed() method will perform an internal
   //       SHA-1 hash on the input data prior to seeding.
//   public boolean SetGeneratorSeed(byte[] pSeed)
SetGeneratorSeed : function(pSeedIn)
   {
        if (typeof pSeedIn != 'string') 
            return( this.SetGeneratorSeed(AKT.getStringFromBytes(pSeedIn)));
//   	alert("308 pSeedIn=" + pSeedIn);
   	var pSeed = AKT.getBytesFromString(pSeedIn);
//   	alert("289 P uisPRNG.SetGeneratorSeed");
      return(this.SetGeneratorSeedFinal(pSeed, pSeed.length));
   },

SetGeneratorSeedBytes : function(pSeed)
   {
      return(this.SetGeneratorSeedFinal(pSeed, pSeed.length));
   },

//   public long GetLastError()
GetLastError : function( )
   {
      return(this.m_nLastError);
   },

//   public long PerformSelfTest()
PerformSelfTest : function()
   {
//   	var j=0;
//   	alert("295 PRNG " + uisPRNG.CheckModuleStatus() + " " + CONST.UIS_STATUS_OK);
//   	if(j >= 0) exit(0);
      if (this.CheckModuleStatus())
      {
         // Disable PRNG public interface while we run the test.
         this.m_nLastError = CONST.UIS_PERFORMING_SELF_TEST;

         var bufKnownAnswer =
         [
            0xc9, 0xc7, 0x65, 0xc8, 0xd3,
            0xc0, 0xb9, 0x43, 0xba, 0x9f,
            0xb9, 0xe2, 0xf8, 0x8a, 0xac,
            0x81, 0xda, 0x26, 0x4b, 0x9f
         ];

         var bufKnownSeed =
         [
            0x6F, 0x9C, 0x85, 0x43, 0x0A,
            0xA0, 0xF2, 0x88, 0x7D, 0x05,
            0xD0, 0x43, 0x65, 0x21, 0x84,
            0x5D, 0x6E, 0xC7, 0x0B, 0xCD
         ];
         var out_blk = [];
			for(var j=0; j<bufKnownSeed.length; j++)
			   out_blk[j]     = String.fromCharCode(bufKnownSeed[j]);
      var retText =out_blk.join(""); 

         var bufComputed = [];
//         alert("314 PRNG " + CONST.SHS_DIGEST_SIZE);
//         FIPS186_2_RNG_SetSeed(retText, CONST.SHS_DIGEST_SIZE);
        this.FIPS186_2_RNG_SetSeed(bufKnownSeed, CONST.SHS_DIGEST_SIZE);
//         alert("316 PRNG");
         this.FIPS186_2_RNG_GetRandom(bufComputed);
//         alert("318 PRNG " + CONST.SHS_DIGEST_SIZE);
         var matchIt = true;
         var toReturn = 0;
         for (var iLoop = 0; iLoop < CONST.SHS_DIGEST_SIZE; iLoop++)
         {
            if (bufComputed[iLoop] != bufKnownAnswer[iLoop])
            {
               matchIt = false;
            }
         }
         if (matchIt == true)
         {
            this.m_nLastError = CONST.UIS_STATUS_OK;
            
         }
         else
         {
            this.m_nLastError = CONST.UIS_PRNG_SELF_TEST_FAILED;
         }

      var DefaultSeed = this.GetDefaultSeed();

      // Note: the SetGeneratorSeed() method will perform an internal
      //       SHA-1 hash on the input data prior to seeding.
      this.SetGeneratorSeedFinal(DefaultSeed, DefaultSeed.length);
      }  
      toReturn = this.m_nLastError;
      return (this.m_nLastError);
      }
   };

/*
 * SHA1.java - An implementation of the SHA-1 Algorithm
 *
 * This version by Chuck McManis (cmcmanis@netcom.com) and
 * still public domain.
 *
 * Based on the C code that Steve Reid wrote his header was :
 *      SHA-1 in C
 *      By Steve Reid <steve@edmweb.com>
 *      100% Public Domain
 *
 *      Test Vectors (from FIPS PUB 180-1)
 *       - all tests performed in SHA1Test.java
 *      "abc"
 *      A9993E36 4706816A BA3E2571 7850C26C 9CD0D89D
 *      "abcdbcdecdefdefgefghfghighijhijkijkljklmklmnlmnomnopnopq"
 *      84983E44 1C3BD26E BAAE4AA1 F95129E5 E54670F1
 *      A million repetitions of "a"
 *      34AA973C D4C4DAA4 F61EEB2B DBAD2731 6534016F
 *
 * I've run his test vectors through the code and they all pass.
 */
//'use strict';
//package AKT.CryptoModule.Hash;

var AKTSha1 = {
   K : [ ],
   kount : 0,
	ndigestBits : 20,
   statX : [],
   count: 0,
   digestBits : [],
   block : [],
   blockIndex : 0,
   digestValid : false,

//public final class SHA1 extends MessageDigest
//{
//   public void Zeroize()
   /*
    * The following array forms the basis for the transform
    * buffer. Update puts bytes into this buffer and then
    * transform adds it into the this.statX of the digest.
    */

   /*
    * These functions are taken out of #defines in Steve's
    * code. Java doesn't have a preprocessor so the first
    * step is to just promote them to real methods.
    * Later we can optimize them out into inline code,
    * note that by making them final some compilers will
    * inline them when given the -O flag.
    */
//   final int rol(int value, int bits)
   rol : function(value, bits)
   {
      var q = (value << bits) | (value >>> (32 - bits));
      return(q);
   },

//   final int blk0(int i)
   blk0 : function(i)
   {
      this.block[i] = (this.rol(this.block[i],24) & 0xFF00FF00) | (this.rol(this.block[i],8) & 0x00FF00FF);
      return(this.block[i]);
   },

//   final int blk(int i)
   blk : function( i)
   {
   	  
//      this.block[i&15] = (this.rol(this.block[(i+13)&15]^this.block[(i+8)&15]^
//                        this.block[(i+2)&15]^this.block[i&15], 1)) & 0xffffffff;
      var j = (i+13)&15;
      var k = i&15;
      var x = this.block[j];
      var y = this.block[(i+8)&15];
      var w = this.block[(i+2)&15];
      var z = this.block[i&15];
      var a = (this.rol(x^y^w^z, 1));
//      alert("85 i=" + i + " j=" + j + " k=" + k + " x=" + x + " y=" + y + " w=" + w + " z=" + z);
//      if(k == 1) alert("88 this.block=" + this.block.join());
      this.block[k] = a & 0xffffffff;                  
      return(a);
   },

//   final void R0(int data[], int v, int w, int x , int y, int z, int i)
   R0 : function( data,  v,  w,  x ,  y,  z,  i)
   {
//      data[z] += (((data[w] & (data[x] ^ data[y] )) ^ data[y]) +
//                              this.blk0(i) + this.K[0] + this.rol(data[v] ,5)) & 0xffffffff;
//      data[w] = this.rol(data[w], 30);
   	   var c = data[z];
      var a = (((data[w] & (data[x] ^ data[y] )) ^ data[y]) +
                              this.blk0(i) + this.K[0] + this.rol(data[v] ,5)) & 0xffffffff;
      var b   = this.rol(data[w], 30);
      data[z] = ( a + c) & 0xffffffff;
      data[w] = b & 0xffffffff;
   },

//   final void R1(int data[], int v, int w, int x, int y, int z, int i)
   R1 : function( data,  v,  w,  x,  y,  z,  i)
   {
//      data[z] += (((data[w] & (data[x] ^ data[y])) ^ data[y]) +
//                              this.blk(i) + this.K[0] + this.rol(data[v] ,5)) & 0xffffffff;
//      data[w] = this.rol(data[w], 30);
      var c = data[z] & 0xffffffff;
      var d = data[x] & 0xffffffff;
      var e = data[y] & 0xffffffff;
      var f = data[w] & 0xffffffff;
      var g = data[v] & 0xffffffff;
//      var a = (((data[w] & (data[x] ^ data[y])) ^ data[y]) +
//                              this.blk(i) + this.K[0] + this.rol(data[v] ,5)) & 0xffffffff;
      var a = (((f & (d ^ e)) ^ e) + this.blk(i) + this.K[0] + this.rol(g ,5)) & 0xffffffff;
      var b   = this.rol(data[w], 30);
      data[z] = ( a + c) & 0xffffffff;
      data[w] = b & 0xffffffff;
   },

//   final void R2(int data[], int v, int w, int x, int y, int z, int i)
   R2 : function( data,  v,  w,  x,  y,  z,  i)
   {
//      data[z] += ((data[w] ^ data[x] ^ data[y]) +
//                              this.blk(i) + this.K[1] + this.rol(data[v] ,5)) & 0xffffffff;
//      data[w] = this.rol(data[w], 30);
   	   var c = data[z];
      var a = ((data[w] ^ data[x] ^ data[y]) +
                              this.blk(i) + this.K[1] + this.rol(data[v] ,5)) & 0xffffffff;
      var b   = this.rol(data[w], 30);
      data[z] = ( a + c) & 0xffffffff;
      data[w] = b & 0xffffffff;
   },

//   final void R3(int data[], int v, int w, int x, int y, int z, int i)
   R3 : function( data,  v,  w,  x,  y,  z,  i)
   {
 //     data[z] += ((((data[w] | data[x]) & data[y]) | (data[w] & data[x])) +
 //                             this.blk(i) + this.K[2] + this.rol(data[v] ,5)) & 0xffffffff;
 //     data[w] = this.rol(data[w], 30);
   	   var c = data[z];
      var a = ((((data[w] | data[x]) & data[y]) | (data[w] & data[x])) +
                              this.blk(i) + this.K[2] + this.rol(data[v] ,5)) & 0xffffffff;
      var b   = this.rol(data[w], 30);
      data[z] = ( a + c) & 0xffffffff;
      data[w] = b & 0xffffffff;
   },

//   final void R4(int data[], int v, int w, int x, int y, int z, int i)
   R4 : function( data,  v,  w,  x,  y,  z,  i)
   {
//      data[z] += ((data[w] ^ data[x] ^ data[y]) +
//                              this.blk(i) + this.K[3] + this.rol(data[v] ,5)) & 0xffffffff;
//      data[w] = this.rol(data[w], 30);
   	   var c = data[z];
      var a = ((data[w] ^ data[x] ^ data[y]) +
                              this.blk(i) + this.K[3] + this.rol(data[v] ,5)) & 0xffffffff;
      var b   = this.rol(data[w], 30);
      data[z] = ( a + c) & 0xffffffff;
      data[w] = b & 0xffffffff;
   },



   /**
    * Hash a single 512-bit this.block. This is the core of the algorithm.
    *
    * Note that working with arrays is very inefficent in Java as it
    * does a class cast check each time you store into the array.
    *
    */

   transform : function()
   {
      // Copy context->this.statX[] to working vars
      var dd = [];
      for(var i=0; i<4; i++)
         this.K[i] = 0x00000000; 
      this.K[0] = this.K[0] |   0x5a827999;  
      this.K[1] = this.K[1] |   0x6ed9eba1;  
      this.K[2] = this.K[2] |   0x8f1bbcdc;  
      this.K[3] = this.K[3] |   0xca62c1d6;  
//      alert("136 K=" + K.join());
      dd[0] = this.statX[0];
      dd[1] = this.statX[1];
      dd[2] = this.statX[2];
      dd[3] = this.statX[3];
      dd[4] = this.statX[4];
//      alert("140  dd=" + dd[0] + " " + dd[1] + " " + dd[2]
//          + " " + dd[3]+ " " + dd[4]);
      // 4 rounds of 20 operations each. Loop unrolled.
//      alethis.Rt("150 this.block=" + this.block.join());
      this.R0(dd,0,1,2,3,4, 0); this.R0(dd,4,0,1,2,3, 1); this.R0(dd,3,4,0,1,2, 2); this.R0(dd,2,3,4,0,1, 3);
//      alethis.Rt("152 this.block=" + this.block.join());
      this.R0(dd,1,2,3,4,0, 4); this.R0(dd,0,1,2,3,4, 5); this.R0(dd,4,0,1,2,3, 6); this.R0(dd,3,4,0,1,2, 7);
//      alethis.Rt("154 dd=" + dd.join());
      this.R0(dd,2,3,4,0,1, 8); this.R0(dd,1,2,3,4,0, 9); this.R0(dd,0,1,2,3,4,10); this.R0(dd,4,0,1,2,3,11);
//      alethis.Rt("156 dd=" + dd.join());
      this.R0(dd,3,4,0,1,2,12); this.R0(dd,2,3,4,0,1,13); this.R0(dd,1,2,3,4,0,14); this.R0(dd,0,1,2,3,4,15);
//      alethis.Rt("158 dd=" + dd.join());

      this.R1(dd,4,0,1,2,3,16); this.R1(dd,3,4,0,1,2,17); this.R1(dd,2,3,4,0,1,18); this.R1(dd,1,2,3,4,0,19);
//      alethis.Rt("161 this.R1 dd=" + dd.join());
//      if(this.ndigestBits == 20) exit(0);
      this.R2(dd,0,1,2,3,4,20); this.R2(dd,4,0,1,2,3,21); this.R2(dd,3,4,0,1,2,22); this.R2(dd,2,3,4,0,1,23);
      this.R2(dd,1,2,3,4,0,24); this.R2(dd,0,1,2,3,4,25); this.R2(dd,4,0,1,2,3,26); this.R2(dd,3,4,0,1,2,27);
      this.R2(dd,2,3,4,0,1,28); this.R2(dd,1,2,3,4,0,29); this.R2(dd,0,1,2,3,4,30); this.R2(dd,4,0,1,2,3,31);
      this.R2(dd,3,4,0,1,2,32); this.R2(dd,2,3,4,0,1,33); this.R2(dd,1,2,3,4,0,34); this.R2(dd,0,1,2,3,4,35);
      this.R2(dd,4,0,1,2,3,36); this.R2(dd,3,4,0,1,2,37); this.R2(dd,2,3,4,0,1,38); this.R2(dd,1,2,3,4,0,39);
//      alethis.Rt("215 this.R2 dd=" + dd.join());

      this.R3(dd,0,1,2,3,4,40); this.R3(dd,4,0,1,2,3,41); this.R3(dd,3,4,0,1,2,42); this.R3(dd,2,3,4,0,1,43);
      this.R3(dd,1,2,3,4,0,44); this.R3(dd,0,1,2,3,4,45); this.R3(dd,4,0,1,2,3,46); this.R3(dd,3,4,0,1,2,47);
      this.R3(dd,2,3,4,0,1,48); this.R3(dd,1,2,3,4,0,49); this.R3(dd,0,1,2,3,4,50); this.R3(dd,4,0,1,2,3,51);
      this.R3(dd,3,4,0,1,2,52); this.R3(dd,2,3,4,0,1,53); this.R3(dd,1,2,3,4,0,54); this.R3(dd,0,1,2,3,4,55);
      this.R3(dd,4,0,1,2,3,56); this.R3(dd,3,4,0,1,2,57); this.R3(dd,2,3,4,0,1,58); this.R3(dd,1,2,3,4,0,59);
//      alethis.Rt("222 this.R3 dd=" + dd.join());
 
      this.R4(dd,0,1,2,3,4,60); this.R4(dd,4,0,1,2,3,61); this.R4(dd,3,4,0,1,2,62); this.R4(dd,2,3,4,0,1,63);
      this.R4(dd,1,2,3,4,0,64); this.R4(dd,0,1,2,3,4,65); this.R4(dd,4,0,1,2,3,66); this.R4(dd,3,4,0,1,2,67);
      this.R4(dd,2,3,4,0,1,68); this.R4(dd,1,2,3,4,0,69); this.R4(dd,0,1,2,3,4,70); this.R4(dd,4,0,1,2,3,71);
      this.R4(dd,3,4,0,1,2,72); this.R4(dd,2,3,4,0,1,73); this.R4(dd,1,2,3,4,0,74); this.R4(dd,0,1,2,3,4,75);
      this.R4(dd,4,0,1,2,3,76); this.R4(dd,3,4,0,1,2,77); this.R4(dd,2,3,4,0,1,78); this.R4(dd,1,2,3,4,0,79);
      // Add the wothis.Rking vathis.Rs back into context.this.statX[]
//      alert("230 R4 dd=" + dd[0] + " " + dd[1] + " " + dd[2]
//          + " " + dd[3]+ " " + dd[4]);

      this.statX[0] += dd[0];
      this.statX[1] += dd[1];
      this.statX[2] += dd[2];
      this.statX[3] += dd[3];
      this.statX[4] += dd[4];
   },

   // SHA1Init - Initialize new context
//   public void init()

   init : function()
   {
   	   this.statX = [];
      for(var i = 0; i<5; i++)
         this.statX[i] = 0x00000000;
      this.count = 0;
      for(var i =0; i<16; i++)
         this.block[i] = 0x00000000;
      for (var iLoop = 0; iLoop < this.ndigestBits; iLoop++)
      {
         this.digestBits[iLoop] = 0x00000000;
      }
      // SHA1 initialization constants
      this.statX[0] = this.statX[0] | 0x67452301;
//      this.statX[0] = Aes_get_word(0x67,0x45,0x23,0x01);
      this.statX[1] =  this.statX[1] | 0xEFCDAB89;
      this.statX[2] =  this.statX[2] | 0x98BADCFE;
      this.statX[3] =  this.statX[3] |  0x10325476;
      this.statX[4] =  this.statX[4] |  0xC3D2E1F0;
//      alert("190  this.statX=" + this.statX[0] + " " + this.statX[1] + " " + this.statX[2]
//          + " " + this.statX[3]+ " " + this.statX[4]);
      this.count = 0;
      for(var i=0; i<20; i++)
         this.digestBits[i] = 0x00;
      this.digestValid = false;
      this.blockIndex = 0;
   },

   /**
    * Add one byte to the digest. When this is implemented
    * all of the abstract class methods end up calling
    * this method for types other than bytes.
    */
   updateHash : function(b)
   {
      var mask = (8 * (this.blockIndex & 3));

      this.count += 8;
      this.block[this.blockIndex >> 2] &= ~(0xff << mask);
      this.block[this.blockIndex >> 2] |= (b & 0xff) << mask;
      this.blockIndex++;
//      if(this.blockIndex > 56)
//      	  alert("283 " + this.blockIndex + " b=" + b +" this.block=" + this.block.join());
      if (this.blockIndex == 64)
      {
//      	  if(this.blockIndex >63) exit(0);
         this.transform();
         this.blockIndex = 0;
      }
   },

   // Complete processing on the message digest.
//Todd: The C++ call to SHA1.Final (equivalent to Java finish) will
//      zero the internal parameters (digest bits) thus preventing
//      any further calls without recalling init.  The Java version
//      does NOT clear the internals because later calls are needed to
//      get the digest bits.  We could modify the code so that finish
//      will return a byte array with the results thus allowing it to
//      zero its internals.
   Zeroize : function()
   {
      for (var iLoop = 0; iLoop < this.ndigestBits; iLoop++)
      {
         this.digestBits[iLoop] = 0x00000000;
      }
   },

   finish : function()
   {
      var bits = [];
      var x = [];
      var y = [];
      var z = [];
      var i, j;
      j = 0;
//      alert("217 this.count=" + this.count);
      for (i = 0; i < 8; i++)
      {
//         bits[i] = (byte)((this.count >>> (((7 - i) * 8))) & 0xff);
         x[i] = (7 - i) * 8;
         if(x[i] >31)
            y[i] = this.count >>> 31;
         else   
            y[i] = this.count >>> x[i];
         z[i] = y[i] & 0xff;
         bits[i] = z[i];
//         bits[i] = (byte)((this.count >>> (((7 - i) * 8))) & 0xff);
      }
//        alert("306 " + this.count + " this.block=" + this.block.join()+ "\nbits=" + bits.join()
//           + "\nx=" + x.join() + "\ny=" + y.join() + "\nz=" + z.join() );
//        if(j >= 0) exit(0);
//      alert("223");
//      AKTSha1.update((byte) 128);
      this.updateHash(128);
      while (this.blockIndex != 56)
      {
         this.updateHash( 0);
      }
//        alert("314 block=" + block.join());
      // This should cause a transform to happen.
//      alert("231");
      this.update(bits, 0, bits.length);
//        alert("318 block=" + block.join());
//      alert("233 blockIndex=" + blockIndex + " statX=" + statX.join());
//      alert("243  statX=" + statX[0] + " " + statX[1] + " " + statX[2]
//          + " " + statX[3]+ " " + statX[4]);
      for (i = 0; i < 20; i++)
      {
//         digestBits[i] = (byte)((statX[i>>2] >> ((3-(i & 3)) * 8) ) & 0xff);
         this.digestBits[i] = ((this.statX[i>>2] >> ((3-(i & 3)) * 8) ) & 0xff);
      }
      this.digestValid = true;
      var hashed = (AKT.getStringFromBytes(this.digestBits));
      return(hashed);	
   },
   /** Return a string that identifies this algorithm */
   getAlg : function()
   {
   	   var retVal =  "SHA1";
      return retVal;
   },

   /**
    * Print out the digest in a form that can be easily compared
    * to the test vectors.
    */

   digout : function()
   {
//      StringBuffer sb = new StringBuffer();
      var sb = [];
      var k = 0;
//      alert("259 this.digestBits=" + this.digestBits.join());
      for (var i = 0; i < 20; i++)
      {
         var c1, c2;

         c1 = ((this.digestBits[i] >>> 4) & 0xf);
         c2 =  (this.digestBits[i] & 0xf);
         c1 =  ((c1 > 9) ? 'A' + (c1 - 10) : '0' + c1);
         c2 =  ((c2 > 9) ? 'A' + (c2 - 10) : '0' + c2);
         sb[k++] = c1;
         sb[k++] = c2;
         if (((i+1) % 4) == 0)
         {
            sb[k++] = ' ';
         }
      }
      return sb.join("");
   },
   
   
   /**
    * Print out the digest in a form that can be easily compared
    * to the test vectors.
    */
   initialize : function()
   {
      for(var i =0; i<5; i++)
         this.stateX[i] = 0x00000000;
      this.count = 0;
      for(var i =0; i<16; i++)
         this.block[i] = 0x00000000;
      for (var iLoop = 0; iLoop < this.ndigestBits; iLoop++)
      {
         this.digestBits[iLoop] = 0x00000000;
      }
   },

   update : function(input, offset, len)
   {
      for (var i = 0; i < len; i++)
      {
         this.updateHash(input[i+offset]);
      }
   },

//   public static byte[] GetHashString(String tohash)
   GetHash : function(tohashIn)
   {
        if (typeof tohashIn == 'string') 
             return( this.GetHash(AKT.getBytesFromString(tohashIn)));
//      var tohash = AKT.getBytesFromString(tohashIn);

      var hashed = this.GetHashFromBytes(tohashIn, 0, tohashIn.length);
//      return(AKT.getStringFromBytes(hashed));   
      return(hashed);   
   },

//   public static byte[] GetHashString(byte[] tohash, int s, int l)
   GetHashFromBytes : function(tohash, s, l)
   {
//      SHA1 sha1 = new SHA1();
//      sha1.init();
//      sha1.update(tohash, s, l);
//      sha1.finish();
//      alert("428 tohash=" + tohash.join());
//      AKTSha1.initialize();
//      alert("430 "  );
      this.init();
//      alert("432 ");
      this.update(tohash, s, l);
//      alert("434 ");
      var toRet = this.finish();
//      alert("436 " + this.kount++ + " digetBits=" + this.digestBits.join());
//      if(this.kount > 4) exit(0);

//      	var toRet = (AKT.getStringFromBytes(this.digestBits));
//      	alert("550 toRet=" + toRet);
      	return(toRet);
   },
toHexStr : function(n) {
    // note can't use toString(16) as it is implementation-dependant,
    // and in IE returns signed numbers when used on full words
    var s="", v;
    for (var i=7; i>=0; i--) { v = (n>>>(i*4)) & 0xf; s += v.toString(16); }
    return s;
},

fromHex : function(hexx) {
    var hex = hexx.toString();//force conversion
    var str = '';
    for (var i = 0; i < hex.length; i += 2)
        str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    return str;
}


};
/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */
/*  SHA-256 implementation in JavaScript                (c) Chris Veness 2002-2014 / MIT Licence  */
/*                                                                                                */
/*  - see http://csrc.nist.gov/groups/ST/toolkit/secure_hashing.html                              */
/*        http://csrc.nist.gov/groups/ST/toolkit/examples.html                                    */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

/* jshint node:true *//* global define, escape, unescape */
'use strict';


/**
 * SHA-256 hash function reference implementation.
 *
 * @namespace
 */
var AKTSha256KS = {


/**
 * Generates SHA-256 hash of string.
 *
 * @param   {string} msg - String to be hashed
 * @returns {string} Hash of msg as hex character string
 */
hasher : function(msg) {
    // convert string to UTF-8, as SHA only deals with byte-streams
        if (typeof msg != 'string') 
            return( this.hasher(AKT.getStringFromBytes(msg)));
//    msg = msg.utf8Encode();
    
//		alert("2463 msg=" + msg);
    // constants [§4.2.2]
    var K = [
        0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
        0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
        0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
        0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
        0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
        0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
        0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
        0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2 ];
    // initial hash value [§5.3.1]
    var H = [
        0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19 ];

    // PREPROCESSING 
 
    msg += String.fromCharCode(0x80);  // add trailing '1' bit (+ 0's padding) to string [§5.1.1]

    // convert string msg into 512-bit/16-integer blocks arrays of ints [§5.2.1]
    var l = msg.length/4 + 2; // length (in 32-bit integers) of msg + ‘1’ + appended length
    var N = Math.ceil(l/16);  // number of 16-integer-blocks required to hold 'l' ints
    var M = new Array(N);

    for (var i=0; i<N; i++) {
        M[i] = new Array(16);
        for (var j=0; j<16; j++) {  // encode 4 chars per integer, big-endian encoding
            M[i][j] = (msg.charCodeAt(i*64+j*4)<<24) | (msg.charCodeAt(i*64+j*4+1)<<16) | 
                      (msg.charCodeAt(i*64+j*4+2)<<8) | (msg.charCodeAt(i*64+j*4+3));
        } // note running off the end of msg is ok 'cos bitwise ops on NaN return 0
    }
    // add length (in bits) into final pair of 32-bit integers (big-endian) [§5.1.1]
    // note: most significant word would be (len-1)*8 >>> 32, but since JS converts
    // bitwise-op args to 32 bits, we need to simulate this by arithmetic operators
    M[N-1][14] = ((msg.length-1)*8) / Math.pow(2, 32); M[N-1][14] = Math.floor(M[N-1][14]);
    M[N-1][15] = ((msg.length-1)*8) & 0xffffffff;


    // HASH COMPUTATION [§6.1.2]

    var W = new Array(64); 
    var a, b, c, d, e, f, g, h;
    for (var i=0; i<N; i++) {

        // 1 - prepare message schedule 'W'
        for (var t=0;  t<16; t++) W[t] = M[i][t];
        for (var t=16; t<64; t++) W[t] = (this.Tau1(W[t-2]) + W[t-7] + this.Tau0(W[t-15]) + W[t-16]) & 0xffffffff;

        // 2 - initialise working variables a, b, c, d, e, f, g, h with previous hash value
//        a = this.H[0]; b = this.H[1]; c = this.H[2]; d = this.H[3]; e = this.H[4]; f = this.H[5]; g = this.H[6]; h = this.H[7];
        a = H[0]; b = H[1]; c = H[2]; d = H[3]; e = H[4]; f = H[5]; g = H[6]; h = H[7];

        // 3 - main loop (note 'addition modulo 2^32')
        for (var t=0; t<64; t++) {
            var T1 = h + this.Sig1(e) + this.Ch(e, f, g) + K[t] + W[t];
            var T2 =     this.Sig0(a) + this.Maj(a, b, c);
            h = g;
            g = f;
            f = e;
            e = (d + T1) & 0xffffffff;
            d = c;
            c = b;
            b = a;
            a = (T1 + T2) & 0xffffffff;
        }
         // 4 - compute the new intermediate hash value (note 'addition modulo 2^32')
        H[0] = (H[0]+a) & 0xffffffff;
        H[1] = (H[1]+b) & 0xffffffff; 
        H[2] = (H[2]+c) & 0xffffffff; 
        H[3] = (H[3]+d) & 0xffffffff; 
        H[4] = (H[4]+e) & 0xffffffff;
        H[5] = (H[5]+f) & 0xffffffff;
        H[6] = (H[6]+g) & 0xffffffff; 
        H[7] = (H[7]+h) & 0xffffffff; 
    }

//    return this.toHexStr(H[0]) + this.toHexStr(H[1]) + this.toHexStr(H[2]) + this.toHexStr(H[3]) + 
//           this.toHexStr(H[4]) + this.toHexStr(H[5]) + this.toHexStr(H[6]) + this.toHexStr(H[7]);
    var hexout = this.toHexStr(H[0]) + this.toHexStr(H[1]) + this.toHexStr(H[2]) + this.toHexStr(H[3]) + 
           this.toHexStr(H[4]) + this.toHexStr(H[5]) + this.toHexStr(H[6]) + this.toHexStr(H[7]);

    return this.fromHex(hexout)   ;    

},


/**
 * Rotates right (circular right shift) value x by n positions [§3.2.4].
 * @private
 */
ROTR : function(n, x) {
    return (x >>> n) | (x << (32-n));
},

/**
 * Logical functions [§4.1.2].
 * @private
 */
Sig0  : function(x) { return this.ROTR(2,  x) ^ this.ROTR(13, x) ^ this.ROTR(22, x); },
Sig1  : function(x) { return this.ROTR(6,  x) ^ this.ROTR(11, x) ^ this.ROTR(25, x); },
Tau0  : function(x) { return this.ROTR(7,  x) ^ this.ROTR(18, x) ^ (x>>>3);  },
Tau1  : function(x) { return this.ROTR(17, x) ^ this.ROTR(19, x) ^ (x>>>10); },
Ch    : function(x, y, z) { return (x & y) ^ (~x & z); },
Maj   : function(x, y, z) { return (x & y) ^ (x & z) ^ (y & z); },


/**
 * Hexadecimal representation of a number.
 * @private
 */
toHexStr : function(n) {
    // note can't use toString(16) as it is implementation-dependant,
    // and in IE returns signed numbers when used on full words
    var s="", v;
    for (var i=7; i>=0; i--) { v = (n>>>(i*4)) & 0xf; s += v.toString(16); }
    return s;
},

fromHex : function(hexx) {
    var hex = hexx.toString();//force conversion
    var str = '';
    for (var i = 0; i < hex.length; i += 2)
        str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    return str;
}
};

/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */
/* SHA-256 (FIPS 180-4) implementation in JavaScript                  (c) Chris Veness 2002-2017  */
/*                                                                                   MIT Licence  */
/* www.movable-type.co.uk/scripts/sha256.html                                                     */
/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

'use strict';


/**
 * SHA-256 hash function reference implementation.
 *
 * This is an annotated direct implementation of FIPS 180-4, without any optimisations. It is
 * intended to aid understanding of the algorithm rather than for production use.
 *
 * While it could be used where performance is not critical, I would recommend using the ‘Web
 * Cryptography API’ (developer.mozilla.org/en-US/docs/Web/API/SubtleCrypto/digest) for the browser,
 * or the ‘crypto’ library (nodejs.org/api/crypto.html#crypto_class_hash) in Node.js.
 *
 * See csrc.nist.gov/groups/ST/toolkit/secure_hashing.html
 *     csrc.nist.gov/groups/ST/toolkit/examples.html
 * @namespace
 */


    /**
     * Generates SHA-256 hash of string.
     *
     * @param   {string} msg - (Unicode) string to be hashed.
     * @param   {Object} [options]
     * @param   {string} [options.msgFormat=string] - Message format: 'string' for JavaScript string
     *   (gets converted to UTF-8 for hashing); 'hex-bytes' for string of hex bytes ('616263' ≡ 'abc') .
     * @param   {string} [options.outFormat=hex] - Output format: 'hex' for string of contiguous
     *   hex bytes; 'hex-w' for grouping hex bytes into groups of (4 byte / 8 character) words.
     * @returns {string} Hash of msg as hex character string.
     */

var AKTSha256 = {
    hasher : function(msg, options) {
        const defaults = { msgFormat: 'hex-bytes', outFormat: 'hex' };
        const opt = Object.assign(defaults, options);

        // note use throughout this routine of 'n >>> 0' to coerce Number 'n' to unsigned 32-bit integer

        switch (opt.msgFormat) {
            default: // default is to convert string to UTF-8, as SHA only deals with byte-streams
            case 'hex-bytes':
//            	msg = hexBytesToString(msg);
            	msg = AKTSha256.fromHex(msg);
//            	alert("2638 hex msg=" + msg);
            break; // mostly for running tests
            case 'string':   msg = utf8Encode(msg);       
        		alert("2641 string msg=" + msg);
            break;
       }

        // constants [§4.2.2]
        const K = [
            0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
            0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
            0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
            0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
            0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
            0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
            0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
            0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2 ];

        // initial hash value [§5.3.3]
        const H = [
            0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a, 0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19 ];

        // PREPROCESSING [§6.2.1]

        msg += String.fromCharCode(0x80);  // add trailing '1' bit (+ 0's padding) to string [§5.1.1]

        // convert string msg into 512-bit blocks (array of 16 32-bit integers) [§5.2.1]
        const l = msg.length/4 + 2; // length (in 32-bit integers) of msg + ‘1’ + appended length
        const N = Math.ceil(l/16);  // number of 16-integer (512-bit) blocks required to hold 'l' ints
        const M = new Array(N);     // message M is N×16 array of 32-bit integers

        for (var i=0; i<N; i++) {
            M[i] = new Array(16);
            for (var j=0; j<16; j++) { // encode 4 chars per integer (64 per block), big-endian encoding
                M[i][j] = (msg.charCodeAt(i*64+j*4+0)<<24) | (msg.charCodeAt(i*64+j*4+1)<<16)
                        | (msg.charCodeAt(i*64+j*4+2)<< 8) | (msg.charCodeAt(i*64+j*4+3)<< 0);
            } // note running off the end of msg is ok 'cos bitwise ops on NaN return 0
        }
        // add length (in bits) into final pair of 32-bit integers (big-endian) [§5.1.1]
        // note: most significant word would be (len-1)*8 >>> 32, but since JS converts
        // bitwise-op args to 32 bits, we need to simulate this by arithmetic operators
        const lenHi = ((msg.length-1)*8) / Math.pow(2, 32);
        const lenLo = ((msg.length-1)*8) >>> 0;
        M[N-1][14] = Math.floor(lenHi);
        M[N-1][15] = lenLo;


        // HASH COMPUTATION [§6.2.2]

        for (var i=0; i<N; i++) {
            const W = new Array(64);

            // 1 - prepare message schedule 'W'
            for (var t=0;  t<16; t++) W[t] = M[i][t];
            for (var t=16; t<64; t++) {
                W[t] = (AKTSha256.tau1(W[t-2]) + W[t-7] + AKTSha256.tau0(W[t-15]) + W[t-16]) >>> 0;
            }

            // 2 - initialise working variables a, b, c, d, e, f, g, h with previous hash value
            let a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];

            // 3 - main loop (note '>>> 0' for 'addition modulo 2^32')
            for (var t=0; t<64; t++) {
                const T1 = h + AKTSha256.sig1(e) + AKTSha256.Ch(e, f, g) + K[t] + W[t];
                const T2 =     AKTSha256.sig0(a) + AKTSha256.Maj(a, b, c);
                h = g;
                g = f;
                f = e;
                e = (d + T1) >>> 0;
                d = c;
                c = b;
                b = a;
                a = (T1 + T2) >>> 0;
            }

            // 4 - compute the new intermediate hash value (note '>>> 0' for 'addition modulo 2^32')
            H[0] = (H[0]+a) >>> 0;
            H[1] = (H[1]+b) >>> 0;
            H[2] = (H[2]+c) >>> 0;
            H[3] = (H[3]+d) >>> 0;
            H[4] = (H[4]+e) >>> 0;
            H[5] = (H[5]+f) >>> 0;
            H[6] = (H[6]+g) >>> 0;
            H[7] = (H[7]+h) >>> 0;
        }

        // convert H0..H7 to hex strings (with leading zeros)
        for (var h=0; h<H.length; h++) H[h] = ('00000000'+H[h].toString(16)).slice(-8);

        // concatenate H0..H7, with separator if required
        const separator = opt.outFormat=='hex-w' ? ' ' : '';

        return H.join(separator);

        /* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */

        function utf8Encode(str) {
//            try {
//                return new TextEncoder().encode(str, 'utf-8').reduce((prev, curr) => prev + String.fromCharCode(curr), '');
//            } catch (e) { // no TextEncoder available?
                return unescape(encodeURIComponent(str)); // monsur.hossa.in/2012/07/20/utf-8-in-javascript.html
//            }
        }

        function hexBytesToString(hexStr) { // convert string of hex numbers to a string of chars (eg '616263' -> 'abc').
            const arr = hexStr.replace(' ', ''); // allow space-separated groups
            var result = "";
            var z;

            for (var i = 0; i < arr.length; i++) {
                var str = arr[i].toString(16);

                z = 8 - str.length + 1;
                str = Array(z).join("0") + str;

                result += str;
            }

            return result;           
//            return str=='' ? '' : str.match(/.{2}/g).map(byte => String.fromCharCode(parseInt(byte, 16))).join('');
        }
    },



    /**
     * Rotates right (circular right shift) value x by n positions [§3.2.4].
     * @private
     */
ROTR : function(n, x) {

    return (x >>> n) | (x << (32-n));

},

/**
 * Hexadecimal representation of a number.
 * @private
 */
toHexStr : function(n) {
    // note can't use toString(16) as it is implementation-dependant,
    // and in IE returns signed numbers when used on full words
    var s="", v;
    for (var i=7; i>=0; i--) { v = (n>>>(i*4)) & 0xf; s += v.toString(16); }
    return s;
},

fromHex : function(hexx) {
    var hex = hexx.toString();//force conversion
    var str = '';
    for (var i = 0; i < hex.length; i += 2)
        str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    return str;
},


    /**
     * Logical functions [§4.1.2].
     * @private
     */
     /*
     sig0 : function(x) { return Sha256.ROTR(2,  x) ^ Sha256.ROTR(13, x) ^ Sha256.ROTR(22, x); },
     sig1: function(x){ return Sha256.ROTR(6,  x) ^ Sha256.ROTR(11, x) ^ Sha256.ROTR(25, x); },
     tau0: function(x){ return Sha256.ROTR(7,  x) ^ Sha256.ROTR(18, x) ^ (x>>>3);  },
     tau1: function(x){ return Sha256.ROTR(17, x) ^ Sha256.ROTR(19, x) ^ (x>>>10); },
     Ch: function(x, y, z) { return (x & y) ^ (~x & z); },          // 'choice'
     Maj: function(x, y, z){ return (x & y) ^ (x & z) ^ (y & z); } // 'majority'
*/
     sig0 : function(x) { return AKTSha256.ROTR(2,  x) ^ AKTSha256.ROTR(13, x) ^ AKTSha256.ROTR(22, x); },
     sig1: function(x){ return AKTSha256.ROTR(6,  x) ^ AKTSha256.ROTR(11, x) ^ AKTSha256.ROTR(25, x); },
     tau0: function(x){ return AKTSha256.ROTR(7,  x) ^ AKTSha256.ROTR(18, x) ^ (x>>>3);  },
     tau1: function(x){ return AKTSha256.ROTR(17, x) ^ AKTSha256.ROTR(19, x) ^ (x>>>10); },
     Ch: function(x, y, z) { return (x & y) ^ (~x & z); },          // 'choice'
     Maj: function(x, y, z){ return (x & y) ^ (x & z) ^ (y & z); } // 'majority'
};


/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */


/* - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - -  */


//
//*****  Ultra Information System's global variables for UIS JAVA
//       CryptoGraphic Module.
//
//       Copyright 2001, 2002
//       Author:  Dr. L. D. Spraggs  (lspraggs@uiscan.com)
//
//       Proprietary code with the ownership of the Intellectual Property
//       vesting in Ultra Information Systems.
//
/*
package AKT.Common,

import java.lang.String,

public class CONST
{
	*/
   // --------------------------------------------------------------------------
   // AES constants
   // --------------------------------------------------------------------------
var CONST = {   
   AES_KEY_SIZE : 32,
   BLOCK_SIZE   : 16, // encrypts in 16 byte blocks
   UA_SIZE      : 12,

   // --------------------------------------------------------------------------
   // SHA-1 constants
   // --------------------------------------------------------------------------
   SHS_DIGEST_SIZE : 20,
   SHS_DATASIZE    : 64,
   // --------------------------------------------------------------------------
   // UIS error code constants
   // --------------------------------------------------------------------------
   iErrorCode : 536870912,
   UIS_STATUS_OK                     : 0,
   UIS_INVALID_INPUT_KEY             : this.iErrorCode++,
   UIS_INSUFFICIENT_BUFFER_SIZE      : this.iErrorCode++,
   UIS_INVALID_INPUT_BUFFER          : this.iErrorCode++,
   UIS_EDC_NOT_EQUAL                 : this.iErrorCode++,
   UIS_INSUFFICIENT_MEMORY           : this.iErrorCode++,
   UIS_HASH_SELF_TEST_FAILED         : this.iErrorCode++,
   UIS_ENCRYPT_SELF_TEST_FAILED      : this.iErrorCode++,
   UIS_DECRYPT_SELF_TEST_FAILED      : this.iErrorCode++,
   UIS_PERFORMING_SELF_TEST          : this.iErrorCode++,
   UIS_INVALID_REQUEST               : this.iErrorCode++,
   UIS_SERVER_UNAVAILABLE            : this.iErrorCode++,
   UIS_PRNG_CONTINUOUS_TEST_FAILED   : this.iErrorCode++,
   UIS_USER_NOT_FOUND                : this.iErrorCode++,
   UIS_DB_ERROR                      : this.iErrorCode++,
   UIS_INVALID_PARAMETER             : this.iErrorCode++,
   UIS_FILE_NOT_ENCRYPTED            : this.iErrorCode++,
   UIS_PRNG_SELF_TEST_FAILED         : this.iErrorCode++,
   UIS_INVALID_MASTERKEY_FILE_FORMAT : this.iErrorCode++,
   UIS_MASTER_KEY_LOCKED             : this.iErrorCode++,
   UIS_FILE_IO_ERROR                 : this.iErrorCode++,
   UIS_MODULE_INTEGRITY_TEST_FAILED  : this.iErrorCode++,
   UIS_CIPHER_KEY_NOT_SET            : this.iErrorCode++,
   UIS_INSUFFICIENT_SECURITY_LEVEL   : this.iErrorCode++,
   UIS_USER_DISABLED                 : this.iErrorCode++,
   UIS_DECRYPT_FAILED                : this.iErrorCode++,
   UIS_AUTHENTICATION_FAILED         : this.iErrorCode++,
   UIS_USERNAME_ERROR                : this.iErrorCode++,
   UIS_PASSWORD_ERROR                : this.iErrorCode++,
   UIS_U_AND_P_ERROR                 : this.iErrorCode++,
   UIS_K5_ERROR                      : this.iErrorCode++,
   UIS_PAD_ERROR                     : this.iErrorCode++,
   UIS_BIOMETRIC_DATA_ERROR          : this.iErrorCode++,
   UIS_PSEUDOBIO_ERROR               : this.iErrorCode++,
   UIS_CADENCE_ERROR                 : this.iErrorCode++,
   UIS_FINGERPRINT_ERROR             : this.iErrorCode++,
   UIS_HANDPRINT_ERROR               : this.iErrorCode++,
   UIS_RETINA_ERROR                  : this.iErrorCode++,
   UIS_VOICE_ERROR                   : this.iErrorCode++,
   UIS_SESSION_ERROR                 : this.iErrorCode++,
   UIS_KEYMASK_ERROR                 : this.iErrorCode++,
   UIS_C_ERROR                       : this.iErrorCode++,
   UIS_SHA1_ERROR                    : this.iErrorCode++,
   UIS_SYSTEM_ERROR                  : this.iErrorCode++,
   UIS_HMAC_SELF_TEST_FAILED         : this.iErrorCode++,
   UIS_PENDING_HMAC_TEST             : this.iErrorCode++,
   UIS_HMAC_ERROR                    : this.iErrorCode++,
   UIS_ZERO_LENGTH_FILE              : this.iErrorCode++,
   UIS_PING_ERROR                    : this.iErrorCode++,

   // --------------------------------------------------------------------------
   // User constants
   // --------------------------------------------------------------------------
   iUserData : 0,
   USERNAME    : this.iUserData++,
   PASSWORD    : this.iUserData++,
   CADENCE     : this.iUserData++,
   FINGERPRINT : this.iUserData++,
   HANDPRINT   : this.iUserData++,
   RETINA      : this.iUserData++,
   VOICE       : this.iUserData++,
   PSEUDOBIO   : this.iUserData++,

   MIN_USERNAME_LENGTH :  8,
   MIN_PASSWORD_LENGTH :  8,
   MIN_U_AND_P_LENGTH  : 16,

   iAuthenticationType : 1,
   UNKNOWN_AUTHENTICATION  : this.iAuthenticationType++,
   K5_AUTHENTICATION       : this.iAuthenticationType++,
   PAD_AUTHENTICATION      : this.iAuthenticationType++,
   BIO_AUTHENTICATION      : this.iAuthenticationType++,

   // --------------------------------------------------------------------------
   // Keymask constants
   // --------------------------------------------------------------------------
   KEY_PASSWORD    : 1,
   KEY_K5          : 2,
   KEY_FIPS_RNG    : 4,
   KEY_BIOKEY      : 8,
   KEY_FINGERPRINT : 16,
   KEY_HANDPRINT   : 32,
   KEY_RETINA      : 64,
   KEY_VOICE       : 128,

   // --------------------------------------------------------------------------
   // Skyhook security levels
   // --------------------------------------------------------------------------
   SEC_LEVEL_USER_DISABLED  : 0,
   SEC_LEVEL_USER           : 1,
   SEC_LEVEL_CRYPTO_OFFICER : 5,
   SEC_LEVEL_SUPER_USER     : 9,

   // --------------------------------------------------------------------------
   // Authentication data size
   // --------------------------------------------------------------------------
   AUTHENTICATION_DATA_SIZE : 32,

   // --------------------------------------------------------------------------
   // File constants
   // --------------------------------------------------------------------------
   ZIP_BUFFER : 1024 * this.BLOCK_SIZE,

   // --------------------------------------------------------------------------
   // Key File constants
   // --------------------------------------------------------------------------
    KEY_FILE_PSEUDOBIO    : "PseudoBio:",
    KEY_FILE_FINGERPRINT1 : "Fingerprint1:",
    KEY_FILE_FINGERPRINT2 : "Fingerprint2:",

   // --------------------------------------------------------------------------
   // String constants
   // --------------------------------------------------------------------------
    STR_WRONG_PLUGIN :
      "Warning this applet only works with Sun's Java Plugin\n"
    + "(version 1.4 or higher).  The plugin should be downloaded from:\n"
    + "http://java.sun.com\n"
    + "and installed on your PC before continuing.\n",
//
//*****  these are the UISTypes.h equivilents
//
   iServerCode : 0,
   CM_SERVER_OK       : this.iServerCode++,
   CM_SERVER_ERROR    : this.iServerCode++,
   CM_INITIAL_PING    : this.iServerCode++,
   CM_PONG            : this.iServerCode++,
   CM_FINAL_PING      : this.iServerCode++,
   CM_LOGIN_USER      : this.iServerCode++,
   CM_CONFERENCE_LIST : this.iServerCode++,
   CM_CREATE_CONFERENCE : this.iServerCode++,
   CM_JOIN_CONFERENCE   : this.iServerCode++,
   CM_LEAVE_CONFERENCE  : this.iServerCode++,
   CM_CHAT_MESSAGE      : this.iServerCode++,
//***** start 11 
   CM_USER_JOIN_CONFERENCE  : this.iServerCode++,
   CM_USER_LEAVE_CONFERENCE : this.iServerCode++,
   CM_STOP_SERVER           : this.iServerCode++,
   CM_UNLOCK_MASTER_KEY     : this.iServerCode++,
   CM_INITIATE_AUDIO        : this.iServerCode++,
   CM_VIDEO_DATA            : this.iServerCode++,
   CM_ADD_USER              : this.iServerCode++,
   CM_UPDATE_USER          : this.iServerCode++,
   CM_SET_SECURITY_LEVEL   : this.iServerCode++,
   CM_SEND_FILE_HEADER     : this.iServerCode++,
//*****  start 21  
   CM_SEND_FILE_DATA       : this.iServerCode++,
   CM_PEER_CONNECT         : this.iServerCode++,
   CM_WHITEBOARD_DATA      : this.iServerCode++,
   CM_AUDIO_DATA           : this.iServerCode++,
   CM_KEY_ESTABLISHED      : this.iServerCode++,
   CM_REDIRECTED_IP        : this.iServerCode++,
   CM_ENCRYPTED_PACKET     : this.iServerCode++,
   CM_PLAINTEXT_PACKET     : this.iServerCode++,
   CM_SERVER_LOCKED        : this.iServerCode++,
   CM_CO_ADD_USER          : this.iServerCode++,
//*****  start 31
   CM_CO_UPDATE_USER       : this.iServerCode++,
   CM_USER_LIST : this.iServerCode++,
   CM_INVITE_USER : this.iServerCode++,
   CM_LOG_MESSAGE : this.iServerCode++,
   CM_PEER_DISCONNECT : this.iServerCode++,
   CM_AUDIO_CAPTURE_VOLUME : this.iServerCode++,
   CM_PEER_ACCEPT : this.iServerCode++,
   CM_AUDIO_DISCONNECT : this.iServerCode++,
   CM_USER_STATUS : this.iServerCode++,
   CM_REQUEST_USER_STATUS : this.iServerCode++,
//*****  start 41
   CM_CHAT_MESSAGE_EX : this.iServerCode++,
   CM_SET_DBPASSWORD : this.iServerCode++,
   CM_NTAUTHENTICATION_DATA : this.iServerCode++,
   CM_USER_AUTHENTICATED : this.iServerCode++,
   CM_SKYHOOK_SETTINGS : this.iServerCode++,
   CM_DECRYPT_EMAIL_ADDRESS : this.iServerCode++,
   CM_WORKSTATION_NAME : this.iServerCode++,
   CM_HOST_LOGIN_DATA : this.iServerCode++,
   CM_AUTHENTICATE_DIGIPASS : this.iServerCode++,
   CM_USER_STATUS_EX : this.iServerCode++,
//*****  start 51
   CM_ADVERTISING_DATA : this.iServerCode++,
   CM_FAVORITES_LIST : this.iServerCode++,
   CM_DELETE_FAVORITE : this.iServerCode++,
   CM_ADD_FAVORITE : this.iServerCode++,
   CM_LOGIN_CHAT_USER : this.iServerCode++,
   CM_AUDIO_DATA_EX : this.iServerCode++,
   CM_LOGIN_CHATTALK_USER : this.iServerCode++,
   CM_LOGIN_SUMMIT_USER : this.iServerCode++,
   CM_AUDIO_KEEP_ALIVE : this.iServerCode++,
   CM_ACQUIRE_CALL_KEY : this.iServerCode++,
//*****  start 61
   CM_ESTABLISH_CALL_KEY : this.iServerCode++,
   CM_RELEASE_CALL_KEY : this.iServerCode++,
   CM_CO_DELETE_USER : this.iServerCode++,
   CM_IRONTIGHT_DISABLE_EMEMO_USERS : this.iServerCode++,
//*****  start 65  these are the entries for the ZingPass System
   CM_ZINGPASS_CELLPHONE_GETZING : this.iServerCode++,
   CM_ZINGPASS_PC_GETZING : this.iServerCode++,
   CM_ZINGPASS_ZINGKEY_AUTH : this.iServerCode++,
   CM_ZINGPASS_GET_ZINGSTRING : this.iServerCode++,
   CM_ZINGPASS_ZINGSTRING_AUTH : this.iServerCode++,

   // This MUST always be the last entry in the list.
   CM_LAST_MESSAGE_TYPE   : this.iServerCode++

};

