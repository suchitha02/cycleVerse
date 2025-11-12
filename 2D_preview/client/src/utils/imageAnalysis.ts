// Image analysis utilities for automatic part positioning
export interface AttachmentPoint {
  x: number; // percentage of image width (0-1)
  y: number; // percentage of image height (0-1)
  type: 'wheel' | 'handlebar' | 'saddle' | 'brake' | 'accessory';
  name: string;
}

export interface PartAnalysis {
  partId: string;
  imageUrl: string;
  attachmentPoints: AttachmentPoint[];
  boundingBox: {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  centerPoint: {
    x: number;
    y: number;
  };
}

export class ImageAnalyzer {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;

  constructor() {
    this.canvas = document.createElement('canvas');
    this.ctx = this.canvas.getContext('2d')!;
  }

  async analyzePartImage(imageUrl: string, partCategory: string): Promise<PartAnalysis> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      
      img.onload = () => {
        this.canvas.width = img.width;
        this.canvas.height = img.height;
        this.ctx.clearRect(0, 0, img.width, img.height);
        this.ctx.drawImage(img, 0, 0);

        const analysis = this.performImageAnalysis(img, partCategory);
        resolve({
          partId: imageUrl,
          imageUrl,
          ...analysis
        });
      };

      img.onerror = () => reject(new Error(`Failed to load image: ${imageUrl}`));
      img.src = imageUrl;
    });
  }

  private performImageAnalysis(img: HTMLImageElement, category: string): Omit<PartAnalysis, 'partId' | 'imageUrl'> {
    const imageData = this.ctx.getImageData(0, 0, img.width, img.height);
    const boundingBox = this.findBoundingBox(imageData);
    const centerPoint = {
      x: boundingBox.x + boundingBox.width / 2,
      y: boundingBox.y + boundingBox.height / 2
    };

    let attachmentPoints: AttachmentPoint[] = [];

    // Generate attachment points based on part category
    switch (category) {
      case 'frame':
        attachmentPoints = this.analyzeFrameAttachments(boundingBox, img.width, img.height);
        break;
      case 'wheels':
        attachmentPoints = this.analyzeWheelAttachments(boundingBox, img.width, img.height);
        break;
      case 'handlebars':
        attachmentPoints = this.analyzeHandlebarAttachments(boundingBox, img.width, img.height);
        break;
      case 'saddle':
        attachmentPoints = this.analyzeSaddleAttachments(boundingBox, img.width, img.height);
        break;
      case 'brakes':
        attachmentPoints = this.analyzeBrakeAttachments(boundingBox, img.width, img.height);
        break;
      default:
        attachmentPoints = this.analyzeGenericAttachments(boundingBox, img.width, img.height);
    }

    return {
      attachmentPoints,
      boundingBox,
      centerPoint: {
        x: centerPoint.x / img.width,
        y: centerPoint.y / img.height
      }
    };
  }

  private findBoundingBox(imageData: ImageData): { x: number; y: number; width: number; height: number } {
    const { data, width, height } = imageData;
    let minX = width, minY = height, maxX = 0, maxY = 0;

    // Find non-transparent pixels
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const alpha = data[(y * width + x) * 4 + 3];
        if (alpha > 0) {
          minX = Math.min(minX, x);
          minY = Math.min(minY, y);
          maxX = Math.max(maxX, x);
          maxY = Math.max(maxY, y);
        }
      }
    }

    return {
      x: minX,
      y: minY,
      width: maxX - minX,
      height: maxY - minY
    };
  }

  private analyzeFrameAttachments(boundingBox: any, imgWidth: number, imgHeight: number): AttachmentPoint[] {
    // Frame attachment points (normalized to 0-1)
    return [
      {
        x: 0.2, // Front wheel position
        y: 0.8,
        type: 'wheel',
        name: 'front_wheel'
      },
      {
        x: 0.8, // Rear wheel position
        y: 0.8,
        type: 'wheel',
        name: 'rear_wheel'
      },
      {
        x: 0.15, // Handlebar position
        y: 0.3,
        type: 'handlebar',
        name: 'handlebar_mount'
      },
      {
        x: 0.6, // Saddle position
        y: 0.2,
        type: 'saddle',
        name: 'saddle_mount'
      },
      {
        x: 0.3, // Front brake
        y: 0.6,
        type: 'brake',
        name: 'front_brake'
      },
      {
        x: 0.7, // Rear brake
        y: 0.6,
        type: 'brake',
        name: 'rear_brake'
      }
    ];
  }

  private analyzeWheelAttachments(boundingBox: any, imgWidth: number, imgHeight: number): AttachmentPoint[] {
    return [
      {
        x: 0.5, // Center of wheel
        y: 0.5,
        type: 'brake',
        name: 'brake_mount'
      }
    ];
  }

  private analyzeHandlebarAttachments(boundingBox: any, imgWidth: number, imgHeight: number): AttachmentPoint[] {
    return [
      {
        x: 0.2, // Left brake lever
        y: 0.3,
        type: 'brake',
        name: 'left_brake'
      },
      {
        x: 0.8, // Right brake lever
        y: 0.3,
        type: 'brake',
        name: 'right_brake'
      }
    ];
  }

  private analyzeSaddleAttachments(boundingBox: any, imgWidth: number, imgHeight: number): AttachmentPoint[] {
    return [
      {
        x: 0.5, // Center mount
        y: 0.9,
        type: 'accessory',
        name: 'saddle_mount'
      }
    ];
  }

  private analyzeBrakeAttachments(boundingBox: any, imgWidth: number, imgHeight: number): AttachmentPoint[] {
    return [
      {
        x: 0.5,
        y: 0.5,
        type: 'wheel',
        name: 'wheel_mount'
      }
    ];
  }

  private analyzeGenericAttachments(boundingBox: any, imgWidth: number, imgHeight: number): AttachmentPoint[] {
    return [
      {
        x: 0.5,
        y: 0.5,
        type: 'accessory',
        name: 'center_mount'
      }
    ];
  }
}

export const imageAnalyzer = new ImageAnalyzer();