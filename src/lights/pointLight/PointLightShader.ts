import { LightShader, LightShaderOptions } from '../light/LightShader';
import type { UniformDataSet } from '../../types/UniformDataSet';

import pointFragSrc from './pointLight.frag.glsl';

/**
 * Options for creating a {@link PointLightShader}.
 *
 * Extends {@link LightShaderOptions}.
 */
export interface PointLightShaderOptions extends Omit<
    LightShaderOptions,
    'falloff' | 'fragment'
>
{
    /**
     * The radius of the light.eight}
     *
     * @default [0,0]
     */
    radius?: number;
}

/**
 * A shader for a {@link PointLight}.
 */
export class PointLightShader extends LightShader
{
    constructor(options: PointLightShaderOptions = {})
    {
        const {
            radius = Infinity,
            ...lightShaderOptions
        } = options;

        // extra uniform for light radius
        const extraUniforms: UniformDataSet = {
            uLightRadius: {
                value: 1.0, type: 'f32',
            },
        };

        super({
            ...lightShaderOptions,
            fragment: pointFragSrc,
            extraUniforms,
        });
    }

}
