const { ccclass, property } = cc._decorator;

@ccclass
export default class FollowCamera extends cc.Component {
    private _target: cc.Node = null;
    @property(cc.Vec2)
    private offset: cc.Vec2 = cc.v2(0, 0);






    get target(): cc.Node {
        return this._target;
    }
    set target(value: cc.Node) {
        this._target = value;
    }

    lateUpdate(dt: number) {
        if (this._target) {

            const targetPos = this._target.position;
            const cameraPos = this.node.position.lerp(targetPos, 0.1);
            let newPos = cameraPos.add(this.offset)
            let speed_offset = newPos.sub(this.node.position)
            this.node.setPosition(newPos);

            var scale = 1 - Math.floor(speed_offset.x) / 20
            if(scale<0.8)
                scale=0.8
            cc.Camera.main.zoomRatio = cc.misc.lerp(cc.Camera.main.zoomRatio, scale, 0.01)

        }
    }


}
