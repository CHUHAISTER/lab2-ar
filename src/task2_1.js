import './style.css'
import * as THREE from "three"
import { ARButton } from "three/addons/webxr/ARButton.js"
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
// 1. Імпортуємо OrbitControls
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'

let camera, scene, renderer;
let loader;
let model;
let controls; // Змінна для контролерів

init();
animate();

function init() {
    const container = document.createElement('div');
    document.body.appendChild(container);

    scene = new THREE.Scene();

    camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.01, 40);
    // Трохи відсунемо камеру назад, щоб бачити модель на старті без AR
    camera.position.set(0, 1.6, 3);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });

    // Виправляємо застарілу властивість (для нових версій Three.js)
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.xr.enabled = true;
    container.appendChild(renderer.domElement);

    // 2. Ініціалізуємо OrbitControls
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true; // Плавність обертання
    controls.dampingFactor = 0.05;
    controls.screenSpacePanning = false;
    controls.minDistance = 0.5; // Мінімальний зум
    controls.maxDistance = 10;  // Максимальний зум
    controls.target.set(0, 0, -2); // Куди дивиться камера

    const directionalLight = new THREE.DirectionalLight(0xffffff, 2);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    const ambientLight = new THREE.AmbientLight(0xffffff, 2);
    scene.add(ambientLight);

    // Додаємо GLTF модель
    const modelUrl = 'https://chuhaister.github.io/SolarSystem.gltf';

    loader = new GLTFLoader();
    loader.load(
        modelUrl,
        function (gltf) {
            model = gltf.scene;
            model.position.set(0, 0, -1);
            scene.add(model);

            console.log("Model added to scene");
        },
        undefined,
        function (error) {
            console.error("Помилка завантаження моделі:", error);
        }
    );

    document.body.appendChild(ARButton.createButton(renderer));

    window.addEventListener('resize', onWindowResize, false);
}

function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

function animate() {
    renderer.setAnimationLoop(render);
}

function render() {
    // 3. Оновлюємо контролери в кожному кадрі
    if (controls) {
        controls.update();
    }

    renderer.render(scene, camera);
}