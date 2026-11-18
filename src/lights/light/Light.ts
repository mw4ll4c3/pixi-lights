import { Renderer, Mesh, MeshGeometry } from 'pixi.js';
import { LayerFinder, lightGroup } from '../../LayerFinder';
import { LightShader } from './LightShader';
import { ViewportQuad } from './ViewportQuad';
import type { ColorSource, MeshOptions } from 'pixi.js';

/**
 * Options for creating a Light instance.
 */
export interface LightOptions extends Omit<MeshOptions, 'geometry' | 'shader'> {
    /**
     * The color to use for the light.
     * @default 0x4d4d59
     */
    color?: ColorSource;

    /**
     * The brightness of the light.
     * @default 0.8
     */
    brightness?: number;

    /**
     * The falloff attenuation coefficients.
     * @default [0.75, 3, 20]
     */
    falloff?: ArrayLike<number>;

    /**
     * The height of the light from the viewport.
     * @default 0.075
     */
    lightHeight?: number;

    /** Array of vertex positions as x,y pairs. Each vertex is 2 floats - x, y */
    vertices?: Float32Array,
    /** Array of indices defining triangles. Each triangle is 3 indices into the vertices array. */
    indices?: Uint32Array,

    // Subclasses indicate their own shader.
    shader?: LightShader;
}

/**
 * Base light class.
 */
export class Light extends Mesh<MeshGeometry, LightShader>
{
    /** Light height */
    lightHeight: number;
    /** Brightness */
    brightness: number;
    /** Shader name */
    shaderName: string | null = null;
    /** Use Viewport Quad */
    readonly useViewportQuad: boolean;

    constructor(options: LightOptions)
    {
        const {
            color = 0x4d4d59,
            brightness = 0.8,
            falloff = [0.75, 3, 20],
            lightHeight = 0.075,
            vertices,
            indices,
            shader,
            ...meshOptions
        } = options;

        const useViewportQuad = !vertices;
        const topology = useViewportQuad ? 'triangle-strip' : 'triangle-list';

        const geometry = new MeshGeometry({
            positions: vertices,
            indices,
            topology
        });

        // TODO accept shader from derived classes
        super({
            ...meshOptions,
            geometry,
            shader
        });

        this.blendMode = 'add';
        this.useViewportQuad = useViewportQuad;

        this.tint = color;
        this.brightness = brightness;
        this.falloff = falloff;
        this.lightHeight = lightHeight;
    }

    /**
     * The color of the lighting.
     */
    get color(): number
    {
        return this.tint;
    }
    set color(val: number)
    {
        this.tint = val;
    }

    // TODO shader rewrite
    /**
     * Falloff
     * @member {number[]}
     */
    get falloff(): ArrayLike<number>
    {
        return this.material.uniforms.uLightFalloff;
    }

    set falloff(value: ArrayLike<number>)
    {
        this.material.uniforms.uLightFalloff[0] = value[0];
        this.material.uniforms.uLightFalloff[1] = value[1];
        this.material.uniforms.uLightFalloff[2] = value[2];
    }

    // TODO shader rewrite
    /**
     * Sync Shader
     * @param {PIXI.Renderer} renderer - Renderer
     */
    syncShader(renderer: Renderer): void
    {
        const { uniforms } = this.shader;

        // TODO: actually pass UV's of screen instead of size
        uniforms.uViewSize[0] = renderer.screen.width;
        uniforms.uViewSize[1] = renderer.screen.height;
        uniforms.uViewPixels[0] = renderer.view.width;
        uniforms.uViewPixels[1] = renderer.view.height;
        uniforms.uFlipY = !renderer.framebuffer.current;
        uniforms.uSampler = LayerFinder._instance.diffuseTexture;
        uniforms.uNormalSampler = LayerFinder._instance.normalTexture;
        uniforms.uUseViewportQuad = this.useViewportQuad;
        uniforms.uBrightness = this.brightness;
    }

    // TODO obviously
    _renderDefault(renderer: Renderer): void
    {
        if (!this._activeParentLayer)
        {
            return;
        }
        LayerFinder._instance.check(this._activeParentLayer);

        const shader = this.shader as unknown as LightShader;

        shader.alpha = this.worldAlpha;
        if (shader.update)
        {
            shader.update();
        }

        renderer.batch.flush();

        shader.uniforms.translationMatrix = this.transform.worldTransform.toArray(true);
        if (this.useViewportQuad)
        {
            // TODO: pass the viewport (translated screen) instead
            (this.geometry as ViewportQuad).update(renderer.screen);
        }

        this.syncShader(renderer);

        renderer.shader.bind(shader);

        renderer.state.set(this.state);

        renderer.geometry.bind(this.geometry, shader);

        renderer.geometry.draw(this.drawMode, this.size, this.start, this.geometry.instanceCount);
    }
}
