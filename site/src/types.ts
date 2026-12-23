export type ComponentType = 'skill' | 'agent' | 'command' | 'hooks' | 'mcp';

export interface Component {
  id: string;
  type: ComponentType;
  name: string;
  description: string;
  model: string;
  /** Path of the source file inside the plugin. */
  path: string;
  /** URL of the generated markdown body, empty when there is none. */
  body: string;
}

export interface Plugin {
  name: string;
  version: string;
  description: string;
  owner: string;
  license: string;
  keywords: string[];
  source: string;
  dependencies: { name: string; version: string }[];
  docs: { readme: string; changelog: string; compatibility: string };
  components: Component[];
}

export interface Catalog {
  description: string;
  plugins: Plugin[];
}

export interface Release {
  plugin: string;
  version: string;
  date: string;
  notes: string;
}

export interface Stats {
  plugins: number;
  skills: number;
  agents: number;
  releases: number;
}
