import { Canvas } from "@react-three/fiber";
import { OrbitControls, Text, Float, MeshWobbleMaterial, RoundedBox } from "@react-three/drei";
import { useState, Suspense } from "react";
import ScrollReveal from "@/components/ScrollReveal";
import { Button } from "@/components/ui/button";
import { X, RotateCcw, Info } from "lucide-react";

interface BuildingInfo {
  name: string;
  description: string;
  color: string;
  position: [number, number, number];
  size: [number, number, number];
}

const buildings: BuildingInfo[] = [
  { name: "Main Block", description: "Administrative offices, auditorium, and the central hub of the campus.", color: "#1e3a5f", position: [-3, 0.75, -2], size: [2.5, 1.5, 2] },
  { name: "CSE Block", description: "Computer Science & Engineering department with state-of-the-art labs.", color: "#2563eb", position: [2.5, 1, -1], size: [2, 2, 1.8] },
  { name: "Library", description: "Central library housing 100,000+ books and digital resources.", color: "#7c3aed", position: [-1, 0.6, 2.5], size: [2.2, 1.2, 1.5] },
  { name: "Sports Complex", description: "Indoor and outdoor sports facilities including gymnasium and swimming pool.", color: "#059669", position: [3, 0.5, 3], size: [2.5, 1, 2] },
  { name: "Workshop", description: "Mechanical and Civil engineering workshops and project labs.", color: "#d97706", position: [-3.5, 0.6, 3], size: [1.8, 1.2, 1.8] },
  { name: "Hostel", description: "Student residential blocks with modern amenities.", color: "#dc2626", position: [0, 0.9, -3.5], size: [3, 1.8, 1.2] },
];

function Building({ building, onClick, isSelected }: { building: BuildingInfo; onClick: () => void; isSelected: boolean }) {
  const [hovered, setHovered] = useState(false);

  return (
    <group position={building.position}>
      <RoundedBox
        args={building.size}
        radius={0.08}
        smoothness={4}
        onClick={onClick}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          color={isSelected ? "#f59e0b" : hovered ? "#60a5fa" : building.color}
          metalness={0.3}
          roughness={0.4}
          emissive={hovered || isSelected ? building.color : "#000000"}
          emissiveIntensity={hovered || isSelected ? 0.3 : 0}
        />
      </RoundedBox>
      {/* Label */}
      <Text
        position={[0, building.size[1] / 2 + 0.3, 0]}
        fontSize={0.22}
        color={hovered || isSelected ? "#f59e0b" : "#ffffff"}
        anchorX="center"
        anchorY="bottom"
        font="https://fonts.gstatic.com/s/inter/v18/UcCO3FwrK3iLTeHuS_nVMrMxCp50SjIw2boKoduKmMEVuLyfAZ9hiA.woff2"
      >
        {building.name}
      </Text>
      {/* Pulse indicator on hover */}
      {(hovered || isSelected) && (
        <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[Math.max(...building.size) * 0.6, Math.max(...building.size) * 0.7, 32]} />
          <meshBasicMaterial color="#f59e0b" transparent opacity={0.4} />
        </mesh>
      )}
    </group>
  );
}

function Ground() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <meshStandardMaterial color="#1a472a" roughness={0.9} />
    </mesh>
  );
}

function Paths() {
  return (
    <group>
      {[
        { pos: [0, 0.01, 0] as [number, number, number], size: [0.3, 12] as [number, number], rot: 0 },
        { pos: [0, 0.01, 0] as [number, number, number], size: [0.3, 12] as [number, number], rot: Math.PI / 2 },
        { pos: [-1.5, 0.01, 1.2] as [number, number, number], size: [0.2, 5] as [number, number], rot: Math.PI / 4 },
      ].map((path, i) => (
        <mesh key={i} rotation={[-Math.PI / 2, 0, path.rot]} position={path.pos}>
          <planeGeometry args={path.size} />
          <meshStandardMaterial color="#d4c5a9" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function Trees() {
  const treePositions: [number, number, number][] = [
    [1, 0, 1], [-2, 0, 0.5], [4, 0, -3], [-5, 0, -1], [5, 0, 1],
    [-1, 0, -2], [1.5, 0, 4], [-4, 0, 4.5], [4.5, 0, -4],
  ];

  return (
    <group>
      {treePositions.map((pos, i) => (
        <Float key={i} speed={1 + i * 0.2} rotationIntensity={0.1} floatIntensity={0.2}>
          <group position={pos}>
            {/* Trunk */}
            <mesh position={[0, 0.3, 0]} castShadow>
              <cylinderGeometry args={[0.06, 0.08, 0.6, 8]} />
              <meshStandardMaterial color="#5c3a1e" roughness={0.9} />
            </mesh>
            {/* Foliage */}
            <mesh position={[0, 0.8, 0]} castShadow>
              <sphereGeometry args={[0.35, 8, 8]} />
              <MeshWobbleMaterial color="#2d6a2d" factor={0.2} speed={1} roughness={0.8} />
            </mesh>
          </group>
        </Float>
      ))}
    </group>
  );
}

function Scene({ onBuildingClick, selectedBuilding }: { onBuildingClick: (b: BuildingInfo | null) => void; selectedBuilding: BuildingInfo | null }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[8, 12, 5]} intensity={1.2} castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight position={[-5, 5, -5]} intensity={0.5} color="#fbbf24" />
      <fog attach="fog" args={["#0f172a", 12, 25]} />

      <Ground />
      <Paths />
      <Trees />

      {buildings.map((b) => (
        <Building
          key={b.name}
          building={b}
          onClick={() => onBuildingClick(selectedBuilding?.name === b.name ? null : b)}
          isSelected={selectedBuilding?.name === b.name}
        />
      ))}

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        maxPolarAngle={Math.PI / 2.2}
        minDistance={4}
        maxDistance={16}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

export default function CampusTour3D() {
  const [selected, setSelected] = useState<BuildingInfo | null>(null);

  return (
    <section id="campus-tour" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <ScrollReveal>
          <div className="text-center mb-12">
            <span className="text-sm font-display font-semibold text-accent uppercase tracking-widest">Explore</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mt-3 mb-4">
              3D Campus <span className="gradient-text">Tour</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Click on buildings to explore. Drag to rotate, scroll to zoom.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div className="relative rounded-2xl overflow-hidden border border-border shadow-elevated" style={{ height: "500px" }}>
            <Suspense fallback={
              <div className="w-full h-full flex items-center justify-center bg-card">
                <div className="text-center">
                  <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                  <p className="text-muted-foreground font-display">Loading 3D Campus...</p>
                </div>
              </div>
            }>
              <Canvas shadows camera={{ position: [8, 6, 8], fov: 50 }}>
                <Scene onBuildingClick={setSelected} selectedBuilding={selected} />
              </Canvas>
            </Suspense>

            {/* Building info panel */}
            {selected && (
              <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-80 glass-card rounded-xl p-5 animate-scale-in">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Info className="w-4 h-4 text-accent" />
                      <h4 className="font-display font-semibold text-foreground">{selected.name}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">{selected.description}</p>
                  </div>
                  <button onClick={() => setSelected(null)} className="text-muted-foreground hover:text-foreground transition-colors shrink-0">
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Controls hint */}
            <div className="absolute top-4 left-4 flex items-center gap-2 text-xs text-muted-foreground glass-card rounded-lg px-3 py-2">
              <RotateCcw className="w-3.5 h-3.5" />
              Drag to rotate • Scroll to zoom • Click buildings
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
