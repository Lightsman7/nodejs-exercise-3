import http from "http";
import fs from "fs";
import _ from "lodash";



const PORT = 3000;

const server = http.createServer(
  (req: http.IncomingMessage, res: http.ServerResponse) => {
    const url = req.url;
    const method = req.method;

    const num = _.random(1,20);
    console.log(num);

    const greet = _.once(() => {
        console.log('hello');
    })

    greet();
    greet();

    let path = './views/';
    switch (url) {
        case '/':
            path += 'index.html';
            res.statusCode = 200;
            break;
        case '/about':
            path += 'about.html';
            res.statusCode = 200;
            break;
            case '/about-me':
                res.statusCode = 301;
                res.setHeader('Location', '/about');
                res.end();
            break;
        default:
            path += '404.html';
            res.statusCode = 404;
            
        break;
        
    }

    fs.readFile(path, (err, data) => {
        if (err) {
            console.log(err);
            res.end();
        } else {
            res.write(data);
            res.end();
        }
    })


  }
);

server.listen(PORT, () => console.log(`Server is listening on PORT ${PORT}`));
