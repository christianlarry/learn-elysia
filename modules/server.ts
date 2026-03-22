const server = Bun.serve({
  hostname: 'localhost',
  port: 3000,
  routes: {
    '/': () => new Response('Hello, World!'),
    '/hello': () => new Response('Hello from Bun!'),
  }
})

console.log(`Server running at http://${server.hostname}:${server.port}`)