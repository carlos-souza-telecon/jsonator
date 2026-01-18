export interface Node {
  id: string;
  data: {
    label: string;
    properties: Record<string, unknown>;
  };
  position: { x: number; y: number };
}

export interface Edge {
  id: string;
  source: string;
  target: string;
}

export interface JsonParserResult {
  nodes: Node[];
  edges: Edge[];
}

/**
 * Parses a JSON object into a React Flow compatible structure.
 * 
 * @param json The JSON object to parse.
 * @param rootName The label for the root node.
 * @returns An object containing nodes and edges.
 */
export function parseJsonToReactFlow(json: unknown, rootName: string = 'root'): JsonParserResult {
  const nodes: Node[] = [];
  const edges: Edge[] = [];

  function traverse(value: unknown, label: string, path: string, parentId?: string): string {
    const id = path || 'root';
    const properties: Record<string, unknown> = {};
    
    // We'll populate properties and recurse for objects/arrays
    const currentNode: Node = {
      id,
      data: { label, properties },
      position: { x: 0, y: 0 },
    };

    nodes.push(currentNode);

    if (parentId) {
      edges.push({
        id: `e-${parentId}-${id}`,
        source: parentId,
        target: id,
      });
    }

    if (value === null) {
      properties['value'] = null;
    } else if (Array.isArray(value)) {
      value.forEach((item, index) => {
        const itemPath = `${id}[${index}]`;
        if (item !== null && typeof item === 'object') {
          traverse(item, `[${index}]`, itemPath, id);
        } else {
          properties[index.toString()] = item;
        }
      });
    } else if (typeof value === 'object') {
      Object.entries(value).forEach(([key, val]) => {
        const itemPath = path ? `${path}.${key}` : key;
        if (val !== null && typeof val === 'object') {
          traverse(val, key, itemPath, id);
        } else {
          properties[key] = val;
        }
      });
    } else {
      // Primitive root
      properties['value'] = value;
    }

    return id;
  }

  traverse(json, rootName, '');

  return { nodes, edges };
}
