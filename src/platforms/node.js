const esbuild = require('esbuild');

async function buildNode(entryPoint) {
  const buildOptions = {
    entryPoints: [entryPoint],
    bundle: true,
    format: 'cjs',
    outfile: 'dist/node.js',
  };
  await esbuild.build(buildOptions);
}

module.exports = { buildNode };
