// Three.js Scene Setup
let scene, camera, renderer;
let cuboids = [];
let animationSpeed = 1;
let cameraMovement = 0.5;
let autoRotate = true;
let clock = new THREE.Clock();

// FPS counter variables
let frameCount = 0;
let lastTime = performance.now();
let fps = 60;

// Initialize the 3D scene
function init() {
    createScene();
    createCuboids();
    setupLighting();
    setupEventListeners();
    setupWindowResize();
    hideLoadingScreen();
    animate();
}

// Create Three.js scene
function createScene() {
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    document.getElementById('container').appendChild(renderer.domElement);
    
    camera.position.set(0, 8, 20);
}

// Create cuboids with different sizes
function createCuboids() {
    const cuboidCount = 12;
    
    for (let i = 0; i < cuboidCount; i++) {
        const width = 1 + Math.random() * 1.5;
        const height = 2 + Math.random() * 2;
        const depth = 0.8 + Math.random() * 1;
        const angle = (i / cuboidCount) * Math.PI * 2;
        const radius = 12;
        
        const cuboid = createSingleCuboid(
            width, 
            height, 
            depth,
            new THREE.Color().setHSL(i / cuboidCount, 0.8, 0.6),
            Math.cos(angle) * radius,
            0,
            Math.sin(angle) * radius
        );
        
        cuboid.lookAt(0, 0, 0);
        cuboids.push(cuboid);
    }
}

// Create a single cuboid
function createSingleCuboid(width, height, depth, color, x, y, z) {
    const geometry = new THREE.BoxGeometry(width, height, depth);
    const material = new THREE.MeshPhongMaterial({ 
        color: color,
        shininess: 100,
        transparent: true,
        opacity: 0.9
    });
    const cuboid = new THREE.Mesh(geometry, material);
    cuboid.position.set(x, y, z);
    scene.add(cuboid);
    return cuboid;
}

// Setup lighting
function setupLighting() {
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(5, 10, 7);
    scene.add(directionalLight);
    
    const pointLight = new THREE.PointLight(0x4488ff, 0.5, 100);
    pointLight.position.set(0, 5, 0);
    scene.add(pointLight);
}

// Setup event listeners for UI controls
function setupEventListeners() {
    document.getElementById('speedControl').addEventListener('input', (e) => {
        animationSpeed = parseFloat(e.target.value);
    });

    document.getElementById('cameraControl').addEventListener('input', (e) => {
        cameraMovement = parseFloat(e.target.value);
    });

    document.getElementById('autoRotate').addEventListener('change', (e) => {
        autoRotate = e.target.checked;
    });
}

// Handle window resize
function setupWindowResize() {
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// Hide loading screen
function hideLoadingScreen() {
    window.addEventListener('load', function() {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading');
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 1500);
    });
}

// Update stats display
function updateStats(time) {
    frameCount++;
    const currentTime = performance.now();
    
    if (currentTime >= lastTime + 1000) {
        fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        frameCount = 0;
        lastTime = currentTime;
        
        document.getElementById('fps').textContent = fps;
        document.getElementById('rotation').textContent = `${Math.round((time * 45) % 360)}°`;
    }
}

// Animate cuboids
function animateCuboids(time) {
    cuboids.forEach((cuboid, index) => {
        if (autoRotate) {
            cuboid.rotation.y += 0.01 * animationSpeed;
            cuboid.rotation.x += 0.005 * animationSpeed;
        }
        
        // Floating animation
        cuboid.position.y = Math.sin(time * 0.8 + index) * 3;
        
        // Pulsating scale
        const scale = 1 + Math.sin(time * 1.5 + index) * 0.1;
        cuboid.scale.set(scale, scale, scale);
    });
}

// Animate camera
function animateCamera(time) {
    if (autoRotate) {
        const camX = Math.cos(time * 0.3 * cameraMovement) * 25;
        const camZ = Math.sin(time * 0.3 * cameraMovement) * 25;
        camera.position.x = camX;
        camera.position.z = camZ;
        camera.lookAt(0, 0, 0);
    }
}

// Main animation loop
function animate() {
    requestAnimationFrame(animate);
    
    const delta = clock.getDelta();
    const time = clock.getElapsedTime();
    
    animateCuboids(time);
    animateCamera(time);
    updateStats(time);
    
    renderer.render(scene, camera);
}

// Initialize the application when the script loads
init();