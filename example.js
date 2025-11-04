const { build } = require('./index'); // In a real project, this would be require('edge-trigger');

// Example 1: Building for Cloudflare Workers
async function cloudflareWorkerExample() {
  const myCloudflareWorkerFunction = async (event) => {
    return new Response(`Hello from Cloudflare Worker! Request URL: ${event.request.url}`);
  };

  console.log('\n--- Building for Cloudflare Workers ---');
  try {
    await build(myCloudflareWorkerFunction, 'cloudflare');
    console.log('Cloudflare Worker build complete. Check dist/worker.js');
  } catch (error) {
    console.error('Cloudflare Worker build failed:', error);
  }
}

// Example 2: Building for Vercel Edge Functions
async function vercelEdgeFunctionExample() {
  const myVercelEdgeFunction = async (request) => {
    return new Response(`Hello from Vercel Edge Function! Request URL: ${request.url}`);
  };

  console.log('\n--- Building for Vercel Edge Functions ---');
  try {
    await build(myVercelEdgeFunction, 'vercel');
    console.log('Vercel Edge Function build complete. Check dist/edge.js');
  } catch (error) {
    console.error('Vercel Edge Function build failed:', error);
  }
}

// Example 3: Building for Node.js
async function nodeJsExample() {
  const myNodeJsFunction = async (data) => {
    return `Hello from Node.js! Received data: ${JSON.stringify(data)}`;
  };

  console.log('\n--- Building for Node.js ---');
  try {
    await build(myNodeJsFunction, 'node');
    console.log('Node.js build complete. Check dist/node.js');
  } catch (error) {
    console.error('Node.js build failed:', error);
  }
}

// Run all examples
async function runAllExamples() {
  await cloudflareWorkerExample();
  await vercelEdgeFunctionExample();
  await nodeJsExample();
}

runAllExamples();