// Cloud Optimizer — open-source case (github.com/xiskg/cloud-optimizer), carried over from /dev/cloud-optimizer.html
const IMG = '/cases/cloud-optimizer'

export const cloudOptimizer = {
  id: 'cloud-optimizer',
  name: 'Cloud Optimizer',
  year: '2026',
  kind: 'Native macOS Utility — Engineering',
  categories: ['Engineering'],
  tagline: 'Coordinating macOS service state around a foreground application, with a visible path back to normal.',
  role: 'Independent project — problem diagnosis, state model, Swift/SwiftUI app, packaging and Homebrew distribution.',
  team: 'Independent utility; not affiliated with or endorsed by Boosteroid.',
  scope: 'Problem diagnosis, state model, SwiftUI interface, service coordination, distribution',
  status: 'Open source. Personal utility; no independent latency benchmark or service adoption is claimed.',
  stack: ['Swift', 'SwiftUI', 'AppKit', 'ServiceManagement', 'Homebrew'],
  contribution:
    'Application-state coordination, SwiftUI monitoring and controls, login integration, onboarding and native app packaging, visible in the public repository.',
  sections: [
    {
      title: 'The problem',
      text: 'On macOS, background services like AirDrop, AirPlay and Sidecar rely on AWDL (Apple Wireless Direct Link) and Continuity; while they are active, the Wi-Fi chip periodically scans for other devices. During cloud gaming sessions those scans can show up as latency spikes and stutter. Cloud Optimizer is a small native utility that suspends rapportd and brings awdl0 down while a game is in focus — and restores both when the session ends. Automatic focus detection targets the Boosteroid native app; browser sessions use a manual override. It is a personal utility, not a product integration or an endorsement, and this case makes no claim of independent latency benchmarks or service adoption.',
    },
    {
      title: 'From interruption to a state model',
      text: 'The public implementation combines workspace notifications with a two-second status check. It tracks three things: a manual override, the observed service state and an inactivity timer. Returning to the target application cancels the timer; leaving it can start a configurable grace period. Keeping intent, observation and timing in one manager is what lets the interface be honest about what the system is actually doing.',
    },
    {
      title: 'A bounded grace period',
      text: 'The inactivity timer is invalidated before a new one is created, and its completion restores services and clears the countdown state. The menu bar shows the current status and the remaining grace period; the popover exposes the manual override, the timer setting and login-item onboarding.',
    },
    {
      title: 'Close the loop with installation',
      text: 'A shell build script compiles the app with SwiftUI, AppKit and ServiceManagement and creates the app bundle. A separate Homebrew tap declares the release artifact, version and SHA-256 checksum — the path from native source to a distributable application.',
    },
    {
      title: 'The operational cost of convenience',
      text: 'The app changes system-service and interface state using privileged commands, which makes permission scope, restoration and failure reporting central concerns. The current code uses a shell wrapper with limited error propagation; an explicit success result would make the displayed state more trustworthy. Next improvements I would prioritize: deterministic state-transition tests, verified command outcomes, a termination and restoration policy, and signed distribution — proposed improvements, not claimed features.',
    },
    {
      title: 'What the source supports',
      text: 'Foreground-app detection, a manual override and timed restoration are implemented; a Swift build script and a Homebrew cask are present. Performance improvements, crash recovery and behavior across macOS versions are not independently validated in this case.',
    },
  ],
  deliverables: ['Native SwiftUI utility', 'State model and grace-period timer', 'Menu bar popover', 'Login item onboarding', 'Homebrew distribution'],
  gallery: [`${IMG}/popover-recreation.svg`, `${IMG}/flow.svg`],
  artworks: {
    [`${IMG}/popover-recreation.svg`]: {
      alt: 'Cloud Optimizer popover interface recreation — status, grace period countdown, manual override toggle and inactivity timer',
      caption: 'Interface recreation drawn from the public README — not a screenshot.',
      credit: '',
    },
    [`${IMG}/flow.svg`]: {
      alt: 'Cloud Optimizer state model diagram: workspace notifications and two-second polling feed OptimizerManager, which controls services and SwiftUI state',
      caption: 'State model reconstructed from the public source.',
      credit: '',
    },
  },
  hero: `${IMG}/popover-recreation.svg`,
  thumb: `${IMG}/popover-recreation.svg`,
  image: { from: '#0f2a4a', to: '#3b82f6', glyph: 'code' },
  links: [{ label: 'View on GitHub', url: 'https://github.com/xiskg/cloud-optimizer' }],
  topHero: true,
  featured: true,
  order: 4,
  resumeLine:
    'native macOS utility in Swift/SwiftUI diagnosing Wi-Fi latency during cloud gaming; distributed via Homebrew.',
}
