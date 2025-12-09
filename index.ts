const server = Bun.serve({
    development: true,
    hostname: process.env.HOST ?? "localhost",
    port: process.env.PORT ?? 3000,
    fetch(req) {
        const url = new URL(req.url);
        if (url.pathname === "/") return new Response("Home page!");
        if (url.pathname === "/blog") return new Response("Blog!");
        return new Response("404!");

        // throw new Error("woops!");
        // return new Response("Welcome to Bun!");
    },
});
console.log(Bun.version);
console.log(`Listening on localhost:${server.port}`);