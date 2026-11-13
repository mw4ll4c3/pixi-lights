import { Container, Point, Renderer } from 'pixi.js';
import { Light } from '../light/Light';
import type { LightOptions } from '../light/Light';

/**
 * Options for creating a DirectionalLight instance.
 */
export interface DirectionalLightOptions extends Omit<
    LightOptions,
    'falloff' | 'lightHeight' | 'vertices' | 'indices'
> {
    /**
     * The point or object the light travels towards.
     * @default Point(0,0)
     */
    target: Container | Point;
}

/**
 * Directional light: lights the entire screen from a certain angle.
 * Drawn using a full-screen quad. Has a vector.
 */
export class DirectionalLight extends Light
{
    /** Target of the light */
    target: Container | Point;

    // constructor(color = 0xFFFFFF, brightness = 1, target: Container | Point)
    constructor(options: DirectionalLightOptions)
    {
        const {
            target = new Point(0, 0),
            ...rest
        } = options;
        // TODO shader rewrite

        super(rest);

        this.target = target;
    }

    // TODO shader rewrite
    /**
     * Sync shader
     * @param {PIXI.Renderer} renderer - Renderer
     */
    override syncShader(renderer: Renderer): void
    {
        super.syncShader(renderer);

        const shader = this.material;

        const vec = shader.uniforms.uLightDirection;
        const wt = this.worldTransform;
        const twt = (this.target as any).worldTransform;

        let tx: number;
        let ty: number;

        if (twt)
        {
            tx = twt.tx;
            ty = twt.ty;
        }
        else
        {
            tx = this.target.x;
            ty = this.target.y;
        }

        // calculate direction from this light to the target
        vec.x = wt.tx - tx;
        vec.y = wt.ty - ty;

        // normalize
        const len = Math.sqrt((vec.x * vec.x) + (vec.y * vec.y));

        vec.x /= len;
        vec.y /= len;
    }
}
