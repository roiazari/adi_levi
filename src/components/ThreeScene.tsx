"use client";

import { useRef, useState, useCallback, createContext, useContext } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Text3D,
  DragControls,
} from "@react-three/drei";
import * as THREE from "three";

const SILVER_COLOR = "#f8fafc";
const HEADER_BLUE = "#1e40af";
const FONT_URL = "/fonts/helvetiker_bold.typeface.json";

const HEADER_LINE_1 = "באתר שנבנה בקוד, השליטה על כל פרט היא בידיים שלך.";
const HEADER_LINE_2 = "נסה להזיז את האותיות (:";

const CursorContext = createContext<{
  hovering: boolean;
  setHovering: (v: boolean) => void;
} | null>(null);

const LETTER_OPTS = {
  font: FONT_URL,
  size: 0.42, // הגודל המקורי והחזק שביקשת
  height: 0.12,
  bevelThickness: 0.022,
  bevelSize: 0.012,
  bevelEnabled: true,
  bevelSegments: 4,
  curveSegments: 10,
  letterSpacing: 0,
};

const LETTER_STEP = 0.48;
const LINE_TOP_Y = 0.24;
const LINE_BOTTOM_Y = -0.24;

const LETTERS = [
  { letter: "R", x: -LETTER_STEP, y: LINE_TOP_Y },
  { letter: "o", x: 0, y: LINE_TOP_Y },
  { letter: "i", x: LETTER_STEP, y: LINE_TOP_Y },
  { letter: "S", x: -1.2, y: LINE_BOTTOM_Y },
  { letter: "t", x: -0.72, y: LINE_BOTTOM_Y },
  { letter: "u", x: -0.33, y: LINE_BOTTOM_Y },
  { letter: "d", x: 0.18, y: LINE_BOTTOM_Y },
  { letter: "i", x: 0.66, y: LINE_BOTTOM_Y },
  { letter: "o", x: 0.97, y: LINE_BOTTOM_Y },
];

const DRAG_LIMITS: [[number, number], [number, number], [number, number]] = [
  [-1.2, 1.2],
  [-0.9, 0.9],
  [-0.25, 0.25],
];

function SparklingSilverMaterial() {
  return (
    <meshPhysicalMaterial
      color={SILVER_COLOR}
      metalness={1}
      roughness={0.05}
      envMapIntensity={2.5}
      side={THREE.FrontSide}
    />
  );
}

function DraggableLetter({
  letter,
  basePosition,
  isDragging,
  onDragStart,
  onDragEnd,
  setHovering,
}: any) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current || isDragging) return;
    const t = state.clock.elapsedTime;
    const y = basePosition.y + Math.sin(t * 0.7) * 0.01;
    groupRef.current.matrix.setPosition(basePosition.x, y, basePosition.z);
  });

  const handleDragEnd = useCallback(() => {
    if (groupRef.current) {
      const pos = new THREE.Vector3();
      groupRef.current.matrix.decompose(pos, new THREE.Quaternion(), new THREE.Vector3());
      basePosition.copy(pos);
    }
    onDragEnd();
  }, [basePosition, onDragEnd]);

  return (
    <DragControls
      ref={groupRef}
      dragLimits={DRAG_LIMITS}
      onHover={(h) => setHovering(h)}
      onDragStart={onDragStart}
      onDragEnd={handleDragEnd}
      matrix={new THREE.Matrix4().setPosition(basePosition)}
    >
      <Text3D {...LETTER_OPTS}>
        {letter}
        <SparklingSilverMaterial />
      </Text3D>
    </DragControls>
  );
}

function SceneContent() {
  const { setHovering } = useContext(CursorContext)!;
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const basePositions = useRef<Record<string, THREE.Vector3>>({});
  
  // הסרתי את ה-Scale המוקטן במובייל כדי להחזיר את הגודל המקורי
  // במקום להקטין את האותיות, אנחנו נשתמש במצלמה רחבה יותר למובייל

  LETTERS.forEach(({ letter }, i) => {
    const key = `${letter}-${i}`;
    if (!basePositions.current[key]) {
      basePositions.current[key] = new THREE.Vector3(LETTERS[i].x, LETTERS[i].y, 0);
    }
  });

  return (
    <group position={[0, -0.05, 0]}>
      {LETTERS.map(({ letter }, i) => {
        const key = `${letter}-${i}`;
        return (
          <DraggableLetter
            key={key}
            letter={letter}
            basePosition={basePositions.current[key]}
            isDragging={draggingId === key}
            onDragStart={() => setDraggingId(key)}
            onDragEnd={() => setDraggingId(null)}
            setHovering={setHovering}
          />
        );
      })}
    </group>
  );
}

export function ThreeScene() {
  const [hovering, setHovering] = useState(false);

  return (
    <CursorContext.Provider value={{ hovering, setHovering }}>
      <div
        className="w-full h-full flex flex-col bg-transparent overflow-hidden"
        style={{ cursor: hovering ? "pointer" : "default" }}
      >
        {/* צמצמתי את ה-Padding מלמעלה ומלמטה (pt-6 במקום pt-10) */}
        <div className="w-full pt-6 pb-2 px-6 text-center select-none" style={{ direction: "rtl" }}>
          <p className="text-[#1e40af] font-bold text-lg sm:text-2xl leading-tight">
            {HEADER_LINE_1}
          </p>
          <p className="text-slate-500 font-medium text-sm sm:text-base mt-1">
            {HEADER_LINE_2}
          </p>
        </div>
        
        <div className="flex-1 w-full relative min-h-0">
          <Canvas
            gl={{ alpha: true, antialias: true }}
            // קירבתי את המצלמה ל-2.6 (במקום 3) כדי שהאותיות ייראו גדולות יותר
            camera={{ position: [0, 0, 2.6], fov: 50 }}
            dpr={[1, 2]}
            style={{ background: "transparent", position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
          >
            <Environment preset="city" />
            <ambientLight intensity={0.5} />
            <SceneContent />
            <ContactShadows position={[0, -1.05, 0]} opacity={0.35} scale={4} blur={2.5} far={2.2} />
          </Canvas>
        </div>
      </div>
    </CursorContext.Provider>
  );
}