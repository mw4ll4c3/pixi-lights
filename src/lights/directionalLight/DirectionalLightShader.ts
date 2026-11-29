import { LightShader, LightShaderOptions } from '../light/LightShader';
import type { UniformDataSet } from '../../types/UniformDataSet';

import directionalFrag from './directionalLight.frag.glsl';

/**
 * Options for creating a {@link DirectionalLightShader}.
 *
 * Extends {@link LightShaderOptions}.
 */
export interface DirectionalLightShaderOptions extends Omit<
    LightShaderOptions,
    'falloff' | 'fragment'
>
{
    /**
     * The {@link DirectionalLightShaders}'s 2d vector in x,y format.
     *
     * The final 3d vector is normalized after {@link lightHeight}
     *
     * @default [0,0]
     */
    direction?: ArrayLike<number>,
}

/**
 * A shader for a {@link DirectionalLight}.
 */
export class DirectionalLightShader extends LightShader
{
    /**
     * Creates a {@link DirectionalLightShader}.
     *
     * @param {DirectionalLightShaderOptions} options
     * The initial {@link DirectionalLightShaderOptions}.
     */
    constructor(options: DirectionalLightShaderOptions = {})
    {
        // extra uniforms for radius and direction
        const extraUniforms: UniformDataSet = {
            uLightRadius: {
                value: 1.0, type: 'f32',
            },
            uLightDirection: {
                value: new Float32Array(2), type: 'vec2<f32>',
            },
        };

        super({
            ...options,
            fragment: directionalFrag,
            extraUniforms,
        });
    }
}
