// CasaOS MCP — open-source case (github.com/xiskg/casaos-mcp), carried over from /dev/casaos-mcp.html
const IMG = '/cases/casaos-mcp'

export const casaosMcp = {
  id: 'casaos-mcp',
  name: 'CasaOS MCP',
  year: '2026',
  kind: 'AI Infrastructure — Engineering',
  categories: ['Engineering', 'AI'],
  tagline: 'Translating an AI tool protocol into application management across a real server boundary.',
  role: 'Independent project — MCP server, tool design and CasaOS client integration.',
  team: 'Independent open-source project.',
  scope: 'MCP tool schemas, request dispatch, HTTP/SSH client, Compose metadata, error mapping',
  status: 'Experimental home-lab tool. No claim of production hardening, independent security review or measured scale.',
  stack: ['TypeScript', 'Node.js', 'MCP SDK', 'HTTP', 'SSH', 'Docker Compose'],
  contribution:
    'The engineering contribution is the server/client integration: tool definitions, protocol dispatch, remote operations and application metadata handling.',
  sections: [
    {
      title: 'The problem',
      text: 'CasaOS manages Docker-based apps on a home server, but deploying a container does not automatically give CasaOS the metadata it needs for a native dashboard entry — and AI assistants have no direct way to operate that server through a typed interface. CasaOS MCP bridges the gap: a Model Context Protocol server that exposes application management as tools and generates Compose configuration with x-casaos metadata.',
    },
    {
      title: 'One protocol, several boundaries',
      text: 'AI client → MCP over stdio → tool schemas and request dispatch → CasaOSClient over HTTP reads and SSH operations → CasaOS metadata, Docker Compose and containers. Keeping transport handling outside the tool registry makes the integration easier to inspect, even though further separation and validation would help.',
    },
    {
      title: 'Normalize what the server returns',
      text: 'The application inventory combines CasaOS grid data, Compose projects and container inspection. The returned object distinguishes native and legacy containers instead of presenting every source as the same thing.',
    },
    {
      title: 'Keep protocol errors recognizable',
      text: 'The request dispatcher maps caught errors into the MCP response shape using isError and text content — protocol-level error reporting, with room for better validation and more structured error categories.',
    },
    {
      title: 'A working bridge needs a trust boundary',
      text: 'Remote operations can change server state. The public README recommends a dedicated unprivileged Linux user; the code still allows broad shell access and constructs shell commands from inputs. Tool schemas are useful descriptions, but the dispatcher also needs runtime validation, constrained operations and explicit authorization for writes. Docker access is highly privileged even when the SSH account is not root. Next steps: a read-only tool tier, bounded inputs and timeouts, safer command construction, audit records and redaction of logs and configuration output — defensive next steps, not completed guarantees.',
    },
    {
      title: 'What the source supports',
      text: 'MCP tool registration and stdio transport are implemented; HTTP/SSH integration and Compose metadata operations are visible in TypeScript source. This case makes no claim of production hardening, independent security review or measured scale.',
    },
  ],
  deliverables: ['MCP tool schemas and dispatch', 'CasaOSClient over HTTP and SSH', 'Compose metadata generation', 'Application inventory normalization', 'Protocol error mapping'],
  gallery: [`${IMG}/architecture.svg`],
  artworks: {
    [`${IMG}/architecture.svg`]: {
      alt: 'CasaOS MCP architecture diagram: AI assistant, MCP server over stdio, CasaOSClient over HTTP and SSH, CasaOS host with Docker Compose and containers',
      caption: 'Architecture overview reconstructed from the public source. Experimental home-lab tool, not an enterprise security product.',
      credit: '',
    },
  },
  hero: `${IMG}/architecture.svg`,
  thumb: `${IMG}/architecture.svg`,
  image: { from: '#0f3d3e', to: '#2dd4bf', glyph: 'pulse' },
  links: [{ label: 'View on GitHub', url: 'https://github.com/xiskg/casaos-mcp' }],
  topHero: true,
  featured: true,
  order: 5,
  resumeLine:
    'Model Context Protocol server letting AI assistants manage a home server through typed tools.',
}
