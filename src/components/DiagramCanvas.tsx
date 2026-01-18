import { useEffect } from 'react';
import ReactFlow, { 
  Background, 
  Controls, 
  MiniMap,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  Position,
  useReactFlow,
  ReactFlowProvider,
  type Node,
  type Edge
} from 'reactflow';
import dagre from 'dagre';
import 'reactflow/dist/style.css';
import JsonNode from './JsonNode';

const nodeTypes = {
  jsonNode: JsonNode,
};

const dagreGraph = new dagre.graphlib.Graph();
dagreGraph.setDefaultEdgeLabel(() => ({}));

const NODE_WIDTH = 260;

const getLayoutedElements = (nodes: Node[], edges: Edge[], direction = 'LR') => {
  const isHorizontal = direction === 'LR';
  dagreGraph.setGraph({ rankdir: direction, nodesep: 100, ranksep: 200 });

  const calculateNodeHeight = (properties: any) => {
    const headerHeight = 45;
    const paddingBottom = 20;
    const lineHeight = 18;
    const rowPadding = 16; // py-2 top and bottom (8px + 8px)

    const entries = Object.entries(properties || {});
    if (entries.length === 0) return headerHeight + 40 + paddingBottom;

    let contentHeight = 0;
    entries.forEach(([_, value]) => {
      const valLines = Math.max(1, Math.ceil(String(value).length / 25));
      contentHeight += (valLines * lineHeight) + rowPadding;
    });

    return headerHeight + contentHeight + paddingBottom;
  };

  nodes.forEach((node) => {
    const height = calculateNodeHeight(node.data.properties);
    dagreGraph.setNode(node.id, { width: NODE_WIDTH, height });
  });

  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  dagre.layout(dagreGraph);

  const layoutedNodes = nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    const height = calculateNodeHeight(node.data.properties);
    
    return {
      ...node,
      targetPosition: isHorizontal ? Position.Left : Position.Top,
      sourcePosition: isHorizontal ? Position.Right : Position.Bottom,
      position: {
        x: nodeWithPosition.x - NODE_WIDTH / 2,
        y: nodeWithPosition.y - height / 2,
      },
      type: 'jsonNode',
    };
  });

  return { nodes: layoutedNodes, edges };
};

interface DiagramCanvasProps {
  initialNodes?: Node[];
  initialEdges?: Edge[];
  onUpload?: (content: string) => void;
  theme?: 'light' | 'dark';
  rearrangeTrigger?: number;
}

const DiagramCanvasContent: React.FC<DiagramCanvasProps> = ({ 
  initialNodes = [], 
  initialEdges = [],
  onUpload,
  theme = 'light',
  rearrangeTrigger = 0
}) => {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const { fitView } = useReactFlow();

  useEffect(() => {
    if (initialNodes.length > 0) {
      const { nodes: layoutedNodes, edges: layoutedEdges } = getLayoutedElements(
        initialNodes,
        initialEdges
      );
      setNodes([...layoutedNodes]);
      setEdges([...layoutedEdges]);
    } else {
      setNodes([]);
      setEdges([]);
    }
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  useEffect(() => {
    if (rearrangeTrigger > 0) {
      const { nodes: layoutedNodes } = getLayoutedElements(nodes, edges);
      setNodes([...layoutedNodes]);
      setTimeout(() => fitView({ duration: 800 }), 50);
    }
  }, [rearrangeTrigger]); // eslint-disable-line react-hooks/exhaustive-deps

  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'copy';
  };

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type === 'application/json' && onUpload) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const content = e.target?.result as string;
        onUpload(content);
      };
      reader.readAsText(file);
    }
  };

  return (
    <div 
      className="group flex-1 bg-slate-50 dark:bg-slate-950 relative overflow-hidden transition-colors duration-300"
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        fitView
        className="bg-slate-50 dark:bg-slate-950"
        minZoom={0.1}
        maxZoom={4}
        defaultViewport={{ x: 0, y: 0, zoom: 1 }}
      >
        <Background 
          variant={BackgroundVariant.Dots} 
          gap={24} 
          size={1.5} 
          color={theme === 'dark' ? '#334155' : '#e2e8f0'} 
        />
        <Controls 
          className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 shadow-xl rounded-2xl overflow-hidden !m-6 !border-none !shadow-slate-200/50 dark:!shadow-black/50"
        />
        <MiniMap 
          className="!bg-white/80 dark:!bg-slate-800/80 backdrop-blur-sm !border-slate-200 dark:!border-slate-700 !shadow-2xl !rounded-2xl overflow-hidden !m-6 !shadow-slate-200/50 dark:!shadow-black/50"
          nodeStrokeColor={theme === 'dark' ? '#475569' : '#e2e8f0'}
          nodeColor={theme === 'dark' ? '#1e293b' : '#f8fafc'}
          maskColor={theme === 'dark' ? 'rgba(0, 0, 0, 0.4)' : 'rgba(241, 245, 249, 0.4)'}
        />
      </ReactFlow>
      
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="bg-indigo-600 text-white px-4 py-2 rounded-full shadow-lg text-sm font-bold flex items-center gap-2">
          Drop JSON file here to import
        </div>
      </div>

      <div className="absolute bottom-6 right-6 flex items-center gap-4 pointer-events-none">
        <div className="bg-white dark:bg-slate-800 px-3 py-1.5 rounded-full shadow-sm border border-slate-200 dark:border-slate-700 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
          <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Canvas Live</span>
        </div>
      </div>
    </div>
  );
};

const DiagramCanvas: React.FC<DiagramCanvasProps> = (props) => {
  return (
    <ReactFlowProvider>
      <DiagramCanvasContent {...props} />
    </ReactFlowProvider>
  );
};

export default DiagramCanvas;
