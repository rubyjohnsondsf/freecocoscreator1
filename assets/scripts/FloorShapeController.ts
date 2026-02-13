import GraphicsSpriteMesh from "./GraphicsSpriteMesh";

const { ccclass, property, executeInEditMode } = cc._decorator;


@ccclass
@executeInEditMode
export default class FloorShapeController extends cc.Component {
    graphicsSpriteMesh: GraphicsSpriteMesh = null;
    public Draw(points: cc.Vec2[]) {
        this.reset();
        for (var i = 0; i < points.length; ++i) {
            let pos = points[i]
            if (i == 0) {
                this.graphicsSpriteMesh.graphics.moveTo(pos.x, pos.y)
            } else {
                this.graphicsSpriteMesh.graphics.lineTo(pos.x, pos.y)
            }
        }
        this.graphicsSpriteMesh.stroke();
    }
    private reset() {
        this.graphicsSpriteMesh = this.getComponent(GraphicsSpriteMesh) || this.addComponent(GraphicsSpriteMesh)
        this.graphicsSpriteMesh.clear();
        this.graphicsSpriteMesh.graphics.lineWidth = 16;
        this.graphicsSpriteMesh.graphics.moveTo(0, 0);

    }

}
