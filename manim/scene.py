from manim import *

class TypeCost(Scene):
    def construct(self):
        self.camera.background_color = "#F8FAFC"
        title = Text("Сколько стоит тип", font_size=44, color="#0F2740").to_edge(UP, buff=0.5)
        sub = Text("20 млн операций, .NET 10 Release, нс/оп", font_size=22, color="#64748B").next_to(title, DOWN, buff=0.15)
        self.play(Write(title), FadeIn(sub))

        values = [("int", 2.3, "#14B8A6"), ("long", 2.2, "#0EA5E9"), ("double", 2.8, "#F59E0B"), ("decimal", 13.4, "#EF4444")]
        maxv = max(v[1] for v in values)
        base_y = -2.2
        bars = VGroup()
        labels = VGroup()
        for i, (name, ns, color) in enumerate(values):
            h = 0.5 + 2.8 * (ns / maxv)
            bar = Rectangle(width=1.5, height=h, fill_color=color, fill_opacity=1, stroke_width=0)
            bar.move_to([-3.0 + i * 2.0, base_y + h / 2, 0])
            cnt = Text(f"{ns:.1f} нс", font_size=22, color="#0F2740").next_to(bar, UP, buff=0.15)
            lab = Text(name, font_size=24, color="#0F2740").next_to(bar, DOWN, buff=0.15)
            bars.add(bar); labels.add(VGroup(cnt, lab))
        line = Line([-4.2, base_y, 0], [4.2, base_y, 0], color="#CBD5E1", stroke_width=2)
        self.play(Create(line))
        self.play(LaggedStart(*[GrowFromEdge(b, DOWN) for b in bars], lag_ratio=0.15), run_time=2)
        self.play(LaggedStart(*[FadeIn(l) for l in labels], lag_ratio=0.1), run_time=1)
        note = Text("decimal медленнее в 6 раз: цена точности", font_size=20, color="#64748B").to_edge(DOWN, buff=0.35)
        self.play(FadeIn(note))
        self.wait(1)
