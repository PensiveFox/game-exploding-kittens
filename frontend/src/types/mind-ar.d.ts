declare module 'mind-ar/dist/mindar-image-three.prod.js' {
  import * as THREE from 'three';

  export interface MindARThreeConfig {
    container: HTMLElement;
    imageTargetSrc: string;
    maxTrack?: number;
    filterMinCF?: number;
    filterBeta?: number;
    warmupTolerance?: number;
    missTolerance?: number;
  }

  export interface MindARThreeAnchor {
    group: THREE.Group;
    onTargetFound?: () => void;
    onTargetLost?: () => void;
  }

  export class MindARThree {
    renderer: THREE.WebGLRenderer;
    scene: THREE.Scene;
    camera: THREE.Camera;

    constructor(config: MindARThreeConfig);
    
    start(): Promise<void>;
    stop(): void;
    addAnchor(targetIndex: number): MindARThreeAnchor;
  }
}

declare module 'mind-ar' {
  export * from 'mind-ar/dist/mindar-image-three.prod.js';
}
