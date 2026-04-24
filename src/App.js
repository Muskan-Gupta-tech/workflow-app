import React, { useState } from "react";

function App() {
  const [nodes, setNodes] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  // Add Node
  const addNode = (type) => {
    const newNode = {
      id: Date.now(),
      type: type,
      title: type + " Node",
    };
    setNodes([...nodes, newNode]);
  };

  // Select Node
  const handleSelect = (node) => {
    setSelectedNode(node);
  };

  // Update Node
  const updateNode = (e) => {
    const updated = nodes.map((n) =>
      n.id === selectedNode.id ? { ...n, title: e.target.value } : n
    );
    setNodes(updated);
    setSelectedNode({ ...selectedNode, title: e.target.value });
  };

  return (
    <div style={{ display: "flex", padding: "20px" }}>
      
      {/* Sidebar */}
      <div style={{ width: "200px" }}>
        <h3>Nodes</h3>
        <button onClick={() => addNode("Start")}>Start</button><br/><br/>
        <button onClick={() => addNode("Task")}>Task</button><br/><br/>
        <button onClick={() => addNode("Approval")}>Approval</button><br/><br/>
        <button onClick={() => addNode("End")}>End</button>
      </div>

      {/* Canvas */}
      <div style={{ flex: 1, border: "1px solid black", padding: "10px" }}>
        <h3>Canvas</h3>

        {nodes.map((node) => (
          <div
            key={node.id}
            onClick={() => handleSelect(node)}
            style={{
              border: "1px solid blue",
              margin: "10px",
              padding: "10px",
              cursor: "pointer",
            }}
          >
            {node.title}
          </div>
        ))}
      </div>

      {/* Form Panel */}
      <div style={{ width: "250px", padding: "10px" }}>
        <h3>Edit Node</h3>

        {selectedNode ? (
          <>
            <input
              type="text"
              value={selectedNode.title}
              onChange={updateNode}
            />
          </>
        ) : (
          <p>Select a node</p>
        )}
      </div>
    </div>
  );
}

export default App;