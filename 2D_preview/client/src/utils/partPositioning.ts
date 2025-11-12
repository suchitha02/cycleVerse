import { Part, Assembly, CanvasPosition } from '../types';
import { PartAnalysis, AttachmentPoint } from './imageAnalysis';

export interface PositionedPart {
  part: Part;
  position: CanvasPosition;
  scale: number;
  rotation: number;
  zIndex: number;
}

export class PartPositioningEngine {
  private partAnalyses: Map<string, PartAnalysis> = new Map();
  private frameAnalysis: PartAnalysis | null = null;

  setPartAnalysis(partId: string, analysis: PartAnalysis) {
    this.partAnalyses.set(partId, analysis);
    
    // If this is a frame, set it as the reference frame
    if (analysis.partId.includes('frame')) {
      this.frameAnalysis = analysis;
    }
  }

  calculateOptimalPositions(
    assembly: Assembly, 
    parts: Part[], 
    canvasSize: { width: number; height: number }
  ): PositionedPart[] {
    const positionedParts: PositionedPart[] = [];
    
    // First, position the frame at the center
    const framePart = this.findFrameInAssembly(assembly, parts);
    if (framePart) {
      const framePosition = this.positionFrame(framePart, canvasSize);
      positionedParts.push(framePosition);
    }

    // Then position other parts relative to the frame
    assembly.parts.forEach(assemblyPart => {
      const part = parts.find(p => p._id === assemblyPart.partId);
      if (part && part.category !== 'frame') {
        const position = this.calculatePartPosition(
          part, 
          framePart || null, 
          canvasSize,
          positionedParts
        );
        positionedParts.push(position);
      }
    });

    return positionedParts;
  }

  private findFrameInAssembly(assembly: Assembly, parts: Part[]): Part | null {
    const frameAssemblyPart = assembly.parts.find(ap => {
      const part = parts.find(p => p._id === ap.partId);
      return part?.category === 'frame';
    });

    if (frameAssemblyPart) {
      const framePart = parts.find(p => p._id === frameAssemblyPart.partId);
      return framePart || null;
    }
    return null;
  }

  private positionFrame(framePart: Part, canvasSize: { width: number; height: number }): PositionedPart {
    return {
      part: framePart,
      position: {
        x: canvasSize.width / 2,
        y: canvasSize.height / 2
      },
      scale: 1.0,
      rotation: 0,
      zIndex: 1
    };
  }

  private calculatePartPosition(
    part: Part,
    framePart: Part | null,
    canvasSize: { width: number; height: number },
    existingParts: PositionedPart[]
  ): PositionedPart {
    const framePosition = existingParts.find(p => p.part.category === 'frame');
    
    if (!framePosition || !framePart) {
      // No frame reference, use default positioning
      return this.getDefaultPosition(part, canvasSize, existingParts);
    }

    const frameAnalysis = this.partAnalyses.get(framePart._id);
    if (!frameAnalysis) {
      return this.getDefaultPosition(part, canvasSize, existingParts);
    }

    // Find appropriate attachment point on frame
    const attachmentPoint = this.findBestAttachmentPoint(part, frameAnalysis);
    if (!attachmentPoint) {
      return this.getDefaultPosition(part, canvasSize, existingParts);
    }

    // Calculate absolute position based on frame position and attachment point
    const frameImg = this.getImageDimensions(framePart);
    const absoluteX = framePosition.position.x + 
      (attachmentPoint.x - 0.5) * frameImg.width * framePosition.scale;
    const absoluteY = framePosition.position.y + 
      (attachmentPoint.y - 0.5) * frameImg.height * framePosition.scale;

    return {
      part,
      position: {
        x: absoluteX,
        y: absoluteY
      },
      scale: this.calculateOptimalScale(part, framePart),
      rotation: 0,
      zIndex: this.getZIndexForCategory(part.category)
    };
  }

  private findBestAttachmentPoint(part: Part, frameAnalysis: PartAnalysis): AttachmentPoint | null {
    const categoryMap: Record<string, string> = {
      'wheels': 'wheel',
      'handlebars': 'handlebar',
      'saddle': 'saddle',
      'brakes': 'brake',
      'accessories': 'accessory'
    };

    const targetType = categoryMap[part.category];
    if (!targetType) return null;

    // Find attachment points of the target type
    const matchingPoints = frameAnalysis.attachmentPoints.filter(
      point => point.type === targetType
    );

    if (matchingPoints.length === 0) return null;

    // For wheels, distinguish between front and rear
    if (part.category === 'wheels') {
      const frontWheel = matchingPoints.find(p => p.name === 'front_wheel');
      const rearWheel = matchingPoints.find(p => p.name === 'rear_wheel');
      
      // Simple logic: first wheel goes to front, second to rear
      const existingWheels = this.countExistingPartsOfCategory('wheels');
      return existingWheels === 0 ? (frontWheel || matchingPoints[0]) : (rearWheel || matchingPoints[1] || matchingPoints[0]);
    }

    return matchingPoints[0];
  }

  private countExistingPartsOfCategory(category: string): number {
    // This would count existing parts of the same category
    // For now, return 0 as a placeholder
    return 0;
  }

  private getDefaultPosition(
    part: Part, 
    canvasSize: { width: number; height: number },
    existingParts: PositionedPart[]
  ): PositionedPart {
    // Default positioning logic for parts without frame reference
    const categoryPositions: Record<string, { x: number; y: number }> = {
      'frame': { x: 0.5, y: 0.5 },
      'wheels': { x: 0.3, y: 0.7 },
      'handlebars': { x: 0.3, y: 0.3 },
      'saddle': { x: 0.7, y: 0.3 },
      'brakes': { x: 0.5, y: 0.6 },
      'accessories': { x: 0.5, y: 0.2 }
    };

    const basePos = categoryPositions[part.category] || { x: 0.5, y: 0.5 };
    
    // Offset if multiple parts of same category
    const sameCategory = existingParts.filter(p => p.part.category === part.category);
    const offset = sameCategory.length * 50;

    return {
      part,
      position: {
        x: basePos.x * canvasSize.width + offset,
        y: basePos.y * canvasSize.height
      },
      scale: 1.0,
      rotation: 0,
      zIndex: this.getZIndexForCategory(part.category)
    };
  }

  private calculateOptimalScale(part: Part, framePart: Part): number {
    // Calculate scale based on part category relative to frame
    const scaleMap: Record<string, number> = {
      'wheels': 0.8,
      'handlebars': 0.6,
      'saddle': 0.5,
      'brakes': 0.4,
      'accessories': 0.3
    };

    return scaleMap[part.category] || 0.7;
  }

  private getZIndexForCategory(category: string): number {
    const zIndexMap: Record<string, number> = {
      'frame': 1,
      'wheels': 2,
      'brakes': 3,
      'handlebars': 4,
      'saddle': 4,
      'accessories': 5
    };

    return zIndexMap[category] || 3;
  }

  private getImageDimensions(part: Part): { width: number; height: number } {
    // This would get actual image dimensions
    // For now, return default dimensions
    return { width: 200, height: 150 };
  }
}