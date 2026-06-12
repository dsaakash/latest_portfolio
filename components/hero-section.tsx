"use client"

import React, { useEffect, useRef } from "react"

interface HeroSectionProps {
  onBookClick: () => void
}

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  size: number
  alpha: number
  pulseSpeed: number
  pulseFactor: number
}

interface Node {
  id: string
  label1: string
  label2: string
  label3: string
  label4: string
  xChaotic: number
  yChaotic: number
  xTarget: number
  yTarget: number
  icon: string
  color: string
  details: string[]
}

interface Pulse {
  link: string[]
  progress: number
  speed: number
}

interface LogEntry {
  text: string
  time: number
}

export default function HeroSection({ onBookClick }: HeroSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const heroTextRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    const scrollContainer = containerRef.current
    if (!scrollContainer) return

    let width = 0
    let height = 0
    let dpr = 1

    function resize() {
      dpr = window.devicePixelRatio || 1
      width = window.innerWidth
      height = window.innerHeight
      if (canvas) {
        canvas.width = width * dpr
        canvas.height = height * dpr
        canvas.style.width = width + "px"
        canvas.style.height = height + "px"
      }
      ctx?.scale(dpr, dpr)
    }

    window.addEventListener("resize", resize)
    resize()

    let scrollProgress = 0
    let smoothProgress = 0

    const handleScroll = () => {
      const rect = scrollContainer.getBoundingClientRect()
      const totalScrollable = scrollContainer.clientHeight - window.innerHeight
      if (totalScrollable > 0) {
        const scrolled = -rect.top
        scrollProgress = Math.max(0, Math.min(1, scrolled / totalScrollable))
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    // Particles array
    const particles: Particle[] = []
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random(),
        y: Math.random(),
        vx: (Math.random() - 0.5) * 0.0003,
        vy: (Math.random() - 0.5) * 0.0003,
        size: Math.random() * 1.5 + 0.5,
        alpha: Math.random() * 0.4 + 0.2,
        pulseSpeed: Math.random() * 0.02 + 0.005,
        pulseFactor: 0,
      })
    }

    // Node definitions
    const nodes: Node[] = [
      {
        id: "ui",
        label1: "Disjointed UI Idea 💡",
        label2: "Wireframe Spec",
        label3: "React App Client",
        label4: "React Client",
        xChaotic: -0.25,
        yChaotic: -0.22,
        xTarget: -0.28,
        yTarget: -0.05,
        icon: "💻",
        color: "#00D2FF",
        details: ["CSS Layout", "State Stores", "Forms API"],
      },
      {
        id: "api",
        label1: "Unsecured Endpoint 🚧",
        label2: "OpenAPI Schema",
        label3: "FastAPI Service",
        label4: "FastAPI API",
        xChaotic: -0.22,
        yChaotic: 0.28,
        xTarget: -0.1,
        yTarget: -0.05,
        icon: "⚡",
        color: "#00FF9D",
        details: ["Auth Guard", "Rate Limiter", "Pydantic Models"],
      },
      {
        id: "agent",
        label1: "Spaghetti Script 📁",
        label2: "LangGraph States",
        label3: "LangGraph Core",
        label4: "AI Agent Core",
        xChaotic: 0.08,
        yChaotic: -0.26,
        xTarget: 0.08,
        yTarget: -0.05,
        icon: "🧠",
        color: "#FFFFFF",
        details: ["Supervisor Agent", "State Tracker", "Tool Binding"],
      },
      {
        id: "vector",
        label1: "Slow Text Index 🔎",
        label2: "Vector Spec",
        label3: "Pinecone DB",
        label4: "Pinecone Vector DB",
        xChaotic: 0.28,
        yChaotic: -0.18,
        xTarget: 0.26,
        yTarget: -0.2,
        icon: "🌌",
        color: "#00D2FF",
        details: ["pgvector", "Embedding cache", "Cosine Search"],
      },
      {
        id: "db",
        label1: "Isolated Database ❌",
        label2: "Relational Schema",
        label3: "PostgreSQL DB",
        label4: "PostgreSQL DB",
        xChaotic: 0.3,
        yChaotic: 0.22,
        xTarget: 0.26,
        yTarget: 0.1,
        icon: "💾",
        color: "#00FF9D",
        details: ["Aurora Cluster", "Read Replicas", "Indexed Tables"],
      },
      {
        id: "infra",
        label1: "Manual Deployment 🛠️",
        label2: "Terraform Plan",
        label3: "Docker Service",
        label4: "AWS Infrastructure",
        xChaotic: -0.06,
        yChaotic: 0.26,
        xTarget: 0.08,
        yTarget: 0.2,
        icon: "☁️",
        color: "#94A3B8",
        details: ["ECS Containers", "VPC Routing", "CI/CD Pipeline"],
      },
    ]

    const pulses: Pulse[] = []
    let ticks = 0

    const logMessages = [
      "[SYS] Client initialised, waiting for handshake...",
      "[SYS] Connection established. Handshake 200 OK",
      "[API] Incoming connection request from Client UI...",
      "[API] Authentication verified. JWT validation success",
      "[AGENT] State updated: initialised session variable",
      "[AGENT] Executing prompt: construct system architecture summary",
      "[AGENT] Active task delegated to Supervisor Agent",
      "[AGENT] Routing request to Pinecone Vector Database...",
      "[VECTOR] Embedding search triggered: 1536-dim tensor cosine match",
      "[VECTOR] Returned 3 semantic context matches (latency 12ms)",
      "[AGENT] Injecting matches into LLM prompt template...",
      "[DB] Connection pool scale: 12 active connections",
      "[DB] SELECT query executed: user details fetched (latency 4ms)",
      "[AGENT] Output generated. Finalizing text stream...",
      "[API] Streaming response frame chunk 1-48 loaded",
      "[SYS] Health check telemetry system reporting healthy",
      "[SYS] Infrastructure memory usage: 12.4% CPU, 1.2GB RAM",
    ]

    const activeLogs: LogEntry[] = []
    let logTimer = 0

    const telemetryPoints: number[] = []
    for (let i = 0; i < 40; i++) {
      telemetryPoints.push(Math.random() * 30 + 35)
    }

    function lerp(start: number, end: number, amt: number) {
      return (1 - amt) * start + amt * end
    }

    function drawBackgroundGrid(p: number, time: number) {
      if (!ctx) return
      ctx.save()
      ctx.fillStyle = "#030508"
      ctx.fillRect(0, 0, width, height)

      let gridOpacity = 0.06
      const gridSize = 64

      if (p < 0.2) {
        gridOpacity = 0.04 + (0.2 - p) * 0.08
      } else if (p > 0.8) {
        gridOpacity = 0.06 * (1 - (p - 0.8) / 0.2)
      }

      ctx.strokeStyle = `rgba(0, 210, 255, ${gridOpacity})`
      ctx.lineWidth = 1

      const offsetX = (time * 10) % gridSize
      const offsetY = (time * 10) % gridSize

      ctx.beginPath()
      for (let x = offsetX; x < width; x += gridSize) {
        ctx.moveTo(Math.floor(x), 0)
        ctx.lineTo(Math.floor(x), height)
      }
      for (let y = offsetY; y < height; y += gridSize) {
        ctx.moveTo(0, Math.floor(y))
        ctx.lineTo(width, Math.floor(y))
      }
      ctx.stroke()

      const glowGrad = ctx.createRadialGradient(
        width / 2,
        height / 2,
        0,
        width / 2,
        height / 2,
        Math.max(width, height) * 0.7
      )
      glowGrad.addColorStop(0, "rgba(0, 210, 255, 0.04)")
      glowGrad.addColorStop(0.3, "rgba(0, 255, 157, 0.015)")
      glowGrad.addColorStop(1, "transparent")

      ctx.fillStyle = glowGrad
      ctx.fillRect(0, 0, width, height)
      ctx.restore()
    }

    function drawParticles() {
      if (!ctx) return
      ctx.save()
      particles.forEach((pt) => {
        pt.x += pt.vx
        pt.y += pt.vy

        if (pt.x < 0) pt.x = 1
        if (pt.x > 1) pt.x = 0
        if (pt.y < 0) pt.y = 1
        if (pt.y > 1) pt.y = 0

        pt.pulseFactor += pt.pulseSpeed
        const currentSize = pt.size * (1 + Math.sin(pt.pulseFactor) * 0.3)

        const px = Math.floor(pt.x * width)
        const py = Math.floor(pt.y * height)

        ctx.fillStyle = `rgba(0, 255, 157, ${pt.alpha})`
        ctx.beginPath()
        ctx.arc(px, py, currentSize, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.restore()
    }

    function drawStartupIdeaChaos(p: number, time: number, cx: number, cy: number) {
      if (!ctx) return
      ctx.save()
      ctx.strokeStyle = "rgba(255, 255, 255, 0.04)"
      ctx.lineWidth = 1.5

      const wNum = 4
      for (let i = 0; i < wNum; i++) {
        const shiftX = Math.sin(time + i * 2) * 15
        const shiftY = Math.cos(time + i * 3) * 15
        ctx.beginPath()
        ctx.rect(Math.floor(cx - 300 + i * 150 + shiftX), Math.floor(cy - 200 + i * 80 + shiftY), 200, 120)
        ctx.stroke()

        ctx.fillStyle = "rgba(255, 255, 255, 0.15)"
        ctx.font = "8px monospace"
        ctx.fillText(`IDEATION_WF_${i}.draft`, Math.floor(cx - 290 + i * 150 + shiftX), Math.floor(cy - 185 + i * 80 + shiftY))
      }

      ctx.strokeStyle = "rgba(255, 0, 100, 0.1)"
      ctx.beginPath()
      nodes.forEach((n, idx) => {
        if (idx % 2 === 0 && idx < nodes.length - 1) {
          const nextNode = nodes[idx + 1]
          const x1 = cx + n.xChaotic * width + Math.sin(time + idx) * 8
          const y1 = cy + n.yChaotic * height + Math.cos(time + idx) * 8
          const x2 = cx + nextNode.xChaotic * width + Math.sin(time + idx + 1) * 8
          const y2 = cy + nextNode.yChaotic * height + Math.cos(time + idx + 1) * 8

          ctx.moveTo(Math.floor(x1), Math.floor(y1))
          ctx.lineTo(Math.floor(x1 + (x2 - x1) * 0.4), Math.floor(y1))
          ctx.moveTo(Math.floor(x1 + (x2 - x1) * 0.6), Math.floor(y2))
          ctx.lineTo(Math.floor(x2), Math.floor(y2))
        }
      })
      ctx.stroke()

      nodes.forEach((n, idx) => {
        const waveX = Math.sin(time + idx * 1.5) * 12
        const waveY = Math.cos(time + idx * 2.2) * 12

        const nx = Math.floor(cx + n.xChaotic * width + waveX)
        const ny = Math.floor(cy + n.yChaotic * height + waveY)

        ctx.fillStyle = "rgba(255, 68, 68, 0.03)"
        ctx.strokeStyle = "rgba(255, 68, 68, 0.2)"
        ctx.lineWidth = 1

        ctx.beginPath()
        ctx.arc(nx, ny, 28, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()

        ctx.font = "14px Arial"
        ctx.textAlign = "center"
        ctx.textBaseline = "middle"
        ctx.fillText(n.icon, nx, ny)

        ctx.font = "9px monospace"
        ctx.fillStyle = "rgba(255, 100, 100, 0.7)"
        ctx.fillText(n.label1, nx, ny + 42)

        ctx.fillStyle = "rgba(255, 0, 0, 0.6)"
        ctx.beginPath()
        ctx.arc(nx + 18, ny - 18, 3.5, 0, Math.PI * 2)
        ctx.fill()
      })
      ctx.restore()
    }

    function drawArchitecturePlanning(p: number, time: number, cx: number, cy: number) {
      if (!ctx) return
      ctx.save()

      const blueprintOpacity = p * 0.12
      ctx.strokeStyle = `rgba(0, 210, 255, ${blueprintOpacity})`
      ctx.lineWidth = 0.5

      const gridStep = 24
      ctx.beginPath()
      for (let x = cx - 450; x <= cx + 450; x += gridStep) {
        ctx.moveTo(Math.floor(x), Math.floor(cy - 250))
        ctx.lineTo(Math.floor(x), Math.floor(cy + 250))
      }
      for (let y = cy - 250; y <= cy + 250; y += gridStep) {
        ctx.moveTo(Math.floor(cx - 450), Math.floor(y))
        ctx.lineTo(Math.floor(cx + 450), Math.floor(y))
      }
      ctx.stroke()

      ctx.strokeStyle = `rgba(0, 210, 255, ${p * 0.3})`
      ctx.lineWidth = 1
      ctx.setLineDash([4, 4])

      const links = [
        ["ui", "api"],
        ["api", "agent"],
        ["agent", "vector"],
        ["agent", "db"],
        ["agent", "infra"],
      ]

      links.forEach(([fromId, toId]) => {
        const fromNode = nodes.find((n) => n.id === fromId)
        const toNode = nodes.find((n) => n.id === toId)
        if (!fromNode || !toNode) return

        const fx = cx + lerp(fromNode.xChaotic * width, fromNode.xTarget * width, p)
        const fy = cy + lerp(fromNode.yChaotic * height, fromNode.yTarget * height, p)
        const tx = cx + lerp(toNode.xChaotic * width, toNode.xTarget * width, p)
        const ty = cy + lerp(toNode.yChaotic * height, toNode.yTarget * height, p)

        ctx.beginPath()
        ctx.moveTo(Math.floor(fx), Math.floor(fy))
        ctx.lineTo(Math.floor(tx), Math.floor(ty))
        ctx.stroke()
      })

      ctx.setLineDash([])

      nodes.forEach((n, idx) => {
        const waveX = Math.sin(time + idx * 1.5) * 12 * (1 - p)
        const waveY = Math.cos(time + idx * 2.2) * 12 * (1 - p)

        const curX = Math.floor(cx + lerp(n.xChaotic * width + waveX, n.xTarget * width, p))
        const curY = Math.floor(cy + lerp(n.yChaotic * height + waveY, n.yTarget * height, p))

        ctx.fillStyle = `rgba(8, 11, 17, ${0.4 + p * 0.45})`
        ctx.strokeStyle = `rgba(0, 210, 255, ${0.15 + p * 0.4})`
        ctx.lineWidth = 1

        const w = 125
        const h = 48
        ctx.beginPath()
        ctx.roundRect(curX - w / 2, curY - h / 2, w, h, 6)
        ctx.fill()
        ctx.stroke()

        ctx.font = "14px Arial"
        ctx.textAlign = "left"
        ctx.fillStyle = "#FFFFFF"
        ctx.fillText(n.icon, curX - w / 2 + 8, Math.floor(curY + 2))

        ctx.font = "9px monospace"
        ctx.fillStyle = p < 0.5 ? "rgba(255, 100, 100, 0.8)" : "rgba(0, 210, 255, 0.9)"
        ctx.fillText(n.label2, curX - w / 2 + 28, Math.floor(curY - 4))

        ctx.font = "7px monospace"
        ctx.fillStyle = "rgba(255,255,255,0.4)"
        ctx.fillText("COORD LOCKED [OK]", curX - w / 2 + 28, Math.floor(curY + 8))
      })

      ctx.restore()
    }

    function drawBackendAssembly(p: number, time: number, cx: number, cy: number) {
      if (!ctx) return
      ctx.save()

      const links = [
        ["ui", "api"],
        ["api", "agent"],
        ["agent", "vector"],
        ["agent", "db"],
        ["agent", "infra"],
      ]

      links.forEach(([fromId, toId]) => {
        const fromNode = nodes.find((n) => n.id === fromId)
        const toNode = nodes.find((n) => n.id === toId)
        if (!fromNode || !toNode) return

        const fx = cx + fromNode.xTarget * width
        const fy = cy + fromNode.yTarget * height
        const tx = cx + toNode.xTarget * width
        const ty = cy + toNode.yTarget * height

        ctx.strokeStyle = "rgba(0, 255, 157, 0.25)"
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.moveTo(Math.floor(fx), Math.floor(fy))
        ctx.lineTo(Math.floor(tx), Math.floor(ty))
        ctx.stroke()

        ctx.strokeStyle = "rgba(255, 255, 255, 0.15)"
        ctx.lineWidth = 1
        ctx.stroke()
      })

      if (Math.random() < 0.12 && pulses.length < 15) {
        const link = links[Math.floor(Math.random() * links.length)]
        pulses.push({
          link: link,
          progress: 0,
          speed: 0.015 + Math.random() * 0.01,
        })
      }

      ctx.fillStyle = "#00FF9D"

      for (let i = pulses.length - 1; i >= 0; i--) {
        const pulse = pulses[i]
        pulse.progress += pulse.speed
        if (pulse.progress >= 1) {
          pulses.splice(i, 1)
          continue
        }

        const fromNode = nodes.find((n) => n.id === pulse.link[0])
        const toNode = nodes.find((n) => n.id === pulse.link[1])
        if (!fromNode || !toNode) continue

        const fx = cx + fromNode.xTarget * width
        const fy = cy + fromNode.yTarget * height
        const tx = cx + toNode.xTarget * width
        const ty = cy + toNode.yTarget * height

        const px = fx + (tx - fx) * pulse.progress
        const py = fy + (ty - fy) * pulse.progress

        ctx.beginPath()
        ctx.arc(Math.floor(px), Math.floor(py), 3, 0, Math.PI * 2)
        ctx.fill()
      }

      nodes.forEach((n) => {
        const curX = Math.floor(cx + n.xTarget * width)
        const curY = Math.floor(cy + n.yTarget * height)

        ctx.fillStyle = "#080B11"
        ctx.strokeStyle = n.color === "#FFFFFF" ? "rgba(255, 255, 255, 0.15)" : `${n.color}2A`
        ctx.lineWidth = 1.5

        const w = 135
        const h = 55

        ctx.beginPath()
        ctx.roundRect(curX - w / 2, curY - h / 2, w, h, 8)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = n.color
        ctx.beginPath()
        ctx.roundRect(curX - w / 2 + 2, curY - h / 2 + 6, 3, h - 12, 1)
        ctx.fill()

        ctx.font = "14px Arial"
        ctx.textAlign = "left"
        ctx.fillText(n.icon, curX - w / 2 + 10, Math.floor(curY + 2))

        ctx.font = "10px monospace"
        ctx.fillStyle = "#FFFFFF"
        ctx.fillText(n.label3, curX - w / 2 + 30, Math.floor(curY - 4))

        ctx.font = "7.5px monospace"
        ctx.fillStyle = "rgba(255,255,255,0.45)"
        ctx.fillText(n.details[0], curX - w / 2 + 30, Math.floor(curY + 7))
        ctx.fillText(n.details[1], curX - w / 2 + 30, Math.floor(curY + 16))
      })

      ctx.restore()
    }

    function drawCloudInfrastructure(p: number, time: number, cx: number, cy: number) {
      if (!ctx) return
      ctx.save()

      drawBackendAssembly(0.5, time, cx, cy)

      const infraNode = nodes.find((n) => n.id === "infra")
      if (!infraNode) return
      const ix = Math.floor(cx + infraNode.xTarget * width)
      const iy = Math.floor(cy + infraNode.yTarget * height)

      ctx.strokeStyle = "rgba(0, 210, 255, 0.15)"
      ctx.lineWidth = 1
      ctx.setLineDash([5, 5])

      const cW = 280
      const cH = 100
      ctx.beginPath()
      ctx.roundRect(ix - cW / 2, iy - cH / 2, cW, cH, 12)
      ctx.stroke()
      ctx.setLineDash([])

      ctx.fillStyle = "#00D2FF"
      ctx.font = "8px monospace"
      ctx.fillText("DEPLOYMENT VPC CLUSTER", ix - cW / 2 + 10, iy - cH / 2 + 12)

      const stackNum = 3
      const blockW = 60
      const blockH = 24
      for (let i = 0; i < stackNum; i++) {
        const bx = Math.floor(ix - 90 + i * 85)
        const by = Math.floor(iy + 10)

        ctx.fillStyle = "#0C1019"
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)"
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.roundRect(bx - blockW / 2, by - blockH / 2, blockW, blockH, 4)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = Math.sin(time * 3 + i) > 0 ? "#00FF9D" : "rgba(0, 255, 157, 0.2)"
        ctx.beginPath()
        ctx.arc(bx - blockW / 2 + 8, by, 2, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = "#FFFFFF"
        ctx.font = "7px monospace"
        const stackNames = ["EC2_POD", "API_GATE", "CEL_Q"]
        ctx.fillText(stackNames[i], bx - blockW / 2 + 14, Math.floor(by + 3))
      }

      ctx.strokeStyle = `rgba(0, 255, 157, ${p * 0.25})`
      ctx.lineWidth = 1.5
      ctx.beginPath()
      const apiN = nodes.find((n) => n.id === "api")
      const dbN = nodes.find((n) => n.id === "db")
      if (apiN && dbN) {
        const ax = cx + apiN.xTarget * width
        const ay = cy + apiN.yTarget * height
        const dx = cx + dbN.xTarget * width
        const dy = cy + dbN.yTarget * height

        ctx.moveTo(Math.floor(ax), Math.floor(ay))
        ctx.bezierCurveTo(
          Math.floor(ax + 100),
          Math.floor(ay - 80),
          Math.floor(dx - 100),
          Math.floor(dy - 80),
          Math.floor(dx),
          Math.floor(dy)
        )
        ctx.stroke()
      }

      ctx.restore()
    }

    function drawProductionConvergence(p: number, time: number, cx: number, cy: number) {
      if (!ctx) return
      ctx.save()

      const collapseProgress = Math.min(1, p * 1.5)

      nodes.forEach((n) => {
        const fx = cx + n.xTarget * width
        const fy = cy + n.yTarget * height

        const curX = lerp(fx, cx, collapseProgress)
        const curY = lerp(fy, cy, collapseProgress)

        if (collapseProgress < 0.99) {
          const opacity = 1 - collapseProgress
          ctx.fillStyle = `rgba(8, 11, 17, ${opacity})`
          ctx.strokeStyle = `${n.color}${Math.floor(opacity * 255)
            .toString(16)
            .padStart(2, "0")}`
          ctx.lineWidth = 1

          ctx.beginPath()
          ctx.arc(Math.floor(curX), Math.floor(curY), 12, 0, Math.PI * 2)
          ctx.fill()
          ctx.stroke()
        }
      })

      const coreScale = Math.max(0, (p - 0.1) / 0.9)
      const coreRadius = 75 * coreScale

      if (coreRadius > 0) {
        const haloGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreRadius * 2.2)
        haloGrad.addColorStop(0, "rgba(0, 210, 255, 0.08)")
        haloGrad.addColorStop(0.5, "rgba(0, 255, 157, 0.04)")
        haloGrad.addColorStop(1, "transparent")
        ctx.fillStyle = haloGrad
        ctx.beginPath()
        ctx.arc(cx, cy, coreRadius * 2.2, 0, Math.PI * 2)
        ctx.fill()

        ctx.lineWidth = 1.5

        ctx.strokeStyle = "rgba(0, 210, 255, 0.6)"
        ctx.setLineDash([15, 15])
        ctx.beginPath()
        ctx.arc(cx, cy, coreRadius * 1.3, time * 0.5, time * 0.5 + Math.PI * 2)
        ctx.stroke()

        ctx.strokeStyle = "rgba(0, 255, 157, 0.4)"
        ctx.setLineDash([8, 10])
        ctx.beginPath()
        ctx.arc(cx, cy, coreRadius * 1.5, -time * 0.3, -time * 0.3 + Math.PI * 2)
        ctx.stroke()

        ctx.setLineDash([])

        const coreGrad = ctx.createRadialGradient(cx, cy, coreRadius * 0.2, cx, cy, coreRadius)
        coreGrad.addColorStop(0, "#0F1A2C")
        coreGrad.addColorStop(0.6, "#070C14")
        coreGrad.addColorStop(1, "#020407")
        ctx.fillStyle = coreGrad
        ctx.strokeStyle = "#00FF9D"
        ctx.lineWidth = 2

        ctx.beginPath()
        ctx.arc(cx, cy, coreRadius, 0, Math.PI * 2)
        ctx.fill()
        ctx.stroke()

        ctx.fillStyle = "#00FF9D"
        ctx.beginPath()
        ctx.arc(cx, cy, coreRadius * 0.15, 0, Math.PI * 2)
        ctx.fill()

        ctx.fillStyle = "#FFFFFF"
        ctx.font = "bold 8.5px monospace"
        ctx.textAlign = "center"
        ctx.fillText("AI OPERATING CORE", cx, cy - 12)

        ctx.fillStyle = "#00FF9D"
        ctx.font = "7.5px monospace"
        ctx.fillText("ACTIVE // LIVE", cx, cy + 14)

        ctx.strokeStyle = "rgba(255, 255, 255, 0.2)"
        ctx.lineWidth = 0.5
        ctx.beginPath()
        ctx.arc(cx, cy, coreRadius * 0.65, 0, Math.PI * 2)
        ctx.stroke()

        drawTelemetryLogs(p, cx, cy)
        drawAnalyticsCharts(p, cx, cy)
        drawStatusBadges(p, cx, cy)
      }

      ctx.restore()
    }

    function drawTelemetryLogs(p: number, cx: number, cy: number) {
      if (!ctx) return
      const opacity = Math.min(1, (p - 0.2) * 1.5)
      if (opacity <= 0) return

      ctx.save()
      ctx.globalAlpha = opacity

      const logX = Math.max(24, Math.floor(cx - 480))
      const logY = Math.floor(cy - 120)
      const logW = 260
      const logH = 240

      ctx.fillStyle = "rgba(8, 11, 17, 0.75)"
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.roundRect(logX, logY, logW, logH, 8)
      ctx.fill()
      ctx.stroke()

      ctx.fillStyle = "rgba(255, 255, 255, 0.03)"
      ctx.fillRect(logX, logY, logW, 26)

      ctx.fillStyle = "#94A3B8"
      ctx.font = "bold 8px monospace"
      ctx.textAlign = "left"
      ctx.fillText("SYSTEM AGENT TELEMETRY FEED", logX + 12, logY + 16)

      ctx.fillStyle = "#00FF9D"
      ctx.beginPath()
      ctx.arc(logX + logW - 20, logY + 13, 3, 0, Math.PI * 2)
      ctx.fill()

      ctx.font = "7.5px monospace"
      const maxLogsOnScreen = 14
      const lineSpacing = 14

      for (let i = 0; i < activeLogs.length; i++) {
        const log = activeLogs[i]
        const logYPos = Math.floor(logY + 45 + i * lineSpacing)

        if (log.text.startsWith("[SYS]")) {
          ctx.fillStyle = "#94A3B8"
        } else if (log.text.startsWith("[API]")) {
          ctx.fillStyle = "#00D2FF"
        } else if (log.text.startsWith("[AGENT]")) {
          ctx.fillStyle = "#FFFFFF"
        } else if (log.text.startsWith("[VECTOR]")) {
          ctx.fillStyle = "#FFA800"
        } else if (log.text.startsWith("[DB]")) {
          ctx.fillStyle = "#00FF9D"
        }

        const logAge = activeLogs.length - i
        const lineOpacity = Math.max(0.15, 1 - logAge / maxLogsOnScreen)
        ctx.globalAlpha = opacity * lineOpacity

        ctx.fillText(log.text, logX + 12, logYPos)
      }

      ctx.restore()
    }

    function drawAnalyticsCharts(p: number, cx: number, cy: number) {
      if (!ctx) return
      const opacity = Math.min(1, (p - 0.2) * 1.5)
      if (opacity <= 0) return

      ctx.save()
      ctx.globalAlpha = opacity

      const chartX = Math.min(width - 284, Math.floor(cx + 220))
      const chartY = Math.floor(cy - 120)
      const chartW = 260
      const chartH = 240

      ctx.fillStyle = "rgba(8, 11, 17, 0.75)"
      ctx.strokeStyle = "rgba(255, 255, 255, 0.05)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.roundRect(chartX, chartY, chartW, chartH, 8)
      ctx.fill()
      ctx.stroke()

      ctx.fillStyle = "rgba(255, 255, 255, 0.03)"
      ctx.fillRect(chartX, chartY, chartW, 26)

      ctx.fillStyle = "#94A3B8"
      ctx.font = "bold 8px monospace"
      ctx.textAlign = "left"
      ctx.fillText("LLM RESPONSE LATENCY HISTORY", chartX + 12, chartY + 16)

      ctx.fillStyle = "#00D2FF"
      ctx.textAlign = "right"
      ctx.fillText("AVG: 38ms", chartX + chartW - 12, chartY + 16)

      ctx.strokeStyle = "rgba(255, 255, 255, 0.02)"
      ctx.lineWidth = 1
      const chartGridLines = 5
      const graphH = 90
      const graphY = Math.floor(chartY + 50)

      ctx.beginPath()
      for (let i = 0; i <= chartGridLines; i++) {
        const gy = Math.floor(graphY + i * (graphH / chartGridLines))
        ctx.moveTo(chartX + 12, gy)
        ctx.lineTo(chartX + chartW - 12, gy)
      }
      ctx.stroke()

      ctx.strokeStyle = "#00D2FF"
      ctx.lineWidth = 1.5
      ctx.beginPath()

      const step = (chartW - 24) / (telemetryPoints.length - 1)
      for (let i = 0; i < telemetryPoints.length; i++) {
        const val = telemetryPoints[i]
        const gy = Math.floor(graphY + graphH - ((val - 30) / 50) * graphH)
        const gx = Math.floor(chartX + 12 + i * step)

        if (i === 0) {
          ctx.moveTo(gx, gy)
        } else {
          ctx.lineTo(gx, gy)
        }
      }
      ctx.stroke()

      ctx.beginPath()
      ctx.moveTo(chartX + 12, graphY + graphH)
      for (let i = 0; i < telemetryPoints.length; i++) {
        const val = telemetryPoints[i]
        const gy = Math.floor(graphY + graphH - ((val - 30) / 50) * graphH)
        const gx = Math.floor(chartX + 12 + i * step)
        ctx.lineTo(gx, gy)
      }
      ctx.lineTo(chartX + chartW - 12, graphY + graphH)
      ctx.closePath()

      const fillGrad = ctx.createLinearGradient(chartX, graphY, chartX, graphY + graphH)
      fillGrad.addColorStop(0, "rgba(0, 210, 255, 0.1)")
      fillGrad.addColorStop(1, "transparent")
      ctx.fillStyle = fillGrad
      ctx.fill()

      const statsY = Math.floor(chartY + 160)

      ctx.fillStyle = "#E2E8F0"
      ctx.font = "7.5px monospace"
      ctx.textAlign = "left"
      ctx.fillText("CPU LOAD", chartX + 12, statsY)

      ctx.fillStyle = "rgba(255, 255, 255, 0.05)"
      ctx.fillRect(chartX + 12, statsY + 6, chartW - 24, 6)

      ctx.fillStyle = "#00FF9D"
      const cpuW = (chartW - 24) * 0.12
      ctx.fillRect(chartX + 12, statsY + 6, cpuW, 6)

      ctx.fillStyle = "#E2E8F0"
      ctx.fillText("NODE MEMORY LOAD (1.2GB / 8GB)", chartX + 12, statsY + 28)

      ctx.fillStyle = "rgba(255, 255, 255, 0.05)"
      ctx.fillRect(chartX + 12, statsY + 34, chartW - 24, 6)

      ctx.fillStyle = "#FFA800"
      const memW = (chartW - 24) * 0.22
      ctx.fillRect(chartX + 12, statsY + 34, memW, 6)

      ctx.restore()
    }

    function drawStatusBadges(p: number, cx: number, cy: number) {
      if (!ctx) return
      ctx.save()
      ctx.globalAlpha = Math.min(1, (p - 0.2) * 1.5)
      ctx.font = "bold 8.5px monospace"

      const bx1 = Math.floor(cx - 180)
      const bx2 = Math.floor(cx + 80)
      const by = Math.floor(cy - 200)

      ctx.fillStyle = "rgba(8, 11, 17, 0.8)"
      ctx.strokeStyle = "rgba(0, 255, 157, 0.3)"
      ctx.lineWidth = 1
      ctx.beginPath()
      ctx.roundRect(bx1, by, 100, 24, 4)
      ctx.fill()
      ctx.stroke()

      ctx.fillStyle = "#FFFFFF"
      ctx.textAlign = "center"
      ctx.fillText("SUCC: 99.98%", bx1 + 50, by + 15)

      ctx.beginPath()
      ctx.roundRect(bx2, by, 100, 24, 4)
      ctx.fill()
      ctx.stroke()

      ctx.fillText("UPTIME: 100%", bx2 + 50, by + 15)
      ctx.restore()
    }

    function renderCanvas(p: number) {
      if (!ctx) return
      ticks++
      const time = ticks * 0.01
      const cx = width / 2
      const cy = height / 2

      ctx.clearRect(0, 0, width, height)

      drawBackgroundGrid(p, time)
      drawParticles()

      if (p < 0.2) {
        const localP = p / 0.2
        drawStartupIdeaChaos(localP, time, cx, cy)
      } else if (p < 0.4) {
        const localP = (p - 0.2) / 0.2
        drawArchitecturePlanning(localP, time, cx, cy)
      } else if (p < 0.6) {
        const localP = (p - 0.4) / 0.2
        drawBackendAssembly(localP, time, cx, cy)
      } else if (p < 0.8) {
        const localP = (p - 0.6) / 0.2
        drawCloudInfrastructure(localP, time, cx, cy)
      } else {
        const localP = (p - 0.8) / 0.2
        drawProductionConvergence(localP, time, cx, cy)
      }

      logTimer++
      if (logTimer > 50 + Math.random() * 40) {
        logTimer = 0
        const randLog = logMessages[Math.floor(Math.random() * logMessages.length)]
        activeLogs.push({ text: randLog, time: ticks })
        if (activeLogs.length > 14) {
          activeLogs.shift()
        }
      }

      if (ticks % 30 === 0) {
        telemetryPoints.push(Math.random() * 30 + 35)
        telemetryPoints.shift()
      }
    }

    let mouseX = 0
    let mouseY = 0
    let smoothMouseX = 0
    let smoothMouseY = 0

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2)
      mouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2)
    }

    window.addEventListener("mousemove", handleMouseMove)

    let animationFrameId: number

    function animateLoop() {
      smoothProgress += (scrollProgress - smoothProgress) * 0.1
      if (Math.abs(scrollProgress - smoothProgress) < 0.0002) {
        smoothProgress = scrollProgress
      }

      renderCanvas(smoothProgress)

      smoothMouseX += (mouseX - smoothMouseX) * 0.06
      smoothMouseY += (mouseY - smoothMouseY) * 0.06

      if (canvas) {
        canvas.style.transform = `perspective(1000px) rotateX(${-smoothMouseY * 8}deg) rotateY(${smoothMouseX * 8}deg) scale(1.02)`
      }

      const heroTextContent = heroTextRef.current
      if (heroTextContent) {
        let textOpacity = 1
        let textTranslateY = 0

        if (smoothProgress > 0.3) {
          const textProgress = Math.min(1, (smoothProgress - 0.3) / 0.3)
          textOpacity = 1 - textProgress
          textTranslateY = -80 * textProgress
        }

        heroTextContent.style.opacity = String(textOpacity)
        heroTextContent.style.transform = `translateY(${textTranslateY}px) perspective(1000px) rotateX(${smoothMouseY * 5}deg) rotateY(${-smoothMouseX * 5}deg) translateZ(40px)`

        if (textOpacity <= 0.05) {
          heroTextContent.style.pointerEvents = "none"
        } else {
          heroTextContent.style.pointerEvents = "auto"
        }
      }

      const scrollIndicator = scrollIndicatorRef.current
      if (scrollIndicator) {
        if (smoothProgress > 0.15) {
          scrollIndicator.style.opacity = "0"
          scrollIndicator.style.transform = "translate(-50%, 20px)"
        } else {
          scrollIndicator.style.opacity = String(1 - smoothProgress / 0.15)
          scrollIndicator.style.transform = `translate(-50%, ${20 * (smoothProgress / 0.15)}px)`
        }
      }

      animationFrameId = requestAnimationFrame(animateLoop)
    }

    animationFrameId = requestAnimationFrame(animateLoop)

    return () => {
      window.removeEventListener("resize", resize)
      window.removeEventListener("scroll", handleScroll)
      window.removeEventListener("mousemove", handleMouseMove)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <section className="hero-scroll-container" id="hero-section" ref={containerRef}>
      <div className="hero-sticky-wrapper">
        <canvas id="hero-canvas" className="hero-canvas" ref={canvasRef}></canvas>
        <div className="hero-content-overlay">
          <div className="hero-text-container" id="hero-text-content" ref={heroTextRef}>
            <span className="hero-subheading">AI Architecture &bull; SaaS Engineering &bull; Cloud Infrastructure</span>
            <h1 className="hero-heading">
              From Startup Idea
              <br />
              To Production AI System
            </h1>
            <p className="hero-supporting-text">
              I help founders design, build, and scale AI-powered products using FastAPI, LangGraph, React, and cloud-native
              architectures.
            </p>
            <div className="hero-cta-wrapper">
              <button onClick={onBookClick} className="btn btn-primary btn-book-trigger">
                Book Architecture Call
              </button>
            </div>
          </div>
        </div>
        <div className="scroll-indicator-mouse" id="hero-scroll-indicator" ref={scrollIndicatorRef}>
          <div className="mouse-wheel"></div>
        </div>
      </div>
    </section>
  )
}
