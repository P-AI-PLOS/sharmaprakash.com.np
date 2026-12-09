// Homelab glossary: the machines, VMs and pools named in homelab posts.
//
// Facts here come only from published posts; each entry's `sources` lists
// them. Prefer stable hardware facts over workload detail, which dates.
// Never add an address, subnet, account, domain or person.
//
// `aliases` are matched case-sensitively, as whole words in prose and as the
// whole text of an inline `code` element. `optIn: true` marks a name with an
// ordinary meaning (a weekday, a word); it is linked only in posts that list
// its id in the `homelabTerms` frontmatter field. See
// src/plugins/rehype-homelab-glossary.mjs and docs/agents/recipes.md.

const HARDWARE_POST = "/homelab/my-homelab-hardware-and-network/";
const NETWORK_POST = "/homelab/my-homelab-10g-minisforum-upgrade/";
const CAMPSITE_POST = "/homelab/where-campsite-runs-in-my-homelab/";

export const homelabKinds = {
  host: "Host",
  vm: "Virtual machine",
  pool: "XCP-ng pool",
};

export const homelabGlossary = [
  {
    id: "talokan",
    term: "Talokan",
    kind: "host",
    aliases: ["Talokan", "talokan"],
    summary: "The AMD XCP-ng host that carries most of the VMs because it has the most memory.",
    specs: [
      ["Hardware", "Minisforum UM760 Slim"],
      ["CPU", "AMD Ryzen 5 7640HS"],
      ["Memory", "96 GB DDR5-5600 (2 × 48 GB)"],
      ["Storage", "2 TB SSD"],
      ["Network", "2.5GbE"],
      ["OS", "XCP-ng, sole member of the vibranium pool"],
      ["Runs", "Agent VMs, Campsite, image builder and CI runners, monitoring"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network", "2026-10-05-my-homelab-10g-minisforum-upgrade"],
  },
  {
    id: "shuri",
    term: "Shuri",
    kind: "host",
    aliases: ["Shuri", "shuri"],
    summary: "The Ubuntu host with the integrated GPU, kept for local inference and games.",
    specs: [
      ["Hardware", "Minisforum UM880 Plus"],
      ["CPU", "AMD Ryzen 7 8845HS, 8 cores, 16 threads"],
      ["GPU", "Radeon 780M (integrated, shares system memory)"],
      ["Memory", "64 GB DDR5-5600 (2 × 32 GB)"],
      ["Storage", "2 TB SSD"],
      ["Network", "2.5GbE"],
      ["OS", "Ubuntu on bare metal, outside both XCP-ng pools"],
      ["Runs", "Local inference with llama.cpp (Vulkan), K3s workers and other services in Incus"],
      ["Model", "Qwen4-35B-A3B since December 2026, about 27 tok/s with MTP"],
    ],
    href: HARDWARE_POST,
    sources: [
      "2026-09-15-my-homelab-hardware-and-network",
      "2026-10-05-my-homelab-10g-minisforum-upgrade",
      "2026-09-26-i-tuned-local-inference-then-tried-ollama",
      "2026-11-01-audiomuse-ai-sonic-recommendations",
      "2026-11-23-inkling-2-mini-vs-qwen-on-shuri",
      "2026-12-09-qwen4-35b-a3b-on-shuri",
    ],
  },
  {
    id: "asgard",
    term: "Asgard",
    kind: "host",
    aliases: ["Asgard", "asgard"],
    summary: "The small Intel host that holds the infrastructure that has to stay up.",
    specs: [
      ["CPU", "Intel Celeron J4125"],
      ["Memory", "16 GB"],
      ["Network", "2.5 Gbps"],
      ["OS", "XCP-ng, master of the marvel-cosmos pool"],
      ["Runs", "Heimdall, the K3s control plane, a Campsite PostgreSQL member"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network", "2026-10-05-my-homelab-10g-minisforum-upgrade", "2026-09-28-where-campsite-runs-in-my-homelab"],
  },
  {
    id: "knowhere",
    term: "Knowhere",
    kind: "host",
    aliases: ["Knowhere", "knowhere"],
    summary: "The smallest Intel host; it absorbs whatever needs room.",
    specs: [
      ["CPU", "Intel N150"],
      ["Memory", "12 GB"],
      ["Network", "1GbE"],
      ["OS", "XCP-ng, member of the marvel-cosmos pool"],
      ["Runs", "Spare capacity and rollback VMs"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network", "2026-10-05-my-homelab-10g-minisforum-upgrade"],
  },
  {
    id: "vyas",
    term: "Vyas",
    kind: "host",
    aliases: ["Vyas", "vyas"],
    summary: "The Synology NAS: shared storage, remote access and a small VM host.",
    specs: [
      ["Hardware", "Synology RS1221+"],
      ["Memory", "32 GB ECC"],
      ["Storage", "Four 5,900-rpm IronWolf drives in RAID5, 9.49 TiB usable"],
      ["Network", "10GbE SFP+"],
      ["Runs", "NAS, Jellyfin, Xen Orchestra, the Tailscale subnet router, the Cosmo and Friday VMs"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network", "2026-10-05-my-homelab-10g-minisforum-upgrade"],
  },
  {
    id: "titan",
    term: "Titan",
    kind: "host",
    aliases: ["Titan", "titan"],
    optIn: true,
    summary: "A MacBook in clamshell mode with a small job; nothing essential depends on it.",
    specs: [
      ["Hardware", "2018 Intel MacBook Pro"],
      ["Memory", "16 GB"],
      ["Network", "Wi-Fi"],
      ["OS", "macOS"],
      ["Runs", "Light macOS utilities in Colima, Beszel host stats"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network", "2026-10-05-my-homelab-10g-minisforum-upgrade"],
  },
  {
    id: "heimdall",
    term: "Heimdall",
    kind: "vm",
    aliases: ["Heimdall", "heimdall"],
    summary: "The VM that supplies home DNS and the reverse proxy.",
    specs: [
      ["Runs on", "Asgard"],
      ["Runs", "DNS (AdGuard), Caddy reverse proxy, Vaultwarden, monitoring hubs"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network", "2026-09-28-where-campsite-runs-in-my-homelab"],
  },
  {
    id: "nakia",
    term: "Nakia",
    kind: "vm",
    aliases: ["Nakia", "nakia"],
    summary: "The DNS standby for Heimdall.",
    specs: [
      ["Runs on", "Talokan"],
      ["Runs", "Standby DNS"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network"],
  },
  {
    id: "cosmo",
    term: "Cosmo",
    kind: "vm",
    aliases: ["Cosmo", "cosmo"],
    optIn: true,
    summary: "The application VM on the NAS.",
    specs: [
      ["Runs on", "Vyas (Synology VMM)"],
      ["Runs", "Applications and the LiteLLM gateway, deployed with Kamal"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network"],
  },
  {
    id: "friday",
    term: "Friday",
    kind: "vm",
    aliases: ["Friday", "friday"],
    optIn: true,
    summary: "A VM hosted on the NAS.",
    specs: [
      ["Runs on", "Vyas (Synology VMM)"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network", "2026-10-05-my-homelab-10g-minisforum-upgrade"],
  },
  {
    id: "quill",
    term: "Quill",
    kind: "vm",
    aliases: ["Quill", "quill"],
    summary: "The Campsite application VM; it keeps no uploads on its own disks.",
    specs: [
      ["Runs on", "Talokan"],
      ["Runs", "Campsite API, web app, background workers, an etcd member"],
    ],
    href: CAMPSITE_POST,
    sources: ["2026-09-28-where-campsite-runs-in-my-homelab", "2026-09-30-campsite-mysql-to-postgresql-patroni"],
  },
  {
    id: "groot",
    term: "Groot",
    kind: "vm",
    aliases: ["Groot", "groot"],
    summary: "One of the two Campsite database members.",
    specs: [
      ["Runs on", "Talokan"],
      ["Runs", "PostgreSQL 18 member campsite-pg-a, managed by Patroni"],
    ],
    href: CAMPSITE_POST,
    sources: ["2026-09-28-where-campsite-runs-in-my-homelab", "2026-09-30-campsite-mysql-to-postgresql-patroni"],
  },
  {
    id: "pg-b",
    term: "pg-b",
    kind: "vm",
    aliases: ["pg-b"],
    summary: "The other Campsite database member, on a different host from Groot.",
    specs: [
      ["Runs on", "Asgard"],
      ["Runs", "PostgreSQL 18 member campsite-pg-b, managed by Patroni"],
    ],
    href: CAMPSITE_POST,
    sources: ["2026-09-28-where-campsite-runs-in-my-homelab", "2026-09-30-campsite-mysql-to-postgresql-patroni"],
  },
  {
    id: "mbaku",
    term: "Mbaku",
    kind: "vm",
    aliases: ["Mbaku", "mbaku"],
    summary: "A build VM.",
    specs: [
      ["Runs on", "Talokan"],
      ["Runs", "Image builds and CI runners"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network"],
  },
  {
    id: "namora",
    term: "Namora",
    kind: "vm",
    aliases: ["Namora", "namora"],
    summary: "The metrics VM.",
    specs: [
      ["Runs on", "Talokan"],
      ["Runs", "Prometheus and Grafana"],
    ],
    href: HARDWARE_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network"],
  },
  {
    id: "vibranium",
    term: "vibranium",
    kind: "pool",
    aliases: ["vibranium"],
    summary: "The AMD XCP-ng pool. XCP-ng does not mix Intel and AMD hosts in one pool.",
    specs: [
      ["Members", "Talokan (sole member)"],
    ],
    href: NETWORK_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network", "2026-10-05-my-homelab-10g-minisforum-upgrade"],
  },
  {
    id: "marvel-cosmos",
    term: "marvel-cosmos",
    kind: "pool",
    aliases: ["marvel-cosmos"],
    summary: "The Intel XCP-ng pool. XCP-ng does not mix Intel and AMD hosts in one pool.",
    specs: [
      ["Members", "Asgard (master), Knowhere"],
    ],
    href: NETWORK_POST,
    sources: ["2026-09-15-my-homelab-hardware-and-network", "2026-10-05-my-homelab-10g-minisforum-upgrade"],
  },
];

export const homelabGlossaryById = Object.fromEntries(homelabGlossary.map(entry => [entry.id, entry]));
