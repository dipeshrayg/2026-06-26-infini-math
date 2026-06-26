// Initialize the Three.js scene and define core components
let scene, camera, renderer, controls;
let mathematicalObject;
let animationId;
let isAnimating = true; // Animation state variable

function initializeScene() {
    // Create a Three.js scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x001F3F); // Dark navy background

    // Create a Perspective Camera
    camera = new THREE.PerspectiveCamera(
        75, // Field of View
        window.innerWidth / window.innerHeight, // Aspect Ratio
        0.1, // Near Plane
        1000 // Far Plane
    );
    camera.position.set(0, 0, 5); // Set initial camera position

    // Set up the WebGL renderer
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = true;
    document.body.appendChild(renderer.domElement);

    // Add lights to the scene
    const ambientLight = new THREE.AmbientLight(0x404040, 1); // Soft white light
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 10, 10);
    directionalLight.castShadow = true;
    scene.add(directionalLight);

    // Add a default mathematical object to the scene
    createInitialObject();

    // Start animation loop
    animate();

    // Adjust the scene when the window is resized
    window.addEventListener('resize', onWindowResize);
}

function createInitialObject() {
    // Create a sphere as the initial object
    const geometry = new THREE.SphereGeometry(1, 32, 32);
    const material = new THREE.MeshStandardMaterial({
        color: 0x00A8F3,
        metalness: 0.8,
        roughness: 0.2
    });
    
    mathematicalObject = new THREE.Mesh(geometry, material);
    mathematicalObject.castShadow = true;
    mathematicalObject.receiveShadow = true;
    
    // Add the object to the scene
    scene.add(mathematicalObject);

    // Ensure the renderer updates the scene
    renderer.render(scene, camera);
}

function exploreStructures() {
    // Remove the previous object from the scene
    if (mathematicalObject) {
        scene.remove(mathematicalObject);
    }

    // Generate a new mathematical structure
    const newGeometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    const newMaterial = new THREE.MeshStandardMaterial({
        color: 0x00A8F3,
        metalness: 0.7,
        roughness: 0.3
    });

    mathematicalObject = new THREE.Mesh(newGeometry, newMaterial);
    mathematicalObject.castShadow = true;
    mathematicalObject.receiveShadow = true;

    // Add the new object to the scene
    scene.add(mathematicalObject);

    // Ensure the renderer updates the scene
    renderer.render(scene, camera);
}

function animate() {
    // Check if animation is enabled
    if (isAnimating && mathematicalObject) {
        mathematicalObject.rotation.x += 0.01;
        mathematicalObject.rotation.y += 0.01;
    }

    // Render the scene
    renderer.render(scene, camera);

    // Request the next frame
    animationId = requestAnimationFrame(animate);
}

function toggleAnimation() {
    isAnimating = !isAnimating; // Toggle animation state
}

function restartScene() {
    // Remove the current object
    if (mathematicalObject) {
        scene.remove(mathematicalObject);
    }
    // Recreate the initial object
    createInitialObject();
    // Reset animation
    isAnimating = true;
    animate();
}

function updateObjectSize(size) {
    // Update the size of the mathematical object
    if (mathematicalObject) {
        mathematicalObject.scale.set(size, size, size);
        // Ensure the renderer updates the scene
        renderer.render(scene, camera);
    }
}

function onWindowResize() {
    // Adjust camera settings
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    // Resize the renderer
    renderer.setSize(window.innerWidth, window.innerHeight);
    // Ensure the renderer updates the scene
    renderer.render(scene, camera);
}

// Clean up when the page is unloaded
window.addEventListener('beforeunload', () => {
    cancelAnimationFrame(animationId); // Stop the animation loop
    renderer.dispose(); // Clean up resources
});