# Important

This is an experimental, in-progress port of PixiJS Lights to PixiJS 8.x and you shouldn't expect much (yet?). It currently doesn't build (let alone run, let alone work as intended).

For now, if you want to light a sprite, for now, I recommend taking a look at 3D PixiJS. You should be able to use normal-mapped billboards (but I have not confirmed this).

## But why?

I'm doing this mostly to re-familiarize myself with the fundamentals, and to expand my skills into TypeScript and WebGPU.

But I'd also like to see the feature exist in a system more specifically designed for 2d. Moving to 3d, even with orthographic projection, is a very different beast, in concept and in practice. Consider, for instance, finely-tuned control over parallax. Sometimes "faking it" is the best way to get the desired result, and for many projects it is an *existing* solution.

## History

"Back in the day" -- circa the 2.x to 3.x transition -- I had rewritten and expanded Pixi-Lights to support sprite rotation and scaling, and then expanded from the basic Sprite implementation to properly support particles and MeshRope. In addition, there were also some shader tricks for a "good enough" hack to handle transparency, and and masking shenanigans to add non-disruptive support for unlit objects.

This process was interrupted by the arrival of PixiJS 3.x, and it never made it off of my (long-since bricked) laptop.

## Progress

Currently, the Light classes and their shaders are being rewritten, to get the project to build (in progress).

The existing PixiJS Lights, for Pixi JS 7.x, made use of the Pixi Layers module which has not been updated -- so I will probably gut that code and re-implement as a specific collection of FBOs.

Fair warning: the original version ended up requiring extending / overriding a *lot* of the existing renderer, and I'm not sure yet how feasible that is.

# PixiJS Lights

[![Build CI](https://github.com/pixijs-userland/lights/actions/workflows/build.yml/badge.svg)](https://github.com/pixijs-userland/lights/actions/workflows/build.yml) [![npm version](https://badge.fury.io/js/@pixi%2Flights.svg)](https://badge.fury.io/js/@pixi%2Flights)

A plugin that adds deferred lighting to PixiJS.

**Note**: This modules *requires* v7.0.0+ of [PixiJS](https://github.com/pixijs/pixijs) and v2.0.1+ of [@pixi/layers](https://github.com/pixijs-userland/layers).

* [Demo](https://userland.pixijs.io/lights/examples/)

## Usage

You have to create three layers: one for sprites, one for their normals and one for lights. Sprites and normals are rendered to temporary RenderTexture, and lights have those two textures as an input.

```js
// Get class references
import {Application, Sprite, Container, lights} from 'pixi.js';
import {Layer, Stage} from '@pixi/layers';
import {diffuseGroup, normalGroup, lightGroup, PointLight} from '@pixi/lights';

// Create new application
const app = new Application({
    backgroundColor: 0x000000, // Black is required!
    width: 800,
    height: 600
});
document.body.appendChild(app.view);

// Use the pixi-layers Stage instead of default Container
app.stage = new Stage();

// Add the background diffuse color
const diffuse = Sprite.fromImage('images/BGTextureTest.jpg');
diffuse.parentGroup = diffuseGroup;

// Add the background normal map
const normals = Sprite.fromImage('images/BGTextureNORM.jpg');
normals.parentGroup = normalGroup;

// Create the point light
const light = new PointLight(0xffffff, 1);
light.x = app.screen.width / 2;
light.y = app.screen.height / 2;

// Create a background container
const background = new Container();
background.addChild(
    normals,
    diffuse,
    light
);

app.stage.addChild(
    // put all layers for deferred rendering of normals
    new Layer(diffuseGroup),
    new Layer(normalGroup),
    new Layer(lightGroup),
    // Add the lights and images
    background
);
```

* [Run This](https://userland.pixijs.io/lights/examples/usage.html)

### Filters

If you want to use light shaders inside a filter, make sure its full-screen:

```js
app.stage.filters = [new BlurFilter()];
app.stage.filterArea = app.screen;
```

## Vanilla JS

Navigate `pixi-lights` npm package, take `dist/pixi-lights.js` file.

```html
<script src='lib/pixi.js'></script>
<script src='lib/pixi-lights.umd.js'></script>
```

all classes can be accessed through `PIXI.lights` global namespace.

## Building

You normally don't need to build this module, you can just download a release from the releases page.

Then you can install dependencies and build:

```js
npm i && npm run build
```

That will output the built distributables to `./lib` and `./dist`.

## Roadmap

1. More lighting types, left are:
 - Spot lights
 - Hemisphere lights
 - Area lights
2. Add dynamic shadows
3. Write tests!
