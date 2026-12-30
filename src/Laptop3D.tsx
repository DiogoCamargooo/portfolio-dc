
import * as THREE from "three";
import "./Laptop3D.css";

import { Canvas,  useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF, Stage, } from "@react-three/drei";
import { KTX2Loader } from "three-stdlib";

import { Suspense, useEffect, useMemo } from "react";

function NotebookModel() {
 const { gl } = useThree();

const ktx2Loader = useMemo(() => {
  return new KTX2Loader()
    .setTranscoderPath("/basis/")
    .detectSupport(gl);
}, [gl]);

const { scene } = useGLTF(
  "/notebook-tevy.glb",
  true,
  true,
  (loader) => loader.setKTX2Loader(ktx2Loader)
);
useEffect(() => {
  scene.traverse((obj) => {
    console.log(
  "PEÇA:",
  obj.name,
  obj instanceof THREE.Mesh ? obj.material : ""
);
    console.log("PEÇA DO NOTEBOOK:", obj.name);
    if (obj instanceof THREE.Mesh && obj.name === "Screen") {
      obj.geometry.computeBoundingBox();
obj.updateWorldMatrix(true, false);

const rotacaoGlobal = new THREE.Euler().setFromQuaternion(
  obj.getWorldQuaternion(new THREE.Quaternion())
);

console.log("ROTAÇÃO GLOBAL DA TELA:", rotacaoGlobal.toArray());
console.log("LIMITES REAIS DA TELA:", {
  minimo: obj.geometry.boundingBox?.min.toArray(),
  maximo: obj.geometry.boundingBox?.max.toArray(),
});
      console.log("ROTAÇÃO DA TELA:", obj.rotation.toArray());
      console.log("POSIÇÃO LOCAL:", obj.position.toArray());
console.log("ESCALA LOCAL:", obj.scale.toArray());
console.log("DIMENSÕES LOCAIS:", obj.geometry?.boundingBox);
      const box = new THREE.Box3().setFromObject(obj);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();

      box.getSize(size);
      box.getCenter(center);
      console.log("CENTRO:", center.toArray());

      console.log("TELA DO NOTEBOOK:", {
        largura: size.x,
        altura: size.y,
        profundidade: size.z,
        centro: center,
      });
    }
  });
}, [scene]);
const screen = scene.getObjectByName("screen");
console.log("TELA ENCONTRADA:", screen);
useEffect(() => {
  if (!screen || !(screen instanceof THREE.Mesh)) return;
  const geometry = screen.geometry;
  console.log(
  "VÉRTICES DA TELA:",
  Array.from(
    geometry.getAttribute("position").array)
);

geometry.setAttribute(
  "uv",
  new THREE.Float32BufferAttribute(
    [
      0, 1,
      1, 1,
      1, 0,
      0, 0
    ],
    2
  )
);
  console.log(
  "POSIÇÕES DA TELA:",
  screen.geometry.getAttribute("position").count
);
  console.log("UV DA TELA:", screen.geometry.getAttribute("uv"));
console.log("GEOMETRIA DA TELA:", screen.geometry.attributes);


const canvas = document.createElement("canvas");
canvas.width = 2048;
canvas.height = 1152;

const ctx = canvas.getContext("2d");
if (!ctx) return;

const texture = new THREE.CanvasTexture(canvas);
texture.colorSpace = THREE.SRGBColorSpace;
texture.flipY = false;
texture.magFilter = THREE.LinearFilter;
texture.minFilter = THREE.LinearMipmapLinearFilter;
texture.generateMipmaps = true;
texture.anisotropy = 8;

const material = screen.material as THREE.MeshStandardMaterial;

material.map = texture;
material.color.set("#FFFFFF");
material.emissive.set("#FFFFFF");
material.emissiveMap = texture;
material.emissiveIntensity = 1;
material.side = THREE.DoubleSide;
material.needsUpdate = true;

const arquivos = [
  "/smorais.webp",
  "/colabscore.webp",
  "/ingreshows.png",
];

const imagens = arquivos.map((src) => {
  const imagem = new Image();
  imagem.src = src;
  return imagem;
});

let projetoAtual = 0;
let intervalo: ReturnType<typeof setInterval>;

Promise.all(
  imagens.map(
    (imagem) =>
      new Promise<void>((resolve, reject) => {
        imagem.onload = () => resolve();
        imagem.onerror = () => reject(
          new Error(`Não foi possível carregar ${imagem.src}`)
        );
      })
  )
).then(() => {
  const mostrarImagem = (indice: number) => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "#17191D";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    const imagem = imagens[indice];

    const proporcao = Math.min(
      canvas.width / imagem.width,
      canvas.height / imagem.height
    );

    const largura = imagem.width * proporcao;
    const altura = imagem.height * proporcao;

    ctx.drawImage(
      imagem,
      (canvas.width - largura) / 2,
      (canvas.height - altura) / 2,
      largura,
      altura
    );

    texture.needsUpdate = true;
  };

  mostrarImagem(projetoAtual);

  intervalo = setInterval(() => {
    projetoAtual = (projetoAtual + 1) % imagens.length;
    mostrarImagem(projetoAtual);
  }, 3000);
}).catch(console.error);

return () => {
  clearInterval(intervalo);
  texture.dispose();
};

}, [screen]);

return (
  <group scale={8}>
    <primitive object={scene} />
  </group>
);
}
function Laptop3D() {
  return (
    <div className="laptop-3d-container">
      <Canvas
 camera={{ position: [4, 2.5, 7], fov: 32 }}
  gl={{ antialias: true, alpha: true }}
  dpr={[1, 2]}
>
        <Suspense fallback={null}>
<Stage
  environment="studio"
  intensity={0.5}
  shadows
  adjustCamera={false}
>
            <NotebookModel />
          </Stage>
        </Suspense>
        <OrbitControls enableZoom={false} />
      </Canvas>
    </div>
  );
}

export default Laptop3D;
