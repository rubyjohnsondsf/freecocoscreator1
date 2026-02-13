
const { ccclass, property, executeInEditMode, requireComponent, menu } = cc._decorator;

@ccclass
@executeInEditMode
export default class RegionalEditor extends cc.Component {
    _segment_count = 16;
    _curve_width = 512;
    _line_vertex_segment: cc.Vec2[] = []

    @property({ visible: false })
    _line_vertex: cc.Vec2[] = [cc.v2(0, 200), cc.v2(200, 200), cc.v2(400, 200), cc.v2(600, 200)]

    @property({ type: cc.Vec2, visible: false })
    get line_vertex() {
        return this._line_vertex;
    }

    set line_vertex(value) {
        this._line_vertex = value;
        this._line_vertex_segment = this._generateSmoothCurve(this._line_vertex, this._segment_count);
        this._vertexes.length = 0;
        this._line_vertex_segment.forEach(element => {
            this._vertexes.push(element);
            this._vertexes.push(element.sub(cc.v2(0, this._curve_width)));
        });
        this.vertexes = this._vertexes;
        this.draw();
    }

    onLoad(): void {
        var line = this.node.getChildByName("line");
        if (!line) {
            line = new cc.Node();
            line.parent = this.node;
            line.name = "line";
            line.addComponent(cc.Graphics);
            line["_objFlags"] |= (cc.Object["Flags"].LockedInEditor | cc.Object["Flags"].HideInHierarchy);
        }
    }


    private draw() {
        let gs = this.node.getComponentInChildren(cc.Graphics);
        if (gs) {
            gs.lineWidth = this.lineWidth
            gs.strokeColor = this.lineColor;

            gs.clear();
            for (var i = 0; i < this._line_vertex_segment.length; i++) {
                if (i == 0) {
                    gs.moveTo(this._line_vertex_segment[i].x, this._line_vertex_segment[i].y);
                } else {
                    gs.lineTo(this._line_vertex_segment[i].x, this._line_vertex_segment[i].y);
                    // if (i == this._line_vertex_segment.length - 1) {
                    //     gs.lineTo(this._line_vertex_segment[0].x, this._line_vertex_segment[0].y);
                    // }
                }
            }
            gs.stroke();
        }
    }


   

    @property
    lineWidth: number = 50;

    @property
    lineColor: cc.Color = cc.Color.WHITE;


    //获取细分后的点
    public get segments() {
        if (this._line_vertex_segment.length == 0) {
            this._line_vertex_segment = this._generateSmoothCurve(this._line_vertex, this._segment_count);
        }

        let tmp = [];
        for (var i = 0; i < this._line_vertex_segment.length; i++) {
            tmp.push(this._line_vertex_segment[i]);
        }
        tmp.push(this._line_vertex_segment[0]);

        return tmp
    }

    // @property
    _vertexes: cc.Vec2[] = [cc.v2(0, 0), cc.v2(0, 100), cc.v2(100, 100), cc.v2(100, 0)]

    get vertexes() {
        return this._vertexes;
    }
    set vertexes(value) {
        this._vertexes = value;
    }

    private _generateSmoothCurve(line_vertex: cc.Vec2[], segment_count: number) {
        const curve_vertex = [];

        for (let i = 0; i < line_vertex.length - 1; i++) {
            const p1 = line_vertex[i];
            const p2 = line_vertex[i + 1];

            // 计算控制点
            const controlPoint1 = p1.add(p2).mul(0.5);
            const controlPoint2 = p1.add(p2).mul(0.5);

            // 分段生成贝塞尔曲线上的顶点
            for (let t = 0; t <= segment_count; t++) {
                const u = t / segment_count;
                const point = this._calculatePointOnBezierCurve(p1, controlPoint1, controlPoint2, p2, u);
                curve_vertex.push(point);
            }
        }

        return curve_vertex;
    }

    private _calculatePointOnBezierCurve(p1: cc.Vec2, cp1: cc.Vec2, cp2: cc.Vec2, p2: cc.Vec2, t: number) {
        const u = 1 - t;
        const tt = t * t;
        const uu = u * u;
        const uuu = uu * u;
        const ttt = tt * t;

        const point = p1.mul(uuu).add(cp1.mul(3 * uu * t)).add(cp2.mul(3 * u * tt)).add(p2.mul(ttt));
        return point;
    }

    private editend() {
        this.draw();
    }

}



