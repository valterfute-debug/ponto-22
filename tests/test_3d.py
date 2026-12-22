"""Confere queda, estabilidade das metades e movimento reduzido em WebGL."""
from test_site import sync_playwright, os, Path

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME_BIN"),
                                 args=["--enable-unsafe-swiftshader"])
    page = browser.new_page(viewport={"width": 390, "height": 844})
    root = Path(__file__).resolve().parents[1]
    base = "http://localhost:8222/"
    page.route(base + "**", lambda route: route.fulfill(
        path=root / (route.request.url[len(base):] or "index.html")))
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto(base)
    page.evaluate("""() => {
      window.frames22 = [];
      const original = THREE.WebGLRenderer;
      THREE.WebGLRenderer = class extends original {
        constructor(options){
          super(options);
          const draw = this.render;
          this.render = (scene,camera)=>{
            const list=[];
            scene.traverse(o=>{
              if(!o.isInstancedMesh||o.material.transparent)return;
              const a=o.instanceMatrix.array;
              for(let i=0;i<o.count;i++)list.push([a[16*i+12],a[16*i+13],a[16*i+14]]);
            });
            frames22.push(list);
            draw.call(this,scene,camera);
          }
        }
      };
      configure(2,3);
    }""")
    page.wait_for_timeout(1800)
    assert page.evaluate("frames22.some(f=>f.some(p=>p[2]>.3))")
    page.evaluate("""() => {
        window.left=frames22.at(-1).filter(p=>p[0]<0);
        frames22.length=0;
        document.querySelector('#half').value='32';
        document.querySelector('#half').dispatchEvent(new Event('change'));
    }""")
    page.wait_for_timeout(1800)
    assert page.evaluate("left.length>0 && frames22.every(f=>JSON.stringify(f.filter(p=>p[0]<0))===JSON.stringify(left))")
    assert page.evaluate("frames22.some(f=>f.some(p=>p[0]>0&&p[2]>.3))")
    assert page.evaluate("frames22.at(-1).every(p=>p[2]<.3)")
    page.emulate_media(reduced_motion="reduce")
    page.evaluate("frames22.length=0;configure(0,1)")
    assert page.evaluate("frames22.at(-1).length>0 && frames22.every(f=>f.every(p=>p[2]<.3))")
    assert not errors, errors
    print("Queda, metades e movimento reduzido OK")
    browser.close()
