// Each horizontal run starts only after its corner encounter finishes.
export function createRoute() {
  let side: "left" | "floor" | "right" | "return" = "left";
  let cross = 0;
  let height = -1;

  function leaveCorner() {
    if (side === "left") side = "floor";
    else if (side === "right") side = "return";
  }

  function step(progress: number, width: number, travel: number, dt: number) {
    const target = progress*travel;
    height = height < 0 ? target : height+(target-height)*(1-Math.exp(-dt/85));
    if (side === "floor" || side === "return") {
      const returning = side === "return";
      height = returning ? 0 : travel;
      // Finish the traverse faster if scrolling resumes; never jump between walls.
      const atEdge = progress === (returning ? 0 : 1);
      const duration = atEdge ? Math.max(1200, Math.min(3900,width*2.2)) : 520;
      cross = Math.max(0, Math.min(1, cross + (returning ? -dt : dt)/duration));
      if (cross === 1) side = "right";
      if (cross === 0) side = "left";
    }
    const crossing = side === "floor" || side === "return";
    const right = side === "right" || side === "return";
    const x = width * cross;
    const corner = Math.min(1, x/55, (width-x)/55);
    const angle = crossing ? (cross < .5 !== right ? 1 : -1)*90*(1-corner) : 90;
    // Curve up into the strip below the navigation bar for the home run.
    const lift = side === "return" ? Math.min(1,x/120,(width-x)/120)*48 : 0;
    return {
      x, y: height + cross*14*(1-progress) - lift, angle, right, crossing,
      moving: crossing || Math.abs(height-target) > .3,
      arrived: !crossing && Math.abs(height-target) < 2,
    };
  }
  return { step, leaveCorner };
}
