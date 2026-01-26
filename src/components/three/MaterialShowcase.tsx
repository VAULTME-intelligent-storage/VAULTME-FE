import { Suspense, useEffect, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber"; // Thêm useFrame
import { Bounds, ContactShadows, Environment, Html, PresentationControls, useGLTF, Center } from "@react-three/drei";
import * as THREE from "three";

const MODEL_PATH = "/models/brick_material.glb";

type RotatingModelProps = {
  isInteractingRef: MutableRefObject<boolean>;
};

// Component để xử lý logic tự động xoay
const RotatingModel = ({ isInteractingRef }: RotatingModelProps) => {
  const { scene } = useGLTF(MODEL_PATH);
  const ref = useRef<THREE.Group>(null);

  // Hook này chạy 60 lần/giây để xoay vật thể
  useFrame((state, delta) => {
    if (ref.current && !isInteractingRef.current) {
      ref.current.rotation.y += delta * 0.5; // Tốc độ xoay (0.5 là vừa phải, tăng lên nếu muốn nhanh hơn)
    }
  });

  return (
    <group ref={ref} scale={[0.6, 0.6, 0.6]}>
      <Center top> 
         {/* Center giúp căn giữa, top giúp nó nằm trên mặt sàn */}
        <primitive object={scene} dispose={null} />
      </Center>
    </group>
  );
};

useGLTF.preload(MODEL_PATH);

const MaterialShowcase = () => {
  const isInteractingRef = useRef(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleWheel = (event: WheelEvent) => {
      if (containerRef.current?.contains(event.target as Node)) {
        event.stopPropagation();
      }
    };

    window.addEventListener("wheel", handleWheel, true);
    return () => {
      window.removeEventListener("wheel", handleWheel, true);
    };
  }, []);

  const handlePointerDown = () => {
    isInteractingRef.current = true;
  };

  const handlePointerUp = () => {
    isInteractingRef.current = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative h-full min-h-[420px] w-full cursor-grab active:cursor-grabbing"
    >
      <Canvas
        camera={{ position: [0, 0, 3.2], fov: 45 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
        shadows
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
      >
        <Suspense
          fallback={
            <Html center>
              <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.5em] text-white/70">
                Đang tải...
              </div>
            </Html>
          }
        >
          {/* margin càng nhỏ vật thể càng lớn trong khung nhìn. */}
          <Bounds fit clip observe margin={2}>
            <PresentationControls
              global={false} // Tắt global để tránh xung đột cuộn trang
              cursor={true}
              snap={true} // Tự động quay về góc cũ khi thả tay (tuỳ chọn)
              speed={1.5}
              zoom={0} // Đặt 0 để vô hiệu hoá zoom bằng cuộn chuột
              rotation={[0, 0, 0]}
              polar={[-Math.PI / 4, Math.PI / 4]} // Giới hạn góc xoay lên xuống
              azimuth={[-Infinity, Infinity]} 
              config={{ mass: 1, tension: 170, friction: 26 }}
            >
              <RotatingModel isInteractingRef={isInteractingRef} />
            </PresentationControls>
          </Bounds>

          {/* Ánh sáng & Môi trường */}
          <ambientLight intensity={0.5} />
          <directionalLight position={[5, 5, 5]} intensity={1.5} castShadow />
          <spotLight position={[-5, 5, 5]} angle={0.3} penumbra={1} intensity={1} castShadow />
          <ContactShadows position={[0, -1.5, 0]} opacity={0.4} scale={10} blur={2.5} far={4} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default MaterialShowcase;