const fs = require('fs/promises');
const { buildCloudflare } = require('./platforms/cloudflare');
const { buildVercel } = require('./platforms/vercel');
const { buildNode } = require('./platforms/node');

async function build(func, platform) {
  const entryPoint = 'src/temp_function.js'; // Temporary file to hold the function

  // Write the function to a temporary file
  await fs.writeFile(entryPoint, `module.exports = ${func.toString()};`);

  try {
    switch (platform) {
      case 'cloudflare':
        await buildCloudflare(entryPoint);
        break;
      case 'vercel':
        await buildVercel(entryPoint);
        break;
      case 'node':
        await buildNode(entryPoint);
        break;
      default:
        throw new Error(`Unsupported platform: ${platform}`);
    }
    console.log(`Build successful for ${platform}!`);
  } catch (error) {
    console.error(`Build failed for ${platform}:`, error);
    throw error;
  } finally {
    // Clean up the temporary file
    await fs.unlink(entryPoint);
  }
}

module.exports = { build };