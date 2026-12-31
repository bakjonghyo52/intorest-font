// Shared by the downloadable kit and the IntoRest designer page.
{
  const panel = document.querySelector(".ir-editor");
  if (panel) {
    const get = name => panel.querySelector('[name="'+name+'"]');
    const canvas = panel.querySelector("canvas");
    const ctx = canvas.getContext("2d");
    const save = panel.querySelector("[data-save]");
    const note = panel.querySelector("output");
    const colors = [
      ["#1F41E0","#FFFDF4","#D7FF43"],
      ["#111126","#FF958A","#FFFDF4"],
      ["#FFFDF4","#111126","#1F41E0"]
    ];
    const upright = panel.closest("#typebook") ? "IntoRestUp" : "IntoRestUpright";
    let loaded = false;
    function draw() {
      const poster = get("format").value === "poster";
      const [bg,ink,accent] = colors[get("palette").value];
      const w = canvas.width = poster ? 1122 : 1280;
      const h = canvas.height = poster ? 1587 : 720;
      ctx.fillStyle = bg;
      ctx.fillRect(0,0,w,h);
      let small = false;
      function line(value,y,size,width,color,face="IntoRest",x=58) {
        if (!value) return;
        ctx.font = "600 "+size+"px "+face;
        const bounds = ctx.measureText(value);
        const ratio = Math.min(1,width/Math.max(bounds.width,bounds.actualBoundingBoxRight + bounds.actualBoundingBoxLeft,1));
        if (ratio < .56) small = true;
        ctx.font = "600 "+(size*ratio)+"px "+face;
        ctx.fillStyle = color;
        ctx.fillText(value,x,y);
      }
      const one = get("first").value.trim(), two = get("second").value.trim();
      const info = get("info").value.trim();
      const star = get("star").value;
      if (poster) {
        const points = [[119,478],[362,178],[604,537],[912,264],[812,720]];
        if (star) {
          ctx.strokeStyle=accent;
          ctx.lineWidth=3;
          ctx.beginPath();
          for (const [x,y] of points) ctx.lineTo(x,y);
          ctx.stroke();
          ctx.textAlign="center";
          for (const [i,[x,y]] of points.entries()) {
            const size = i===2 ? 224 : 114;
            line(star,y+size*.4,size,258,accent,upright,x);
          }
          ctx.textAlign="left";
        }
        line(one,1040,282,980,ink);
        line(two,1320,282,980,ink);
        ctx.fillStyle=ink;ctx.fillRect(58,1392,1006,3);
        line(info,1510,60,994,accent,upright);
      } else {
        line(info,77,44,1130,accent,upright);
        ctx.fillStyle=ink;ctx.fillRect(58,115,1164,3);
        line(one,350,216,1140,ink);
        line(two,626,274,star ? 838 : 988,accent);
        line(star,552,226,248,ink,upright,960);
      }
      canvas.setAttribute("aria-label",[one,two,info].join(" "));
      note.textContent = !loaded ? "폰트를 불러오는 중입니다." : small ? "글자가 많이 작아졌어요. 짧은 제목으로 바꾸거나 두 줄로 나눠 보세요." : w+" × "+h+" px";
      save.disabled = !loaded || !(one || two);
    }
    panel.addEventListener("input",draw);
    save.onclick = () => {
      const link = document.createElement("a");
      link.href = canvas.toDataURL("image/png");
      link.download = "IntoRest-"+get("format").value+".png";
      link.click();
    };
    draw();
    Promise.all(["IntoRest",upright].map(f=>document.fonts.load("600 80px "+f,"별*!"))).then(faces=>{
      if (faces.some(f=>!f.length)) throw Error("font unavailable");
      loaded=true;
      draw();
    }).catch(()=>{note.textContent="폰트를 불러오지 못했습니다. fonts 폴더와 연결을 확인하세요.";});
  }
}
