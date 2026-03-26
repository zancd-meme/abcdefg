
import React, { useRef, useEffect, useState, useMemo } from 'react';
import { X, Factory, Workflow, ShieldCheck, FileText, ArrowRight, Activity, Cpu, Globe, Server, Database, Lock, Zap, Network, Layers, Scale, Brain, TrendingUp, Wrench, Terminal, FileJson, AlertCircle, Gauge, UserCog, Monitor, Target } from 'lucide-react';
import * as THREE from 'three';

interface WorkbenchSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (systemId: string) => void;
}

// --- Configuration ---
const PARTICLE_COUNT = 4500;
const PARTICLE_SIZE = 2.0;
const BASE_SPEED = 0.06;

// --- Permission Mapping ---
const PERMISSION_MAP: Record<string, string> = {
  'tai_scoring': 'studio:TAIscoring',
  'ace_evolution': 'studio:evolutionEngine',
  'data_production': 'studio:dataFactory',
  'pipeline': 'studio:pipelineAssembly',
  'ai_foundation': 'studio:dashboard',
  'internal_model_platform': 'studio:AIfoundation',
  'spider_foundation': 'studio:spiderFoundation',
  'xer_mgmt': 'studio:managementCenter',
  'coo': 'studio:coo',
  'processMonitor': 'studio:pms',
  'accuracy_tracking': 'studio:accuracy'
};

// --- System Definitions ---
const systems = [
  {
    id: 'tai_scoring',
    name: 'TAI可信AI应用体系',
    enName: 'TAI Scoring',
    desc: '基于多维信任协议的 AI 模型与数据评分系统，确保全链路可信。',
    icon: <ShieldCheck size={20} />,
    color: new THREE.Color('#F59E0B'), // Amber
    shape: 'pyramid',
    metrics: [
      { label: 'Models Evaluated', value: '42' },
      { label: 'Avg Trust Score', value: '8.9' },
      { label: 'Incidents', value: '0' }
    ]
  },
  {
    id: 'ace_evolution',
    name: 'ACE指标引擎',
    enName: 'ACE Engine',
    desc: '知识图谱与指标定义的进化中心，管理 ACE 架构的核心业务逻辑与自学习模型。',
    icon: <Cpu size={20} />,
    color: new THREE.Color('#8B5CF6'), // Violet
    shape: 'dna',
    metrics: [
      { label: 'Knowledge Nodes', value: '1.2B' },
      { label: 'Inference Speed', value: '34ms' },
      { label: 'Model Version', value: 'v4.5.0' }
    ]
  },
  {
    id: 'data_production',
    name: '数据生产车间',
    enName: 'Data Factory',
    desc: '基于ACE架构驱动的高精度数据提取引擎，将静态文档转化为结构化活数据，支持多模态内容的高精度解析。',
    icon: <FileText size={20} />,
    color: new THREE.Color('#06B6D4'), // Cyan
    shape: 'cube',
    metrics: [
      { label: 'Daily Docs', value: '45k' },
      { label: 'Auto-Tagging', value: '96%' },
      { label: 'Pending Review', value: '120' }
    ]
  },
  {
    id: 'pipeline',
    name: '生产流程监测系统',
    enName: 'Pipeline Assembly',
    desc: '自动化流程编排系统，支持 DAG 任务调度、算子组合与流水线监控。',
    icon: <Workflow size={20} />,
    color: new THREE.Color('#F97316'), // Orange
    shape: 'tube',
    metrics: [
      { label: 'Running Jobs', value: '85' },
      { label: 'Throughput', value: '500/m' },
      { label: 'Success Rate', value: '99.8%' }
    ]
  },
  {
    id: 'ai_foundation',
    name: 'AI基座',
    enName: 'AI Foundation',
    desc: '统一的大模型服务网关与微调训练平台，提供高并发推理、模型版本管理及算力调度。',
    icon: <Brain size={20} />,
    color: new THREE.Color('#D946EF'), // Fuchsia
    shape: 'brain',
    metrics: [
      { label: 'API Calls', value: '5.2M/d' },
      { label: 'Avg Latency', value: '28ms' },
      { label: 'GPU Nodes', value: '64' }
    ]
  },
  {
    id: 'internal_model_platform',
    name: '内部模型调用平台',
    enName: 'Internal Model Platform',
    desc: '提供内部大模型的统一调用接口与管理平台。',
    icon: <Server size={20} />,
    color: new THREE.Color('#EC4899'), // Pink
    shape: 'sphere',
    metrics: [
      { label: 'Models', value: '12' },
      { label: 'Daily Calls', value: '1.5M' },
      { label: 'Uptime', value: '99.9%' }
    ]
  },
  {
    id: 'spider_foundation',
    name: '爬虫监测系统',
    enName: 'Spider Foundation',
    desc: '全网数据采集代理，负责反爬对抗、代理池管理及增量数据监听。',
    icon: <Globe size={20} />,
    color: new THREE.Color('#10B981'), // Emerald
    shape: 'web',
    metrics: [
      { label: 'Active Spiders', value: '1,204' },
      { label: 'Proxy Health', value: '98%' },
      { label: 'Data/Day', value: '2.5TB' }
    ]
  },
  {
    id: 'xer_mgmt',
    name: 'Xer管理中台',
    enName: 'Management Center',
    desc: '全局配置与权限核心，负责用户管理、RBAC权限控制及系统级参数配置。',
    icon: <Factory size={20} />,
    color: new THREE.Color('#3B82F6'), // Blue
    shape: 'sphere',
    metrics: [
      { label: 'Active Tenants', value: '142' },
      { label: 'Auth QPS', value: '2.4k' },
      { label: 'Uptime', value: '99.99%' }
    ]
  },
  {
    id: 'coo',
    name: 'The COO',
    enName: 'The COO',
    desc: 'COO任务管理中心，负责全局任务调度与资源分配。',
    icon: <UserCog size={20} />,
    color: new THREE.Color('#6366F1'), // Indigo
    shape: 'saturn',
    metrics: [
      { label: 'Active Tasks', value: '34' },
      { label: 'Resource Usage', value: '78%' },
      { label: 'Efficiency', value: '+25%' }
    ]
  },
  {
    id: 'processMonitor',
    name: '生产服务状态监控系统',
    enName: 'Process Monitor',
    desc: '系统流程监控，实时追踪服务健康状态与性能指标。',
    icon: <Monitor size={20} />,
    color: new THREE.Color('#14B8A6'), // Teal
    shape: 'torus',
    metrics: [
      { label: 'Services', value: '128' },
      { label: 'Alerts', value: '2' },
      { label: 'Health', value: '99.9%' }
    ]
  },
  {
    id: 'accuracy_tracking',
    name: '数据精度追踪系统',
    enName: 'Accuracy Tracking',
    desc: '为了让“高精度”不只是一次性评测，而是可运营的系统能力，内置精度追踪系统。',
    icon: <Target size={20} />,
    color: new THREE.Color('#E11D48'), // Rose
    shape: 'shield',
    metrics: [
      { label: 'Accuracy', value: '99.9%' },
      { label: 'Edge Cases', value: '1.2k' },
      { label: 'Improvements', value: '+15%' }
    ]
  }
];

const WorkbenchSelector: React.FC<WorkbenchSelectorProps> = ({ isOpen, onClose, onSelect }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  
  const [activeIdx, setActiveIdx] = useState(0);
  const activeIdxRef = useRef(0);
  
  // Permission State
  const [userPermissions, setUserPermissions] = useState<Set<string>>(new Set());
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const requestRef = useRef<number | null>(null);
  
  // Data refs
  const particlesRef = useRef<THREE.Points>(null);
  const targetPositionsRef = useRef<Float32Array>(new Float32Array(PARTICLE_COUNT * 3));
  const introProgressRef = useRef(0); 
  const currentBaseColor = useRef(new THREE.Color(systems[0].color));
  
  // Interaction Refs
  const scrollVelocity = useRef(0);
  const clickTrigger = useRef(false);
  const activeClicks = useRef<{ pos: THREE.Vector3, startTime: number }[]>([]);
  const rotationSpeedRef = useRef(0.002); // Dynamic rotation speed
  
  // Color Shift Refs
  const targetHueShift = useRef(0);
  const currentHueShift = useRef(0);

  // Sync state to ref
  useEffect(() => {
    activeIdxRef.current = activeIdx;
  }, [activeIdx]);

  // Load Permissions
  useEffect(() => {
    if (isOpen) {
      try {
        const storedPermissions = localStorage.getItem('permissionList');
        if (storedPermissions) {
          const parsed = JSON.parse(storedPermissions);
          // Assuming structure: [{ permissionCode: '...' }, ...]
          if (Array.isArray(parsed)) {
            const codes = new Set(parsed.map((p: any) => p.permissionCode));
            setUserPermissions(codes);
          }
        }
      } catch (e) {
        console.error("Failed to parse permissions", e);
      }
    }
  }, [isOpen]);

  const hasPermission = (permissionCode: string) => {
    return permissionCode ? userPermissions.has(permissionCode) : true; 
  };

  const handleSystemClick = (idx: number) => {
    const system = systems[idx];
    const systemPermissionCode = PERMISSION_MAP[system.id];
    
    const authorized = hasPermission(systemPermissionCode);

    if (authorized) {
        onSelect(system.id);
    } else {
        // Show Toast
        setToastMessage(`暂无访问权限：${system.name}`);
        setTimeout(() => setToastMessage(null), 2000);
    }
  };

  // Shapes Definition
  const shapes = useMemo(() => {
    const maps: Record<string, Float32Array> = {};
    const S = 2.3; // Scale Factor

    // 1. Sphere
    const sphere = new Float32Array(PARTICLE_COUNT * 3);
    for(let i=0; i<PARTICLE_COUNT; i++) {
        const r = 35 * S * Math.cbrt(Math.random());
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(2 * Math.random() - 1);
        sphere[i*3] = r * Math.sin(phi) * Math.cos(theta);
        sphere[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
        sphere[i*3+2] = r * Math.cos(phi);
    }
    maps['sphere'] = sphere;

    // 2. DNA
    const dna = new Float32Array(PARTICLE_COUNT * 3);
    for(let i=0; i<PARTICLE_COUNT; i++) {
        const t = (i / PARTICLE_COUNT) * Math.PI * 10;
        const strand = i % 2 === 0 ? 1 : -1;
        const radius = 15 * S;
        const height = 100 * S;
        const y = (i / PARTICLE_COUNT - 0.5) * height;
        
        dna[i*3] = radius * Math.cos(t + (strand * Math.PI)) + (Math.random()-0.5)*2;
        dna[i*3+1] = y;
        dna[i*3+2] = radius * Math.sin(t + (strand * Math.PI)) + (Math.random()-0.5)*2;
    }
    maps['dna'] = dna;

    // 3. Brain
    const brain = new Float32Array(PARTICLE_COUNT * 3);
    for(let i=0; i<PARTICLE_COUNT; i++) {
        const isRight = Math.random() > 0.5;
        const centerX = isRight ? 12 * S : -12 * S;
        const r = 22 * S * Math.cbrt(Math.random()); 
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(2 * Math.random() - 1);
        
        let x = r * Math.sin(phi) * Math.cos(theta);
        let y = r * Math.sin(phi) * Math.sin(theta);
        let z = r * Math.cos(phi);
        
        x *= 0.7; y *= 0.9; z *= 1.2;
        const noise = (Math.sin(x*0.25) + Math.cos(y*0.25) + Math.sin(z*0.25)) * 1.5;
        brain[i*3] = x + centerX + noise;
        brain[i*3+1] = y + noise;
        brain[i*3+2] = z + noise;
    }
    maps['brain'] = brain;

    // 4. Tube
    const tube = new Float32Array(PARTICLE_COUNT * 3);
    const R = 30 * S; const r = 8 * S;
    for(let i=0; i<PARTICLE_COUNT; i++) {
        const u = Math.random() * 2 * Math.PI;
        const v = Math.random() * 2 * Math.PI;
        tube[i*3] = (R + r * Math.cos(v)) * Math.cos(u);
        tube[i*3+1] = (R + r * Math.cos(v)) * Math.sin(u);
        tube[i*3+2] = r * Math.sin(v) * 2;
    }
    maps['tube'] = tube;

    // 5. Cube
    const cube = new Float32Array(PARTICLE_COUNT * 3);
    const side = 45 * S;
    for(let i=0; i<PARTICLE_COUNT; i++) {
        cube[i*3] = (Math.random() - 0.5) * side;
        cube[i*3+1] = (Math.random() - 0.5) * side;
        cube[i*3+2] = (Math.random() - 0.5) * side;
    }
    maps['cube'] = cube;

    // 6. Shield
    const shield = new Float32Array(PARTICLE_COUNT * 3);
    for(let i=0; i<PARTICLE_COUNT; i++) {
        const r = 35 * S;
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(Math.random());
        shield[i*3] = r * Math.sin(phi) * Math.cos(theta);
        shield[i*3+1] = r * Math.cos(phi) - 10; 
        shield[i*3+2] = r * Math.sin(phi) * Math.sin(theta) * 0.3;
    }
    maps['shield'] = shield;

    // 7. Web
    const web = new Float32Array(PARTICLE_COUNT * 3);
    for(let i=0; i<PARTICLE_COUNT; i++) {
        const angle = i * 0.1;
        const radius = Math.sqrt(i) * 0.8 * S;
        web[i*3] = radius * Math.cos(angle);
        web[i*3+1] = radius * Math.sin(angle);
        web[i*3+2] = (Math.random() - 0.5) * 5;
    }
    maps['web'] = web;

    // 8. Pyramid
    const pyramid = new Float32Array(PARTICLE_COUNT * 3);
    const h = 50 * S;
    for(let i=0; i<PARTICLE_COUNT; i++) {
        const y = (Math.random() - 0.5) * 2 * h; 
        const relH = (y + h) / (2 * h);
        const r = (1 - relH) * 40 * S; 
        const theta = Math.random() * 2 * Math.PI;
        pyramid[i*3] = r * Math.cos(theta);
        pyramid[i*3+1] = y;
        pyramid[i*3+2] = r * Math.sin(theta);
    }
    maps['pyramid'] = pyramid;

    // 9. Saturn (Improved Center Alignment)
    const saturn = new Float32Array(PARTICLE_COUNT * 3);
    const sphereCount = Math.floor(PARTICLE_COUNT * 0.40); // 40% Core
    
    // Core Sphere (Radius 9S) - Distinct from ring
    for(let i=0; i<sphereCount; i++) {
        const r = 9 * S * Math.cbrt(Math.random()); 
        const theta = Math.random() * 2 * Math.PI;
        const phi = Math.acos(2 * Math.random() - 1);
        saturn[i*3] = r * Math.sin(phi) * Math.cos(theta);
        saturn[i*3+1] = r * Math.sin(phi) * Math.sin(theta);
        saturn[i*3+2] = r * Math.cos(phi);
    }
    
    // Nebula Ring (Centered Band)
    // Target Center Radius = 16S. Range [13.5S, 18.5S] (Width 5S)
    for(let i=sphereCount; i<PARTICLE_COUNT; i++) {
        const theta = Math.random() * 2 * Math.PI;
        const r = 13.5 * S + Math.random() * 5 * S; 
        const spread = (Math.random() - 0.5) * 1.0 * S;
        
        saturn[i*3] = r * Math.cos(theta);
        saturn[i*3+1] = spread; 
        saturn[i*3+2] = r * Math.sin(theta);
    }
    maps['saturn'] = saturn;

    // 10. Torus
    const torus = new Float32Array(PARTICLE_COUNT * 3);
    const R_torus = 30 * S;
    const r_torus = 10 * S;
    for(let i=0; i<PARTICLE_COUNT; i++) {
        const u = Math.random() * 2 * Math.PI;
        const v = Math.random() * 2 * Math.PI;
        torus[i*3] = (R_torus + r_torus * Math.cos(v)) * Math.cos(u);
        torus[i*3+1] = r_torus * Math.sin(v);
        torus[i*3+2] = (R_torus + r_torus * Math.cos(v)) * Math.sin(u);
    }
    maps['torus'] = torus;

    return maps;
  }, []);

  useEffect(() => {
    if (!isOpen || !mountRef.current) return;

    // Reset rotation lerp targets
    const currentRotation = new THREE.Euler(0, 0, 0);

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);
    scene.fog = new THREE.Fog(0x000000, 60, 200);

    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 120;
    camera.position.x = 0;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // --- Particles ---
    const geometry = new THREE.BufferGeometry();
    const initialPos = new Float32Array(PARTICLE_COUNT * 3);
    const initialColors = new Float32Array(PARTICLE_COUNT * 3);
    
    const startColor = systems[0].color;

    for(let i=0; i<PARTICLE_COUNT; i++) {
        initialPos[i*3] = (Math.random() - 0.5) * 500;
        initialPos[i*3+1] = (Math.random() - 0.5) * 500;
        initialPos[i*3+2] = 200 + Math.random() * 200;

        initialColors[i*3] = startColor.r;
        initialColors[i*3+1] = startColor.g;
        initialColors[i*3+2] = startColor.b;
    }
    
    geometry.setAttribute('position', new THREE.BufferAttribute(initialPos, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(initialColors, 3));
    
    const canvas = document.createElement('canvas');
    canvas.width = 64; canvas.height = 64;
    const ctx = canvas.getContext('2d');
    if (ctx) {
        const grad = ctx.createRadialGradient(32,32,0,32,32,32);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.3, 'rgba(255,255,255,0.6)');
        grad.addColorStop(0.6, 'rgba(255,255,255,0.1)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0,0,64,64);
    }
    const texture = new THREE.CanvasTexture(canvas);

    const material = new THREE.PointsMaterial({
      size: PARTICLE_SIZE,
      map: texture,
      transparent: true,
      opacity: 0.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      vertexColors: true,
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);
    // @ts-ignore
    particlesRef.current = particles;

    // --- Interaction Listeners ---
    const mouse = new THREE.Vector2(9999, 9999);
    const raycaster = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0); 
    const worldTargetVector = new THREE.Vector3();
    const inverseMatrix = new THREE.Matrix4();
    const localTargetVector = new THREE.Vector3();
    
    const onMouseMove = (e: MouseEvent) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    const onMouseDown = () => {
        clickTrigger.current = true;
    };

    const onWheel = (e: WheelEvent) => {
        scrollVelocity.current += e.deltaY * 0.002;
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('wheel', onWheel);

    // --- Animation Loop ---
    let time = 0;
    introProgressRef.current = 0;

    const animate = () => {
      requestRef.current = requestAnimationFrame(animate);
      const now = performance.now() / 1000;
      time += 0.01;

      const currentIndex = activeIdxRef.current;
      const currentSystem = systems[currentIndex];

      raycaster.setFromCamera(mouse, camera);
      raycaster.ray.intersectPlane(plane, worldTargetVector);

      if (particlesRef.current) {
        inverseMatrix.copy(particlesRef.current.matrixWorld).invert();
        localTargetVector.copy(worldTargetVector).applyMatrix4(inverseMatrix);

        if (clickTrigger.current) {
            activeClicks.current.push({
                pos: localTargetVector.clone(),
                startTime: now
            });
            targetHueShift.current += 0.02; 
            clickTrigger.current = false;
        }

        activeClicks.current = activeClicks.current.filter(c => now - c.startTime < 0.8);

        const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
        const colors = particlesRef.current.geometry.attributes.color.array as Float32Array;
        const targets = targetPositionsRef.current;
        const currentMaterial = particlesRef.current.material as THREE.PointsMaterial;

        if (introProgressRef.current < 1) {
            introProgressRef.current += 0.015;
            if (introProgressRef.current > 1) introProgressRef.current = 1;
            currentMaterial.opacity = Math.min(0.9, introProgressRef.current * 1.5);
        }

        currentBaseColor.current.lerp(currentSystem.color, 0.05);
        currentHueShift.current += (targetHueShift.current - currentHueShift.current) * 0.05;
        const finalColor = currentBaseColor.current.clone().offsetHSL(currentHueShift.current, 0, 0);

        const br = finalColor.r;
        const bg = finalColor.g;
        const bb = finalColor.b;

        const CLICK_RADIUS = 70;
        const VIBRATION_STRENGTH = 2.5;

        scrollVelocity.current *= 0.92; 
        const currentScrollVel = scrollVelocity.current;

        // --- Interaction Mode Check ---
        // Enable direct mouse repulsion for all tabs
        const enableMouseRepulsion = true;
        const REPULSION_RADIUS = 80;

        for(let i=0; i<PARTICLE_COUNT; i++) {
            const i3 = i * 3;
            let px = positions[i3];
            let py = positions[i3+1];
            let pz = positions[i3+2];
            const tx = targets[i3];
            const ty = targets[i3+1];
            const tz = targets[i3+2];

            let vx = (tx - px) * BASE_SPEED;
            let vy = (ty - py) * BASE_SPEED;
            let vz = (tz - pz) * BASE_SPEED;

            // --- 1. Mouse Repulsion Field (New) ---
            if (enableMouseRepulsion) {
                const dx = px - localTargetVector.x;
                const dy = py - localTargetVector.y;
                const distSq = dx*dx + dy*dy;
                
                if (distSq < REPULSION_RADIUS * REPULSION_RADIUS) {
                    const dist = Math.sqrt(distSq);
                    const force = (REPULSION_RADIUS - dist) / REPULSION_RADIUS;
                    // Push away
                    vx += (dx / dist) * force * 2.5;
                    vy += (dy / dist) * force * 2.5;
                    vz += Math.sin(dist * 0.1) * force * 3.0; // Add Z-axis ripple
                }
            }

            // --- 2. Click Shockwave (Existing) ---
            let glowIntensity = 0;
            for (const click of activeClicks.current) {
                const age = now - click.startTime;
                const cdx = px - click.pos.x;
                const cdy = py - click.pos.y;
                const cdz = pz - click.pos.z;
                const cDist = Math.sqrt(cdx*cdx + cdy*cdy + cdz*cdz);

                if (cDist < CLICK_RADIUS) {
                    const distFactor = 1 - (cDist / CLICK_RADIUS);
                    const timeFactor = 1 - (age / 0.8);
                    glowIntensity += Math.max(0, distFactor * timeFactor);
                }
            }

            const mix = Math.min(glowIntensity, 1);
            colors[i3] = br + (1 - br) * mix;
            colors[i3+1] = bg + (1 - bg) * mix;
            colors[i3+2] = bb + (1 - bb) * mix;

            // Add subtle vibration on interaction but maintain shape
            if (glowIntensity > 0.1) {
                const shake = glowIntensity * VIBRATION_STRENGTH;
                vx += (Math.random() - 0.5) * shake;
                vy += (Math.random() - 0.5) * shake;
                vz += (Math.random() - 0.5) * shake;
            }

            if (Math.abs(currentScrollVel) > 0.1) {
                vz += (Math.random() - 0.5) * currentScrollVel * 50; 
                vx += (Math.random() - 0.5) * Math.abs(currentScrollVel) * 10;
                vy += (Math.random() - 0.5) * Math.abs(currentScrollVel) * 10;
            }

            positions[i3] += vx;
            positions[i3+1] += vy;
            positions[i3+2] += vz;
        }
        
        particlesRef.current.geometry.attributes.position.needsUpdate = true;
        particlesRef.current.geometry.attributes.color.needsUpdate = true;

        // --- Rotation Logic ---
        let targetRotX = Math.sin(time * 0.1) * 0.05 + currentScrollVel * 0.1;
        let targetRotZ = 0;

        if (currentSystem.shape === 'saturn') {
            targetRotX = 25 * (Math.PI / 180); 
            targetRotZ = 10 * (Math.PI / 180); 
        }

        currentRotation.x += (targetRotX - currentRotation.x) * 0.05;
        currentRotation.z += (targetRotZ - currentRotation.z) * 0.05;
        
        // --- Smooth Speed Transition Logic ---
        // Normal speed is 0.002.
        const targetBaseSpeed = 0.002;
        rotationSpeedRef.current += (targetBaseSpeed - rotationSpeedRef.current) * 0.05;

        // Continuous rotation for Y
        particlesRef.current.rotation.y += rotationSpeedRef.current + currentScrollVel * 0.2;
        particlesRef.current.rotation.x = currentRotation.x;
        particlesRef.current.rotation.z = currentRotation.z;
        
        // *** CRITICAL UPDATE: FORCE MATRIX UPDATE BEFORE CALCULATING ICONS ***
        particlesRef.current.updateMatrixWorld();

        // --- Camera Movement Logic ---
        const mouseFactor = 5;
        camera.position.x += (mouse.x * mouseFactor - camera.position.x) * 0.05;
        camera.position.y += (mouse.y * mouseFactor - camera.position.y) * 0.05;
        camera.lookAt(0,0,0);
      }

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('wheel', onWheel);
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
      if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
      geometry.dispose();
      material.dispose();
      texture.dispose();
    };
  }, [isOpen]);

  // Update target positions when active index changes
  useEffect(() => {
    if (!shapes) return;
    const currentSystem = systems[activeIdx];
    const targetShape = shapes[currentSystem.shape];
    
    for(let i=0; i<PARTICLE_COUNT*3; i++) {
        targetPositionsRef.current[i] = targetShape[i];
    }
  }, [activeIdx, shapes]);


  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-black overflow-hidden animate-in fade-in duration-500">
      
      {/* 3D Background */}
      <div ref={mountRef} className="absolute inset-0 z-0 cursor-crosshair" title="Click or Scroll to Interact" />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-[110] bg-red-900/90 text-white px-6 py-3 rounded-full flex items-center shadow-2xl border border-red-500/30 animate-in fade-in slide-in-from-top-5">
           <AlertCircle size={20} className="mr-3"/>
           <span className="font-bold text-sm">{toastMessage}</span>
        </div>
      )}

      {/* Main Layout */}
      <div className="relative z-10 w-full h-full flex flex-col md:flex-row pointer-events-none">
        
        {/* Left: Navigation Sidebar */}
        <div className="w-full md:w-1/3 h-full bg-gradient-to-r from-black/90 to-transparent backdrop-blur-sm pointer-events-auto flex flex-col justify-center px-8 md:px-12 border-r border-white/10 animate-in slide-in-from-left duration-700">
           
           <div className="mb-10">
              <div className="flex items-center space-x-2 text-blue-500 mb-2 animate-pulse">
                 <Activity size={16}/>
                 <span className="text-xs font-mono tracking-widest uppercase">System Status: Online</span>
              </div>
              <h2 className="text-4xl font-bold text-white tracking-tight font-display mb-1">工作台选择</h2>
              <p className="text-slate-500 text-sm">Select Functional Module</p>
           </div>

           <div className="space-y-3 max-h-[60vh] overflow-y-auto custom-scrollbar pr-2">
              {systems.map((sys, idx) => {
                 const systemPermissionCode = PERMISSION_MAP[sys.id];
                 const authorized = hasPermission(systemPermissionCode);
                 const isAccessible = authorized;

                 return (
                   <button
                     key={sys.id}
                     onMouseEnter={() => setActiveIdx(idx)}
                     onClick={() => handleSystemClick(idx)}
                     className={`
                       group w-full text-left p-4 rounded-xl border transition-all duration-300 relative overflow-hidden
                       ${activeIdx === idx 
                          ? 'bg-white/10 border-white/30 shadow-[0_0_30px_rgba(255,255,255,0.05)] translate-x-2' 
                          : 'bg-transparent border-transparent hover:bg-white/5 text-slate-500'}
                       ${!isAccessible ? 'opacity-70 grayscale' : ''}
                     `}
                     style={{ animationDelay: `${idx * 100}ms` }}
                   >
                      {/* Active Indicator Bar */}
                      {activeIdx === idx && (
                         <div className="absolute left-0 top-0 bottom-0 w-1 bg-current shadow-[0_0_15px_currentColor]" style={{color: '#' + sys.color.getHexString()}}></div>
                      )}
  
                      <div className="flex items-center justify-between">
                         <div className="flex items-center space-x-4">
                            <div className={`
                               p-2 rounded-lg transition-colors duration-300
                               ${activeIdx === idx ? 'text-white bg-white/10' : 'text-slate-600 group-hover:text-slate-400'}
                            `}>
                               {sys.icon}
                            </div>
                            <div>
                               <h3 className={`font-bold text-lg transition-colors ${activeIdx === idx ? 'text-white' : 'text-slate-400 group-hover:text-slate-200'}`}>
                                 {sys.name}
                               </h3>
                               <p className="text-[10px] font-mono uppercase tracking-wider text-slate-600 group-hover:text-slate-500 transition-colors">
                                  {sys.enName}
                               </p>
                            </div>
                         </div>
                         
                         <div className="flex items-center">
                             <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider border mr-3 ${authorized ? 'bg-emerald-900/30 text-emerald-400 border-emerald-500/30' : 'bg-red-900/30 text-red-400 border-red-500/30'}`}>
                                 {authorized ? '已授权' : '未授权'}
                             </span>

                             <div className="w-6 flex justify-center items-center ml-3">
                                 {isAccessible ? (
                                    <ArrowRight 
                                       size={18} 
                                       className={`transform transition-all duration-300 ${activeIdx === idx ? 'translate-x-0 opacity-100 text-white' : '-translate-x-4 opacity-0'}`} 
                                    />
                                 ) : (
                                    <Lock size={16} className={`text-slate-600 transition-opacity ${activeIdx === idx ? 'opacity-100' : 'opacity-0'}`} />
                                 )}
                             </div>
                         </div>
                      </div>
                   </button>
                 );
              })}
           </div>

           <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between text-xs text-slate-600 font-mono">
              <div className="flex items-center gap-2">
                 <Zap size={12} className="text-yellow-500"/>
                 <span>XER_OS v2.5.0</span>
              </div>
              <div className="flex items-center gap-2">
                 <Lock size={12} className="text-emerald-500"/>
                 <span>SECURE CONNECTION</span>
              </div>
           </div>
        </div>

        {/* Right: 3D Visualization Stage (Info Card) */}
        <div className="flex-1 hidden md:flex flex-col items-end justify-end pb-24 pr-24 pointer-events-none">
           {/* Floating Info Card with Crystal Glass Effect (Updated for better transparency and sci-fi look) */}
           <div 
             key={activeIdx}
             className="relative overflow-hidden backdrop-blur-3xl bg-gradient-to-b from-white/10 via-white/5 to-transparent border-t border-l border-white/30 border-b border-r border-white/10 rounded-2xl shadow-2xl p-8 max-w-md w-full animate-in slide-in-from-bottom-10 fade-in duration-500 group/card"
             style={{ 
               boxShadow: `0 20px 60px -15px rgba(0,0,0,0.5), 0 0 20px -5px ${'#' + systems[activeIdx].color.getHexString()}40` 
             }}
           >
              {/* Inner Refractive Glow */}
              <div 
                className="absolute inset-0 pointer-events-none opacity-30"
                style={{
                  background: `radial-gradient(circle at 0% 0%, ${'#' + systems[activeIdx].color.getHexString()}33, transparent 60%)`
                }}
              />
              
              {/* Noise Texture for Frosted Look */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`}}></div>

              {/* Card Top Border Accent */}
              <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/60 to-transparent opacity-80"></div>
              
              <div className="flex items-center justify-between mb-6 relative z-10">
                 <span className="text-xs font-bold text-white/90 px-2.5 py-1 rounded bg-white/10 border border-white/20 shadow-sm backdrop-blur-md tracking-wider">
                    MODULE_0{activeIdx + 1}
                 </span>
                 <div className="flex space-x-1">
                    <div className="w-1 h-1 rounded-full bg-white animate-pulse"></div>
                    <div className="w-1 h-1 rounded-full bg-white animate-pulse delay-75"></div>
                    <div className="w-1 h-1 rounded-full bg-white animate-pulse delay-150"></div>
                 </div>
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-3 tracking-tight relative z-10 drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
                {systems[activeIdx].name}
              </h3>
              
              <p className="text-sm text-slate-200/80 leading-relaxed mb-8 border-l-2 border-white/30 pl-4 relative z-10 font-light">
                 {systems[activeIdx].desc}
              </p>
              
              {/* Business Metrics Grid */}
              <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6 relative z-10">
                 {systems[activeIdx].metrics.map((metric, i) => (
                    <div key={i} className="group/metric">
                       <div className="text-[10px] text-slate-300 uppercase tracking-wider mb-1 group-hover/metric:text-white transition-colors">{metric.label}</div>
                       <div className="text-lg font-mono font-bold text-white group-hover/metric:text-[#4ADE80] transition-colors drop-shadow-sm">
                          {metric.value}
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>

        {/* Close Button */}
        <button 
           onClick={onClose}
           className="absolute top-8 right-8 z-50 p-3 rounded-full bg-white/5 text-white/70 hover:bg-white/20 hover:text-white hover:rotate-90 transition-all pointer-events-auto border border-white/5 backdrop-blur-sm"
        >
           <X size={24} />
        </button>

      </div>
    </div>
  );
};

export default WorkbenchSelector;
