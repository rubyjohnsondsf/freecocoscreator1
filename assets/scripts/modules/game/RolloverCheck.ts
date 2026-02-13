import GameConst from "../../ccstudio/common/GameConst";
import WindowManager from "../../ccstudio/manager/WindowManager";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RolloverCheck extends cc.Component {

    onBeginContact(contact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (otherCollider.node.group == GameConst.GROUP_FLOOR) {
            if (selfCollider.tag == 1) {
                this.rollover = true;
            }
        }
    }


    onEndContact(contact, selfCollider: cc.PhysicsCollider, otherCollider: cc.PhysicsCollider) {
        if (otherCollider.node.group == GameConst.GROUP_FLOOR) {
            if (selfCollider.tag == 1) {
                this.rollover = false;
            }
        }
    }

    private rollover = false
    private lose = false;
    protected update(dt: number): void {
        if (this.lose) return;
        if (cc.Camera.main.zoomRatio > 0.98 && this.rollover) {
            WindowManager.Instance().open(GameConst.winPath.LoseWin)
            this.lose = true;
        }
    }



}
