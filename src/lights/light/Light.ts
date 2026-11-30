import { Renderer, Mesh, MeshGeometry } from 'pixi.js';
import { LayerFinder } from '../../LayerFinder';
import { LightShader } from './LightShader';
import { ViewportQuad } from './ViewportQuad';
import type { ColorSource, MeshOptions } from 'pixi.js';

/**
 * Options for creating a {@link Light}.
 */
export interface LightOptions extends Omit<MeshOptions, 'geometry' | 'shader'>
{
    /**
     * The color of the {@link Light}.
     *
     * @default 0x4d4d59
     */
    color?: ColorSource;

    /**
     * The brightness of the {@link Light}.
     *
     * @default 0.8
     */
    brightness?: number;

    /**
     * The {@link Light}'s attenuation; how fades with distance.
     * Values in order are constant, linear, and quadratic.
     *
     * @default [0.75, 3, 20]
     */
    falloff?: ArrayLike<number>;

    /**
     * The height of the {@link Light} from the viewport.
     *
     * @default 0.075
     */
    lightHeight?: number;

    /**
     * The vertices for the {@link Light}'s {@link MeshGeometry}.
     * Each vertex is an x,y pair.
     *
     * If omitted, a fullscreen quad is used.
     */
    vertices?: Float32Array,

    /**
     * Indices defining the triangles between {@link vertices}.
     * Triangles are sequential sets of three {@link vertices}.
     *
     * Required if {@link vertices} are supplied.
     */
    indices?: Uint32Array,

    /**
     * The {@link LightShader}.
     *
     * Subclasses of {@link Light} should specify this.
     */
    shader?: LightShader;
}

/**
 * The base Light class.
 * Handles common values, getters and setters.
 *
 * Extends {@link MeshGeometry }, {@link LightShader}.
 */
export class Light extends Mesh<MeshGeometry, LightShader>
{
    /**
     * The height of the {@link Light} above the scene.
     *
     * @default 0.075
     */
    lightHeight: number;

    /**
     * The brightness of the {@link Light}.
     * A brightness of 1.0 will not affect {@link Color}.
     */
    brightness: number;

    /** Shader name
     * TODO investigate
    */
    shaderName: string | null = null;

    /**
     * If the light is applied to the entire viewport.
     * False if geometry is
     */
    readonly useViewportQuad: boolean;

    /**
     * Creates a {@link Light}.
     *
     * @param { LightOptions } options
     * Initial {@link LightOptions} for this {@link Light}.
     */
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

        // TODO vertices w/o indices fails silently
        const useViewportQuad = !vertices || !indices;
        const geometry = useViewportQuad
            ? ViewportQuad._instance
            : new MeshGeometry({
                positions: vertices,
                indices,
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

    // TODO why is this wrapped with a getter/setter?
    /**
     * The color of the lighting.
     *
     * Accepts a {@link ColorSource} but only returns a number.
     */
    get color(): number
    {
        return this.tint;
    }
    set color(value: ColorSource)
    {
        this.tint = value;
    }

    // TODO shader rewrite
   /**
     * Control the how the light fades with distance.
     * Values represent constant, linear, and quadratic attenuation.
     *
     * @default [0.75, 3, 20]
     */
    get falloff(): ArrayLike<number>
    {
        return this.material.uniforms.uLightFalloff;
    }

    set falloff(value: ArrayLike<number>)
    {
        const uniforms = this.shader.resources.uniforms;

        uniforms.uLightFalloff[0] = value[0];
        uniforms.uLightFalloff[1] = value[1];
        uniforms.uLightFalloff[2] = value[2];
    }

    // TODO shader rewrite
    /**
     * Sync Shader
     * @param {PIXI.Renderer} renderer - Renderer
     */
    syncShader(renderer: Renderer): void
    {
        const uniforms = this.shader.resources.uniforms;

        // TODO: actually pass UV's of screen instead of size
        uniforms.uViewSize[0] = renderer.screen.width;
        uniforms.uViewSize[1] = renderer.screen.height;
        uniforms.uViewPixels[0] = renderer.canvas.width;
        uniforms.uViewPixels[1] = renderer.canvas.height;
        uniforms.uFlipY = false; // TODO was !renderer.framebuffer.current;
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
