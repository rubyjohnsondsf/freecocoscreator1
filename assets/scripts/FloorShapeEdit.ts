import PolygonMask from "./PolygonMask";
import GameConst from "./ccstudio/common/GameConst";

const { ccclass, property, executeInEditMode, } = cc._decorator;

const poly2tri = window['poly2tri']

@ccclass
@executeInEditMode
export default class FloorShapeEdit extends cc.Component {
    _segment_count = 3;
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
        this.lineWidth = 4
        var line = this.node.getChildByName("line");
        if (!line) {
            line = new cc.Node();
            line.parent = this.node;
            line.name = "line";
            line.addComponent(cc.Graphics);
            // line["_objFlags"] |= (cc.Object["Flags"].LockedInEditor | cc.Object["Flags"].HideInHierarchy);
        }

        var back = this.node.getChildByName("back");
        if (!back) {
            back = new cc.Node();
            back.parent = this.node;
            back.name = "back";
            back.addComponent(cc.MeshRenderer);
            back.addComponent(PolygonMask).vertexes = [];
            // back["_objFlags"] |= (cc.Object["Flags"].LockedInEditor | cc.Object["Flags"].HideInHierarchy);
            this.backSpriteFrame = this.backSpriteFrame;
        }


        this.genPhysicsCollider();
        this.draw();
        this.drawBack();
    }

    private genPhysicsCollider() {
        var collider = this.node.getChildByName("collider");
        if (!collider) {
            collider = new cc.Node();
            collider.parent = this.node;
            collider.name = "collider";
        }
        collider.destroyAllChildren();
        collider.removeComponent(cc.PhysicsPolygonCollider);
        collider.removeComponent(cc.RigidBody);

        //处理多边形
        var ctx = new poly2tri.SweepContext(this.segments);
        var tris = ctx.triangulate().getTriangles();

        tris.forEach(element => {
            let node = new cc.Node()
            node.parent = collider;
            let _coll = node.addComponent(cc.PhysicsPolygonCollider)
            _coll.points = element.getPoints().map(p => {
                return cc.v2(p.x, p.y)
            });
            node.group = GameConst.GROUP_FLOOR;
            _coll.apply()
            node.getComponent(cc.RigidBody).type = cc.RigidBodyType.Static;
        })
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

    //数据点来自配置文件
    public drawSegment(points: cc.Vec2[]) {
        //简化控制点
        let list = SimplifyCurve.simplifyCurve(points, 20);
        this.line_vertex = list;

        this.drawBack();
    }

    @property
    lineWidth: number = 16;

    @property
    lineColor: cc.Color = cc.Color.WHITE;


    @property({ type: cc.SpriteFrame })
    _backSpriteFrame: cc.SpriteFrame = null;
    @property({ displayName: "地面贴图", type: cc.SpriteFrame })
    get backSpriteFrame() {
        return this._backSpriteFrame;
    }
    set backSpriteFrame(value: cc.SpriteFrame) {
        let back = this.node.getComponentInChildren(PolygonMask);
        if (back) back.spriteFrame = value;
        this._backSpriteFrame = value;
        CC_EDITOR && this.drawBack();
    }

    //获取细分后的点
    public get segments() {
        if (this._line_vertex_segment.length == 0) {
            this._line_vertex_segment = this._generateSmoothCurve(this._line_vertex, this._segment_count);
        }

        let tmp = [];
        for (var i = 0; i < this._line_vertex_segment.length; i++) {
            tmp.push(this._line_vertex_segment[i]);
        }
        // tmp.push(this._line_vertex_segment[0]);

        return this.unique_point(tmp)
    }

    private unique_point(arr: cc.Vec2[]) {

        function compareObjects(obj1: cc.Vec2, obj2: cc.Vec2) {
            return obj1.equals(obj2)
        }

        function unique(arr) {
            const uniqueArr = [];

            for (let i = 0; i < arr.length; i++) {
                let isDuplicate = false;

                for (let j = 0; j < uniqueArr.length; j++) {
                    if (compareObjects(arr[i], uniqueArr[j])) {
                        isDuplicate = true;
                        break;
                    }
                }

                if (!isDuplicate) {
                    uniqueArr.push(arr[i]);
                }
            }

            return uniqueArr;
        }

        return unique(arr);
    }

    private drawBack() {
        let back = this.node.getComponentInChildren(PolygonMask);
        if (back && this.segments.length >= 3) {
            let tmp = this.segments;
            back.editing = true;
            back.vertexes = tmp.reverse();
        }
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
        this.drawBack();
        this.genPhysicsCollider();
    }

}


class SimplifyCurve {
    // 道格拉斯-普克算法简化曲线
    static simplifyCurve(points: cc.Vec2[], tolerance: number): cc.Vec2[] {
        const firstPoint = points[0];
        const lastPoint = points[points.length - 1];

        const simplifiedPoints = [firstPoint, ...this.simplify(points.slice(1, -1), tolerance), lastPoint];

        return simplifiedPoints;
    }

    // 道格拉斯-普克算法核心逻辑
    private static simplify(points: cc.Vec2[], tolerance: number): cc.Vec2[] {
        const len = points.length;
        if (len < 3) {
            return points;
        }

        // const perpendicularDistance = this.getPerpendicularDistance(points[0], points[len - 1], points[1]);

        let maxDistance = 0;
        let index = 0;

        for (let i = 2; i < len - 1; i++) {
            const distance = this.getPerpendicularDistance(points[0], points[len - 1], points[i]);

            if (distance > maxDistance) {
                maxDistance = distance;
                index = i;
            }
        }

        const simplifiedPoints: cc.Vec2[] = [];

        if (maxDistance > tolerance) {
            const left = this.simplify(points.slice(0, index + 1), tolerance);
            const right = this.simplify(points.slice(index), tolerance);

            simplifiedPoints.push(...left.slice(0, -1));
            simplifiedPoints.push(...right);
        } else {
            simplifiedPoints.push(points[0]);
            simplifiedPoints.push(points[len - 1]);
        }

        return simplifiedPoints;
    }

    // 计算点到线段的垂直距离
    private static getPerpendicularDistance(start: cc.Vec2, end: cc.Vec2, point: cc.Vec2): number {
        const { x: startX, y: startY } = start;
        const { x: endX, y: endY } = end;
        const { x: pointX, y: pointY } = point;

        const numerator = Math.abs((endY - startY) * pointX - (endX - startX) * pointY + endX * startY - endY * startX);
        const denominator = Math.sqrt(Math.pow(endY - startY, 2) + Math.pow(endX - startX, 2));

        return numerator / denominator;
    }
}

