import { Light } from '../light/Light';
import { Circle } from 'pixi.js';
import { getCircleMesh } from '../../mixins/Circle';
import type { LightOptions } from '../light/Light';

/**
 * Options for creating a PointLight instance.
 */
export interface PointLightOptions extends Omit<
    LightOptions,
    'lightHeight' | 'vertices' | 'indices'
> {
    /**
     * The radius of the light.
     * @default Infinity
     */
    radius?: number;
}

/**
 * Point light: lights pixels directionally from its own position.
 * Drawn using a full-screen quad, unless a radius is specified.
 */
export class PointLight extends Light
{

    constructor(options: PointLightOptions)
    {
        const {
            radius = Infinity,
            ...rest
        } = options;
        // TODO shader rewrite

        const hasRadius = (radius !== Infinity);

        if (hasRadius) {
            const shape = new Circle(0, 0, radius);
            const { vertices, indices } = getCircleMesh(shape);
            super({
                ...rest,
                vertices,
                indices,
            });
        } else {
            super(rest);
        }

        this.radius = radius;
    }

    // TODO shader rewrite
    /** Radius */
    get radius(): number
    {
        return this.material.uniforms.uLightRadius;
    }

    set radius(value: number)
    {
        this.material.uniforms.uLightRadius = value;
    }
}
