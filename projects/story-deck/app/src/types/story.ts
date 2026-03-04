export interface StoryNode {
  id: string;
  story_id: string;
  parent_node_id: string | null;
  parent_choice_index: 0 | 1 | null;
  content: string;
  choice_a_label: string | null;
  choice_b_label: string | null;
  is_leaf: boolean;
  created_at: string;
}

export interface Story {
  id: string;
  user_id: string;
  title: string;
  opening_scene_id: string | null;
  is_public: boolean;
  share_slug: string | null;
  created_at: string;
  updated_at: string;
  node_count?: number;
}

export interface StoryWithNodes extends Story {
  nodes: StoryNode[];
}

// Build the tree structure client-side from flat nodes
export interface StoryTreeNode {
  node: StoryNode;
  childA: StoryTreeNode | null;
  childB: StoryTreeNode | null;
  depth: number;
}

export function buildTree(
  nodes: StoryNode[],
  rootId: string | null,
  depth = 0
): StoryTreeNode | null {
  if (!rootId) return null;
  const node = nodes.find((n) => n.id === rootId);
  if (!node) return null;

  const childA = nodes.find(
    (n) => n.parent_node_id === rootId && n.parent_choice_index === 0
  );
  const childB = nodes.find(
    (n) => n.parent_node_id === rootId && n.parent_choice_index === 1
  );

  return {
    node,
    childA: childA ? buildTree(nodes, childA.id, depth + 1) : null,
    childB: childB ? buildTree(nodes, childB.id, depth + 1) : null,
    depth,
  };
}

export function flattenPath(
  tree: StoryTreeNode | null,
  choices: Array<0 | 1>
): StoryNode[] {
  if (!tree) return [];
  const path: StoryNode[] = [tree.node];
  let current: StoryTreeNode | null = tree;
  for (const choice of choices) {
    if (!current) break;
    current = choice === 0 ? current.childA : current.childB;
    if (current) path.push(current.node);
  }
  return path;
}
