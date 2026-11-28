(function(){var e=globalThis.__ENV__||{};globalThis.__ENV__=Object.assign({},{x_app_version:"0.0.0",x_bridge_version:"0.0.0",project_id:"",runtime_version:"0.8.20",runtime_actual_version:null,scene3d_actual_version:null,runtime_api_level:0,authoring_api_level:0,bridge_api_level:0,runtime_mode:"embedded"},{runtime_actual_version:e.runtime_actual_version||null,scene3d_actual_version:e.scene3d_actual_version||null,runtime_channel_resolved:e.runtime_channel_resolved||null,runtime_version_resolved:e.runtime_version_resolved||null})})();const f={normal:0,add:1,multiply:2,screen:3,overlay:4,erase:5,"normal-npm":6,"add-npm":7,"screen-npm":8,min:9,max:10},i=0,s=1,r=2,l=3,a=4,d=5,c=class h{constructor(){this.data=0,this.blendMode="normal",this.polygonOffset=0,this.blend=!0,this.depthMask=!0}get blend(){return!!(this.data&1<<i)}set blend(t){!!(this.data&1<<i)!==t&&(this.data^=1<<i)}get offsets(){return!!(this.data&1<<s)}set offsets(t){!!(this.data&1<<s)!==t&&(this.data^=1<<s)}set cullMode(t){if(t==="none"){this.culling=!1;return}this.culling=!0,this.clockwiseFrontFace=t==="front"}get cullMode(){return this.culling?this.clockwiseFrontFace?"front":"back":"none"}get culling(){return!!(this.data&1<<r)}set culling(t){!!(this.data&1<<r)!==t&&(this.data^=1<<r)}get depthTest(){return!!(this.data&1<<l)}set depthTest(t){!!(this.data&1<<l)!==t&&(this.data^=1<<l)}get depthMask(){return!!(this.data&1<<d)}set depthMask(t){!!(this.data&1<<d)!==t&&(this.data^=1<<d)}get clockwiseFrontFace(){return!!(this.data&1<<a)}set clockwiseFrontFace(t){!!(this.data&1<<a)!==t&&(this.data^=1<<a)}get blendMode(){return this._blendMode}set blendMode(t){this.blend=t!=="none",this._blendMode=t,this._blendModeId=f[t]||0}get polygonOffset(){return this._polygonOffset}set polygonOffset(t){this.offsets=!!t,this._polygonOffset=t}toString(){return`[pixi.js/core:State blendMode=${this.blendMode} clockwiseFrontFace=${this.clockwiseFrontFace} culling=${this.culling} depthMask=${this.depthMask} polygonOffset=${this.polygonOffset}]`}static for2d(){const t=new h;return t.depthTest=!1,t.blend=!0,t}};c.default2d=c.for2d();let _=c;const u={name:"local-uniform-bit",vertex:{header:`

            struct LocalUniforms {
                uTransformMatrix:mat3x3<f32>,
                uColor:vec4<f32>,
                uRound:f32,
            }

            @group(1) @binding(0) var<uniform> localUniforms : LocalUniforms;
        `,main:`
            vColor *= localUniforms.uColor;
            modelMatrix *= localUniforms.uTransformMatrix;
        `,end:`
            if(localUniforms.uRound == 1)
            {
                vPosition = vec4(roundPixels(vPosition.xy, globalUniforms.uResolution), vPosition.zw);
            }
        `}},m={...u,vertex:{...u.vertex,header:u.vertex.header.replace("group(1)","group(2)")}},g={name:"local-uniform-bit",vertex:{header:`

            uniform mat3 uTransformMatrix;
            uniform vec4 uColor;
            uniform float uRound;
        `,main:`
            vColor *= uColor;
            modelMatrix = uTransformMatrix;
        `,end:`
            if(uRound == 1.)
            {
                gl_Position.xy = roundPixels(gl_Position.xy, uResolution);
            }
        `}};class p{constructor(){this.batcherName="default",this.topology="triangle-list",this.attributeSize=4,this.indexSize=6,this.packAsQuad=!0,this.roundPixels=0,this._attributeStart=0,this._batcher=null,this._batch=null}get blendMode(){return this.renderable.groupBlendMode}get color(){return this.renderable.groupColorAlpha}reset(){this.renderable=null,this.texture=null,this._batcher=null,this._batch=null,this.bounds=null}}function b(e,t,n){const o=(e>>24&255)/255;t[n++]=(e&255)/255*o,t[n++]=(e>>8&255)/255*o,t[n++]=(e>>16&255)/255*o,t[n++]=o}export{p as B,_ as S,u as a,g as b,b as c,m as l};
