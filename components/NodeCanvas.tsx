'use client'

import { useCallback, useEffect, useState } from 'react'
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  addEdge,
  useNodesState,
  useEdgesState,
  type Node,
  type Edge,
  type Connection,
  MarkerType,
  BackgroundVariant,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'

// Tipos customizados de nós
const nodeTypes = {
  // Podemos adicionar custom nodes aqui se necessário
}

// Configuração inicial dos nós (simulando um fluxo de automação real tipo n8n)
const initialNodes: Node[] = [
  {
    id: '1',
    type: 'input',
    data: { 
      label: (
        <div className="w-12 h-12 bg-cyan-500 rounded-xl flex items-center justify-center">
          <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
        </div>
      )
    },
    position: { x: 80, y: 200 },
    style: {
      background: 'rgba(30, 30, 45, 0.95)',
      border: '2px solid rgba(100, 100, 120, 0.3)',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    },
  },
  {
    id: '2',
    data: { 
      label: (
        <div className="w-14 h-14 bg-gray-700 rounded-xl flex items-center justify-center">
          <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
        </div>
      )
    },
    position: { x: 340, y: 180 },
    style: {
      background: 'rgba(30, 30, 45, 0.95)',
      border: '2px solid rgba(100, 100, 120, 0.3)',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    },
  },
  {
    id: '3',
    data: { 
      label: (
        <div className="w-12 h-12 bg-green-600 rounded-xl flex items-center justify-center">
          <svg className="w-7 h-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12M8 12h12m-12 5h12M4 7h.01M4 12h.01M4 17h.01" />
          </svg>
        </div>
      )
    },
    position: { x: 640, y: 200 },
    style: {
      background: 'rgba(30, 30, 45, 0.95)',
      border: '2px solid rgba(100, 100, 120, 0.3)',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    },
  },
  {
    id: '4',
    data: { 
      label: (
        <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center">
          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/>
          </svg>
        </div>
      )
    },
    position: { x: 900, y: 100 },
    style: {
      background: 'rgba(30, 30, 45, 0.95)',
      border: '2px solid rgba(100, 100, 120, 0.3)',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    },
  },
  {
    id: '5',
    data: { 
      label: (
        <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-xl flex items-center justify-center">
          <svg className="w-7 h-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20.57 14.86L22 13.43 20.57 12 17 15.57 8.43 7 12 3.43 10.57 2 9.14 3.43 7.71 2 5.57 4.14 4.14 2.71 2.71 4.14l1.43 1.43L2 7.71l1.43 1.43L2 10.57 3.43 12 7 8.43 15.57 17 12 20.57 13.43 22l1.43-1.43L16.29 22l2.14-2.14 1.43 1.43 1.43-1.43-1.43-1.43L22 16.29z"/>
          </svg>
        </div>
      )
    },
    position: { x: 900, y: 300 },
    style: {
      background: 'rgba(30, 30, 45, 0.95)',
      border: '2px solid rgba(100, 100, 120, 0.3)',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
    },
  },
  // Sub-nodes (tools conectados ao AI Agent) - posicionados ABAIXO em leque
  {
    id: 'tool1',
    data: { 
      label: (
        <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center border-2 border-gray-700">
          <span className="text-white text-sm font-bold">AI</span>
        </div>
      )
    },
    position: { x: 180, y: 380 },
    style: {
      background: 'transparent',
      border: 'none',
      padding: '8px',
    },
  },
  {
    id: 'tool2',
    data: { 
      label: (
        <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center border-2 border-gray-700">
          <svg className="w-6 h-6 text-blue-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
          </svg>
        </div>
      )
    },
    position: { x: 310, y: 380 },
    style: {
      background: 'transparent',
      border: 'none',
      padding: '8px',
    },
  },
  {
    id: 'tool3',
    data: { 
      label: (
        <div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center border-2 border-gray-700">
          <svg className="w-6 h-6 text-orange-400" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
          </svg>
        </div>
      )
    },
    position: { x: 440, y: 380 },
    style: {
      background: 'transparent',
      border: 'none',
      padding: '8px',
    },
  },
  {
    id: 'tool4',
    data: { 
      label: (
        <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center border-2 border-blue-500">
          <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/>
          </svg>
        </div>
      )
    },
    position: { x: 570, y: 380 },
    style: {
      background: 'transparent',
      border: 'none',
      padding: '8px',
    },
  },
]

// Configuração inicial das conexões (edges) - incluindo conexões tracejadas
const initialEdges: Edge[] = [
  // Fluxo principal
  {
    id: 'e1-2',
    source: '1',
    target: '2',
    animated: true,
    style: { stroke: '#6366f1', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#6366f1' },
  },
  {
    id: 'e2-3',
    source: '2',
    target: '3',
    animated: true,
    style: { stroke: '#8b5cf6', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#8b5cf6' },
  },
  // Condição TRUE -> Add to channel
  {
    id: 'e3-4',
    source: '3',
    target: '4',
    animated: true,
    label: 'true',
    labelStyle: { fill: '#10b981', fontWeight: 600, fontSize: 12 },
    labelBgStyle: { fill: '#0a0a0f', opacity: 0.9 },
    style: { stroke: '#10b981', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#10b981' },
  },
  // Condição FALSE -> Update profile
  {
    id: 'e3-5',
    source: '3',
    target: '5',
    animated: true,
    label: 'false',
    labelStyle: { fill: '#ef4444', fontWeight: 600, fontSize: 12 },
    labelBgStyle: { fill: '#0a0a0f', opacity: 0.9 },
    style: { stroke: '#ef4444', strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: '#ef4444' },
  },
  
  // Conexões tracejadas dos sub-nodes ao AI Agent (tipo n8n) - formando leque ABAIXO
  {
    id: 'e-tool1',
    source: '2',
    target: 'tool1',
    animated: false,
    style: { 
      stroke: '#4b5563', 
      strokeWidth: 2,
      strokeDasharray: '5,5',
    },
  },
  {
    id: 'e-tool2',
    source: '2',
    target: 'tool2',
    animated: false,
    style: { 
      stroke: '#4b5563', 
      strokeWidth: 2,
      strokeDasharray: '5,5',
    },
  },
  {
    id: 'e-tool3',
    source: '2',
    target: 'tool3',
    animated: false,
    style: { 
      stroke: '#4b5563', 
      strokeWidth: 2,
      strokeDasharray: '5,5',
    },
  },
  {
    id: 'e-tool4',
    source: '2',
    target: 'tool4',
    animated: false,
    style: { 
      stroke: '#4b5563', 
      strokeWidth: 2,
      strokeDasharray: '5,5',
    },
  },
]

export default function NodeCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes)
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges)
  const [isClient, setIsClient] = useState(false)

  // Garantir que o componente só renderize no cliente
  useEffect(() => {
    setIsClient(true)
  }, [])

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges],
  )

  // Animação sutil de "pulsação" nos nós
  useEffect(() => {
    if (!isClient) return

    const interval = setInterval(() => {
      setNodes((nds) =>
        nds.map((node) => ({
          ...node,
          style: {
            ...node.style,
            transform: `scale(${1 + Math.sin(Date.now() / 1000 + parseInt(node.id)) * 0.02})`,
          },
        }))
      )
    }, 50)

    return () => clearInterval(interval)
  }, [setNodes, isClient])

  if (!isClient) {
    return (
      <div className="w-full h-[600px] rounded-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 flex items-center justify-center">
        <div className="text-gray-400 animate-pulse">Carregando automação...</div>
      </div>
    )
  }

  return (
    <div className="w-full h-[600px] rounded-2xl overflow-hidden border-2 border-gray-800 shadow-2xl relative group">
      {/* Glow effect no hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10"></div>
      
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes}
        fitView
        attributionPosition="bottom-left"
        className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950"
        proOptions={{ hideAttribution: true }}
      >
        <Background 
          variant={BackgroundVariant.Dots}
          gap={20}
          size={1}
          color="rgba(99, 102, 241, 0.15)"
          className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950"
        />
        <Controls 
          className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg"
        />
        <MiniMap 
          nodeColor={(node) => {
            if (node.className?.includes('trigger')) return '#3b82f6'
            if (node.className?.includes('condition')) return '#f59e0b'
            if (node.className?.includes('action')) return '#8b5cf6'
            if (node.className?.includes('notification')) return '#ec4899'
            if (node.className?.includes('output')) return '#10b981'
            return '#6366f1'
          }}
          className="bg-gray-900/50 border border-gray-700 rounded-lg shadow-lg"
          maskColor="rgba(10, 10, 15, 0.8)"
        />
      </ReactFlow>
      
      {/* Labels informativos */}
      <div className="absolute bottom-4 left-4 bg-gray-900/90 backdrop-blur-sm border border-gray-800 rounded-lg px-4 py-2 text-xs text-gray-300 z-20">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
          <span>Automação em Execução</span>
        </div>
      </div>
    </div>
  )
}
