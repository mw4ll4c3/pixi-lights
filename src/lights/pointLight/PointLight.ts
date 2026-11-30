import { Light } from '../light/Light';
import { Circle } from 'pixi.js';
import { getCircleMesh } from '../../mixins/Circle';
import type { LightOptions } from '../light/Light';
import { PointLightShader } from './PointLightShader';

/**
 * Options for creating a PointLight instance.
 */
export interface PointLightOptions extends Omit<
    LightOptions,
    'vertices' | 'indices' | 'shader'
> {
    /**
     * The radius of the light.
     *
     * @default Infinity
     */
    radius?: number;
}

/**
 * Applies light directionally from its position and lightHeight.
 *
 */
export class PointLight extends Light
{

    /**
     * Creates a new {@link PointLight}.
     *
     * @param { PointLightOptions } options
     * Initial {@link PointLightOptions} for this {@link PointLight}.
     *
     * @param {number} options.radius
     * The radius of the {@link Pointlight} around its {@link Position}.
     *
     */
    constructor(options: PointLightOptions)
    {
        const {
            radius = Infinity,
            ...lightOptions
        } = options;

        const hasRadius = (radius !== Infinity);

        if (hasRadius) {
            // create a circular mesh for this light
            const shape = new Circle(0, 0, radius);
            const {
                vertices,
                indices
            } = getCircleMesh(shape);
            super({
                ...lightOptions,
                vertices,
                indices,
                shader: new PointLightShader(),
            });
        } else {
            // fallback to ViewportQuad
            super({
                ...lightOptions,
                shader: new PointLightShader(),
            });
        }

        this.radius = radius;
    }

    /**
     * The radius of the light.
     *
     * @default Infinity
     */
    get radius(): number
    {
        return this.shader.resources.uniforms.uLightRadius;
    }

    set radius(value: number)
    {
        // TODO adjust mesh and/or switch between Viewport Quad
        this.shader.resources.uniforms.uLightRadius = value;
    }
}
