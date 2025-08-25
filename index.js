/* CS55-13_F25-Week-01-HE */
   

/*Define a variable and place into it the http package(shared code) from node.js */
let myhttp = require('http');

// Using dot notation in javascript to access an object and its methods and properties
// createServer() takes some arguments to make it provide a useful http server

let myserver = myhttp.createServer(
  // Define an anonymous function that will be run whenever the server receives an http request
        function( myrequest, myresponse ) {
            console.log( myrequest.url );
            let mytext;
            if ( myrequest.url === "/OpenSesame" ) {
                mytext = "Speak friend and enter!";
            } else if (myrequest.url === "/Mellon") {
                mytext = "Welcome Friend. The West Gate is opening";
            } else {
                mytext = "The West Gate remains closed";
            }
            // writeHead() creates an http response header, including the status code (200 OK), the content type
            myresponse.writeHead( 200, { "Content-Type": "text/plain" } );
            myresponse.end( mytext ); 
          }
);

// Ask http to start listening on a tcp port for incoming http requests
// listen() takes 2 args: 1: tcp port #, 2: string of the ip address to listen (127.0.0.1 is local host)
myserver.listen(8080, "127.0.0.1");
console.log("Server has started");