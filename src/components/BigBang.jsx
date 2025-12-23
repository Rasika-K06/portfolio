import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Stars, Sphere } from '@react-three/drei';
import * as THREE from 'three';

function BigBang({ onComplete }) {
    const points = useRef();
    const coreRef = useRef();
    const shockwaveRef = useRef();
    const { camera } = useThree();
    
    useEffect(() => {
        camera.position.set(0, 0, 8);
        camera.lookAt(0, 0, 0);
        camera.rotation.set(0, 0, 0); 
    }, [camera]);
    
    const count = 8000;
    const [positions, colors] = useMemo(() => {
        const pos = new Float32Array(count * 3);
        const col = new Float32Array(count * 3);
        const colorInside = new THREE.Color("#ffaa00");
        const colorOutside = new THREE.Color("#0000ff");
        for(let i=0; i<count; i++) {
            pos[i*3] = (Math.random() - 0.5) * 0.1;
            pos[i*3+1] = (Math.random() - 0.5) * 0.1;
            pos[i*3+2] = (Math.random() - 0.5) * 0.1;
            const t = Math.random();
            const c = colorInside.clone().lerp(colorOutside, t);
            col[i*3] = c.r; col[i*3+1] = c.g; col[i*3+2] = c.b;
        }
        return [pos, col];
    }, []);

    const velocities = useMemo(() => {
        const vel = new Float32Array(count * 3);
        for(let i=0; i<count; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(Math.random() * 2 - 1);
            const speed = 0.05 + Math.random() * 0.8; 
            vel[i*3] = speed * Math.sin(phi) * Math.cos(theta);
            vel[i*3+1] = speed * Math.sin(phi) * Math.sin(theta);
            vel[i*3+2] = speed * Math.cos(phi);
        }
        return vel;
    }, []);

    useFrame((state) => {
        const time = state.clock.elapsedTime;
        if (time < 1.5) {
             if (coreRef.current) {
                 // Implosion phase: Core is now immediately visible and bright white
                 const scale = 1 + Math.sin(time * 10) * 0.1 - (time * 0.2); 
                 coreRef.current.scale.set(scale, scale, scale);
                 // Keep it bright so it doesn't look black
                 coreRef.current.material.color.setHSL(0.1, 1, 0.9);
             }
        } else {
             if (coreRef.current) coreRef.current.visible = false;
             if (points.current) {
                 points.current.visible = true;
                 const expansionTime = time - 1.5;
                 const pos = points.current.geometry.attributes.position.array;
                 for(let i=0; i<count; i++) {
                    pos[i*3] += velocities[i*3] * expansionTime * 0.2; 
                    pos[i*3+1] += velocities[i*3+1] * expansionTime * 0.2; 
                    pos[i*3+2] += velocities[i*3+2] * expansionTime * 0.2; 
                 }
                 points.current.geometry.attributes.position.needsUpdate = true;
                 points.current.rotation.y += 0.002;
             }
             if (shockwaveRef.current) {
                 shockwaveRef.current.visible = true;
                 const scale = (time - 1.5) * 25;
                 shockwaveRef.current.scale.set(scale, scale, scale);
                 shockwaveRef.current.rotation.z += 0.05;
                 shockwaveRef.current.rotation.x = Math.PI/2 + Math.sin(time) * 0.2;
                 shockwaveRef.current.material.opacity = Math.max(0, 1 - (time - 1.5) * 0.4);
             }
             const shake = Math.max(0, (3 - (time - 1.5)) * 0.1);
             camera.position.x = (Math.random() - 0.5) * shake;
             camera.position.y = (Math.random() - 0.5) * shake;
             camera.position.z = THREE.MathUtils.lerp(camera.position.z, 40, 0.03);
        }
        if (time > 4.5) onComplete();
    });

    return (
        <group>
            {/* Start Core as White so it appears instantly */}
            <Sphere ref={coreRef} args={[0.8, 32, 32]}><meshBasicMaterial color="#ffffff" toneMapped={false} /></Sphere>
            <points ref={points} visible={false}>
                <bufferGeometry>
                    <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
                    <bufferAttribute attach="attributes-color" count={count} array={colors} itemSize={3} />
                </bufferGeometry>
                <pointsMaterial size={0.15} vertexColors transparent blending={THREE.AdditiveBlending} depthWrite={false} />
            </points>
            <mesh ref={shockwaveRef} visible={false} rotation={[Math.PI/2, 0, 0]}>
                <ringGeometry args={[0.8, 1.2, 64]} />
                <meshBasicMaterial color="#ffffff" transparent opacity={0.8} side={THREE.DoubleSide} blending={THREE.AdditiveBlending} />
            </mesh>
            <Stars radius={100} depth={50} count={2000} factor={4} saturation={1} fade speed={1} />
        </group>
    );
}

export default BigBang;
