-- Voorbeeld: laat een bol vallen elke keer als je spatie indrukt
local n = GF:spawn("sphere", 0, 8, 0, "#ffeb3b")
GF:onUpdate(function(dt)
  GF:move(n, 0, -dt * 3, 0)
end)
