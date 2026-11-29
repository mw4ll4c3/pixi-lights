import { Container, Point, Renderer } from 'pixi.js';
import { Light } from '../light/Light';
import type { LightOptions } from '../light/Light';
import { DirectionalLightShader } from './DirectionalLightShader';

/**
 * Options for creating a Directional Light.
 *
 * Extends {@link LightOptions} with a target.
 */
export interface DirectionalLightOptions extends Omit<
    LightOptions,
    'falloff' | 'lightHeight' | 'shader'
>
{
    /**
     * The point or object the light travels towards.
     * Defines the {@link DirectionalLight}'s vector from its {@link position}.
     * @default Point(0,0)
     */
    target?: Container | Point;
}

/**
 * Applies light from a constant angle to an area.
 *
 * Light direction is the vector between {@link position} and {@link target}.
 * Accepts a {@link Point} or a {@link Container} as a target.
 */
export class DirectionalLight extends Light
{
    /** Target of the light */
    target: Container | Point;

    /**
     * Creates a new {@link DirectionalLight}.
     *
     * @param { DirectionalLightOptions } options
     * Initial {@link DirectionalLightOptions } for this {@link DirectionalLight}.
     *
     * @param {Container | Point} options.target
     * The {@link Container} or {@link Point} to target.
     *
     */
    constructor(options: DirectionalLightOptions = {} )
    {
        const {
            target = new Point(0, 0),
            ...lightOptions
        } = options;

        super({
            ...lightOptions,
            shader: new DirectionalLightShader(),
        });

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

        const uniforms = this.shader.resources.uniforms;

        const vec = uniforms.uLightDirection;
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
        if (len) {
            vec.x /= len;
            vec.y /= len;
        }
    }
}
