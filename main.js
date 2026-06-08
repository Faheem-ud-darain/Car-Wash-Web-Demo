// main.js - Three.js 3D Car implementation
const container = document.getElementById('3d-container');

// Scene setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.5, 9); // Adjusted camera distance

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // optimize for high DPI
// Important for realistic lighting
renderer.outputEncoding = THREE.sRGBEncoding;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
container.appendChild(renderer.domElement);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 5, 5);
scene.add(dirLight);

// The blue accent light
const blueLight = new THREE.PointLight(0x2c64e3, 3, 15);
blueLight.position.set(-2, 2, 3);
scene.add(blueLight);

const backLight = new THREE.DirectionalLight(0xffffff, 0.5);
backLight.position.set(-5, 5, -5);
scene.add(backLight);

let car;
const gltfLoader = new THREE.GLTFLoader();

gltfLoader.load('bmw_g20_330i.glb', (gltf) => {
    car = gltf.scene;
    
    // Auto-scale and center the model to fit perfectly in view
    const box = new THREE.Box3().setFromObject(car);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    
    const maxDim = Math.max(size.x, size.y, size.z);
    const targetSize = 9.0; // Make it quite large to span the side
    const scale = targetSize / maxDim;
    car.scale.set(scale, scale, scale);

    // Offset the car heavily to the right so only the front half is visible
    car.position.x = (-center.x * scale) + 6.5; 
    car.position.y = (-box.min.y * scale) - 3.0; // Lower it to fit nicely below/behind text
    car.position.z = -center.z * scale;
    
    // Front pointing left (driving into the screen from the right)
    car.rotation.y = -Math.PI / 2 + 0.15;

    scene.add(car);
}, undefined, (error) => {
    console.error('Error loading the 3D model:', error);
});

// Track scroll position for tied animation
let scrollY = window.scrollY;
window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
});

// Base rotation
const baseRotationY = -Math.PI / 2 + 0.15;

// Animation Loop
const animate = () => {
    requestAnimationFrame(animate);
    
    // Tie rotation directly to scroll position
    if(car) {
        // Rotate the car slightly as the user scrolls down
        const scrollRotation = scrollY * 0.002;
        car.rotation.y = baseRotationY + scrollRotation;
    }

    renderer.render(scene, camera);
};

animate();

// Handle Window Resize
window.addEventListener('resize', () => {
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
});
