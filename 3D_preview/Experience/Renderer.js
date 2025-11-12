import * as THREE from "three";
import Experience from "./Experience.js";

export default class Renderer {
  constructor() {
    this.experience = new Experience();
    this.sizes = this.experience.sizes;
    this.scene = this.experience.scene;
    this.canvas = this.experience.canvas;
    this.camera = this.experience.camera;

    this.setRenderer();
  }

  setRenderer() {
    this.renderer = new THREE.WebGLRenderer({
      canvas: this.canvas,
      antialias: true,
    });

    // Set background color to match 2D_preview (dark blue-gray)
    this.renderer.setClearColor(0x1a1a2e, 1); // Dark blue background matching 2D_preview

    this.renderer.physicallyCorrectLights = true;
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.75;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.setSize(this.sizes.width, this.sizes.height);
    this.renderer.setPixelRatio(this.sizes.pixelRatio);
  }

  resize() {
    this.renderer.setSize(this.sizes.width, this.sizes.height);
    this.renderer.setPixelRatio(this.sizes.pixelRatio);
  }

  update() {
    this.renderer.setViewport(0, 0, this.sizes.width, this.sizes.height);
    this.renderer.render(this.scene, this.camera.perspectiveCamera);

    // // Second Screen
    // this.renderer.setScissorTest(true)
    // this.renderer.setViewport(
    //   this.sizes.width - this.sizes.width / 2,
    //   this.sizes.height - this.sizes.height / 2,
    //   this.sizes.width / 2,
    //   this.sizes.height / 2
    // )

    // this.renderer.setScissor(
    //   this.sizes.width - this.sizes.width / 2,
    //   this.sizes.height - this.sizes.height / 2,
    //   this.sizes.width / 2,
    //   this.sizes.height / 2
    // )

    // this.renderer.render(this.scene, this.camera.orthographicCamera)

    // this.renderer.setScissorTest(false)
  }
}
