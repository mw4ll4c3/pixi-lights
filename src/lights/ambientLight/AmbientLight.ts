import { Light } from '../light/Light';
import type { LightOptions } from '../light/Light';
import { AmbientLightShader } from './AmbientLightShader';

/**
 * Options for creating an {@link AmbientLight}.
 * Extends {@link LightOptions}.
 */
export interface AmbientLightOptions extends Omit<
    LightOptions,
    'falloff' | 'lightHeight' | 'shader'
> {
    /** nothing to add */
}

/**
 * Applies flat light to an area.
 * Extends {@link Light}.
 */
export class AmbientLight extends Light
{
    /**
     * Creates an {@link AmbientLight}.
     *
     * @param { AmbientLightOptions } options
     * Initial {@link AmbientLightOptions} for this {@link AmbientLight}
     */
    constructor(options: AmbientLightOptions = {})
    {
        // TODO shader
        super({
            ...options,
            shader: new AmbientLightShader(),
        });
    }
}
