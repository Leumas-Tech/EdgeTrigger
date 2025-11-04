declare module 'edge-trigger' {
  function build(func: Function, platform: 'cloudflare' | 'vercel' | 'node'): Promise<void>;
}

declare module 'edge-trigger/src/platforms/cloudflare' {
  function buildCloudflare(entryPoint: string): Promise<void>;
}

declare module 'edge-trigger/src/platforms/vercel' {
  function buildVercel(entryPoint: string): Promise<void>;
}

declare module 'edge-trigger/src/platforms/node' {
  function buildNode(entryPoint: string): Promise<void>;
}
