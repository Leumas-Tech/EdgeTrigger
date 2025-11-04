const esbuild = require('esbuild');

async function buildCloudflare(entryPoint) {
  const buildOptions = {
    entryPoints: [entryPoint],
    bundle: true,
    format: 'esm',
    outfile: 'dist/worker.js',
  };
  await esbuild.build(buildOptions);
}

module.exports = { buildCloudflare };
