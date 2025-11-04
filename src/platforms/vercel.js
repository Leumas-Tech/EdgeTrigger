const esbuild = require('esbuild');

async function buildVercel(entryPoint) {
  const buildOptions = {
    entryPoints: [entryPoint],
    bundle: true,
    format: 'esm',
    outfile: 'dist/edge.js',
  };
  await esbuild.build(buildOptions);
}

module.exports = { buildVercel };
