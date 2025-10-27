import http from 'http';
import fs from 'fs/promises';
import url from 'url';
import querystring from 'querystring';
import { error } from 'console';
const PORT = 3000

const server = http.createServer(async (req, res) => {
    const parsedURL = url.parse(req.url)
    const query = querystring.parse(parsedURL.query);
  
    const readUsers = await fs.readFile("./data/users.json", "utf-8")
    const parsedUsers = JSON.parse(readUsers)
    const readPosts = await fs.readFile("./data/posts.json", "utf-8")
    const parsedPosts = JSON.parse(readPosts)

    let { page = 1, take = 10 } = query;

    if(parsedURL.pathname === "/") {
        res.writeHead(200, {"Content-Type": "text/plain"})
        return res.end("test server ");
    } else if(parsedURL.pathname === "/users") {
        if(query.id) {
            const findUserById = parsedUsers.find(user => user.id === Number(query.id))
            if(!findUserById) {
                return res.end('User not found')
            }
            res.writeHead(200, {"Content-Type": "application/json"})
            return res.end(JSON.stringify(findUserById))
        }
        if(query.name) {
            const findUserByName = parsedUsers.find(user => user.name === query.name) 
            if(!findUserByName) {
                return res.end("User not found")
            }
            return res.end(JSON.stringify(findUserByName))
        }

        let slicedUsers = parsedUsers.slice((page - 1) * take, take * page)
        res.writeHead(200, { "Content-Type": "application/json" });
        return res.end(JSON.stringify(slicedUsers))

    } else if(parsedURL.pathname === "/posts") {
        if(query.id) {
            const findPostById = parsedPosts.find(post => post.id === Number(query.id))
            res.writeHead(200, {"Content-Type": "application/json"})
            if(!findPostById) {
                return res.end("Post not found")
            }
            return res.end(JSON.stringify(findPostById))
        }

        if(take > 20) take = 20;

        let slicedPosts = parsedPosts.slice((page - 1) * take, take * page)
        res.writeHead(200, {"Content-Type": "application/json"})
        return res.end(JSON.stringify(slicedPosts))
    }

    res.writeHead(404, {"content-type": "text/plain"})
    res.end("Page not found");
})

server.listen(PORT, console.log(`server running on http://localhost:${PORT}`))