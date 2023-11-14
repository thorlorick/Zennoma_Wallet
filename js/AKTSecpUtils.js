function makePublicKey(){
//	var ctx 	= new CTX("SECP256K1");
	var test 	= "abcdefghijklmnopqrstuvwxyz123456";
    var pbHex   = "47fefa0975dcddecd009a0f31b3b323faa472f3d961d3c377aaf99c6f8d5542c";
//
// *****  convert a hex string to ascii string and then to byteArray
//    
    var pbS		= AKTSha256.fromHex(pbHex);
	var pb = stringToByteArray(pbS);
	console.log("12 pb=", AKT.HEXFormat(String.fromCharCode(...pb)));

//
// *****  create a BIG output to byteArray and then make a hex string
//    
    var r 		= new ctx.BIG(0);
    r.rcopy(ctx.ROM_CURVE.CURVE_Order);
    var rb = [];
    r.toBytes(rb);
    var chkr  = AKT.HEXFormat(rb);
    console.log("9 chkr=", chkr);
    console.log(typeof(chkr), " ",typeof(rb));
    
//
// *****  put the ECP generator into an ecp then output to a byte array and hex format
//    
	var G = ctx.ECP.generator();
	var GP = [];
	G.toBytes(GP,true);
	var prtG = AKT.HEXFormat(String.fromCharCode(...GP));
	console.log("19 prtG=", prtG);
	
//
// *****  generate 32 byte random string needs to be byte array for BIGs
//    
	var keyS = getRandomKey(32);
	var prtkey = AKT.HEXFormat(keyS);
	console.log("22 key=", prtkey);
	var key = stringToByteArray(keyS);
	
//
// *****  make a BIG from a 32 byte array
//    
	var q = new ctx.BIG(0);
	q = ctx.BIG.fromBytes(key);
//	q = ctx.BIG.fromBytes(pb);
//    q.mod(r);
    var x = [];
	q.toBytes(x);
	var prtX = AKT.HEXFormat(String.fromCharCode(...x));
	console.log("29 prtX=", prtX);
	
//
// *****  Generate public key from G and q and output to byte array
//    
	var W=[], WP;
	WP = G.mul(q);
	var i = ctx.ECDH.PUBLIC_KEY_VALIDATE(W);
	if(i != 0){
		console.log("34 public key invalid i=", i);
	}
	WP.toBytes(W, false);  // ***** false will output full public key true will be compressed
	var hex = toHexString(W)
	var prtrev = AKT.HEXFormat(String.fromCharCode(...W)); // *****  W is byte array
	console.log("40 W=", hex);
	console.log("41 W=", prtrev);
	
//
// *****  Hash test using Miracl and SLJC
//    
	console.log("69 hash=", hashToHex(W)); // *****  need to pass in byte array
	console.log("70 hash=", hashToHex(String.fromCharCode(...W)));
	
	var toHash = String.fromCharCode(...W);
	var bitArray   = sjcl.hash.sha256.hash(toHash); // ***** bitData is an object
    var pb5khex = sjcl.codec.hex.fromBits(bitArray);
	console.log("76 hash=",pb5khex);
	var ice = iceBergKey(pbHex, hex);
	
	
}

function toHexString(byteArray) {
	  return Array.from(byteArray, function(byte) {
	    return ('0' + (byte & 0xFF).toString(16)).slice(-2);
	  }).join('')
	}

function stringToByteArray(str){
    var pb = [];
    for(var i=0;i<str.length; i++){
    	var code = str.charCodeAt(i);
    	pb = pb.concat([code]);
    }
	return pb;
}
function hashToHex(W){
	var w ;
	console.log("95 type=", typeof(W));
	var x = typeof(W);
	if(x === "string"){
		var toHash = stringToByteArray(W);
		console.log("100 W=", AKT.HEXFormat(String.fromCharCode(...toHash)));
		w = hashit(toHash);
	}
	else{
		w = hashit(W);
	}
	return w;
}
function hashit(W){
//	var ctx 	= new CTX("SECP256K1");
	var res =  new ctx.HASH256();
	for(i=0; i<W.length; i++){
		res.process(W[i]);
	}
	var h = [];
	h = res.hash();
	var hex = AKT.HEXFormat(String.fromCharCode(...h));
	return hex;	
}
function iceBergKey(privHex, pubKeyHex){
//	var ctx 	= new CTX("SECP256K1");
    var priv		= AKTSha256.fromHex(privHex); // ***** should check for 32 bytes
    console.log("124 pub=", pubKeyHex);
    var pub			= AKTSha256.fromHex(pubKeyHex);
    console.log(" type=", typeof(pub));
    var pubxy = [];
    pubxy = stringToByteArray(pub);
    var x = [], y =[];
    for(var i = 0; i < 32; i++){
    	x[i] = pubxy[i+1];
    	y[i] = pubxy[i+ 33];
    }
    console.log("130 x=",  AKT.HEXFormat(String.fromCharCode(...x)));
    console.log("131 y=",  AKT.HEXFormat(String.fromCharCode(...y)));
	var q = new ctx.BIG(0);
	q = ctx.BIG.fromBytes(priv);
    var xp		= new ctx.BIG(0);
    var yp		= new ctx.BIG(0);
	xp = ctx.BIG.fromBytes(x);
	yp = ctx.BIG.fromBytes(y);
	var G = new ctx.ECP() ;
	G.setxy(xp, yp);
	var GP = [];
	G.toBytes(GP,true);
	var prtG = AKT.HEXFormat(String.fromCharCode(...GP));
	console.log("19 prtG=", prtG);
	
	return prtG;
}

	function getPBFromMnemonic( mnemonic){
        var mne = mnemonic.split("|");
        var l = mne.length;
        var index = 0;
    //    var ctx 	= new CTX("SECP256K1");
        var pb		= new ctx.BIG(0);
        var pbNow = [];
        for(var i=0; i<l; i++){
            index = binarySearch(mne[i]) ;
         //   var hex = Integer.toHexString(index);
            const hexValue = index.toString(16);
            var B			= AKTSha256.fromHex(hexValue);
            var M = new ctx.BIG(0);
           // M = ctx.BIG.fromBytes(B);
           M.inc(index);
            var x = 0;
            x = M.lastbits(11);
            console.log("167 i=" + i + " x=" + x + " index=" + index + " mne=" + mne[i] + " B=" + B + " x=" + x);
    
            if(i < l-1){
                pb.inc(x);
                pb.toBytes(pbNow);
                if(i < l-2)
                    pb.shl(11);
                
                var x = [];
                pb.toBytes(x);
                var prtX = AKT.HEXFormat(String.fromCharCode(...x));
                console.log("100 pb=", prtX);
            }
        }

        var M = new ctx.BIG(0);
        M.inc(index); // *****  this is the last 11 bits keep 3 throw away 8
        M.shr(8);     // *****  this will give us the last 3 bits for pb
        pb.plus(M);
        var X = new ctx.BIG(0);
        X.inc(index); // we will use this for the checksum
        var checkint = X.lastbits(l/3); // *****  this will give us the last 8 bits
        var checksum = new ctx.BIG(0);
        checksum.inc(checkint);
        
/*
        var c = 0;
        c = pb.lastbits(l/3);
        console.log("174 c=" + c + " l=" + l + " l/3 =" + l/3);
        checksum.inc(c);
        pb.shr(l/3);                    
*/        
        var sum = []; // *****  will need to be 32
        checksum.toBytes(sum,0);
        var checkHex = AKT.HEXFormat(sum);
        console.log("197 check=" + checkHex);
        var regen = [];
        pb.toBytes(regen);
        var regenS = AKT.HEXFormat(regen);
        console.log("AKTSU 201  regenS=" + regenS);

        //byte[] pbHash = SHA2.AKTsha256(regen);
        var bitArray = sjcl.hash.sha256.hash(regen); // ***** bitData is an object
        var keyHex	 = sjcl.codec.hex.fromBits(bitArray);
        var pbHash = AKTSha256.fromHex(keyHex);
        //var keyB64	 = AKTBase64.encode(keyBytes);
        

        pb.shl((64-8*l/3)*4);
        pb.toBytes(regen);
       // regenS = byteArrayToHexString(regen);
        regenS = AKT.HEXFormat(regen);
        console.log("AKTSU 192  regenS=" + regenS);

        
        
    /*    
        BIG rhs = BIG.fromBytes(pbHash);
        byte[] rhsB = new byte[32];
        rhs.toBytes(rhsB);
        
        int n, j=0, k;
        k = (32-4*(8-l/3)); 	// ***** number of pb bytes
        n = 32 -k;			// ***** number of fill bytes
        System.out.println("AKTSU 663 k=" + k + " n=" + n);
        byte[] pbFinal = new byte[32];
        for(int i=0; i<k; i++)
        	pbFinal[j++] = regen[i];
        for(int i=0; i<n; i++)
        	pbFinal[j++] = pbHash[i];
        String finalHex = byteArrayToHexString(pbFinal);
            System.out.println("AKTSU 669 l=" + j + " finalPB=" + finalHex);
//            int start = 64-regenS.length();
//        int start = 64-8*l/3;
        return finalHex;
  */ 

    }

/*

    public static String makeMnemonicForWallet(pingpongping ppp,int numWords){
//        String KA       = SharedPrefs.getString(this, "KA");
//        String K5B64    = SharedPrefs.getString(this, "K5");
        String KA       = ppp.getFromPingStore( "KA");
        String K5B64    = ppp.getFromPingStore( "K5");
        String K5       = Base64.decode(K5B64);
        System.out.println("AKTSU 511 K5B64=" + K5B64);
        System.out.println("AKTSU 512 KA=" + KA);
        uiscm cmK5      = new uiscm();
        cmK5.setCipherKey(K5);
        String PB       = cmK5.DecryptText(KA);
        byte[] pb       = LIB.GetBytesFromString(PB);
        String pbHex        = byteArrayToHexString(pb);
        System.out.println("AKTAF 518 pbHex   =" + pbHex);
//
// *****  we remove the hash on a random number to generate a pb from the mnemonics  // *****  Nov 5, 2021
//
        String seed     = getStringForMnemonic(LIB.GetStringFromBytes(pb), numWords); // *****  Nov 5, 2021
        System.out.println("523 seed=" + seed);
        String[] mnemonic = createSafeMoonMnemonicBIG(seed);
        StringBuffer sb = new StringBuffer();
        sb.append(mnemonic[0]);
        for (int i = 1; i < numWords; i++) {
            sb.append(" " + mnemonic[i]);
        }
//        SharedPrefs.save(this, "MNEMONIC", sb.toString());
        ppp.addToPingStore("MNEMONIC", sb.toString());
        System.out.println("AKTSU 532 mnemonic=" + sb.toString());
        return sb.toString();
    }

     public static String[] createSafeMoonMnemonicBIG(String seed){
        int numCheck = seed.length()/8;     // ***** incoming is hex bytes
        int confirm  = (seed.length()/8)*8; // ***** check for even multiple of 8
        if(confirm != seed.length()){
            return null;
        }
        byte[] seedHash  = SHA2.AKTsha256(LIB.GetBytesFromString(seed)); // **** hash for checksum
        String hexHash  = LIB.HEXFormat(LIB.GetStringFromBytes(seedHash));
        String checkSum =  hexHash.substring(0, 2) ; // ***** add 2 hex bytes then shift to fix
        seed += checkSum;
        int k = (seed.length()*4 +numCheck)/11; // *****  K goes to 0 not 1
        String[] mnemonic = new String[k];
        System.out.println("AKTSU 1466 k=" + k + " for seed=" + seed);
        if( k > 21) {       // ***** for 24 words, need to take 2 steps in BIG
            String left  = seed.substring(0, 44);  // *****  split seed into left and right
            String right = seed.substring(44);
            k = createBIGWordList(right,  k, mnemonic,  numCheck); // ***** process right first
            System.out.println("AKTSU 1471 k=" + k);
            int l = 24 - k;
            k = createBIGWordList(left,   k, mnemonic,  numCheck);  // ***** then add in left
        } else {            // ***** if seed is less than 24 words can do in 1 step
            createBIGWordList(seed,  k, mnemonic,  numCheck);
        }
        return mnemonic;
    }

    public static int createBIGWordList(String seed, int k, String[] menomonic, int numCheck){
        int j = (64 - seed.length())/2;
        int[] indices = new int[24];
        String[] B11 = new String[24];
        byte[] testing = new byte[32];
        int n = 0, m=0;
        if(j >0) {
            StringBuffer sb = new StringBuffer();
            for (int i = 0; i < j; i++)
                sb.append("00");
            seed = sb.toString() + seed;       // ***** we do this because BIG expects 32 bytes
        }
        System.out.println("1493 seed=" + seed);
        byte[] seedB = hexStringToByteArray(seed);
        BIG mnemonicBIG = BIG.fromBytes(seedB);
        mnemonicBIG.shr(8-numCheck);    // ***** drop off the extra bits we do not need
        String bigNum = mnemonicBIG.toString();
        System.out.println("1498 big=" + bigNum);
        while(mnemonicBIG.nbits() > 11){
            int lastBits = mnemonicBIG.lastbits(11);
            System.out.print(" " + lastBits);
            indices[n++] = mnemonicBIG.lastbits(11);
            BIG xxx = new BIG(mnemonicBIG.lastbits(11));
            xxx.toBytes(testing);
            String yyy = byteArrayToHexString(testing);
            B11[m++] = yyy.substring(60,64);
            menomonic[--k] = wordList.getMnemonicWord(mnemonicBIG.lastbits(11));
            mnemonicBIG.shr(11);
        }
        indices[n++] = mnemonicBIG.lastbits(11);
        menomonic[--k] = wordList.getMnemonicWord(mnemonicBIG.lastbits(11));
        return k;
    }
*/



 function binarySearch( wordIn){
		var top, bottom, index=0, current;
        var match = false;
        bottom = 0;
        top = words.length -1;
		console.log("312 wordIn=" + wordIn);
        while(!match){
            current = Math.floor((top + bottom)/2);
            var toCheck = words[current];
            var l = toCheck.localeCompare(wordIn);
			console.log("315 l=" + l + " current=" + current + " tocheck=" + toCheck +" top=" + top + " bot=" + bottom);
			if(l == 0){
                match = true;
                return current;
            }else if(l > 0){
                if((top - bottom)<2){
                    match = true;
                    return current -1;
                }
                top = current;
            }else{
                if((top - bottom)<2){
                    match = true;
                    return current + 1;
                }
                bottom = current;
            }
        }
        current = (top + bottom)/2;
        return index;
    }

function getMnemonicWord( index){
	return(words[index]);			// ***** index could be between 0 and 2047
}

//function wordList() {
		var words = [
    		 "abandon","ability","able","about","above","absent","absorb","abstract","absurd","abuse"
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




