import { Rectangle, MeshGeometry } from 'pixi.js';

/**
 * A two-poly quad that covers a given rectangle.
 * Extends {@link MeshGeometry}.
 */
export class ViewportQuad extends MeshGeometry
{
    constructor()
    {
        super({
            positions: new Float32Array([
                0, 0,
                0, 0,
                0, 0,
                0, 0,
            ]),
            indices: new Uint32Array([
                0, 1, 2,
                0, 2, 3
            ]),
        });
    }

    /**
     * Update to match the viewport
     */
    update(viewport: Rectangle): void
    {
        const buffer = this.attributes.aPosition.buffer;
        const b = buffer.data;

        const x1 = viewport.x;
        const y1 = viewport.y;
        const x2 = viewport.x + viewport.width;
        const y2 = viewport.y + viewport.height;

        if (
            (b[0] !== x1)
            || (b[1] !== y1)
            || (b[4] !== x2)
            || (b[5] !== y2)
        ) {
            b[0] = b[6] = x1;
            b[1] = b[3] = y1;
            b[2] = b[4] = x2;
            b[5] = b[7] = y2;
            buffer.update();
        }
    }

    static _instance: ViewportQuad = new ViewportQuad();
}
