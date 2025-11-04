const { build } = require('../index');
const fs = require('fs/promises');
const path = require('path');

async function runTests() {
  const testFunction = async (event) => {
    return new Response(`Hello from test! You requested: ${event.request.url}`);
  };

  const platforms = ['cloudflare', 'vercel', 'node'];

  for (const platform of platforms) {
    try {
      console.log(`\nTesting build for ${platform}...`);
      await build(testFunction, platform);

      let expectedOutputFile;
      if (platform === 'cloudflare') {
        expectedOutputFile = 'dist/worker.js';
      } else if (platform === 'vercel') {
        expectedOutputFile = 'dist/edge.js';
      } else if (platform === 'node') {
        expectedOutputFile = 'dist/node.js';
      }

      const outputPath = path.join(__dirname, '../', expectedOutputFile);
      await fs.access(outputPath);
      const content = await fs.readFile(outputPath, 'utf-8');
      if (content.includes('Hello from test!')) {
        console.log(`Test for ${platform} PASSED: Output file ${expectedOutputFile} created and contains expected content.`);
      } else {
        console.error(`Test for ${platform} FAILED: Output file ${expectedOutputFile} does not contain expected content.`);
      }
    } catch (error) {
      console.error(`Test for ${platform} FAILED:`, error);
    }
  }

  // Clean up dist directory
  try {
    await fs.rm(path.join(__dirname, '../dist'), { recursive: true, force: true });
    console.log('Cleaned up dist directory.');
  } catch (error) {
    console.error('Error cleaning up dist directory:', error);
  }
}

runTests();
