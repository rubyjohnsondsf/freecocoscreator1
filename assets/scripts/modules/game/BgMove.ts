//背景移动
const { ccclass, property } = cc._decorator;

@ccclass
export default class BgMove extends cc.Component {

    private initCameraPos: cc.Vec2

    onLoad() {
        this.initCameraPos = cc.Camera.main.node.position
        cc.Camera.main.node.on(cc.Node.EventType.POSITION_CHANGED, this.onCameraPosChange, this)
    }

    start() {

    }
    //背景移动
    onCameraPosChange(e) {

        let offset = cc.Camera.main.node.position.sub(this.initCameraPos)

        this.node.getChildByName('MountinsBack').x -= offset.x * 0.03
        this.node.getChildByName('Mountains').x -= offset.x * 0.06
        this.initCameraPos = cc.Camera.main.node.position
    }
    // update (dt) {}
}
