import express from 'express';
import { IncomingMessage, ServerResponse } from 'http';

const app = express();


app.get("/", (req: IncomingMessage, res: ServerResponse) => {
    res.end('<h1>hello</h1>');
})

app.listen(3000, () => console.log(`Server is on 3000`));
