
var proxy = null;
document.addEventListener("DOMContentLoaded", function(event) {
//	var wsUri = "ws://www.uiscan.com:8080/websocket/endpoint";
//	var wsUri = "ws://www.uiscan.com:12315";
//	var wsUri = "ws://192.168.2.151:12315";
	
	//var wsUri = "ws://www.uiscan.com:8080/Activate/auth";
	proxy = AKTProxy(phcUri);	
	console.log("10 phcUri=" + phcUri);
	console.log("11 loginPanel=" + document.getElementById('loginPanel'));
	proxy.login();
});

var AKTProxy = function(wsUri) {
	var websocket = null;
	var elements = null;
	var status   = 0;
	return {
		login: function() {
			if (websocket == null) {
		    	websocket = new WebSocket(wsUri);
		    	this.websocket = websocket;
		    	websocket.onopen = function() {
		    		console.log("24 PHC connected");
//			        document.getElementById("status").value = "opening socket";
		        };
		        websocket.onmessage = function(e) {
		    		console.log("28 message=" + e.data);
//			        document.getElementById("status").value = e.data;
		    		processRequestID(e.data);
		        };
		        websocket.onerror = function(e) {
		        	console.log("33 websocket error" + e);
		        };
		        websocket.onclose = function(e) {
		        	console.log("36 Close websocket=" + websocket);
		        	websocket = null;
//			        document.getElementById("status").value = "closing socket";
		        };
			}
		},  // end of login 

		sendMessage: function(msg) {
				websocket.send((msg));
//		        document.getElementById("status").value = msg;
		},
		
	    getStatus: function() {
	        this.status = this.websocket.readyState;
//	        document.getElementById("status").value = this.status;
	    },
		
		login_keyup: function(e) { 
			if (e.keyCode == 13) { 
				this.login(); 
				} 
			},
			
		sendMessage_keyup: function(e) { 
			if (e.keyCode == 13) { 
				this.sendMessage(); 
				} 
			},
		logout: function() {
			if (websocket != null && websocket.readyState == 1) { 
				websocket.close();
			}
		},
		
		initiate: function(e) {
			elements = e;
		}
	}
};

var action = function(){
	
};

function sendToPHCWebSocket(vars, vals, server, port){
	var msg="";
	for(i=0; i<vars.length; i++){
		msg += "|" + vars[i] + "=" + vals[i];
	}
	console.log("85 server=" + server + " msg=" + msg);
	if(server === undefined){
		server  = ppp.getAKTLocal("server");
		port	= ppp.getAKTLocal("socket")
//	}else{
//		server  = ppp.getAKTLocal("regserver");
//		port	= ppp.getAKTLocal("regsocket")
	}
	var server = "port=" +  port + ",server=" + server;
	console.log("==93 server=sendToPHCWebSocket");
	console.log("93 server=" + server);
    var toSend=server + ",00#";
    toSend = toSend.concat(msg.length).concat("#").concat(msg).concat("|");
	ppp.setAKTLocal("tosend", toSend, 1);
//	console.log("98 tosend=" + toSend + " ppp=" + ppp.getAKTLocal("tosend"));
	console.log("98 tosend=" + toSend );
	var j = 0;
	sendOnOpen();
}

function sendOnOpen(){
	proxy.login();	
	var j = 0;
	setTimeout(function(){
		if(proxy.websocket.readyState == 1){
			var toSend = ppp.getAKTLocal("tosend");
			console.log("99 sending=" + toSend);
			if(toSend.length > 3) {
				proxy.sendMessage(toSend);
				ppp.deleteAKTLocal("tosend");
			}
//			console.log("103 j=" + j);
			j = 10;
		} else if(j < 10) {
			sendOnOpen();
			j += 1;
		} else {
			console.log("105 should not be here");
		}
	}, 500);

}		
 function sendTestMessage() {
	 var elements = document.getElementById("inputText");
	elements.focus();
	console.log("131 sending=" + input);
		var input = elements.value.trim();
		if (input == '') { return; }
		elements.value = '';
		var message = { messageType: 'MESSAGE', message: input };
		var msg = "AKTRequestID=AKTLogin|U5=" + input + "|";
		proxy.sendMessage(msg);
	
}
 function setupServer(server, port) {
	 ppp.setAKTLocal("server", server, 8);
	 ppp.setAKTLocal("socket", port, 8);
		var server = "port=" +  ppp.getAKTLocal("socket") + "!server=" + ppp.getAKTLocal("server");
		console.log("130 server=" + server);
 }
	
